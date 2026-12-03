import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const NestedRIRSchema = Schema.Struct({
  aggregate_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ),
  slug: Schema.String.check(
    Schema.isPattern(/^[-a-zA-Z0-9_]+$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
})

export type NestedRIR = Schema.Schema.Type<typeof NestedRIRSchema>

export const AggregateSchema = Schema.Struct({
  created: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  custom_fields: Schema.Struct({}).pipe(Schema.withDecodingDefault(Effect.succeed({}))),
  date_added: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
  ),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ),
  ),
  family: Schema.optionalKey(
    Schema.Struct({
      label: Schema.Literals(['IPv4', 'IPv6']),
      value: Schema.Literals([4, 6]),
    }).annotate({ readOnly: true }),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  last_updated: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  prefix: Schema.String,
  rir: NestedRIRSchema,
  tags: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
    ),
  ),
})

export type Aggregate = Schema.Schema.Type<typeof AggregateSchema>

export const NestedVRFSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ),
  prefix_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
  rd: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 21, {
          expected: 'a string of at most 21 characters',
        }),
      ),
    ).annotate({ description: 'Unique route distinguisher (as defined in RFC 4364)' }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
})

export type NestedVRF = Schema.Schema.Type<typeof NestedVRFSchema>

export const AvailableIPSchema = Schema.Struct({
  address: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ readOnly: true }),
  ),
  family: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  vrf: Schema.optionalKey(NestedVRFSchema),
})

export type AvailableIP = Schema.Schema.Type<typeof AvailableIPSchema>

export const AvailablePrefixSchema = Schema.Struct({
  family: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  prefix: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ readOnly: true }),
  ),
  vrf: Schema.optionalKey(NestedVRFSchema),
})

export type AvailablePrefix = Schema.Schema.Type<typeof AvailablePrefixSchema>

export const CableSchema = Schema.Struct({
  color: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[0-9a-f]{6}$/),
      Schema.makeFilter((input) => [...input].length <= 6, {
        expected: 'a string of at most 6 characters',
      }),
    ),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  label: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ),
  ),
  length: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(32767),
      ),
    ),
  ),
  length_unit: Schema.optionalKey(
    Schema.Struct({
      label: Schema.Literals(['Meters', 'Centimeters', 'Feet', 'Inches']),
      value: Schema.Literals(['m', 'cm', 'ft', 'in']),
    }),
  ),
  status: Schema.optionalKey(
    Schema.Struct({
      label: Schema.Literals(['Connected', 'Planned', 'Decommissioning']),
      value: Schema.Literals(['connected', 'planned', 'decommissioning']),
    }),
  ),
  termination_a: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({ readOnly: true }),
  ),
  termination_a_id: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(2147483647),
  ),
  termination_a_type: Schema.String,
  termination_b: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({ readOnly: true }),
  ),
  termination_b_id: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(2147483647),
  ),
  termination_b_type: Schema.String,
  type: Schema.optionalKey(
    Schema.Literals([
      'cat3',
      'cat5',
      'cat5e',
      'cat6',
      'cat6a',
      'cat7',
      'dac-active',
      'dac-passive',
      'mrj21-trunk',
      'coaxial',
      'mmf',
      'mmf-om1',
      'mmf-om2',
      'mmf-om3',
      'mmf-om4',
      'smf',
      'smf-os1',
      'smf-os2',
      'aoc',
      'power',
    ]),
  ),
})

export type Cable = Schema.Schema.Type<typeof CableSchema>

export const NestedProviderSchema = Schema.Struct({
  circuit_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ),
  slug: Schema.String.check(
    Schema.isPattern(/^[-a-zA-Z0-9_]+$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
})

export type NestedProvider = Schema.Schema.Type<typeof NestedProviderSchema>

export const NestedTenantSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 30, {
      expected: 'a string of at most 30 characters',
    }),
  ),
  slug: Schema.String.check(
    Schema.isPattern(/^[-a-zA-Z0-9_]+$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
})

export type NestedTenant = Schema.Schema.Type<typeof NestedTenantSchema>

export const NestedDeviceSchema = Schema.Struct({
  display_name: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  name: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 64, {
          expected: 'a string of at most 64 characters',
        }),
      ),
    ),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
})

export type NestedDevice = Schema.Schema.Type<typeof NestedDeviceSchema>

export const NestedInterfaceSchema = Schema.Struct({
  cable: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  connection_status: Schema.optionalKey(
    Schema.Struct({
      label: Schema.Literals(['Not Connected', 'Connected']),
      value: Schema.NullOr(Schema.Literals([false, true])),
    }).annotate({ readOnly: true }),
  ),
  device: Schema.optionalKey(NestedDeviceSchema),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
})

export type NestedInterface = Schema.Schema.Type<typeof NestedInterfaceSchema>

export const NestedSiteSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ),
  slug: Schema.String.check(
    Schema.isPattern(/^[-a-zA-Z0-9_]+$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
})

export type NestedSite = Schema.Schema.Type<typeof NestedSiteSchema>

export const CircuitCircuitTerminationSchema = Schema.Struct({
  connected_endpoint: NestedInterfaceSchema,
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  port_speed: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(2147483647),
  ),
  site: NestedSiteSchema,
  upstream_speed: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(2147483647),
      ),
    ).annotate({ description: 'Upstream speed, if different from port speed' }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
  xconnect_id: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ),
  ),
})

export type CircuitCircuitTermination = Schema.Schema.Type<typeof CircuitCircuitTerminationSchema>

export const NestedCircuitTypeSchema = Schema.Struct({
  circuit_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ),
  slug: Schema.String.check(
    Schema.isPattern(/^[-a-zA-Z0-9_]+$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
})

export type NestedCircuitType = Schema.Schema.Type<typeof NestedCircuitTypeSchema>

export const CircuitSchema = Schema.Struct({
  cid: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ),
  comments: Schema.optionalKey(Schema.String),
  commit_rate: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(2147483647),
      ),
    ),
  ),
  created: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  custom_fields: Schema.Struct({}).pipe(Schema.withDecodingDefault(Effect.succeed({}))),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  install_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
  ),
  last_updated: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  provider: NestedProviderSchema,
  status: Schema.optionalKey(
    Schema.Struct({
      label: Schema.Literals([
        'Planned',
        'Provisioning',
        'Active',
        'Offline',
        'Deprovisioning',
        'Decommissioned',
      ]),
      value: Schema.Literals([
        'planned',
        'provisioning',
        'active',
        'offline',
        'deprovisioning',
        'decommissioned',
      ]),
    }),
  ),
  tags: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
    ),
  ),
  tenant: Schema.optionalKey(NestedTenantSchema),
  termination_a: Schema.optionalKey(CircuitCircuitTerminationSchema),
  termination_z: Schema.optionalKey(CircuitCircuitTerminationSchema),
  type: NestedCircuitTypeSchema,
})

export type Circuit = Schema.Schema.Type<typeof CircuitSchema>

export const NestedCableSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  label: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
})

export type NestedCable = Schema.Schema.Type<typeof NestedCableSchema>

export const NestedCircuitSchema = Schema.Struct({
  cid: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
})

export type NestedCircuit = Schema.Schema.Type<typeof NestedCircuitSchema>

export const CircuitTerminationSchema = Schema.Struct({
  cable: Schema.optionalKey(NestedCableSchema),
  circuit: NestedCircuitSchema,
  connected_endpoint: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: '\nReturn the appropriate serializer for the type of connected object.\n',
      readOnly: true,
    }),
  ),
  connected_endpoint_type: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  connection_status: Schema.optionalKey(
    Schema.Struct({
      label: Schema.Literals(['Not Connected', 'Connected']),
      value: Schema.NullOr(Schema.Literals([false, true])),
    }).annotate({ readOnly: true }),
  ),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  port_speed: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(2147483647),
  ),
  pp_info: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ),
  ),
  site: NestedSiteSchema,
  term_side: Schema.Literals(['A', 'Z']),
  upstream_speed: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(2147483647),
      ),
    ).annotate({ description: 'Upstream speed, if different from port speed' }),
  ),
  xconnect_id: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ),
  ),
})

export type CircuitTermination = Schema.Schema.Type<typeof CircuitTerminationSchema>

export const CircuitTypeSchema = Schema.Struct({
  circuit_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ),
  slug: Schema.String.check(
    Schema.isPattern(/^[-a-zA-Z0-9_]+$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ),
})

export type CircuitType = Schema.Schema.Type<typeof CircuitTypeSchema>

export const NestedClusterGroupSchema = Schema.Struct({
  cluster_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ),
  slug: Schema.String.check(
    Schema.isPattern(/^[-a-zA-Z0-9_]+$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
})

export type NestedClusterGroup = Schema.Schema.Type<typeof NestedClusterGroupSchema>

export const NestedClusterTypeSchema = Schema.Struct({
  cluster_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ),
  slug: Schema.String.check(
    Schema.isPattern(/^[-a-zA-Z0-9_]+$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
})

export type NestedClusterType = Schema.Schema.Type<typeof NestedClusterTypeSchema>

export const ClusterSchema = Schema.Struct({
  comments: Schema.optionalKey(Schema.String),
  created: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  custom_fields: Schema.Struct({}).pipe(Schema.withDecodingDefault(Effect.succeed({}))),
  device_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
  group: Schema.optionalKey(NestedClusterGroupSchema),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  last_updated: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ),
  site: Schema.optionalKey(NestedSiteSchema),
  tags: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
    ),
  ),
  tenant: Schema.optionalKey(NestedTenantSchema),
  type: NestedClusterTypeSchema,
  virtualmachine_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
})

export type Cluster = Schema.Schema.Type<typeof ClusterSchema>

export const ClusterGroupSchema = Schema.Struct({
  cluster_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ),
  slug: Schema.String.check(
    Schema.isPattern(/^[-a-zA-Z0-9_]+$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ),
})

export type ClusterGroup = Schema.Schema.Type<typeof ClusterGroupSchema>

export const ClusterTypeSchema = Schema.Struct({
  cluster_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ),
  slug: Schema.String.check(
    Schema.isPattern(/^[-a-zA-Z0-9_]+$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ),
})

export type ClusterType = Schema.Schema.Type<typeof ClusterTypeSchema>

export const NestedClusterSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
  virtualmachine_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
})

export type NestedCluster = Schema.Schema.Type<typeof NestedClusterSchema>

export const NestedPlatformSchema = Schema.Struct({
  device_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ),
  slug: Schema.String.check(
    Schema.isPattern(/^[-a-zA-Z0-9_]+$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
  virtualmachine_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
})

export type NestedPlatform = Schema.Schema.Type<typeof NestedPlatformSchema>

export const NestedRegionSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ),
  site_count: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  slug: Schema.String.check(
    Schema.isPattern(/^[-a-zA-Z0-9_]+$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
})

export type NestedRegion = Schema.Schema.Type<typeof NestedRegionSchema>

export const NestedDeviceRoleSchema = Schema.Struct({
  device_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ),
  slug: Schema.String.check(
    Schema.isPattern(/^[-a-zA-Z0-9_]+$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
  virtualmachine_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
})

export type NestedDeviceRole = Schema.Schema.Type<typeof NestedDeviceRoleSchema>

export const NestedTenantGroupSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ),
  slug: Schema.String.check(
    Schema.isPattern(/^[-a-zA-Z0-9_]+$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ),
  tenant_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
})

export type NestedTenantGroup = Schema.Schema.Type<typeof NestedTenantGroupSchema>

export const ConfigContextSchema = Schema.Struct({
  cluster_groups: Schema.optionalKey(
    Schema.Array(NestedClusterGroupSchema).check(Schema.isUnique()),
  ),
  clusters: Schema.optionalKey(Schema.Array(NestedClusterSchema).check(Schema.isUnique())),
  data: Schema.String,
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  is_active: Schema.optionalKey(Schema.Boolean),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ),
  platforms: Schema.optionalKey(Schema.Array(NestedPlatformSchema).check(Schema.isUnique())),
  regions: Schema.optionalKey(Schema.Array(NestedRegionSchema).check(Schema.isUnique())),
  roles: Schema.optionalKey(Schema.Array(NestedDeviceRoleSchema).check(Schema.isUnique())),
  sites: Schema.optionalKey(Schema.Array(NestedSiteSchema).check(Schema.isUnique())),
  tags: Schema.optionalKey(
    Schema.Array(Schema.String.check(Schema.isPattern(/^[-a-zA-Z0-9_]+$/))).check(
      Schema.isUnique(),
    ),
  ),
  tenant_groups: Schema.optionalKey(Schema.Array(NestedTenantGroupSchema).check(Schema.isUnique())),
  tenants: Schema.optionalKey(Schema.Array(NestedTenantSchema).check(Schema.isUnique())),
  weight: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(32767),
    ),
  ),
})

export type ConfigContext = Schema.Schema.Type<typeof ConfigContextSchema>

export const ConsolePortSchema = Schema.Struct({
  cable: Schema.optionalKey(NestedCableSchema),
  connected_endpoint: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: '\nReturn the appropriate serializer for the type of connected object.\n',
      readOnly: true,
    }),
  ),
  connected_endpoint_type: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  connection_status: Schema.optionalKey(
    Schema.Struct({
      label: Schema.Literals(['Not Connected', 'Connected']),
      value: Schema.NullOr(Schema.Literals([false, true])),
    }).annotate({ readOnly: true }),
  ),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ),
  ),
  device: NestedDeviceSchema,
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ),
  tags: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
    ),
  ),
  type: Schema.optionalKey(
    Schema.Struct({
      label: Schema.Literals([
        'DE-9',
        'DB-25',
        'RJ-11',
        'RJ-12',
        'RJ-45',
        'USB Type A',
        'USB Type B',
        'USB Type C',
        'USB Mini A',
        'USB Mini B',
        'USB Micro A',
        'USB Micro B',
        'Other',
      ]),
      value: Schema.Literals([
        'de-9',
        'db-25',
        'rj-11',
        'rj-12',
        'rj-45',
        'usb-a',
        'usb-b',
        'usb-c',
        'usb-mini-a',
        'usb-mini-b',
        'usb-micro-a',
        'usb-micro-b',
        'other',
      ]),
    }),
  ),
})

export type ConsolePort = Schema.Schema.Type<typeof ConsolePortSchema>

export const NestedManufacturerSchema = Schema.Struct({
  devicetype_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ),
  slug: Schema.String.check(
    Schema.isPattern(/^[-a-zA-Z0-9_]+$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
})

export type NestedManufacturer = Schema.Schema.Type<typeof NestedManufacturerSchema>

export const NestedDeviceTypeSchema = Schema.Struct({
  device_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
  display_name: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  manufacturer: Schema.optionalKey(NestedManufacturerSchema),
  model: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ),
  slug: Schema.String.check(
    Schema.isPattern(/^[-a-zA-Z0-9_]+$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
})

export type NestedDeviceType = Schema.Schema.Type<typeof NestedDeviceTypeSchema>

export const ConsolePortTemplateSchema = Schema.Struct({
  device_type: NestedDeviceTypeSchema,
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ),
  type: Schema.optionalKey(
    Schema.Struct({
      label: Schema.Literals([
        'DE-9',
        'DB-25',
        'RJ-11',
        'RJ-12',
        'RJ-45',
        'USB Type A',
        'USB Type B',
        'USB Type C',
        'USB Mini A',
        'USB Mini B',
        'USB Micro A',
        'USB Micro B',
        'Other',
      ]),
      value: Schema.Literals([
        'de-9',
        'db-25',
        'rj-11',
        'rj-12',
        'rj-45',
        'usb-a',
        'usb-b',
        'usb-c',
        'usb-mini-a',
        'usb-mini-b',
        'usb-micro-a',
        'usb-micro-b',
        'other',
      ]),
    }),
  ),
})

export type ConsolePortTemplate = Schema.Schema.Type<typeof ConsolePortTemplateSchema>

export const ConsoleServerPortSchema = Schema.Struct({
  cable: Schema.optionalKey(NestedCableSchema),
  connected_endpoint: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: '\nReturn the appropriate serializer for the type of connected object.\n',
      readOnly: true,
    }),
  ),
  connected_endpoint_type: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  connection_status: Schema.optionalKey(
    Schema.Struct({
      label: Schema.Literals(['Not Connected', 'Connected']),
      value: Schema.NullOr(Schema.Literals([false, true])),
    }).annotate({ readOnly: true }),
  ),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ),
  ),
  device: NestedDeviceSchema,
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ),
  tags: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
    ),
  ),
  type: Schema.optionalKey(
    Schema.Struct({
      label: Schema.Literals([
        'DE-9',
        'DB-25',
        'RJ-11',
        'RJ-12',
        'RJ-45',
        'USB Type A',
        'USB Type B',
        'USB Type C',
        'USB Mini A',
        'USB Mini B',
        'USB Micro A',
        'USB Micro B',
        'Other',
      ]),
      value: Schema.Literals([
        'de-9',
        'db-25',
        'rj-11',
        'rj-12',
        'rj-45',
        'usb-a',
        'usb-b',
        'usb-c',
        'usb-mini-a',
        'usb-mini-b',
        'usb-micro-a',
        'usb-micro-b',
        'other',
      ]),
    }),
  ),
})

export type ConsoleServerPort = Schema.Schema.Type<typeof ConsoleServerPortSchema>

export const ConsoleServerPortTemplateSchema = Schema.Struct({
  device_type: NestedDeviceTypeSchema,
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ),
  type: Schema.optionalKey(
    Schema.Struct({
      label: Schema.Literals([
        'DE-9',
        'DB-25',
        'RJ-11',
        'RJ-12',
        'RJ-45',
        'USB Type A',
        'USB Type B',
        'USB Type C',
        'USB Mini A',
        'USB Mini B',
        'USB Micro A',
        'USB Micro B',
        'Other',
      ]),
      value: Schema.Literals([
        'de-9',
        'db-25',
        'rj-11',
        'rj-12',
        'rj-45',
        'usb-a',
        'usb-b',
        'usb-c',
        'usb-mini-a',
        'usb-mini-b',
        'usb-micro-a',
        'usb-micro-b',
        'other',
      ]),
    }),
  ),
})

export type ConsoleServerPortTemplate = Schema.Schema.Type<typeof ConsoleServerPortTemplateSchema>

export const NestedIPAddressSchema = Schema.Struct({
  address: Schema.String.annotate({ description: 'IPv4 or IPv6 address (with mask)' }),
  family: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
})

export type NestedIPAddress = Schema.Schema.Type<typeof NestedIPAddressSchema>

export const NestedRackSchema = Schema.Struct({
  device_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
  display_name: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
})

export type NestedRack = Schema.Schema.Type<typeof NestedRackSchema>

export const NestedVirtualChassisSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  master: NestedDeviceSchema,
  member_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
})

export type NestedVirtualChassis = Schema.Schema.Type<typeof NestedVirtualChassisSchema>

export const DeviceSchema = Schema.Struct({
  asset_tag: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    ).annotate({ description: 'A unique tag used to identify this device' }),
  ),
  cluster: Schema.optionalKey(NestedClusterSchema),
  comments: Schema.optionalKey(Schema.String),
  created: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  custom_fields: Schema.Struct({}).pipe(Schema.withDecodingDefault(Effect.succeed({}))),
  device_role: NestedDeviceRoleSchema,
  device_type: NestedDeviceTypeSchema,
  display_name: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  face: Schema.optionalKey(
    Schema.Struct({
      label: Schema.Literals(['Front', 'Rear']),
      value: Schema.Literals(['front', 'rear']),
    }),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  last_updated: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  local_context_data: Schema.optionalKey(Schema.NullOr(Schema.String)),
  name: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 64, {
          expected: 'a string of at most 64 characters',
        }),
      ),
    ),
  ),
  parent_device: Schema.optionalKey(NestedDeviceSchema),
  platform: Schema.optionalKey(NestedPlatformSchema),
  position: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(32767),
      ),
    ).annotate({ description: 'The lowest-numbered unit occupied by the device' }),
  ),
  primary_ip: Schema.optionalKey(NestedIPAddressSchema),
  primary_ip4: Schema.optionalKey(NestedIPAddressSchema),
  primary_ip6: Schema.optionalKey(NestedIPAddressSchema),
  rack: Schema.optionalKey(NestedRackSchema),
  serial: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ),
  ),
  site: NestedSiteSchema,
  status: Schema.optionalKey(
    Schema.Struct({
      label: Schema.Literals([
        'Offline',
        'Active',
        'Planned',
        'Staged',
        'Failed',
        'Inventory',
        'Decommissioning',
      ]),
      value: Schema.Literals([
        'offline',
        'active',
        'planned',
        'staged',
        'failed',
        'inventory',
        'decommissioning',
      ]),
    }),
  ),
  tags: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
    ),
  ),
  tenant: Schema.optionalKey(NestedTenantSchema),
  vc_position: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(255),
      ),
    ),
  ),
  vc_priority: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(255),
      ),
    ),
  ),
  virtual_chassis: Schema.optionalKey(NestedVirtualChassisSchema),
})

export type Device = Schema.Schema.Type<typeof DeviceSchema>

export const DeviceBaySchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ),
  ),
  device: NestedDeviceSchema,
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  installed_device: Schema.optionalKey(NestedDeviceSchema),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ),
  tags: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
    ),
  ),
})

export type DeviceBay = Schema.Schema.Type<typeof DeviceBaySchema>

export const DeviceBayTemplateSchema = Schema.Struct({
  device_type: NestedDeviceTypeSchema,
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ),
})

export type DeviceBayTemplate = Schema.Schema.Type<typeof DeviceBayTemplateSchema>

export const NestedVLANSchema = Schema.Struct({
  display_name: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
  vid: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(4094),
  ),
})

export type NestedVLAN = Schema.Schema.Type<typeof NestedVLANSchema>

export const DeviceInterfaceSchema = Schema.Struct({
  cable: Schema.optionalKey(NestedCableSchema),
  connected_endpoint: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: '\nReturn the appropriate serializer for the type of connected object.\n',
      readOnly: true,
    }),
  ),
  connected_endpoint_type: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  connection_status: Schema.optionalKey(
    Schema.Struct({
      label: Schema.Literals(['Not Connected', 'Connected']),
      value: Schema.NullOr(Schema.Literals([false, true])),
    }).annotate({ readOnly: true }),
  ),
  count_ipaddresses: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ),
  ),
  device: NestedDeviceSchema,
  enabled: Schema.optionalKey(Schema.Boolean),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  lag: Schema.optionalKey(NestedInterfaceSchema),
  mac_address: Schema.optionalKey(Schema.NullOr(Schema.String)),
  mgmt_only: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'This interface is used only for out-of-band management',
    }),
  ),
  mode: Schema.optionalKey(
    Schema.Struct({
      label: Schema.Literals(['Access', 'Tagged', 'Tagged (All)']),
      value: Schema.Literals(['access', 'tagged', 'tagged-all']),
    }),
  ),
  mtu: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(65536),
      ),
    ),
  ),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
  tagged_vlans: Schema.optionalKey(Schema.Array(NestedVLANSchema).check(Schema.isUnique())),
  tags: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
    ),
  ),
  type: Schema.Struct({
    label: Schema.Literals([
      'Virtual',
      'Link Aggregation Group (LAG)',
      '100BASE-TX (10/100ME)',
      '1000BASE-T (1GE)',
      '2.5GBASE-T (2.5GE)',
      '5GBASE-T (5GE)',
      '10GBASE-T (10GE)',
      '10GBASE-CX4 (10GE)',
      'GBIC (1GE)',
      'SFP (1GE)',
      'SFP+ (10GE)',
      'XFP (10GE)',
      'XENPAK (10GE)',
      'X2 (10GE)',
      'SFP28 (25GE)',
      'QSFP+ (40GE)',
      'QSFP28 (50GE)',
      'CFP (100GE)',
      'CFP2 (100GE)',
      'CFP2 (200GE)',
      'CFP4 (100GE)',
      'Cisco CPAK (100GE)',
      'QSFP28 (100GE)',
      'QSFP56 (200GE)',
      'QSFP-DD (400GE)',
      'OSFP (400GE)',
      'IEEE 802.11a',
      'IEEE 802.11b/g',
      'IEEE 802.11n',
      'IEEE 802.11ac',
      'IEEE 802.11ad',
      'IEEE 802.11ax',
      'GSM',
      'CDMA',
      'LTE',
      'OC-3/STM-1',
      'OC-12/STM-4',
      'OC-48/STM-16',
      'OC-192/STM-64',
      'OC-768/STM-256',
      'OC-1920/STM-640',
      'OC-3840/STM-1234',
      'SFP (1GFC)',
      'SFP (2GFC)',
      'SFP (4GFC)',
      'SFP+ (8GFC)',
      'SFP+ (16GFC)',
      'SFP28 (32GFC)',
      'QSFP28 (128GFC)',
      'SDR (2 Gbps)',
      'DDR (4 Gbps)',
      'QDR (8 Gbps)',
      'FDR10 (10 Gbps)',
      'FDR (13.5 Gbps)',
      'EDR (25 Gbps)',
      'HDR (50 Gbps)',
      'NDR (100 Gbps)',
      'XDR (250 Gbps)',
      'T1 (1.544 Mbps)',
      'E1 (2.048 Mbps)',
      'T3 (45 Mbps)',
      'E3 (34 Mbps)',
      'Cisco StackWise',
      'Cisco StackWise Plus',
      'Cisco FlexStack',
      'Cisco FlexStack Plus',
      'Juniper VCP',
      'Extreme SummitStack',
      'Extreme SummitStack-128',
      'Extreme SummitStack-256',
      'Extreme SummitStack-512',
      'Other',
    ]),
    value: Schema.Literals([
      'virtual',
      'lag',
      '100base-tx',
      '1000base-t',
      '2.5gbase-t',
      '5gbase-t',
      '10gbase-t',
      '10gbase-cx4',
      '1000base-x-gbic',
      '1000base-x-sfp',
      '10gbase-x-sfpp',
      '10gbase-x-xfp',
      '10gbase-x-xenpak',
      '10gbase-x-x2',
      '25gbase-x-sfp28',
      '40gbase-x-qsfpp',
      '50gbase-x-sfp28',
      '100gbase-x-cfp',
      '100gbase-x-cfp2',
      '200gbase-x-cfp2',
      '100gbase-x-cfp4',
      '100gbase-x-cpak',
      '100gbase-x-qsfp28',
      '200gbase-x-qsfp56',
      '400gbase-x-qsfpdd',
      '400gbase-x-osfp',
      'ieee802.11a',
      'ieee802.11g',
      'ieee802.11n',
      'ieee802.11ac',
      'ieee802.11ad',
      'ieee802.11ax',
      'gsm',
      'cdma',
      'lte',
      'sonet-oc3',
      'sonet-oc12',
      'sonet-oc48',
      'sonet-oc192',
      'sonet-oc768',
      'sonet-oc1920',
      'sonet-oc3840',
      '1gfc-sfp',
      '2gfc-sfp',
      '4gfc-sfp',
      '8gfc-sfpp',
      '16gfc-sfpp',
      '32gfc-sfp28',
      '128gfc-sfp28',
      'infiniband-sdr',
      'infiniband-ddr',
      'infiniband-qdr',
      'infiniband-fdr10',
      'infiniband-fdr',
      'infiniband-edr',
      'infiniband-hdr',
      'infiniband-ndr',
      'infiniband-xdr',
      't1',
      'e1',
      't3',
      'e3',
      'cisco-stackwise',
      'cisco-stackwise-plus',
      'cisco-flexstack',
      'cisco-flexstack-plus',
      'juniper-vcp',
      'extreme-summitstack',
      'extreme-summitstack-128',
      'extreme-summitstack-256',
      'extreme-summitstack-512',
      'other',
    ]),
  }),
  untagged_vlan: Schema.optionalKey(NestedVLANSchema),
})

export type DeviceInterface = Schema.Schema.Type<typeof DeviceInterfaceSchema>

export const DeviceNAPALMSchema = Schema.Struct({
  method: Schema.Record(Schema.String, Schema.String),
})

export type DeviceNAPALM = Schema.Schema.Type<typeof DeviceNAPALMSchema>

export const DeviceRoleSchema = Schema.Struct({
  color: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[0-9a-f]{6}$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 6, {
        expected: 'a string of at most 6 characters',
      }),
    ),
  ),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ),
  ),
  device_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ),
  slug: Schema.String.check(
    Schema.isPattern(/^[-a-zA-Z0-9_]+$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ),
  virtualmachine_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
  vm_role: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Virtual machines may be assigned to this role' }),
  ),
})

export type DeviceRole = Schema.Schema.Type<typeof DeviceRoleSchema>

export const DeviceTypeSchema = Schema.Struct({
  comments: Schema.optionalKey(Schema.String),
  created: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  custom_fields: Schema.Struct({}).pipe(Schema.withDecodingDefault(Effect.succeed({}))),
  device_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
  display_name: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  front_image: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  is_full_depth: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Device consumes both front and rear rack faces' }),
  ),
  last_updated: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  manufacturer: NestedManufacturerSchema,
  model: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ),
  part_number: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ).annotate({ description: 'Discrete part number (optional)' }),
  ),
  rear_image: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
  slug: Schema.String.check(
    Schema.isPattern(/^[-a-zA-Z0-9_]+$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ),
  subdevice_role: Schema.optionalKey(
    Schema.Struct({
      label: Schema.Literals(['Parent', 'Child']),
      value: Schema.Literals(['parent', 'child']),
    }),
  ),
  tags: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
    ),
  ),
  u_height: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(32767),
    ),
  ),
})

export type DeviceType = Schema.Schema.Type<typeof DeviceTypeSchema>

export const DeviceWithConfigContextSchema = Schema.Struct({
  asset_tag: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    ).annotate({ description: 'A unique tag used to identify this device' }),
  ),
  cluster: Schema.optionalKey(NestedClusterSchema),
  comments: Schema.optionalKey(Schema.String),
  config_context: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({ readOnly: true }),
  ),
  created: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  custom_fields: Schema.Struct({}).pipe(Schema.withDecodingDefault(Effect.succeed({}))),
  device_role: NestedDeviceRoleSchema,
  device_type: NestedDeviceTypeSchema,
  display_name: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  face: Schema.optionalKey(
    Schema.Struct({
      label: Schema.Literals(['Front', 'Rear']),
      value: Schema.Literals(['front', 'rear']),
    }),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  last_updated: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  local_context_data: Schema.optionalKey(Schema.NullOr(Schema.String)),
  name: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 64, {
          expected: 'a string of at most 64 characters',
        }),
      ),
    ),
  ),
  parent_device: Schema.optionalKey(NestedDeviceSchema),
  platform: Schema.optionalKey(NestedPlatformSchema),
  position: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(32767),
      ),
    ).annotate({ description: 'The lowest-numbered unit occupied by the device' }),
  ),
  primary_ip: Schema.optionalKey(NestedIPAddressSchema),
  primary_ip4: Schema.optionalKey(NestedIPAddressSchema),
  primary_ip6: Schema.optionalKey(NestedIPAddressSchema),
  rack: Schema.optionalKey(NestedRackSchema),
  serial: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ),
  ),
  site: NestedSiteSchema,
  status: Schema.optionalKey(
    Schema.Struct({
      label: Schema.Literals([
        'Offline',
        'Active',
        'Planned',
        'Staged',
        'Failed',
        'Inventory',
        'Decommissioning',
      ]),
      value: Schema.Literals([
        'offline',
        'active',
        'planned',
        'staged',
        'failed',
        'inventory',
        'decommissioning',
      ]),
    }),
  ),
  tags: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
    ),
  ),
  tenant: Schema.optionalKey(NestedTenantSchema),
  vc_position: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(255),
      ),
    ),
  ),
  vc_priority: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(255),
      ),
    ),
  ),
  virtual_chassis: Schema.optionalKey(NestedVirtualChassisSchema),
})

export type DeviceWithConfigContext = Schema.Schema.Type<typeof DeviceWithConfigContextSchema>

export const ExportTemplateSchema = Schema.Struct({
  content_type: Schema.String,
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ),
  ),
  file_extension: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 15, {
        expected: 'a string of at most 15 characters',
      }),
    ).annotate({ description: 'Extension to append to the rendered filename' }),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  mime_type: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ).annotate({ description: 'Defaults to <code>text/plain</code>' }),
  ),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ),
  template_code: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({
    description:
      'The list of objects being exported is passed as a context variable named <code>queryset</code>.',
  }),
  template_language: Schema.Struct({
    label: Schema.Literals(['Django', 'Jinja2']),
    value: Schema.Literals(['django', 'jinja2']),
  }).pipe(Schema.withDecodingDefault(Effect.succeed({ label: 'Jinja2', value: 'jinja2' }))),
})

export type ExportTemplate = Schema.Schema.Type<typeof ExportTemplateSchema>

export const FrontPortRearPortSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
})

export type FrontPortRearPort = Schema.Schema.Type<typeof FrontPortRearPortSchema>

export const FrontPortSchema = Schema.Struct({
  cable: Schema.optionalKey(NestedCableSchema),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ),
  ),
  device: NestedDeviceSchema,
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
  rear_port: FrontPortRearPortSchema,
  rear_port_position: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(64),
  ).pipe(Schema.withDecodingDefault(Effect.succeed(1))),
  tags: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
    ),
  ),
  type: Schema.Struct({
    label: Schema.Literals([
      '8P8C',
      '110 Punch',
      'BNC',
      'MRJ21',
      'FC',
      'LC',
      'LC/APC',
      'LSH',
      'LSH/APC',
      'MPO',
      'MTRJ',
      'SC',
      'SC/APC',
      'ST',
    ]),
    value: Schema.Literals([
      '8p8c',
      '110-punch',
      'bnc',
      'mrj21',
      'fc',
      'lc',
      'lc-apc',
      'lsh',
      'lsh-apc',
      'mpo',
      'mtrj',
      'sc',
      'sc-apc',
      'st',
    ]),
  }),
})

export type FrontPort = Schema.Schema.Type<typeof FrontPortSchema>

export const NestedRearPortTemplateSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
})

export type NestedRearPortTemplate = Schema.Schema.Type<typeof NestedRearPortTemplateSchema>

export const FrontPortTemplateSchema = Schema.Struct({
  device_type: NestedDeviceTypeSchema,
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
  rear_port: NestedRearPortTemplateSchema,
  rear_port_position: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(64),
  ).pipe(Schema.withDecodingDefault(Effect.succeed(1))),
  type: Schema.Struct({
    label: Schema.Literals([
      '8P8C',
      '110 Punch',
      'BNC',
      'MRJ21',
      'FC',
      'LC',
      'LC/APC',
      'LSH',
      'LSH/APC',
      'MPO',
      'MTRJ',
      'SC',
      'SC/APC',
      'ST',
    ]),
    value: Schema.Literals([
      '8p8c',
      '110-punch',
      'bnc',
      'mrj21',
      'fc',
      'lc',
      'lc-apc',
      'lsh',
      'lsh-apc',
      'mpo',
      'mtrj',
      'sc',
      'sc-apc',
      'st',
    ]),
  }),
})

export type FrontPortTemplate = Schema.Schema.Type<typeof FrontPortTemplateSchema>

export const GraphSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  link: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ),
  ),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ),
  source: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 500, {
      expected: 'a string of at most 500 characters',
    }),
  ),
  template_language: Schema.optionalKey(Schema.Literals(['django', 'jinja2'])),
  type: Schema.String,
  weight: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(32767),
    ),
  ),
})

export type Graph = Schema.Schema.Type<typeof GraphSchema>

export const NestedVirtualMachineSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
})

export type NestedVirtualMachine = Schema.Schema.Type<typeof NestedVirtualMachineSchema>

export const IPAddressInterfaceSchema = Schema.Struct({
  device: Schema.optionalKey(NestedDeviceSchema),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
  url: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  virtual_machine: Schema.optionalKey(NestedVirtualMachineSchema),
})

export type IPAddressInterface = Schema.Schema.Type<typeof IPAddressInterfaceSchema>

export const IPAddressSchema = Schema.Struct({
  address: Schema.String.annotate({ description: 'IPv4 or IPv6 address (with mask)' }),
  created: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  custom_fields: Schema.Struct({}).pipe(Schema.withDecodingDefault(Effect.succeed({}))),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ),
  ),
  dns_name: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[0-9A-Za-z._-]+$/),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: 'Hostname or FQDN (not case-sensitive)' }),
  ),
  family: Schema.optionalKey(
    Schema.Struct({
      label: Schema.Literals(['IPv4', 'IPv6']),
      value: Schema.Literals([4, 6]),
    }).annotate({ readOnly: true }),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  interface: Schema.optionalKey(IPAddressInterfaceSchema),
  last_updated: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  nat_inside: Schema.optionalKey(NestedIPAddressSchema),
  nat_outside: Schema.optionalKey(NestedIPAddressSchema),
  role: Schema.optionalKey(
    Schema.Struct({
      label: Schema.Literals([
        'Loopback',
        'Secondary',
        'Anycast',
        'VIP',
        'VRRP',
        'HSRP',
        'GLBP',
        'CARP',
      ]),
      value: Schema.Literals([
        'loopback',
        'secondary',
        'anycast',
        'vip',
        'vrrp',
        'hsrp',
        'glbp',
        'carp',
      ]),
    }),
  ),
  status: Schema.optionalKey(
    Schema.Struct({
      label: Schema.Literals(['Active', 'Reserved', 'Deprecated', 'DHCP']),
      value: Schema.Literals(['active', 'reserved', 'deprecated', 'dhcp']),
    }),
  ),
  tags: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
    ),
  ),
  tenant: Schema.optionalKey(NestedTenantSchema),
  vrf: Schema.optionalKey(NestedVRFSchema),
})

export type IPAddress = Schema.Schema.Type<typeof IPAddressSchema>

export const ImageAttachmentSchema = Schema.Struct({
  content_type: Schema.String,
  created: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  image: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
  image_height: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(32767),
  ),
  image_width: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(32767),
  ),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ),
  ),
  object_id: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(2147483647),
  ),
  parent: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({ readOnly: true }),
  ),
})

export type ImageAttachment = Schema.Schema.Type<typeof ImageAttachmentSchema>

export const InterfaceConnectionSchema = Schema.Struct({
  connection_status: Schema.optionalKey(
    Schema.Struct({
      label: Schema.Literals(['Not Connected', 'Connected']),
      value: Schema.NullOr(Schema.Literals([false, true])),
    }),
  ),
  interface_a: Schema.optionalKey(NestedInterfaceSchema),
  interface_b: NestedInterfaceSchema,
})

export type InterfaceConnection = Schema.Schema.Type<typeof InterfaceConnectionSchema>

export const InterfaceTemplateSchema = Schema.Struct({
  device_type: NestedDeviceTypeSchema,
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  mgmt_only: Schema.optionalKey(Schema.Boolean),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
  type: Schema.Struct({
    label: Schema.Literals([
      'Virtual',
      'Link Aggregation Group (LAG)',
      '100BASE-TX (10/100ME)',
      '1000BASE-T (1GE)',
      '2.5GBASE-T (2.5GE)',
      '5GBASE-T (5GE)',
      '10GBASE-T (10GE)',
      '10GBASE-CX4 (10GE)',
      'GBIC (1GE)',
      'SFP (1GE)',
      'SFP+ (10GE)',
      'XFP (10GE)',
      'XENPAK (10GE)',
      'X2 (10GE)',
      'SFP28 (25GE)',
      'QSFP+ (40GE)',
      'QSFP28 (50GE)',
      'CFP (100GE)',
      'CFP2 (100GE)',
      'CFP2 (200GE)',
      'CFP4 (100GE)',
      'Cisco CPAK (100GE)',
      'QSFP28 (100GE)',
      'QSFP56 (200GE)',
      'QSFP-DD (400GE)',
      'OSFP (400GE)',
      'IEEE 802.11a',
      'IEEE 802.11b/g',
      'IEEE 802.11n',
      'IEEE 802.11ac',
      'IEEE 802.11ad',
      'IEEE 802.11ax',
      'GSM',
      'CDMA',
      'LTE',
      'OC-3/STM-1',
      'OC-12/STM-4',
      'OC-48/STM-16',
      'OC-192/STM-64',
      'OC-768/STM-256',
      'OC-1920/STM-640',
      'OC-3840/STM-1234',
      'SFP (1GFC)',
      'SFP (2GFC)',
      'SFP (4GFC)',
      'SFP+ (8GFC)',
      'SFP+ (16GFC)',
      'SFP28 (32GFC)',
      'QSFP28 (128GFC)',
      'SDR (2 Gbps)',
      'DDR (4 Gbps)',
      'QDR (8 Gbps)',
      'FDR10 (10 Gbps)',
      'FDR (13.5 Gbps)',
      'EDR (25 Gbps)',
      'HDR (50 Gbps)',
      'NDR (100 Gbps)',
      'XDR (250 Gbps)',
      'T1 (1.544 Mbps)',
      'E1 (2.048 Mbps)',
      'T3 (45 Mbps)',
      'E3 (34 Mbps)',
      'Cisco StackWise',
      'Cisco StackWise Plus',
      'Cisco FlexStack',
      'Cisco FlexStack Plus',
      'Juniper VCP',
      'Extreme SummitStack',
      'Extreme SummitStack-128',
      'Extreme SummitStack-256',
      'Extreme SummitStack-512',
      'Other',
    ]),
    value: Schema.Literals([
      'virtual',
      'lag',
      '100base-tx',
      '1000base-t',
      '2.5gbase-t',
      '5gbase-t',
      '10gbase-t',
      '10gbase-cx4',
      '1000base-x-gbic',
      '1000base-x-sfp',
      '10gbase-x-sfpp',
      '10gbase-x-xfp',
      '10gbase-x-xenpak',
      '10gbase-x-x2',
      '25gbase-x-sfp28',
      '40gbase-x-qsfpp',
      '50gbase-x-sfp28',
      '100gbase-x-cfp',
      '100gbase-x-cfp2',
      '200gbase-x-cfp2',
      '100gbase-x-cfp4',
      '100gbase-x-cpak',
      '100gbase-x-qsfp28',
      '200gbase-x-qsfp56',
      '400gbase-x-qsfpdd',
      '400gbase-x-osfp',
      'ieee802.11a',
      'ieee802.11g',
      'ieee802.11n',
      'ieee802.11ac',
      'ieee802.11ad',
      'ieee802.11ax',
      'gsm',
      'cdma',
      'lte',
      'sonet-oc3',
      'sonet-oc12',
      'sonet-oc48',
      'sonet-oc192',
      'sonet-oc768',
      'sonet-oc1920',
      'sonet-oc3840',
      '1gfc-sfp',
      '2gfc-sfp',
      '4gfc-sfp',
      '8gfc-sfpp',
      '16gfc-sfpp',
      '32gfc-sfp28',
      '128gfc-sfp28',
      'infiniband-sdr',
      'infiniband-ddr',
      'infiniband-qdr',
      'infiniband-fdr10',
      'infiniband-fdr',
      'infiniband-edr',
      'infiniband-hdr',
      'infiniband-ndr',
      'infiniband-xdr',
      't1',
      'e1',
      't3',
      'e3',
      'cisco-stackwise',
      'cisco-stackwise-plus',
      'cisco-flexstack',
      'cisco-flexstack-plus',
      'juniper-vcp',
      'extreme-summitstack',
      'extreme-summitstack-128',
      'extreme-summitstack-256',
      'extreme-summitstack-512',
      'other',
    ]),
  }),
})

export type InterfaceTemplate = Schema.Schema.Type<typeof InterfaceTemplateSchema>

export const InventoryItemSchema = Schema.Struct({
  asset_tag: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    ).annotate({ description: 'A unique tag used to identify this item' }),
  ),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ),
  ),
  device: NestedDeviceSchema,
  discovered: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'This item was automatically discovered' }),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  manufacturer: Schema.optionalKey(NestedManufacturerSchema),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ),
  parent: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  part_id: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ).annotate({ description: 'Manufacturer-assigned part identifier' }),
  ),
  serial: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ),
  ),
  tags: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
    ),
  ),
})

export type InventoryItem = Schema.Schema.Type<typeof InventoryItemSchema>

export const ManufacturerSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ),
  ),
  devicetype_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  inventoryitem_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ),
  platform_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
  slug: Schema.String.check(
    Schema.isPattern(/^[-a-zA-Z0-9_]+$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ),
})

export type Manufacturer = Schema.Schema.Type<typeof ManufacturerSchema>

export const NestedPowerPanelSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ),
  powerfeed_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
})

export type NestedPowerPanel = Schema.Schema.Type<typeof NestedPowerPanelSchema>

export const NestedPowerPortSchema = Schema.Struct({
  cable: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  connection_status: Schema.optionalKey(
    Schema.Struct({
      label: Schema.Literals(['Not Connected', 'Connected']),
      value: Schema.NullOr(Schema.Literals([false, true])),
    }).annotate({ readOnly: true }),
  ),
  device: Schema.optionalKey(NestedDeviceSchema),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
})

export type NestedPowerPort = Schema.Schema.Type<typeof NestedPowerPortSchema>

export const NestedPowerPortTemplateSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
})

export type NestedPowerPortTemplate = Schema.Schema.Type<typeof NestedPowerPortTemplateSchema>

export const NestedRackGroupSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ),
  rack_count: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  slug: Schema.String.check(
    Schema.isPattern(/^[-a-zA-Z0-9_]+$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
})

export type NestedRackGroup = Schema.Schema.Type<typeof NestedRackGroupSchema>

export const NestedRackRoleSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ),
  rack_count: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  slug: Schema.String.check(
    Schema.isPattern(/^[-a-zA-Z0-9_]+$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
})

export type NestedRackRole = Schema.Schema.Type<typeof NestedRackRoleSchema>

export const NestedRoleSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ),
  prefix_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
  slug: Schema.String.check(
    Schema.isPattern(/^[-a-zA-Z0-9_]+$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
  vlan_count: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
})

export type NestedRole = Schema.Schema.Type<typeof NestedRoleSchema>

export const NestedSecretRoleSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ),
  secret_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
  slug: Schema.String.check(
    Schema.isPattern(/^[-a-zA-Z0-9_]+$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
})

export type NestedSecretRole = Schema.Schema.Type<typeof NestedSecretRoleSchema>

export const NestedUserSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  username: Schema.String.check(
    Schema.isPattern(/^[\w.@+-]+$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 150, {
      expected: 'a string of at most 150 characters',
    }),
  ).annotate({
    description: 'Required. 150 characters or fewer. Letters, digits and @/./+/-/_ only.',
  }),
})

export type NestedUser = Schema.Schema.Type<typeof NestedUserSchema>

export const NestedVLANGroupSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ),
  slug: Schema.String.check(
    Schema.isPattern(/^[-a-zA-Z0-9_]+$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
  vlan_count: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
})

export type NestedVLANGroup = Schema.Schema.Type<typeof NestedVLANGroupSchema>

export const ObjectChangeSchema = Schema.Struct({
  action: Schema.optionalKey(
    Schema.Struct({
      label: Schema.Literals(['Created', 'Updated', 'Deleted']),
      value: Schema.Literals(['create', 'update', 'delete']),
    }).annotate({ readOnly: true }),
  ),
  changed_object: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: '\nSerialize a nested representation of the changed object.\n',
      readOnly: true,
    }),
  ),
  changed_object_id: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(2147483647),
  ),
  changed_object_type: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  object_data: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  request_id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  time: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  user: Schema.optionalKey(NestedUserSchema),
  user_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ readOnly: true }),
  ),
})

export type ObjectChange = Schema.Schema.Type<typeof ObjectChangeSchema>

export const PlatformSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ),
  ),
  device_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  manufacturer: Schema.optionalKey(NestedManufacturerSchema),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ),
  napalm_args: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Additional arguments to pass when initiating the NAPALM driver (JSON format)',
    }),
  ),
  napalm_driver: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ).annotate({
      description: 'The name of the NAPALM driver to use when interacting with devices',
    }),
  ),
  slug: Schema.String.check(
    Schema.isPattern(/^[-a-zA-Z0-9_]+$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ),
  virtualmachine_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
})

export type Platform = Schema.Schema.Type<typeof PlatformSchema>

export const PowerFeedSchema = Schema.Struct({
  amperage: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(32767),
    ),
  ),
  comments: Schema.optionalKey(Schema.String),
  created: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  custom_fields: Schema.Struct({}).pipe(Schema.withDecodingDefault(Effect.succeed({}))),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  last_updated: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  max_utilization: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(100),
    ).annotate({ description: 'Maximum permissible draw (percentage)' }),
  ),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ),
  phase: Schema.Struct({
    label: Schema.Literals(['Single phase', 'Three-phase']),
    value: Schema.Literals(['single-phase', 'three-phase']),
  }).pipe(
    Schema.withDecodingDefault(Effect.succeed({ label: 'Single phase', value: 'single-phase' })),
  ),
  power_panel: NestedPowerPanelSchema,
  rack: Schema.optionalKey(NestedRackSchema),
  status: Schema.Struct({
    label: Schema.Literals(['Offline', 'Active', 'Planned', 'Failed']),
    value: Schema.Literals(['offline', 'active', 'planned', 'failed']),
  }).pipe(Schema.withDecodingDefault(Effect.succeed({ label: 'Active', value: 'active' }))),
  supply: Schema.Struct({
    label: Schema.Literals(['AC', 'DC']),
    value: Schema.Literals(['ac', 'dc']),
  }).pipe(Schema.withDecodingDefault(Effect.succeed({ label: 'AC', value: 'ac' }))),
  tags: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
    ),
  ),
  type: Schema.Struct({
    label: Schema.Literals(['Primary', 'Redundant']),
    value: Schema.Literals(['primary', 'redundant']),
  }).pipe(Schema.withDecodingDefault(Effect.succeed({ label: 'Primary', value: 'primary' }))),
  voltage: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(-32768),
      Schema.isLessThanOrEqualTo(32767),
    ),
  ),
})

export type PowerFeed = Schema.Schema.Type<typeof PowerFeedSchema>

export const PowerOutletSchema = Schema.Struct({
  cable: Schema.optionalKey(NestedCableSchema),
  connected_endpoint: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: '\nReturn the appropriate serializer for the type of connected object.\n',
      readOnly: true,
    }),
  ),
  connected_endpoint_type: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  connection_status: Schema.optionalKey(
    Schema.Struct({
      label: Schema.Literals(['Not Connected', 'Connected']),
      value: Schema.NullOr(Schema.Literals([false, true])),
    }).annotate({ readOnly: true }),
  ),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ),
  ),
  device: NestedDeviceSchema,
  feed_leg: Schema.optionalKey(
    Schema.Struct({
      label: Schema.Literals(['A', 'B', 'C']),
      value: Schema.Literals(['A', 'B', 'C']),
    }),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ),
  power_port: Schema.optionalKey(NestedPowerPortSchema),
  tags: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
    ),
  ),
  type: Schema.optionalKey(
    Schema.Struct({
      label: Schema.Literals([
        'C5',
        'C7',
        'C13',
        'C15',
        'C19',
        'P+N+E 4H',
        'P+N+E 6H',
        'P+N+E 9H',
        '2P+E 4H',
        '2P+E 6H',
        '2P+E 9H',
        '3P+E 4H',
        '3P+E 6H',
        '3P+E 9H',
        '3P+N+E 4H',
        '3P+N+E 6H',
        '3P+N+E 9H',
        'NEMA 1-15R',
        'NEMA 5-15R',
        'NEMA 5-20R',
        'NEMA 5-30R',
        'NEMA 5-50R',
        'NEMA 6-15R',
        'NEMA 6-20R',
        'NEMA 6-30R',
        'NEMA 6-50R',
        'NEMA 10-30R',
        'NEMA 10-50R',
        'NEMA 14-20R',
        'NEMA 14-30R',
        'NEMA 14-50R',
        'NEMA 14-60R',
        'NEMA L1-15R',
        'NEMA L5-15R',
        'NEMA L5-20R',
        'NEMA L5-30R',
        'NEMA L5-50R',
        'NEMA L6-15R',
        'NEMA L6-20R',
        'NEMA L6-30R',
        'NEMA L6-50R',
        'NEMA L10-30R',
        'NEMA L14-20R',
        'NEMA L14-30R',
        'NEMA L14-50R',
        'NEMA L14-60R',
        'NEMA L21-20R',
        'NEMA L21-30R',
        'CS6360C',
        'CS6364C',
        'CS8164C',
        'CS8264C',
        'CS8364C',
        'CS8464C',
        'ITA Type E (CEE7/5)',
        'ITA Type F (CEE7/3)',
        'ITA Type G (BS 1363)',
        'ITA Type H',
        'ITA Type I',
        'ITA Type J',
        'ITA Type K',
        'ITA Type L (CEI 23-50)',
        'ITA Type M (BS 546)',
        'ITA Type N',
        'ITA Type O',
        'HDOT Cx',
      ]),
      value: Schema.Literals([
        'iec-60320-c5',
        'iec-60320-c7',
        'iec-60320-c13',
        'iec-60320-c15',
        'iec-60320-c19',
        'iec-60309-p-n-e-4h',
        'iec-60309-p-n-e-6h',
        'iec-60309-p-n-e-9h',
        'iec-60309-2p-e-4h',
        'iec-60309-2p-e-6h',
        'iec-60309-2p-e-9h',
        'iec-60309-3p-e-4h',
        'iec-60309-3p-e-6h',
        'iec-60309-3p-e-9h',
        'iec-60309-3p-n-e-4h',
        'iec-60309-3p-n-e-6h',
        'iec-60309-3p-n-e-9h',
        'nema-1-15r',
        'nema-5-15r',
        'nema-5-20r',
        'nema-5-30r',
        'nema-5-50r',
        'nema-6-15r',
        'nema-6-20r',
        'nema-6-30r',
        'nema-6-50r',
        'nema-10-30r',
        'nema-10-50r',
        'nema-14-20r',
        'nema-14-30r',
        'nema-14-50r',
        'nema-14-60r',
        'nema-l1-15r',
        'nema-l5-15r',
        'nema-l5-20r',
        'nema-l5-30r',
        'nema-l5-50r',
        'nema-l6-15r',
        'nema-l6-20r',
        'nema-l6-30r',
        'nema-l6-50r',
        'nema-l10-30r',
        'nema-l14-20r',
        'nema-l14-30r',
        'nema-l14-50r',
        'nema-l14-60r',
        'nema-l21-20r',
        'nema-l21-30r',
        'CS6360C',
        'CS6364C',
        'CS8164C',
        'CS8264C',
        'CS8364C',
        'CS8464C',
        'ita-e',
        'ita-f',
        'ita-g',
        'ita-h',
        'ita-i',
        'ita-j',
        'ita-k',
        'ita-l',
        'ita-m',
        'ita-n',
        'ita-o',
        'hdot-cx',
      ]),
    }),
  ),
})

export type PowerOutlet = Schema.Schema.Type<typeof PowerOutletSchema>

export const PowerOutletTemplateSchema = Schema.Struct({
  device_type: NestedDeviceTypeSchema,
  feed_leg: Schema.optionalKey(
    Schema.Struct({
      label: Schema.Literals(['A', 'B', 'C']),
      value: Schema.Literals(['A', 'B', 'C']),
    }),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ),
  power_port: Schema.optionalKey(NestedPowerPortTemplateSchema),
  type: Schema.optionalKey(
    Schema.Struct({
      label: Schema.Literals([
        'C5',
        'C7',
        'C13',
        'C15',
        'C19',
        'P+N+E 4H',
        'P+N+E 6H',
        'P+N+E 9H',
        '2P+E 4H',
        '2P+E 6H',
        '2P+E 9H',
        '3P+E 4H',
        '3P+E 6H',
        '3P+E 9H',
        '3P+N+E 4H',
        '3P+N+E 6H',
        '3P+N+E 9H',
        'NEMA 1-15R',
        'NEMA 5-15R',
        'NEMA 5-20R',
        'NEMA 5-30R',
        'NEMA 5-50R',
        'NEMA 6-15R',
        'NEMA 6-20R',
        'NEMA 6-30R',
        'NEMA 6-50R',
        'NEMA 10-30R',
        'NEMA 10-50R',
        'NEMA 14-20R',
        'NEMA 14-30R',
        'NEMA 14-50R',
        'NEMA 14-60R',
        'NEMA L1-15R',
        'NEMA L5-15R',
        'NEMA L5-20R',
        'NEMA L5-30R',
        'NEMA L5-50R',
        'NEMA L6-15R',
        'NEMA L6-20R',
        'NEMA L6-30R',
        'NEMA L6-50R',
        'NEMA L10-30R',
        'NEMA L14-20R',
        'NEMA L14-30R',
        'NEMA L14-50R',
        'NEMA L14-60R',
        'NEMA L21-20R',
        'NEMA L21-30R',
        'CS6360C',
        'CS6364C',
        'CS8164C',
        'CS8264C',
        'CS8364C',
        'CS8464C',
        'ITA Type E (CEE7/5)',
        'ITA Type F (CEE7/3)',
        'ITA Type G (BS 1363)',
        'ITA Type H',
        'ITA Type I',
        'ITA Type J',
        'ITA Type K',
        'ITA Type L (CEI 23-50)',
        'ITA Type M (BS 546)',
        'ITA Type N',
        'ITA Type O',
        'HDOT Cx',
      ]),
      value: Schema.Literals([
        'iec-60320-c5',
        'iec-60320-c7',
        'iec-60320-c13',
        'iec-60320-c15',
        'iec-60320-c19',
        'iec-60309-p-n-e-4h',
        'iec-60309-p-n-e-6h',
        'iec-60309-p-n-e-9h',
        'iec-60309-2p-e-4h',
        'iec-60309-2p-e-6h',
        'iec-60309-2p-e-9h',
        'iec-60309-3p-e-4h',
        'iec-60309-3p-e-6h',
        'iec-60309-3p-e-9h',
        'iec-60309-3p-n-e-4h',
        'iec-60309-3p-n-e-6h',
        'iec-60309-3p-n-e-9h',
        'nema-1-15r',
        'nema-5-15r',
        'nema-5-20r',
        'nema-5-30r',
        'nema-5-50r',
        'nema-6-15r',
        'nema-6-20r',
        'nema-6-30r',
        'nema-6-50r',
        'nema-10-30r',
        'nema-10-50r',
        'nema-14-20r',
        'nema-14-30r',
        'nema-14-50r',
        'nema-14-60r',
        'nema-l1-15r',
        'nema-l5-15r',
        'nema-l5-20r',
        'nema-l5-30r',
        'nema-l5-50r',
        'nema-l6-15r',
        'nema-l6-20r',
        'nema-l6-30r',
        'nema-l6-50r',
        'nema-l10-30r',
        'nema-l14-20r',
        'nema-l14-30r',
        'nema-l14-50r',
        'nema-l14-60r',
        'nema-l21-20r',
        'nema-l21-30r',
        'CS6360C',
        'CS6364C',
        'CS8164C',
        'CS8264C',
        'CS8364C',
        'CS8464C',
        'ita-e',
        'ita-f',
        'ita-g',
        'ita-h',
        'ita-i',
        'ita-j',
        'ita-k',
        'ita-l',
        'ita-m',
        'ita-n',
        'ita-o',
        'hdot-cx',
      ]),
    }),
  ),
})

export type PowerOutletTemplate = Schema.Schema.Type<typeof PowerOutletTemplateSchema>

export const PowerPanelSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ),
  powerfeed_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
  rack_group: Schema.optionalKey(NestedRackGroupSchema),
  site: NestedSiteSchema,
})

export type PowerPanel = Schema.Schema.Type<typeof PowerPanelSchema>

export const PowerPortSchema = Schema.Struct({
  allocated_draw: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(32767),
      ),
    ).annotate({ description: 'Allocated power draw (watts)' }),
  ),
  cable: Schema.optionalKey(NestedCableSchema),
  connected_endpoint: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: '\nReturn the appropriate serializer for the type of connected object.\n',
      readOnly: true,
    }),
  ),
  connected_endpoint_type: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  connection_status: Schema.optionalKey(
    Schema.Struct({
      label: Schema.Literals(['Not Connected', 'Connected']),
      value: Schema.NullOr(Schema.Literals([false, true])),
    }).annotate({ readOnly: true }),
  ),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ),
  ),
  device: NestedDeviceSchema,
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  maximum_draw: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(32767),
      ),
    ).annotate({ description: 'Maximum power draw (watts)' }),
  ),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ),
  tags: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
    ),
  ),
  type: Schema.optionalKey(
    Schema.Struct({
      label: Schema.Literals([
        'C6',
        'C8',
        'C14',
        'C16',
        'C20',
        'P+N+E 4H',
        'P+N+E 6H',
        'P+N+E 9H',
        '2P+E 4H',
        '2P+E 6H',
        '2P+E 9H',
        '3P+E 4H',
        '3P+E 6H',
        '3P+E 9H',
        '3P+N+E 4H',
        '3P+N+E 6H',
        '3P+N+E 9H',
        'NEMA 1-15P',
        'NEMA 5-15P',
        'NEMA 5-20P',
        'NEMA 5-30P',
        'NEMA 5-50P',
        'NEMA 6-15P',
        'NEMA 6-20P',
        'NEMA 6-30P',
        'NEMA 6-50P',
        'NEMA 10-30P',
        'NEMA 10-50P',
        'NEMA 14-20P',
        'NEMA 14-30P',
        'NEMA 14-50P',
        'NEMA 14-60P',
        'NEMA L1-15P',
        'NEMA L5-15P',
        'NEMA L5-20P',
        'NEMA L5-30P',
        'NEMA L5-50P',
        'NEMA L6-15P',
        'NEMA L6-20P',
        'NEMA L6-30P',
        'NEMA L6-50P',
        'NEMA L10-30P',
        'NEMA L14-20P',
        'NEMA L14-30P',
        'NEMA L14-50P',
        'NEMA L14-60P',
        'NEMA L21-20P',
        'NEMA L21-30P',
        'CS6361C',
        'CS6365C',
        'CS8165C',
        'CS8265C',
        'CS8365C',
        'CS8465C',
        'ITA Type E (CEE 7/5)',
        'ITA Type F (CEE 7/4)',
        'ITA Type E/F (CEE 7/7)',
        'ITA Type G (BS 1363)',
        'ITA Type H',
        'ITA Type I',
        'ITA Type J',
        'ITA Type K',
        'ITA Type L (CEI 23-50)',
        'ITA Type M (BS 546)',
        'ITA Type N',
        'ITA Type O',
      ]),
      value: Schema.Literals([
        'iec-60320-c6',
        'iec-60320-c8',
        'iec-60320-c14',
        'iec-60320-c16',
        'iec-60320-c20',
        'iec-60309-p-n-e-4h',
        'iec-60309-p-n-e-6h',
        'iec-60309-p-n-e-9h',
        'iec-60309-2p-e-4h',
        'iec-60309-2p-e-6h',
        'iec-60309-2p-e-9h',
        'iec-60309-3p-e-4h',
        'iec-60309-3p-e-6h',
        'iec-60309-3p-e-9h',
        'iec-60309-3p-n-e-4h',
        'iec-60309-3p-n-e-6h',
        'iec-60309-3p-n-e-9h',
        'nema-1-15p',
        'nema-5-15p',
        'nema-5-20p',
        'nema-5-30p',
        'nema-5-50p',
        'nema-6-15p',
        'nema-6-20p',
        'nema-6-30p',
        'nema-6-50p',
        'nema-10-30p',
        'nema-10-50p',
        'nema-14-20p',
        'nema-14-30p',
        'nema-14-50p',
        'nema-14-60p',
        'nema-l1-15p',
        'nema-l5-15p',
        'nema-l5-20p',
        'nema-l5-30p',
        'nema-l5-50p',
        'nema-l6-15p',
        'nema-l6-20p',
        'nema-l6-30p',
        'nema-l6-50p',
        'nema-l10-30p',
        'nema-l14-20p',
        'nema-l14-30p',
        'nema-l14-50p',
        'nema-l14-60p',
        'nema-l21-20p',
        'nema-l21-30p',
        'cs6361c',
        'cs6365c',
        'cs8165c',
        'cs8265c',
        'cs8365c',
        'cs8465c',
        'ita-e',
        'ita-f',
        'ita-ef',
        'ita-g',
        'ita-h',
        'ita-i',
        'ita-j',
        'ita-k',
        'ita-l',
        'ita-m',
        'ita-n',
        'ita-o',
      ]),
    }),
  ),
})

export type PowerPort = Schema.Schema.Type<typeof PowerPortSchema>

export const PowerPortTemplateSchema = Schema.Struct({
  allocated_draw: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(32767),
      ),
    ).annotate({ description: 'Allocated power draw (watts)' }),
  ),
  device_type: NestedDeviceTypeSchema,
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  maximum_draw: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(32767),
      ),
    ).annotate({ description: 'Maximum power draw (watts)' }),
  ),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ),
  type: Schema.optionalKey(
    Schema.Struct({
      label: Schema.Literals([
        'C6',
        'C8',
        'C14',
        'C16',
        'C20',
        'P+N+E 4H',
        'P+N+E 6H',
        'P+N+E 9H',
        '2P+E 4H',
        '2P+E 6H',
        '2P+E 9H',
        '3P+E 4H',
        '3P+E 6H',
        '3P+E 9H',
        '3P+N+E 4H',
        '3P+N+E 6H',
        '3P+N+E 9H',
        'NEMA 1-15P',
        'NEMA 5-15P',
        'NEMA 5-20P',
        'NEMA 5-30P',
        'NEMA 5-50P',
        'NEMA 6-15P',
        'NEMA 6-20P',
        'NEMA 6-30P',
        'NEMA 6-50P',
        'NEMA 10-30P',
        'NEMA 10-50P',
        'NEMA 14-20P',
        'NEMA 14-30P',
        'NEMA 14-50P',
        'NEMA 14-60P',
        'NEMA L1-15P',
        'NEMA L5-15P',
        'NEMA L5-20P',
        'NEMA L5-30P',
        'NEMA L5-50P',
        'NEMA L6-15P',
        'NEMA L6-20P',
        'NEMA L6-30P',
        'NEMA L6-50P',
        'NEMA L10-30P',
        'NEMA L14-20P',
        'NEMA L14-30P',
        'NEMA L14-50P',
        'NEMA L14-60P',
        'NEMA L21-20P',
        'NEMA L21-30P',
        'CS6361C',
        'CS6365C',
        'CS8165C',
        'CS8265C',
        'CS8365C',
        'CS8465C',
        'ITA Type E (CEE 7/5)',
        'ITA Type F (CEE 7/4)',
        'ITA Type E/F (CEE 7/7)',
        'ITA Type G (BS 1363)',
        'ITA Type H',
        'ITA Type I',
        'ITA Type J',
        'ITA Type K',
        'ITA Type L (CEI 23-50)',
        'ITA Type M (BS 546)',
        'ITA Type N',
        'ITA Type O',
      ]),
      value: Schema.Literals([
        'iec-60320-c6',
        'iec-60320-c8',
        'iec-60320-c14',
        'iec-60320-c16',
        'iec-60320-c20',
        'iec-60309-p-n-e-4h',
        'iec-60309-p-n-e-6h',
        'iec-60309-p-n-e-9h',
        'iec-60309-2p-e-4h',
        'iec-60309-2p-e-6h',
        'iec-60309-2p-e-9h',
        'iec-60309-3p-e-4h',
        'iec-60309-3p-e-6h',
        'iec-60309-3p-e-9h',
        'iec-60309-3p-n-e-4h',
        'iec-60309-3p-n-e-6h',
        'iec-60309-3p-n-e-9h',
        'nema-1-15p',
        'nema-5-15p',
        'nema-5-20p',
        'nema-5-30p',
        'nema-5-50p',
        'nema-6-15p',
        'nema-6-20p',
        'nema-6-30p',
        'nema-6-50p',
        'nema-10-30p',
        'nema-10-50p',
        'nema-14-20p',
        'nema-14-30p',
        'nema-14-50p',
        'nema-14-60p',
        'nema-l1-15p',
        'nema-l5-15p',
        'nema-l5-20p',
        'nema-l5-30p',
        'nema-l5-50p',
        'nema-l6-15p',
        'nema-l6-20p',
        'nema-l6-30p',
        'nema-l6-50p',
        'nema-l10-30p',
        'nema-l14-20p',
        'nema-l14-30p',
        'nema-l14-50p',
        'nema-l14-60p',
        'nema-l21-20p',
        'nema-l21-30p',
        'cs6361c',
        'cs6365c',
        'cs8165c',
        'cs8265c',
        'cs8365c',
        'cs8465c',
        'ita-e',
        'ita-f',
        'ita-ef',
        'ita-g',
        'ita-h',
        'ita-i',
        'ita-j',
        'ita-k',
        'ita-l',
        'ita-m',
        'ita-n',
        'ita-o',
      ]),
    }),
  ),
})

export type PowerPortTemplate = Schema.Schema.Type<typeof PowerPortTemplateSchema>

export const PrefixSchema = Schema.Struct({
  created: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  custom_fields: Schema.Struct({}).pipe(Schema.withDecodingDefault(Effect.succeed({}))),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ),
  ),
  family: Schema.optionalKey(
    Schema.Struct({
      label: Schema.Literals(['IPv4', 'IPv6']),
      value: Schema.Literals([4, 6]),
    }).annotate({ readOnly: true }),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  is_pool: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'All IP addresses within this prefix are considered usable',
    }),
  ),
  last_updated: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  prefix: Schema.String.annotate({ description: 'IPv4 or IPv6 network with mask' }),
  role: Schema.optionalKey(NestedRoleSchema),
  site: Schema.optionalKey(NestedSiteSchema),
  status: Schema.optionalKey(
    Schema.Struct({
      label: Schema.Literals(['Container', 'Active', 'Reserved', 'Deprecated']),
      value: Schema.Literals(['container', 'active', 'reserved', 'deprecated']),
    }),
  ),
  tags: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
    ),
  ),
  tenant: Schema.optionalKey(NestedTenantSchema),
  vlan: Schema.optionalKey(NestedVLANSchema),
  vrf: Schema.optionalKey(NestedVRFSchema),
})

export type Prefix = Schema.Schema.Type<typeof PrefixSchema>

export const ProviderSchema = Schema.Struct({
  account: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 30, {
        expected: 'a string of at most 30 characters',
      }),
    ),
  ),
  admin_contact: Schema.optionalKey(Schema.String),
  asn: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(4294967295),
      ),
    ).annotate({ description: '32-bit autonomous system number' }),
  ),
  circuit_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
  comments: Schema.optionalKey(Schema.String),
  created: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  custom_fields: Schema.Struct({}).pipe(Schema.withDecodingDefault(Effect.succeed({}))),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  last_updated: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ),
  noc_contact: Schema.optionalKey(Schema.String),
  portal_url: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ),
  ),
  slug: Schema.String.check(
    Schema.isPattern(/^[-a-zA-Z0-9_]+$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ),
  tags: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
    ),
  ),
})

export type Provider = Schema.Schema.Type<typeof ProviderSchema>

export const RIRSchema = Schema.Struct({
  aggregate_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  is_private: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'IP space managed by this RIR is considered private' }),
  ),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ),
  slug: Schema.String.check(
    Schema.isPattern(/^[-a-zA-Z0-9_]+$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ),
})

export type RIR = Schema.Schema.Type<typeof RIRSchema>

export const RackSchema = Schema.Struct({
  asset_tag: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    ).annotate({ description: 'A unique tag used to identify this rack' }),
  ),
  comments: Schema.optionalKey(Schema.String),
  created: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  custom_fields: Schema.Struct({}).pipe(Schema.withDecodingDefault(Effect.succeed({}))),
  desc_units: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Units are numbered top-to-bottom' }),
  ),
  device_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
  display_name: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  facility_id: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    ).annotate({ description: 'Locally-assigned identifier' }),
  ),
  group: Schema.optionalKey(NestedRackGroupSchema),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  last_updated: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ),
  outer_depth: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(32767),
      ),
    ).annotate({ description: 'Outer dimension of rack (depth)' }),
  ),
  outer_unit: Schema.optionalKey(
    Schema.Struct({
      label: Schema.Literals(['Millimeters', 'Inches']),
      value: Schema.Literals(['mm', 'in']),
    }),
  ),
  outer_width: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(32767),
      ),
    ).annotate({ description: 'Outer dimension of rack (width)' }),
  ),
  powerfeed_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
  role: Schema.optionalKey(NestedRackRoleSchema),
  serial: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ),
  ),
  site: NestedSiteSchema,
  status: Schema.optionalKey(
    Schema.Struct({
      label: Schema.Literals(['Reserved', 'Available', 'Planned', 'Active', 'Deprecated']),
      value: Schema.Literals(['reserved', 'available', 'planned', 'active', 'deprecated']),
    }),
  ),
  tags: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
    ),
  ),
  tenant: Schema.optionalKey(NestedTenantSchema),
  type: Schema.optionalKey(
    Schema.Struct({
      label: Schema.Literals([
        '2-post frame',
        '4-post frame',
        '4-post cabinet',
        'Wall-mounted frame',
        'Wall-mounted cabinet',
      ]),
      value: Schema.Literals([
        '2-post-frame',
        '4-post-frame',
        '4-post-cabinet',
        'wall-frame',
        'wall-cabinet',
      ]),
    }),
  ),
  u_height: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(100),
    ).annotate({ description: 'Height in rack units' }),
  ),
  width: Schema.optionalKey(
    Schema.Struct({
      label: Schema.Literals(['10 inches', '19 inches', '21 inches', '23 inches']),
      value: Schema.Literals([10, 19, 21, 23]),
    }),
  ),
})

export type Rack = Schema.Schema.Type<typeof RackSchema>

export const RackGroupSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ),
  parent: Schema.optionalKey(NestedRackGroupSchema),
  rack_count: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  site: NestedSiteSchema,
  slug: Schema.String.check(
    Schema.isPattern(/^[-a-zA-Z0-9_]+$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ),
})

export type RackGroup = Schema.Schema.Type<typeof RackGroupSchema>

export const RackReservationSchema = Schema.Struct({
  created: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  description: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  rack: NestedRackSchema,
  tenant: Schema.optionalKey(NestedTenantSchema),
  units: Schema.Array(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(32767),
    ),
  ),
  user: NestedUserSchema,
})

export type RackReservation = Schema.Schema.Type<typeof RackReservationSchema>

export const RackRoleSchema = Schema.Struct({
  color: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[0-9a-f]{6}$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 6, {
        expected: 'a string of at most 6 characters',
      }),
    ),
  ),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ),
  rack_count: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  slug: Schema.String.check(
    Schema.isPattern(/^[-a-zA-Z0-9_]+$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ),
})

export type RackRole = Schema.Schema.Type<typeof RackRoleSchema>

export const RackUnitSchema = Schema.Struct({
  device: Schema.optionalKey(NestedDeviceSchema),
  face: Schema.optionalKey(
    Schema.Struct({
      label: Schema.Literals(['Front', 'Rear']),
      value: Schema.Literals(['front', 'rear']),
    }).annotate({ readOnly: true }),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ readOnly: true }),
  ),
})

export type RackUnit = Schema.Schema.Type<typeof RackUnitSchema>

export const RearPortSchema = Schema.Struct({
  cable: Schema.optionalKey(NestedCableSchema),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ),
  ),
  device: NestedDeviceSchema,
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
  positions: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(64),
    ),
  ),
  tags: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
    ),
  ),
  type: Schema.Struct({
    label: Schema.Literals([
      '8P8C',
      '110 Punch',
      'BNC',
      'MRJ21',
      'FC',
      'LC',
      'LC/APC',
      'LSH',
      'LSH/APC',
      'MPO',
      'MTRJ',
      'SC',
      'SC/APC',
      'ST',
    ]),
    value: Schema.Literals([
      '8p8c',
      '110-punch',
      'bnc',
      'mrj21',
      'fc',
      'lc',
      'lc-apc',
      'lsh',
      'lsh-apc',
      'mpo',
      'mtrj',
      'sc',
      'sc-apc',
      'st',
    ]),
  }),
})

export type RearPort = Schema.Schema.Type<typeof RearPortSchema>

export const RearPortTemplateSchema = Schema.Struct({
  device_type: NestedDeviceTypeSchema,
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
  positions: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(64),
    ),
  ),
  type: Schema.Struct({
    label: Schema.Literals([
      '8P8C',
      '110 Punch',
      'BNC',
      'MRJ21',
      'FC',
      'LC',
      'LC/APC',
      'LSH',
      'LSH/APC',
      'MPO',
      'MTRJ',
      'SC',
      'SC/APC',
      'ST',
    ]),
    value: Schema.Literals([
      '8p8c',
      '110-punch',
      'bnc',
      'mrj21',
      'fc',
      'lc',
      'lc-apc',
      'lsh',
      'lsh-apc',
      'mpo',
      'mtrj',
      'sc',
      'sc-apc',
      'st',
    ]),
  }),
})

export type RearPortTemplate = Schema.Schema.Type<typeof RearPortTemplateSchema>

export const RegionSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ),
  parent: Schema.optionalKey(NestedRegionSchema),
  site_count: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  slug: Schema.String.check(
    Schema.isPattern(/^[-a-zA-Z0-9_]+$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ),
})

export type Region = Schema.Schema.Type<typeof RegionSchema>

export const RoleSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ),
  prefix_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
  slug: Schema.String.check(
    Schema.isPattern(/^[-a-zA-Z0-9_]+$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ),
  vlan_count: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  weight: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(32767),
    ),
  ),
})

export type Role = Schema.Schema.Type<typeof RoleSchema>

export const SecretSchema = Schema.Struct({
  created: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  custom_fields: Schema.Struct({}).pipe(Schema.withDecodingDefault(Effect.succeed({}))),
  device: NestedDeviceSchema,
  hash: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ readOnly: true }),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  last_updated: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ),
  ),
  plaintext: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  role: NestedSecretRoleSchema,
  tags: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
    ),
  ),
})

export type Secret = Schema.Schema.Type<typeof SecretSchema>

export const SecretRoleSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ),
  secret_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
  slug: Schema.String.check(
    Schema.isPattern(/^[-a-zA-Z0-9_]+$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ),
})

export type SecretRole = Schema.Schema.Type<typeof SecretRoleSchema>

export const ServiceSchema = Schema.Struct({
  created: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  custom_fields: Schema.Struct({}).pipe(Schema.withDecodingDefault(Effect.succeed({}))),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ),
  ),
  device: Schema.optionalKey(NestedDeviceSchema),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  ipaddresses: Schema.optionalKey(Schema.Array(NestedIPAddressSchema).check(Schema.isUnique())),
  last_updated: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 30, {
      expected: 'a string of at most 30 characters',
    }),
  ),
  port: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(65535),
  ),
  protocol: Schema.optionalKey(
    Schema.Struct({
      label: Schema.Literals(['TCP', 'UDP']),
      value: Schema.Literals(['tcp', 'udp']),
    }),
  ),
  tags: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
    ),
  ),
  virtual_machine: Schema.optionalKey(NestedVirtualMachineSchema),
})

export type Service = Schema.Schema.Type<typeof ServiceSchema>

export const SiteSchema = Schema.Struct({
  asn: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(4294967295),
      ),
    ).annotate({ description: '32-bit autonomous system number' }),
  ),
  circuit_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
  comments: Schema.optionalKey(Schema.String),
  contact_email: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
      Schema.makeFilter((input) => [...input].length <= 254, {
        expected: 'a string of at most 254 characters',
      }),
    ),
  ),
  contact_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ),
  ),
  contact_phone: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 20, {
        expected: 'a string of at most 20 characters',
      }),
    ),
  ),
  created: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  custom_fields: Schema.Struct({}).pipe(Schema.withDecodingDefault(Effect.succeed({}))),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ),
  ),
  device_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
  facility: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ).annotate({ description: 'Local facility ID or description' }),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  last_updated: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  latitude: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'GPS coordinate (latitude)' }),
  ),
  longitude: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'GPS coordinate (longitude)' }),
  ),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ),
  physical_address: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ),
  ),
  prefix_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
  rack_count: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  region: Schema.optionalKey(NestedRegionSchema),
  shipping_address: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ),
  ),
  slug: Schema.String.check(
    Schema.isPattern(/^[-a-zA-Z0-9_]+$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ),
  status: Schema.optionalKey(
    Schema.Struct({
      label: Schema.Literals(['Active', 'Planned', 'Retired']),
      value: Schema.Literals(['active', 'planned', 'retired']),
    }),
  ),
  tags: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
    ),
  ),
  tenant: Schema.optionalKey(NestedTenantSchema),
  time_zone: Schema.optionalKey(Schema.String),
  virtualmachine_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
  vlan_count: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
})

export type Site = Schema.Schema.Type<typeof SiteSchema>

export const TagSchema = Schema.Struct({
  color: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[0-9a-f]{6}$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 6, {
        expected: 'a string of at most 6 characters',
      }),
    ),
  ),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ),
  slug: Schema.String.check(
    Schema.isPattern(/^[-a-zA-Z0-9_]+$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ),
  tagged_items: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
})

export type Tag = Schema.Schema.Type<typeof TagSchema>

export const TenantSchema = Schema.Struct({
  circuit_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
  cluster_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
  comments: Schema.optionalKey(Schema.String),
  created: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  custom_fields: Schema.Struct({}).pipe(Schema.withDecodingDefault(Effect.succeed({}))),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ),
  ),
  device_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
  group: Schema.optionalKey(NestedTenantGroupSchema),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  ipaddress_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
  last_updated: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 30, {
      expected: 'a string of at most 30 characters',
    }),
  ),
  prefix_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
  rack_count: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  site_count: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  slug: Schema.String.check(
    Schema.isPattern(/^[-a-zA-Z0-9_]+$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ),
  tags: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
    ),
  ),
  virtualmachine_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
  vlan_count: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  vrf_count: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
})

export type Tenant = Schema.Schema.Type<typeof TenantSchema>

export const TenantGroupSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ),
  parent: Schema.optionalKey(NestedTenantGroupSchema),
  slug: Schema.String.check(
    Schema.isPattern(/^[-a-zA-Z0-9_]+$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ),
  tenant_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
})

export type TenantGroup = Schema.Schema.Type<typeof TenantGroupSchema>

export const VLANSchema = Schema.Struct({
  created: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  custom_fields: Schema.Struct({}).pipe(Schema.withDecodingDefault(Effect.succeed({}))),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ),
  ),
  display_name: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  group: Schema.optionalKey(NestedVLANGroupSchema),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  last_updated: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
  prefix_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
  role: Schema.optionalKey(NestedRoleSchema),
  site: Schema.optionalKey(NestedSiteSchema),
  status: Schema.optionalKey(
    Schema.Struct({
      label: Schema.Literals(['Active', 'Reserved', 'Deprecated']),
      value: Schema.Literals(['active', 'reserved', 'deprecated']),
    }),
  ),
  tags: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
    ),
  ),
  tenant: Schema.optionalKey(NestedTenantSchema),
  vid: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(4094),
  ),
})

export type VLAN = Schema.Schema.Type<typeof VLANSchema>

export const VLANGroupSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ),
  site: Schema.optionalKey(NestedSiteSchema),
  slug: Schema.String.check(
    Schema.isPattern(/^[-a-zA-Z0-9_]+$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ),
  vlan_count: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
})

export type VLANGroup = Schema.Schema.Type<typeof VLANGroupSchema>

export const VRFSchema = Schema.Struct({
  created: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  custom_fields: Schema.Struct({}).pipe(Schema.withDecodingDefault(Effect.succeed({}))),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ),
  ),
  display_name: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  enforce_unique: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Prevent duplicate prefixes/IP addresses within this VRF',
    }),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  ipaddress_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
  last_updated: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ),
  prefix_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
  rd: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 21, {
          expected: 'a string of at most 21 characters',
        }),
      ),
    ).annotate({ description: 'Unique route distinguisher (as defined in RFC 4364)' }),
  ),
  tags: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
    ),
  ),
  tenant: Schema.optionalKey(NestedTenantSchema),
})

export type VRF = Schema.Schema.Type<typeof VRFSchema>

export const VirtualChassisSchema = Schema.Struct({
  domain: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 30, {
        expected: 'a string of at most 30 characters',
      }),
    ),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  master: NestedDeviceSchema,
  member_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
  tags: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
    ),
  ),
})

export type VirtualChassis = Schema.Schema.Type<typeof VirtualChassisSchema>

export const VirtualMachineInterfaceSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ),
  ),
  enabled: Schema.optionalKey(Schema.Boolean),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  mac_address: Schema.optionalKey(Schema.NullOr(Schema.String)),
  mode: Schema.optionalKey(
    Schema.Struct({
      label: Schema.Literals(['Access', 'Tagged', 'Tagged (All)']),
      value: Schema.Literals(['access', 'tagged', 'tagged-all']),
    }),
  ),
  mtu: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(65536),
      ),
    ),
  ),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
  tagged_vlans: Schema.optionalKey(Schema.Array(NestedVLANSchema).check(Schema.isUnique())),
  tags: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
    ),
  ),
  type: Schema.Struct({ label: Schema.Literal('Virtual'), value: Schema.Literal('virtual') }).pipe(
    Schema.withDecodingDefault(Effect.succeed({ label: 'Virtual', value: 'virtual' })),
  ),
  untagged_vlan: Schema.optionalKey(NestedVLANSchema),
  virtual_machine: NestedVirtualMachineSchema,
})

export type VirtualMachineInterface = Schema.Schema.Type<typeof VirtualMachineInterfaceSchema>

export const VirtualMachineWithConfigContextSchema = Schema.Struct({
  cluster: NestedClusterSchema,
  comments: Schema.optionalKey(Schema.String),
  config_context: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({ readOnly: true }),
  ),
  created: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  custom_fields: Schema.Struct({}).pipe(Schema.withDecodingDefault(Effect.succeed({}))),
  disk: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(2147483647),
      ),
    ),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  last_updated: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  local_context_data: Schema.optionalKey(Schema.NullOr(Schema.String)),
  memory: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(2147483647),
      ),
    ),
  ),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
  platform: Schema.optionalKey(NestedPlatformSchema),
  primary_ip: Schema.optionalKey(NestedIPAddressSchema),
  primary_ip4: Schema.optionalKey(NestedIPAddressSchema),
  primary_ip6: Schema.optionalKey(NestedIPAddressSchema),
  role: Schema.optionalKey(NestedDeviceRoleSchema),
  site: Schema.optionalKey(NestedSiteSchema),
  status: Schema.optionalKey(
    Schema.Struct({
      label: Schema.Literals([
        'Offline',
        'Active',
        'Planned',
        'Staged',
        'Failed',
        'Decommissioning',
      ]),
      value: Schema.Literals([
        'offline',
        'active',
        'planned',
        'staged',
        'failed',
        'decommissioning',
      ]),
    }),
  ),
  tags: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
    ),
  ),
  tenant: Schema.optionalKey(NestedTenantSchema),
  vcpus: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(32767),
      ),
    ),
  ),
})

export type VirtualMachineWithConfigContext = Schema.Schema.Type<
  typeof VirtualMachineWithConfigContextSchema
>

export const WritableAggregateSchema = Schema.Struct({
  created: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  custom_fields: Schema.Struct({}).pipe(Schema.withDecodingDefault(Effect.succeed({}))),
  date_added: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
  ),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ),
  ),
  family: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  last_updated: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  prefix: Schema.String,
  rir: Schema.Number.check(Schema.isInt()),
  tags: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
    ),
  ),
})

export type WritableAggregate = Schema.Schema.Type<typeof WritableAggregateSchema>

export const WritableAvailableIPSchema = Schema.Struct({
  address: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ readOnly: true }),
  ),
  family: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
})

export type WritableAvailableIP = Schema.Schema.Type<typeof WritableAvailableIPSchema>

export const WritableCableSchema = Schema.Struct({
  color: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[0-9a-f]{6}$/),
      Schema.makeFilter((input) => [...input].length <= 6, {
        expected: 'a string of at most 6 characters',
      }),
    ),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  label: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ),
  ),
  length: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(32767),
      ),
    ),
  ),
  length_unit: Schema.optionalKey(Schema.Literals(['m', 'cm', 'ft', 'in'])),
  status: Schema.optionalKey(Schema.Literals(['connected', 'planned', 'decommissioning'])),
  termination_a: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({ readOnly: true }),
  ),
  termination_a_id: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(2147483647),
  ),
  termination_a_type: Schema.String,
  termination_b: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({ readOnly: true }),
  ),
  termination_b_id: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(2147483647),
  ),
  termination_b_type: Schema.String,
  type: Schema.optionalKey(
    Schema.Literals([
      'cat3',
      'cat5',
      'cat5e',
      'cat6',
      'cat6a',
      'cat7',
      'dac-active',
      'dac-passive',
      'mrj21-trunk',
      'coaxial',
      'mmf',
      'mmf-om1',
      'mmf-om2',
      'mmf-om3',
      'mmf-om4',
      'smf',
      'smf-os1',
      'smf-os2',
      'aoc',
      'power',
    ]),
  ),
})

export type WritableCable = Schema.Schema.Type<typeof WritableCableSchema>

export const WritableCircuitSchema = Schema.Struct({
  cid: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ),
  comments: Schema.optionalKey(Schema.String),
  commit_rate: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(2147483647),
      ),
    ),
  ),
  created: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  custom_fields: Schema.Struct({}).pipe(Schema.withDecodingDefault(Effect.succeed({}))),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  install_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
  ),
  last_updated: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  provider: Schema.Number.check(Schema.isInt()),
  status: Schema.optionalKey(
    Schema.Literals([
      'planned',
      'provisioning',
      'active',
      'offline',
      'deprovisioning',
      'decommissioned',
    ]),
  ),
  tags: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
    ),
  ),
  tenant: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  termination_a: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  termination_z: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  type: Schema.Number.check(Schema.isInt()),
})

export type WritableCircuit = Schema.Schema.Type<typeof WritableCircuitSchema>

export const WritableCircuitTerminationSchema = Schema.Struct({
  cable: Schema.optionalKey(NestedCableSchema),
  circuit: Schema.Number.check(Schema.isInt()),
  connected_endpoint: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: '\nReturn the appropriate serializer for the type of connected object.\n',
      readOnly: true,
    }),
  ),
  connected_endpoint_type: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  connection_status: Schema.optionalKey(Schema.Literals([false, true])),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  port_speed: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(2147483647),
  ),
  pp_info: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ),
  ),
  site: Schema.Number.check(Schema.isInt()),
  term_side: Schema.Literals(['A', 'Z']),
  upstream_speed: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(2147483647),
      ),
    ).annotate({ description: 'Upstream speed, if different from port speed' }),
  ),
  xconnect_id: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ),
  ),
})

export type WritableCircuitTermination = Schema.Schema.Type<typeof WritableCircuitTerminationSchema>

export const WritableClusterSchema = Schema.Struct({
  comments: Schema.optionalKey(Schema.String),
  created: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  custom_fields: Schema.Struct({}).pipe(Schema.withDecodingDefault(Effect.succeed({}))),
  device_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
  group: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  last_updated: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ),
  site: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  tags: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
    ),
  ),
  tenant: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  type: Schema.Number.check(Schema.isInt()),
  virtualmachine_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
})

export type WritableCluster = Schema.Schema.Type<typeof WritableClusterSchema>

export const WritableConfigContextSchema = Schema.Struct({
  cluster_groups: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt())).check(Schema.isUnique()),
  ),
  clusters: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt())).check(Schema.isUnique()),
  ),
  data: Schema.String,
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  is_active: Schema.optionalKey(Schema.Boolean),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ),
  platforms: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt())).check(Schema.isUnique()),
  ),
  regions: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt())).check(Schema.isUnique()),
  ),
  roles: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt())).check(Schema.isUnique()),
  ),
  sites: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt())).check(Schema.isUnique()),
  ),
  tags: Schema.optionalKey(
    Schema.Array(Schema.String.check(Schema.isPattern(/^[-a-zA-Z0-9_]+$/))).check(
      Schema.isUnique(),
    ),
  ),
  tenant_groups: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt())).check(Schema.isUnique()),
  ),
  tenants: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt())).check(Schema.isUnique()),
  ),
  weight: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(32767),
    ),
  ),
})

export type WritableConfigContext = Schema.Schema.Type<typeof WritableConfigContextSchema>

export const WritableConsolePortSchema = Schema.Struct({
  cable: Schema.optionalKey(NestedCableSchema),
  connected_endpoint: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: '\nReturn the appropriate serializer for the type of connected object.\n',
      readOnly: true,
    }),
  ),
  connected_endpoint_type: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  connection_status: Schema.optionalKey(Schema.Literals([false, true])),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ),
  ),
  device: Schema.Number.check(Schema.isInt()),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ),
  tags: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
    ),
  ),
  type: Schema.optionalKey(
    Schema.Literals([
      'de-9',
      'db-25',
      'rj-11',
      'rj-12',
      'rj-45',
      'usb-a',
      'usb-b',
      'usb-c',
      'usb-mini-a',
      'usb-mini-b',
      'usb-micro-a',
      'usb-micro-b',
      'other',
    ]).annotate({ description: 'Physical port type' }),
  ),
})

export type WritableConsolePort = Schema.Schema.Type<typeof WritableConsolePortSchema>

export const WritableConsolePortTemplateSchema = Schema.Struct({
  device_type: Schema.Number.check(Schema.isInt()),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals([
      'de-9',
      'db-25',
      'rj-11',
      'rj-12',
      'rj-45',
      'usb-a',
      'usb-b',
      'usb-c',
      'usb-mini-a',
      'usb-mini-b',
      'usb-micro-a',
      'usb-micro-b',
      'other',
    ]),
  ),
})

export type WritableConsolePortTemplate = Schema.Schema.Type<
  typeof WritableConsolePortTemplateSchema
>

export const WritableConsoleServerPortSchema = Schema.Struct({
  cable: Schema.optionalKey(NestedCableSchema),
  connected_endpoint: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: '\nReturn the appropriate serializer for the type of connected object.\n',
      readOnly: true,
    }),
  ),
  connected_endpoint_type: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  connection_status: Schema.optionalKey(Schema.Literals([false, true])),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ),
  ),
  device: Schema.Number.check(Schema.isInt()),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ),
  tags: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
    ),
  ),
  type: Schema.optionalKey(
    Schema.Literals([
      'de-9',
      'db-25',
      'rj-11',
      'rj-12',
      'rj-45',
      'usb-a',
      'usb-b',
      'usb-c',
      'usb-mini-a',
      'usb-mini-b',
      'usb-micro-a',
      'usb-micro-b',
      'other',
    ]).annotate({ description: 'Physical port type' }),
  ),
})

export type WritableConsoleServerPort = Schema.Schema.Type<typeof WritableConsoleServerPortSchema>

export const WritableConsoleServerPortTemplateSchema = Schema.Struct({
  device_type: Schema.Number.check(Schema.isInt()),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals([
      'de-9',
      'db-25',
      'rj-11',
      'rj-12',
      'rj-45',
      'usb-a',
      'usb-b',
      'usb-c',
      'usb-mini-a',
      'usb-mini-b',
      'usb-micro-a',
      'usb-micro-b',
      'other',
    ]),
  ),
})

export type WritableConsoleServerPortTemplate = Schema.Schema.Type<
  typeof WritableConsoleServerPortTemplateSchema
>

export const WritableDeviceBaySchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ),
  ),
  device: Schema.Number.check(Schema.isInt()),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  installed_device: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ),
  tags: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
    ),
  ),
})

export type WritableDeviceBay = Schema.Schema.Type<typeof WritableDeviceBaySchema>

export const WritableDeviceBayTemplateSchema = Schema.Struct({
  device_type: Schema.Number.check(Schema.isInt()),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ),
})

export type WritableDeviceBayTemplate = Schema.Schema.Type<typeof WritableDeviceBayTemplateSchema>

export const WritableDeviceInterfaceSchema = Schema.Struct({
  cable: Schema.optionalKey(NestedCableSchema),
  connected_endpoint: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: '\nReturn the appropriate serializer for the type of connected object.\n',
      readOnly: true,
    }),
  ),
  connected_endpoint_type: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  connection_status: Schema.optionalKey(Schema.Literals([false, true])),
  count_ipaddresses: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ),
  ),
  device: Schema.Number.check(Schema.isInt()),
  enabled: Schema.optionalKey(Schema.Boolean),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  lag: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  mac_address: Schema.optionalKey(Schema.NullOr(Schema.String)),
  mgmt_only: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'This interface is used only for out-of-band management',
    }),
  ),
  mode: Schema.optionalKey(Schema.Literals(['access', 'tagged', 'tagged-all'])),
  mtu: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(65536),
      ),
    ),
  ),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
  tagged_vlans: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt())).check(Schema.isUnique()),
  ),
  tags: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
    ),
  ),
  type: Schema.Literals([
    'virtual',
    'lag',
    '100base-tx',
    '1000base-t',
    '2.5gbase-t',
    '5gbase-t',
    '10gbase-t',
    '10gbase-cx4',
    '1000base-x-gbic',
    '1000base-x-sfp',
    '10gbase-x-sfpp',
    '10gbase-x-xfp',
    '10gbase-x-xenpak',
    '10gbase-x-x2',
    '25gbase-x-sfp28',
    '40gbase-x-qsfpp',
    '50gbase-x-sfp28',
    '100gbase-x-cfp',
    '100gbase-x-cfp2',
    '200gbase-x-cfp2',
    '100gbase-x-cfp4',
    '100gbase-x-cpak',
    '100gbase-x-qsfp28',
    '200gbase-x-qsfp56',
    '400gbase-x-qsfpdd',
    '400gbase-x-osfp',
    'ieee802.11a',
    'ieee802.11g',
    'ieee802.11n',
    'ieee802.11ac',
    'ieee802.11ad',
    'ieee802.11ax',
    'gsm',
    'cdma',
    'lte',
    'sonet-oc3',
    'sonet-oc12',
    'sonet-oc48',
    'sonet-oc192',
    'sonet-oc768',
    'sonet-oc1920',
    'sonet-oc3840',
    '1gfc-sfp',
    '2gfc-sfp',
    '4gfc-sfp',
    '8gfc-sfpp',
    '16gfc-sfpp',
    '32gfc-sfp28',
    '128gfc-sfp28',
    'infiniband-sdr',
    'infiniband-ddr',
    'infiniband-qdr',
    'infiniband-fdr10',
    'infiniband-fdr',
    'infiniband-edr',
    'infiniband-hdr',
    'infiniband-ndr',
    'infiniband-xdr',
    't1',
    'e1',
    't3',
    'e3',
    'cisco-stackwise',
    'cisco-stackwise-plus',
    'cisco-flexstack',
    'cisco-flexstack-plus',
    'juniper-vcp',
    'extreme-summitstack',
    'extreme-summitstack-128',
    'extreme-summitstack-256',
    'extreme-summitstack-512',
    'other',
  ]),
  untagged_vlan: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
})

export type WritableDeviceInterface = Schema.Schema.Type<typeof WritableDeviceInterfaceSchema>

export const WritableDeviceTypeSchema = Schema.Struct({
  comments: Schema.optionalKey(Schema.String),
  created: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  custom_fields: Schema.Struct({}).pipe(Schema.withDecodingDefault(Effect.succeed({}))),
  device_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
  display_name: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  front_image: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  is_full_depth: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Device consumes both front and rear rack faces' }),
  ),
  last_updated: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  manufacturer: Schema.Number.check(Schema.isInt()),
  model: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ),
  part_number: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ).annotate({ description: 'Discrete part number (optional)' }),
  ),
  rear_image: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
  slug: Schema.String.check(
    Schema.isPattern(/^[-a-zA-Z0-9_]+$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ),
  subdevice_role: Schema.optionalKey(
    Schema.Literals(['parent', 'child']).annotate({
      description:
        'Parent devices house child devices in device bays. Leave blank if this device type is neither a parent nor a child.',
    }),
  ),
  tags: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
    ),
  ),
  u_height: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(32767),
    ),
  ),
})

export type WritableDeviceType = Schema.Schema.Type<typeof WritableDeviceTypeSchema>

export const WritableDeviceWithConfigContextSchema = Schema.Struct({
  asset_tag: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    ).annotate({ description: 'A unique tag used to identify this device' }),
  ),
  cluster: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  comments: Schema.optionalKey(Schema.String),
  config_context: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({ readOnly: true }),
  ),
  created: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  custom_fields: Schema.Struct({}).pipe(Schema.withDecodingDefault(Effect.succeed({}))),
  device_role: Schema.Number.check(Schema.isInt()),
  device_type: Schema.Number.check(Schema.isInt()),
  display_name: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  face: Schema.optionalKey(Schema.Literals(['front', 'rear'])),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  last_updated: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  local_context_data: Schema.optionalKey(Schema.NullOr(Schema.String)),
  name: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 64, {
          expected: 'a string of at most 64 characters',
        }),
      ),
    ),
  ),
  parent_device: Schema.optionalKey(NestedDeviceSchema),
  platform: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  position: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(32767),
      ),
    ).annotate({ description: 'The lowest-numbered unit occupied by the device' }),
  ),
  primary_ip: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  primary_ip4: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  primary_ip6: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  rack: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  serial: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ),
  ),
  site: Schema.Number.check(Schema.isInt()),
  status: Schema.optionalKey(
    Schema.Literals([
      'offline',
      'active',
      'planned',
      'staged',
      'failed',
      'inventory',
      'decommissioning',
    ]),
  ),
  tags: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
    ),
  ),
  tenant: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  vc_position: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(255),
      ),
    ),
  ),
  vc_priority: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(255),
      ),
    ),
  ),
  virtual_chassis: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
})

export type WritableDeviceWithConfigContext = Schema.Schema.Type<
  typeof WritableDeviceWithConfigContextSchema
>

export const WritableExportTemplateSchema = Schema.Struct({
  content_type: Schema.String,
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ),
  ),
  file_extension: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 15, {
        expected: 'a string of at most 15 characters',
      }),
    ).annotate({ description: 'Extension to append to the rendered filename' }),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  mime_type: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ).annotate({ description: 'Defaults to <code>text/plain</code>' }),
  ),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ),
  template_code: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({
    description:
      'The list of objects being exported is passed as a context variable named <code>queryset</code>.',
  }),
  template_language: Schema.optionalKey(Schema.Literals(['django', 'jinja2'])),
})

export type WritableExportTemplate = Schema.Schema.Type<typeof WritableExportTemplateSchema>

export const WritableFrontPortSchema = Schema.Struct({
  cable: Schema.optionalKey(NestedCableSchema),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ),
  ),
  device: Schema.Number.check(Schema.isInt()),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
  rear_port: Schema.Number.check(Schema.isInt()),
  rear_port_position: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(64),
  ).pipe(Schema.withDecodingDefault(Effect.succeed(1))),
  tags: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
    ),
  ),
  type: Schema.Literals([
    '8p8c',
    '110-punch',
    'bnc',
    'mrj21',
    'fc',
    'lc',
    'lc-apc',
    'lsh',
    'lsh-apc',
    'mpo',
    'mtrj',
    'sc',
    'sc-apc',
    'st',
  ]),
})

export type WritableFrontPort = Schema.Schema.Type<typeof WritableFrontPortSchema>

export const WritableFrontPortTemplateSchema = Schema.Struct({
  device_type: Schema.Number.check(Schema.isInt()),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
  rear_port: Schema.Number.check(Schema.isInt()),
  rear_port_position: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(64),
  ).pipe(Schema.withDecodingDefault(Effect.succeed(1))),
  type: Schema.Literals([
    '8p8c',
    '110-punch',
    'bnc',
    'mrj21',
    'fc',
    'lc',
    'lc-apc',
    'lsh',
    'lsh-apc',
    'mpo',
    'mtrj',
    'sc',
    'sc-apc',
    'st',
  ]),
})

export type WritableFrontPortTemplate = Schema.Schema.Type<typeof WritableFrontPortTemplateSchema>

export const WritableIPAddressSchema = Schema.Struct({
  address: Schema.String.annotate({ description: 'IPv4 or IPv6 address (with mask)' }),
  created: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  custom_fields: Schema.Struct({}).pipe(Schema.withDecodingDefault(Effect.succeed({}))),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ),
  ),
  dns_name: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[0-9A-Za-z._-]+$/),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: 'Hostname or FQDN (not case-sensitive)' }),
  ),
  family: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  interface: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  last_updated: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  nat_inside: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'The IP for which this address is the "outside" IP',
    }),
  ),
  nat_outside: Schema.Number.check(Schema.isInt()),
  role: Schema.optionalKey(
    Schema.Literals([
      'loopback',
      'secondary',
      'anycast',
      'vip',
      'vrrp',
      'hsrp',
      'glbp',
      'carp',
    ]).annotate({ description: 'The functional role of this IP' }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['active', 'reserved', 'deprecated', 'dhcp']).annotate({
      description: 'The operational status of this IP',
    }),
  ),
  tags: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
    ),
  ),
  tenant: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  vrf: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
})

export type WritableIPAddress = Schema.Schema.Type<typeof WritableIPAddressSchema>

export const WritableInterfaceTemplateSchema = Schema.Struct({
  device_type: Schema.Number.check(Schema.isInt()),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  mgmt_only: Schema.optionalKey(Schema.Boolean),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
  type: Schema.Literals([
    'virtual',
    'lag',
    '100base-tx',
    '1000base-t',
    '2.5gbase-t',
    '5gbase-t',
    '10gbase-t',
    '10gbase-cx4',
    '1000base-x-gbic',
    '1000base-x-sfp',
    '10gbase-x-sfpp',
    '10gbase-x-xfp',
    '10gbase-x-xenpak',
    '10gbase-x-x2',
    '25gbase-x-sfp28',
    '40gbase-x-qsfpp',
    '50gbase-x-sfp28',
    '100gbase-x-cfp',
    '100gbase-x-cfp2',
    '200gbase-x-cfp2',
    '100gbase-x-cfp4',
    '100gbase-x-cpak',
    '100gbase-x-qsfp28',
    '200gbase-x-qsfp56',
    '400gbase-x-qsfpdd',
    '400gbase-x-osfp',
    'ieee802.11a',
    'ieee802.11g',
    'ieee802.11n',
    'ieee802.11ac',
    'ieee802.11ad',
    'ieee802.11ax',
    'gsm',
    'cdma',
    'lte',
    'sonet-oc3',
    'sonet-oc12',
    'sonet-oc48',
    'sonet-oc192',
    'sonet-oc768',
    'sonet-oc1920',
    'sonet-oc3840',
    '1gfc-sfp',
    '2gfc-sfp',
    '4gfc-sfp',
    '8gfc-sfpp',
    '16gfc-sfpp',
    '32gfc-sfp28',
    '128gfc-sfp28',
    'infiniband-sdr',
    'infiniband-ddr',
    'infiniband-qdr',
    'infiniband-fdr10',
    'infiniband-fdr',
    'infiniband-edr',
    'infiniband-hdr',
    'infiniband-ndr',
    'infiniband-xdr',
    't1',
    'e1',
    't3',
    'e3',
    'cisco-stackwise',
    'cisco-stackwise-plus',
    'cisco-flexstack',
    'cisco-flexstack-plus',
    'juniper-vcp',
    'extreme-summitstack',
    'extreme-summitstack-128',
    'extreme-summitstack-256',
    'extreme-summitstack-512',
    'other',
  ]),
})

export type WritableInterfaceTemplate = Schema.Schema.Type<typeof WritableInterfaceTemplateSchema>

export const WritableInventoryItemSchema = Schema.Struct({
  asset_tag: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    ).annotate({ description: 'A unique tag used to identify this item' }),
  ),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ),
  ),
  device: Schema.Number.check(Schema.isInt()),
  discovered: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'This item was automatically discovered' }),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  manufacturer: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ),
  parent: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  part_id: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ).annotate({ description: 'Manufacturer-assigned part identifier' }),
  ),
  serial: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ),
  ),
  tags: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
    ),
  ),
})

export type WritableInventoryItem = Schema.Schema.Type<typeof WritableInventoryItemSchema>

export const WritablePlatformSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ),
  ),
  device_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  manufacturer: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'Optionally limit this platform to devices of a certain manufacturer',
    }),
  ),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ),
  napalm_args: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Additional arguments to pass when initiating the NAPALM driver (JSON format)',
    }),
  ),
  napalm_driver: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ).annotate({
      description: 'The name of the NAPALM driver to use when interacting with devices',
    }),
  ),
  slug: Schema.String.check(
    Schema.isPattern(/^[-a-zA-Z0-9_]+$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ),
  virtualmachine_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
})

export type WritablePlatform = Schema.Schema.Type<typeof WritablePlatformSchema>

export const WritablePowerFeedSchema = Schema.Struct({
  amperage: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(32767),
    ),
  ),
  comments: Schema.optionalKey(Schema.String),
  created: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  custom_fields: Schema.Struct({}).pipe(Schema.withDecodingDefault(Effect.succeed({}))),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  last_updated: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  max_utilization: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(100),
    ).annotate({ description: 'Maximum permissible draw (percentage)' }),
  ),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ),
  phase: Schema.optionalKey(Schema.Literals(['single-phase', 'three-phase'])),
  power_panel: Schema.Number.check(Schema.isInt()),
  rack: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  status: Schema.optionalKey(Schema.Literals(['offline', 'active', 'planned', 'failed'])),
  supply: Schema.optionalKey(Schema.Literals(['ac', 'dc'])),
  tags: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
    ),
  ),
  type: Schema.optionalKey(Schema.Literals(['primary', 'redundant'])),
  voltage: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(-32768),
      Schema.isLessThanOrEqualTo(32767),
    ),
  ),
})

export type WritablePowerFeed = Schema.Schema.Type<typeof WritablePowerFeedSchema>

export const WritablePowerOutletSchema = Schema.Struct({
  cable: Schema.optionalKey(NestedCableSchema),
  connected_endpoint: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: '\nReturn the appropriate serializer for the type of connected object.\n',
      readOnly: true,
    }),
  ),
  connected_endpoint_type: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  connection_status: Schema.optionalKey(Schema.Literals([false, true])),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ),
  ),
  device: Schema.Number.check(Schema.isInt()),
  feed_leg: Schema.optionalKey(
    Schema.Literals(['A', 'B', 'C']).annotate({ description: 'Phase (for three-phase feeds)' }),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ),
  power_port: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  tags: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
    ),
  ),
  type: Schema.optionalKey(
    Schema.Literals([
      'iec-60320-c5',
      'iec-60320-c7',
      'iec-60320-c13',
      'iec-60320-c15',
      'iec-60320-c19',
      'iec-60309-p-n-e-4h',
      'iec-60309-p-n-e-6h',
      'iec-60309-p-n-e-9h',
      'iec-60309-2p-e-4h',
      'iec-60309-2p-e-6h',
      'iec-60309-2p-e-9h',
      'iec-60309-3p-e-4h',
      'iec-60309-3p-e-6h',
      'iec-60309-3p-e-9h',
      'iec-60309-3p-n-e-4h',
      'iec-60309-3p-n-e-6h',
      'iec-60309-3p-n-e-9h',
      'nema-1-15r',
      'nema-5-15r',
      'nema-5-20r',
      'nema-5-30r',
      'nema-5-50r',
      'nema-6-15r',
      'nema-6-20r',
      'nema-6-30r',
      'nema-6-50r',
      'nema-10-30r',
      'nema-10-50r',
      'nema-14-20r',
      'nema-14-30r',
      'nema-14-50r',
      'nema-14-60r',
      'nema-l1-15r',
      'nema-l5-15r',
      'nema-l5-20r',
      'nema-l5-30r',
      'nema-l5-50r',
      'nema-l6-15r',
      'nema-l6-20r',
      'nema-l6-30r',
      'nema-l6-50r',
      'nema-l10-30r',
      'nema-l14-20r',
      'nema-l14-30r',
      'nema-l14-50r',
      'nema-l14-60r',
      'nema-l21-20r',
      'nema-l21-30r',
      'CS6360C',
      'CS6364C',
      'CS8164C',
      'CS8264C',
      'CS8364C',
      'CS8464C',
      'ita-e',
      'ita-f',
      'ita-g',
      'ita-h',
      'ita-i',
      'ita-j',
      'ita-k',
      'ita-l',
      'ita-m',
      'ita-n',
      'ita-o',
      'hdot-cx',
    ]).annotate({ description: 'Physical port type' }),
  ),
})

export type WritablePowerOutlet = Schema.Schema.Type<typeof WritablePowerOutletSchema>

export const WritablePowerOutletTemplateSchema = Schema.Struct({
  device_type: Schema.Number.check(Schema.isInt()),
  feed_leg: Schema.optionalKey(
    Schema.Literals(['A', 'B', 'C']).annotate({ description: 'Phase (for three-phase feeds)' }),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ),
  power_port: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  type: Schema.optionalKey(
    Schema.Literals([
      'iec-60320-c5',
      'iec-60320-c7',
      'iec-60320-c13',
      'iec-60320-c15',
      'iec-60320-c19',
      'iec-60309-p-n-e-4h',
      'iec-60309-p-n-e-6h',
      'iec-60309-p-n-e-9h',
      'iec-60309-2p-e-4h',
      'iec-60309-2p-e-6h',
      'iec-60309-2p-e-9h',
      'iec-60309-3p-e-4h',
      'iec-60309-3p-e-6h',
      'iec-60309-3p-e-9h',
      'iec-60309-3p-n-e-4h',
      'iec-60309-3p-n-e-6h',
      'iec-60309-3p-n-e-9h',
      'nema-1-15r',
      'nema-5-15r',
      'nema-5-20r',
      'nema-5-30r',
      'nema-5-50r',
      'nema-6-15r',
      'nema-6-20r',
      'nema-6-30r',
      'nema-6-50r',
      'nema-10-30r',
      'nema-10-50r',
      'nema-14-20r',
      'nema-14-30r',
      'nema-14-50r',
      'nema-14-60r',
      'nema-l1-15r',
      'nema-l5-15r',
      'nema-l5-20r',
      'nema-l5-30r',
      'nema-l5-50r',
      'nema-l6-15r',
      'nema-l6-20r',
      'nema-l6-30r',
      'nema-l6-50r',
      'nema-l10-30r',
      'nema-l14-20r',
      'nema-l14-30r',
      'nema-l14-50r',
      'nema-l14-60r',
      'nema-l21-20r',
      'nema-l21-30r',
      'CS6360C',
      'CS6364C',
      'CS8164C',
      'CS8264C',
      'CS8364C',
      'CS8464C',
      'ita-e',
      'ita-f',
      'ita-g',
      'ita-h',
      'ita-i',
      'ita-j',
      'ita-k',
      'ita-l',
      'ita-m',
      'ita-n',
      'ita-o',
      'hdot-cx',
    ]),
  ),
})

export type WritablePowerOutletTemplate = Schema.Schema.Type<
  typeof WritablePowerOutletTemplateSchema
>

export const WritablePowerPanelSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ),
  powerfeed_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
  rack_group: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  site: Schema.Number.check(Schema.isInt()),
})

export type WritablePowerPanel = Schema.Schema.Type<typeof WritablePowerPanelSchema>

export const WritablePowerPortSchema = Schema.Struct({
  allocated_draw: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(32767),
      ),
    ).annotate({ description: 'Allocated power draw (watts)' }),
  ),
  cable: Schema.optionalKey(NestedCableSchema),
  connected_endpoint: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: '\nReturn the appropriate serializer for the type of connected object.\n',
      readOnly: true,
    }),
  ),
  connected_endpoint_type: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  connection_status: Schema.optionalKey(Schema.Literals([false, true])),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ),
  ),
  device: Schema.Number.check(Schema.isInt()),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  maximum_draw: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(32767),
      ),
    ).annotate({ description: 'Maximum power draw (watts)' }),
  ),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ),
  tags: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
    ),
  ),
  type: Schema.optionalKey(
    Schema.Literals([
      'iec-60320-c6',
      'iec-60320-c8',
      'iec-60320-c14',
      'iec-60320-c16',
      'iec-60320-c20',
      'iec-60309-p-n-e-4h',
      'iec-60309-p-n-e-6h',
      'iec-60309-p-n-e-9h',
      'iec-60309-2p-e-4h',
      'iec-60309-2p-e-6h',
      'iec-60309-2p-e-9h',
      'iec-60309-3p-e-4h',
      'iec-60309-3p-e-6h',
      'iec-60309-3p-e-9h',
      'iec-60309-3p-n-e-4h',
      'iec-60309-3p-n-e-6h',
      'iec-60309-3p-n-e-9h',
      'nema-1-15p',
      'nema-5-15p',
      'nema-5-20p',
      'nema-5-30p',
      'nema-5-50p',
      'nema-6-15p',
      'nema-6-20p',
      'nema-6-30p',
      'nema-6-50p',
      'nema-10-30p',
      'nema-10-50p',
      'nema-14-20p',
      'nema-14-30p',
      'nema-14-50p',
      'nema-14-60p',
      'nema-l1-15p',
      'nema-l5-15p',
      'nema-l5-20p',
      'nema-l5-30p',
      'nema-l5-50p',
      'nema-l6-15p',
      'nema-l6-20p',
      'nema-l6-30p',
      'nema-l6-50p',
      'nema-l10-30p',
      'nema-l14-20p',
      'nema-l14-30p',
      'nema-l14-50p',
      'nema-l14-60p',
      'nema-l21-20p',
      'nema-l21-30p',
      'cs6361c',
      'cs6365c',
      'cs8165c',
      'cs8265c',
      'cs8365c',
      'cs8465c',
      'ita-e',
      'ita-f',
      'ita-ef',
      'ita-g',
      'ita-h',
      'ita-i',
      'ita-j',
      'ita-k',
      'ita-l',
      'ita-m',
      'ita-n',
      'ita-o',
    ]).annotate({ description: 'Physical port type' }),
  ),
})

export type WritablePowerPort = Schema.Schema.Type<typeof WritablePowerPortSchema>

export const WritablePowerPortTemplateSchema = Schema.Struct({
  allocated_draw: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(32767),
      ),
    ).annotate({ description: 'Allocated power draw (watts)' }),
  ),
  device_type: Schema.Number.check(Schema.isInt()),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  maximum_draw: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(32767),
      ),
    ).annotate({ description: 'Maximum power draw (watts)' }),
  ),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals([
      'iec-60320-c6',
      'iec-60320-c8',
      'iec-60320-c14',
      'iec-60320-c16',
      'iec-60320-c20',
      'iec-60309-p-n-e-4h',
      'iec-60309-p-n-e-6h',
      'iec-60309-p-n-e-9h',
      'iec-60309-2p-e-4h',
      'iec-60309-2p-e-6h',
      'iec-60309-2p-e-9h',
      'iec-60309-3p-e-4h',
      'iec-60309-3p-e-6h',
      'iec-60309-3p-e-9h',
      'iec-60309-3p-n-e-4h',
      'iec-60309-3p-n-e-6h',
      'iec-60309-3p-n-e-9h',
      'nema-1-15p',
      'nema-5-15p',
      'nema-5-20p',
      'nema-5-30p',
      'nema-5-50p',
      'nema-6-15p',
      'nema-6-20p',
      'nema-6-30p',
      'nema-6-50p',
      'nema-10-30p',
      'nema-10-50p',
      'nema-14-20p',
      'nema-14-30p',
      'nema-14-50p',
      'nema-14-60p',
      'nema-l1-15p',
      'nema-l5-15p',
      'nema-l5-20p',
      'nema-l5-30p',
      'nema-l5-50p',
      'nema-l6-15p',
      'nema-l6-20p',
      'nema-l6-30p',
      'nema-l6-50p',
      'nema-l10-30p',
      'nema-l14-20p',
      'nema-l14-30p',
      'nema-l14-50p',
      'nema-l14-60p',
      'nema-l21-20p',
      'nema-l21-30p',
      'cs6361c',
      'cs6365c',
      'cs8165c',
      'cs8265c',
      'cs8365c',
      'cs8465c',
      'ita-e',
      'ita-f',
      'ita-ef',
      'ita-g',
      'ita-h',
      'ita-i',
      'ita-j',
      'ita-k',
      'ita-l',
      'ita-m',
      'ita-n',
      'ita-o',
    ]),
  ),
})

export type WritablePowerPortTemplate = Schema.Schema.Type<typeof WritablePowerPortTemplateSchema>

export const WritablePrefixSchema = Schema.Struct({
  created: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  custom_fields: Schema.Struct({}).pipe(Schema.withDecodingDefault(Effect.succeed({}))),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ),
  ),
  family: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  is_pool: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'All IP addresses within this prefix are considered usable',
    }),
  ),
  last_updated: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  prefix: Schema.String.annotate({ description: 'IPv4 or IPv6 network with mask' }),
  role: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'The primary function of this prefix',
    }),
  ),
  site: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  status: Schema.optionalKey(
    Schema.Literals(['container', 'active', 'reserved', 'deprecated']).annotate({
      description: 'Operational status of this prefix',
    }),
  ),
  tags: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
    ),
  ),
  tenant: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  vlan: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  vrf: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
})

export type WritablePrefix = Schema.Schema.Type<typeof WritablePrefixSchema>

export const WritableRackSchema = Schema.Struct({
  asset_tag: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    ).annotate({ description: 'A unique tag used to identify this rack' }),
  ),
  comments: Schema.optionalKey(Schema.String),
  created: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  custom_fields: Schema.Struct({}).pipe(Schema.withDecodingDefault(Effect.succeed({}))),
  desc_units: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Units are numbered top-to-bottom' }),
  ),
  device_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
  display_name: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  facility_id: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    ).annotate({ description: 'Locally-assigned identifier' }),
  ),
  group: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({ description: 'Assigned group' }),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  last_updated: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ),
  outer_depth: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(32767),
      ),
    ).annotate({ description: 'Outer dimension of rack (depth)' }),
  ),
  outer_unit: Schema.optionalKey(Schema.Literals(['mm', 'in'])),
  outer_width: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(32767),
      ),
    ).annotate({ description: 'Outer dimension of rack (width)' }),
  ),
  powerfeed_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
  role: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({ description: 'Functional role' }),
  ),
  serial: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ),
  ),
  site: Schema.Number.check(Schema.isInt()),
  status: Schema.optionalKey(
    Schema.Literals(['reserved', 'available', 'planned', 'active', 'deprecated']),
  ),
  tags: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
    ),
  ),
  tenant: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  type: Schema.optionalKey(
    Schema.Literals([
      '2-post-frame',
      '4-post-frame',
      '4-post-cabinet',
      'wall-frame',
      'wall-cabinet',
    ]),
  ),
  u_height: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(100),
    ).annotate({ description: 'Height in rack units' }),
  ),
  width: Schema.optionalKey(
    Schema.Literals([10, 19, 21, 23]).annotate({ description: 'Rail-to-rail width' }),
  ),
})

export type WritableRack = Schema.Schema.Type<typeof WritableRackSchema>

export const WritableRackGroupSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ),
  parent: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  rack_count: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  site: Schema.Number.check(Schema.isInt()),
  slug: Schema.String.check(
    Schema.isPattern(/^[-a-zA-Z0-9_]+$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ),
})

export type WritableRackGroup = Schema.Schema.Type<typeof WritableRackGroupSchema>

export const WritableRackReservationSchema = Schema.Struct({
  created: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  description: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  rack: Schema.Number.check(Schema.isInt()),
  tenant: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  units: Schema.Array(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(32767),
    ),
  ),
  user: Schema.Number.check(Schema.isInt()),
})

export type WritableRackReservation = Schema.Schema.Type<typeof WritableRackReservationSchema>

export const WritableRearPortSchema = Schema.Struct({
  cable: Schema.optionalKey(NestedCableSchema),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ),
  ),
  device: Schema.Number.check(Schema.isInt()),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
  positions: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(64),
    ),
  ),
  tags: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
    ),
  ),
  type: Schema.Literals([
    '8p8c',
    '110-punch',
    'bnc',
    'mrj21',
    'fc',
    'lc',
    'lc-apc',
    'lsh',
    'lsh-apc',
    'mpo',
    'mtrj',
    'sc',
    'sc-apc',
    'st',
  ]),
})

export type WritableRearPort = Schema.Schema.Type<typeof WritableRearPortSchema>

export const WritableRearPortTemplateSchema = Schema.Struct({
  device_type: Schema.Number.check(Schema.isInt()),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
  positions: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(64),
    ),
  ),
  type: Schema.Literals([
    '8p8c',
    '110-punch',
    'bnc',
    'mrj21',
    'fc',
    'lc',
    'lc-apc',
    'lsh',
    'lsh-apc',
    'mpo',
    'mtrj',
    'sc',
    'sc-apc',
    'st',
  ]),
})

export type WritableRearPortTemplate = Schema.Schema.Type<typeof WritableRearPortTemplateSchema>

export const WritableRegionSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ),
  parent: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  site_count: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  slug: Schema.String.check(
    Schema.isPattern(/^[-a-zA-Z0-9_]+$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ),
})

export type WritableRegion = Schema.Schema.Type<typeof WritableRegionSchema>

export const WritableSecretSchema = Schema.Struct({
  created: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  custom_fields: Schema.Struct({}).pipe(Schema.withDecodingDefault(Effect.succeed({}))),
  device: Schema.Number.check(Schema.isInt()),
  hash: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ readOnly: true }),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  last_updated: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ),
  ),
  plaintext: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  role: Schema.Number.check(Schema.isInt()),
  tags: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
    ),
  ),
})

export type WritableSecret = Schema.Schema.Type<typeof WritableSecretSchema>

export const WritableServiceSchema = Schema.Struct({
  created: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  custom_fields: Schema.Struct({}).pipe(Schema.withDecodingDefault(Effect.succeed({}))),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ),
  ),
  device: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  ipaddresses: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt())).check(Schema.isUnique()),
  ),
  last_updated: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 30, {
      expected: 'a string of at most 30 characters',
    }),
  ),
  port: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(65535),
  ),
  protocol: Schema.Literals(['tcp', 'udp']),
  tags: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
    ),
  ),
  virtual_machine: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
})

export type WritableService = Schema.Schema.Type<typeof WritableServiceSchema>

export const WritableSiteSchema = Schema.Struct({
  asn: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(4294967295),
      ),
    ).annotate({ description: '32-bit autonomous system number' }),
  ),
  circuit_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
  comments: Schema.optionalKey(Schema.String),
  contact_email: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
      Schema.makeFilter((input) => [...input].length <= 254, {
        expected: 'a string of at most 254 characters',
      }),
    ),
  ),
  contact_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ),
  ),
  contact_phone: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 20, {
        expected: 'a string of at most 20 characters',
      }),
    ),
  ),
  created: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  custom_fields: Schema.Struct({}).pipe(Schema.withDecodingDefault(Effect.succeed({}))),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ),
  ),
  device_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
  facility: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ).annotate({ description: 'Local facility ID or description' }),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  last_updated: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  latitude: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'GPS coordinate (latitude)' }),
  ),
  longitude: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'GPS coordinate (longitude)' }),
  ),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ),
  physical_address: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ),
  ),
  prefix_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
  rack_count: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  region: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  shipping_address: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ),
  ),
  slug: Schema.String.check(
    Schema.isPattern(/^[-a-zA-Z0-9_]+$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ),
  status: Schema.optionalKey(Schema.Literals(['active', 'planned', 'retired'])),
  tags: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
    ),
  ),
  tenant: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  time_zone: Schema.optionalKey(Schema.String),
  virtualmachine_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
  vlan_count: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
})

export type WritableSite = Schema.Schema.Type<typeof WritableSiteSchema>

export const WritableTenantSchema = Schema.Struct({
  circuit_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
  cluster_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
  comments: Schema.optionalKey(Schema.String),
  created: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  custom_fields: Schema.Struct({}).pipe(Schema.withDecodingDefault(Effect.succeed({}))),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ),
  ),
  device_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
  group: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  ipaddress_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
  last_updated: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 30, {
      expected: 'a string of at most 30 characters',
    }),
  ),
  prefix_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
  rack_count: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  site_count: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  slug: Schema.String.check(
    Schema.isPattern(/^[-a-zA-Z0-9_]+$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ),
  tags: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
    ),
  ),
  virtualmachine_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
  vlan_count: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  vrf_count: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
})

export type WritableTenant = Schema.Schema.Type<typeof WritableTenantSchema>

export const WritableTenantGroupSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ),
  parent: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  slug: Schema.String.check(
    Schema.isPattern(/^[-a-zA-Z0-9_]+$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ),
  tenant_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
})

export type WritableTenantGroup = Schema.Schema.Type<typeof WritableTenantGroupSchema>

export const WritableVLANSchema = Schema.Struct({
  created: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  custom_fields: Schema.Struct({}).pipe(Schema.withDecodingDefault(Effect.succeed({}))),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ),
  ),
  display_name: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  group: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  last_updated: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
  prefix_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
  role: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  site: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  status: Schema.optionalKey(Schema.Literals(['active', 'reserved', 'deprecated'])),
  tags: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
    ),
  ),
  tenant: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  vid: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(4094),
  ),
})

export type WritableVLAN = Schema.Schema.Type<typeof WritableVLANSchema>

export const WritableVLANGroupSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ),
  site: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  slug: Schema.String.check(
    Schema.isPattern(/^[-a-zA-Z0-9_]+$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ),
  vlan_count: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
})

export type WritableVLANGroup = Schema.Schema.Type<typeof WritableVLANGroupSchema>

export const WritableVRFSchema = Schema.Struct({
  created: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  custom_fields: Schema.Struct({}).pipe(Schema.withDecodingDefault(Effect.succeed({}))),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ),
  ),
  display_name: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  enforce_unique: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Prevent duplicate prefixes/IP addresses within this VRF',
    }),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  ipaddress_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
  last_updated: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ),
  prefix_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
  rd: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 21, {
          expected: 'a string of at most 21 characters',
        }),
      ),
    ).annotate({ description: 'Unique route distinguisher (as defined in RFC 4364)' }),
  ),
  tags: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
    ),
  ),
  tenant: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
})

export type WritableVRF = Schema.Schema.Type<typeof WritableVRFSchema>

export const WritableVirtualChassisSchema = Schema.Struct({
  domain: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 30, {
        expected: 'a string of at most 30 characters',
      }),
    ),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  master: Schema.Number.check(Schema.isInt()),
  member_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
  tags: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
    ),
  ),
})

export type WritableVirtualChassis = Schema.Schema.Type<typeof WritableVirtualChassisSchema>

export const WritableVirtualMachineInterfaceSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ),
  ),
  enabled: Schema.optionalKey(Schema.Boolean),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  mac_address: Schema.optionalKey(Schema.NullOr(Schema.String)),
  mode: Schema.optionalKey(Schema.Literals(['access', 'tagged', 'tagged-all'])),
  mtu: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(65536),
      ),
    ),
  ),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
  tagged_vlans: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt())).check(Schema.isUnique()),
  ),
  tags: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
    ),
  ),
  type: Schema.Literals([
    'virtual',
    'lag',
    '100base-tx',
    '1000base-t',
    '2.5gbase-t',
    '5gbase-t',
    '10gbase-t',
    '10gbase-cx4',
    '1000base-x-gbic',
    '1000base-x-sfp',
    '10gbase-x-sfpp',
    '10gbase-x-xfp',
    '10gbase-x-xenpak',
    '10gbase-x-x2',
    '25gbase-x-sfp28',
    '40gbase-x-qsfpp',
    '50gbase-x-sfp28',
    '100gbase-x-cfp',
    '100gbase-x-cfp2',
    '200gbase-x-cfp2',
    '100gbase-x-cfp4',
    '100gbase-x-cpak',
    '100gbase-x-qsfp28',
    '200gbase-x-qsfp56',
    '400gbase-x-qsfpdd',
    '400gbase-x-osfp',
    'ieee802.11a',
    'ieee802.11g',
    'ieee802.11n',
    'ieee802.11ac',
    'ieee802.11ad',
    'ieee802.11ax',
    'gsm',
    'cdma',
    'lte',
    'sonet-oc3',
    'sonet-oc12',
    'sonet-oc48',
    'sonet-oc192',
    'sonet-oc768',
    'sonet-oc1920',
    'sonet-oc3840',
    '1gfc-sfp',
    '2gfc-sfp',
    '4gfc-sfp',
    '8gfc-sfpp',
    '16gfc-sfpp',
    '32gfc-sfp28',
    '128gfc-sfp28',
    'infiniband-sdr',
    'infiniband-ddr',
    'infiniband-qdr',
    'infiniband-fdr10',
    'infiniband-fdr',
    'infiniband-edr',
    'infiniband-hdr',
    'infiniband-ndr',
    'infiniband-xdr',
    't1',
    'e1',
    't3',
    'e3',
    'cisco-stackwise',
    'cisco-stackwise-plus',
    'cisco-flexstack',
    'cisco-flexstack-plus',
    'juniper-vcp',
    'extreme-summitstack',
    'extreme-summitstack-128',
    'extreme-summitstack-256',
    'extreme-summitstack-512',
    'other',
  ]),
  untagged_vlan: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  virtual_machine: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
})

export type WritableVirtualMachineInterface = Schema.Schema.Type<
  typeof WritableVirtualMachineInterfaceSchema
>

export const WritableVirtualMachineWithConfigContextSchema = Schema.Struct({
  cluster: Schema.Number.check(Schema.isInt()),
  comments: Schema.optionalKey(Schema.String),
  config_context: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({ readOnly: true }),
  ),
  created: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  custom_fields: Schema.Struct({}).pipe(Schema.withDecodingDefault(Effect.succeed({}))),
  disk: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(2147483647),
      ),
    ),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  last_updated: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  local_context_data: Schema.optionalKey(Schema.NullOr(Schema.String)),
  memory: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(2147483647),
      ),
    ),
  ),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
  platform: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  primary_ip: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  primary_ip4: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  primary_ip6: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  role: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  site: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  status: Schema.optionalKey(
    Schema.Literals(['offline', 'active', 'planned', 'staged', 'failed', 'decommissioning']),
  ),
  tags: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
    ),
  ),
  tenant: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  vcpus: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(32767),
      ),
    ),
  ),
})

export type WritableVirtualMachineWithConfigContext = Schema.Schema.Type<
  typeof WritableVirtualMachineWithConfigContextSchema
>

export const BearerSecurityScheme = { in: 'header', name: 'Authorization', type: 'apiKey' }

export const CircuitTypeRequestBody = {
  content: { 'application/json': { schema: CircuitTypeSchema } },
  required: true,
}
export const ClusterGroupRequestBody = {
  content: { 'application/json': { schema: ClusterGroupSchema } },
  required: true,
}
export const ClusterTypeRequestBody = {
  content: { 'application/json': { schema: ClusterTypeSchema } },
  required: true,
}
export const DeviceRoleRequestBody = {
  content: { 'application/json': { schema: DeviceRoleSchema } },
  required: true,
}
export const GraphRequestBody = {
  content: { 'application/json': { schema: GraphSchema } },
  required: true,
}
export const ImageAttachmentRequestBody = {
  content: { 'application/json': { schema: ImageAttachmentSchema } },
  required: true,
}
export const ManufacturerRequestBody = {
  content: { 'application/json': { schema: ManufacturerSchema } },
  required: true,
}
export const ProviderRequestBody = {
  content: { 'application/json': { schema: ProviderSchema } },
  required: true,
}
export const RIRRequestBody = {
  content: { 'application/json': { schema: RIRSchema } },
  required: true,
}
export const RackRoleRequestBody = {
  content: { 'application/json': { schema: RackRoleSchema } },
  required: true,
}
export const RoleRequestBody = {
  content: { 'application/json': { schema: RoleSchema } },
  required: true,
}
export const SecretRoleRequestBody = {
  content: { 'application/json': { schema: SecretRoleSchema } },
  required: true,
}
export const TagRequestBody = {
  content: { 'application/json': { schema: TagSchema } },
  required: true,
}
export const WritableAggregateRequestBody = {
  content: { 'application/json': { schema: WritableAggregateSchema } },
  required: true,
}
export const WritableCableRequestBody = {
  content: { 'application/json': { schema: WritableCableSchema } },
  required: true,
}
export const WritableCircuitRequestBody = {
  content: { 'application/json': { schema: WritableCircuitSchema } },
  required: true,
}
export const WritableCircuitTerminationRequestBody = {
  content: { 'application/json': { schema: WritableCircuitTerminationSchema } },
  required: true,
}
export const WritableClusterRequestBody = {
  content: { 'application/json': { schema: WritableClusterSchema } },
  required: true,
}
export const WritableConfigContextRequestBody = {
  content: { 'application/json': { schema: WritableConfigContextSchema } },
  required: true,
}
export const WritableConsolePortRequestBody = {
  content: { 'application/json': { schema: WritableConsolePortSchema } },
  required: true,
}
export const WritableConsolePortTemplateRequestBody = {
  content: { 'application/json': { schema: WritableConsolePortTemplateSchema } },
  required: true,
}
export const WritableConsoleServerPortRequestBody = {
  content: { 'application/json': { schema: WritableConsoleServerPortSchema } },
  required: true,
}
export const WritableConsoleServerPortTemplateRequestBody = {
  content: { 'application/json': { schema: WritableConsoleServerPortTemplateSchema } },
  required: true,
}
export const WritableDeviceBayRequestBody = {
  content: { 'application/json': { schema: WritableDeviceBaySchema } },
  required: true,
}
export const WritableDeviceBayTemplateRequestBody = {
  content: { 'application/json': { schema: WritableDeviceBayTemplateSchema } },
  required: true,
}
export const WritableDeviceInterfaceRequestBody = {
  content: { 'application/json': { schema: WritableDeviceInterfaceSchema } },
  required: true,
}
export const WritableDeviceTypeRequestBody = {
  content: { 'application/json': { schema: WritableDeviceTypeSchema } },
  required: true,
}
export const WritableDeviceWithConfigContextRequestBody = {
  content: { 'application/json': { schema: WritableDeviceWithConfigContextSchema } },
  required: true,
}
export const WritableExportTemplateRequestBody = {
  content: { 'application/json': { schema: WritableExportTemplateSchema } },
  required: true,
}
export const WritableFrontPortRequestBody = {
  content: { 'application/json': { schema: WritableFrontPortSchema } },
  required: true,
}
export const WritableFrontPortTemplateRequestBody = {
  content: { 'application/json': { schema: WritableFrontPortTemplateSchema } },
  required: true,
}
export const WritableIPAddressRequestBody = {
  content: { 'application/json': { schema: WritableIPAddressSchema } },
  required: true,
}
export const WritableInterfaceTemplateRequestBody = {
  content: { 'application/json': { schema: WritableInterfaceTemplateSchema } },
  required: true,
}
export const WritableInventoryItemRequestBody = {
  content: { 'application/json': { schema: WritableInventoryItemSchema } },
  required: true,
}
export const WritablePlatformRequestBody = {
  content: { 'application/json': { schema: WritablePlatformSchema } },
  required: true,
}
export const WritablePowerFeedRequestBody = {
  content: { 'application/json': { schema: WritablePowerFeedSchema } },
  required: true,
}
export const WritablePowerOutletRequestBody = {
  content: { 'application/json': { schema: WritablePowerOutletSchema } },
  required: true,
}
export const WritablePowerOutletTemplateRequestBody = {
  content: { 'application/json': { schema: WritablePowerOutletTemplateSchema } },
  required: true,
}
export const WritablePowerPanelRequestBody = {
  content: { 'application/json': { schema: WritablePowerPanelSchema } },
  required: true,
}
export const WritablePowerPortRequestBody = {
  content: { 'application/json': { schema: WritablePowerPortSchema } },
  required: true,
}
export const WritablePowerPortTemplateRequestBody = {
  content: { 'application/json': { schema: WritablePowerPortTemplateSchema } },
  required: true,
}
export const WritablePrefixRequestBody = {
  content: { 'application/json': { schema: WritablePrefixSchema } },
  required: true,
}
export const WritableRackRequestBody = {
  content: { 'application/json': { schema: WritableRackSchema } },
  required: true,
}
export const WritableRackGroupRequestBody = {
  content: { 'application/json': { schema: WritableRackGroupSchema } },
  required: true,
}
export const WritableRackReservationRequestBody = {
  content: { 'application/json': { schema: WritableRackReservationSchema } },
  required: true,
}
export const WritableRearPortRequestBody = {
  content: { 'application/json': { schema: WritableRearPortSchema } },
  required: true,
}
export const WritableRearPortTemplateRequestBody = {
  content: { 'application/json': { schema: WritableRearPortTemplateSchema } },
  required: true,
}
export const WritableRegionRequestBody = {
  content: { 'application/json': { schema: WritableRegionSchema } },
  required: true,
}
export const WritableSecretRequestBody = {
  content: { 'application/json': { schema: WritableSecretSchema } },
  required: true,
}
export const WritableServiceRequestBody = {
  content: { 'application/json': { schema: WritableServiceSchema } },
  required: true,
}
export const WritableSiteRequestBody = {
  content: { 'application/json': { schema: WritableSiteSchema } },
  required: true,
}
export const WritableTenantRequestBody = {
  content: { 'application/json': { schema: WritableTenantSchema } },
  required: true,
}
export const WritableTenantGroupRequestBody = {
  content: { 'application/json': { schema: WritableTenantGroupSchema } },
  required: true,
}
export const WritableVLANRequestBody = {
  content: { 'application/json': { schema: WritableVLANSchema } },
  required: true,
}
export const WritableVLANGroupRequestBody = {
  content: { 'application/json': { schema: WritableVLANGroupSchema } },
  required: true,
}
export const WritableVRFRequestBody = {
  content: { 'application/json': { schema: WritableVRFSchema } },
  required: true,
}
export const WritableVirtualChassisRequestBody = {
  content: { 'application/json': { schema: WritableVirtualChassisSchema } },
  required: true,
}
export const WritableVirtualMachineInterfaceRequestBody = {
  content: { 'application/json': { schema: WritableVirtualMachineInterfaceSchema } },
  required: true,
}
export const WritableVirtualMachineWithConfigContextRequestBody = {
  content: { 'application/json': { schema: WritableVirtualMachineWithConfigContextSchema } },
  required: true,
}

export const getCircuitsCircuitTerminationsIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      term_side: Schema.optionalKey(Schema.String),
      port_speed: Schema.optionalKey(Schema.String),
      upstream_speed: Schema.optionalKey(Schema.String),
      xconnect_id: Schema.optionalKey(Schema.String),
      q: Schema.optionalKey(Schema.String),
      circuit_id: Schema.optionalKey(Schema.String),
      site_id: Schema.optionalKey(Schema.String),
      site: Schema.optionalKey(Schema.String),
      term_side__n: Schema.optionalKey(Schema.String),
      port_speed__n: Schema.optionalKey(Schema.String),
      port_speed__lte: Schema.optionalKey(Schema.String),
      port_speed__lt: Schema.optionalKey(Schema.String),
      port_speed__gte: Schema.optionalKey(Schema.String),
      port_speed__gt: Schema.optionalKey(Schema.String),
      upstream_speed__n: Schema.optionalKey(Schema.String),
      upstream_speed__lte: Schema.optionalKey(Schema.String),
      upstream_speed__lt: Schema.optionalKey(Schema.String),
      upstream_speed__gte: Schema.optionalKey(Schema.String),
      upstream_speed__gt: Schema.optionalKey(Schema.String),
      xconnect_id__n: Schema.optionalKey(Schema.String),
      xconnect_id__ic: Schema.optionalKey(Schema.String),
      xconnect_id__nic: Schema.optionalKey(Schema.String),
      xconnect_id__iew: Schema.optionalKey(Schema.String),
      xconnect_id__niew: Schema.optionalKey(Schema.String),
      xconnect_id__isw: Schema.optionalKey(Schema.String),
      xconnect_id__nisw: Schema.optionalKey(Schema.String),
      xconnect_id__ie: Schema.optionalKey(Schema.String),
      xconnect_id__nie: Schema.optionalKey(Schema.String),
      circuit_id__n: Schema.optionalKey(Schema.String),
      site_id__n: Schema.optionalKey(Schema.String),
      site__n: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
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
      offset: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: Schema.Number.check(Schema.isInt()),
      next: Schema.optionalKey(
        Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
      ),
      previous: Schema.optionalKey(
        Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
      ),
      results: Schema.Array(CircuitTerminationSchema),
    }),
  ),
})

export const postCircuitsCircuitTerminationsIndexHandler = defineHandler({
  json: Schema.toStandardSchemaV1(WritableCircuitTerminationSchema),
  response: Schema.toStandardSchemaV1(CircuitTerminationSchema),
})

export const getCircuitsCircuitTerminationsIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(CircuitTerminationSchema),
})

export const putCircuitsCircuitTerminationsIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  json: Schema.toStandardSchemaV1(WritableCircuitTerminationSchema),
  response: Schema.toStandardSchemaV1(CircuitTerminationSchema),
})

export const deleteCircuitsCircuitTerminationsIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
})

export const patchCircuitsCircuitTerminationsIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  json: Schema.toStandardSchemaV1(WritableCircuitTerminationSchema),
  response: Schema.toStandardSchemaV1(CircuitTerminationSchema),
})

export const getCircuitsCircuitTypesIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.optionalKey(Schema.String),
      name: Schema.optionalKey(Schema.String),
      slug: Schema.optionalKey(Schema.String),
      q: Schema.optionalKey(Schema.String),
      id__n: Schema.optionalKey(Schema.String),
      id__lte: Schema.optionalKey(Schema.String),
      id__lt: Schema.optionalKey(Schema.String),
      id__gte: Schema.optionalKey(Schema.String),
      id__gt: Schema.optionalKey(Schema.String),
      name__n: Schema.optionalKey(Schema.String),
      name__ic: Schema.optionalKey(Schema.String),
      name__nic: Schema.optionalKey(Schema.String),
      name__iew: Schema.optionalKey(Schema.String),
      name__niew: Schema.optionalKey(Schema.String),
      name__isw: Schema.optionalKey(Schema.String),
      name__nisw: Schema.optionalKey(Schema.String),
      name__ie: Schema.optionalKey(Schema.String),
      name__nie: Schema.optionalKey(Schema.String),
      slug__n: Schema.optionalKey(Schema.String),
      slug__ic: Schema.optionalKey(Schema.String),
      slug__nic: Schema.optionalKey(Schema.String),
      slug__iew: Schema.optionalKey(Schema.String),
      slug__niew: Schema.optionalKey(Schema.String),
      slug__isw: Schema.optionalKey(Schema.String),
      slug__nisw: Schema.optionalKey(Schema.String),
      slug__ie: Schema.optionalKey(Schema.String),
      slug__nie: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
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
      offset: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: Schema.Number.check(Schema.isInt()),
      next: Schema.optionalKey(
        Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
      ),
      previous: Schema.optionalKey(
        Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
      ),
      results: Schema.Array(CircuitTypeSchema),
    }),
  ),
})

export const postCircuitsCircuitTypesIndexHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CircuitTypeSchema),
  response: Schema.toStandardSchemaV1(CircuitTypeSchema),
})

export const getCircuitsCircuitTypesIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(CircuitTypeSchema),
})

export const putCircuitsCircuitTypesIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  json: Schema.toStandardSchemaV1(CircuitTypeSchema),
  response: Schema.toStandardSchemaV1(CircuitTypeSchema),
})

export const deleteCircuitsCircuitTypesIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
})

export const patchCircuitsCircuitTypesIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  json: Schema.toStandardSchemaV1(CircuitTypeSchema),
  response: Schema.toStandardSchemaV1(CircuitTypeSchema),
})

export const getCircuitsCircuitsIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.optionalKey(Schema.String),
      cid: Schema.optionalKey(Schema.String),
      install_date: Schema.optionalKey(Schema.String),
      commit_rate: Schema.optionalKey(Schema.String),
      tenant_group_id: Schema.optionalKey(Schema.String),
      tenant_group: Schema.optionalKey(Schema.String),
      tenant_id: Schema.optionalKey(Schema.String),
      tenant: Schema.optionalKey(Schema.String),
      created: Schema.optionalKey(Schema.String),
      created__gte: Schema.optionalKey(Schema.String),
      created__lte: Schema.optionalKey(Schema.String),
      last_updated: Schema.optionalKey(Schema.String),
      last_updated__gte: Schema.optionalKey(Schema.String),
      last_updated__lte: Schema.optionalKey(Schema.String),
      q: Schema.optionalKey(Schema.String),
      provider_id: Schema.optionalKey(Schema.String),
      provider: Schema.optionalKey(Schema.String),
      type_id: Schema.optionalKey(Schema.String),
      type: Schema.optionalKey(Schema.String),
      status: Schema.optionalKey(Schema.String),
      site_id: Schema.optionalKey(Schema.String),
      site: Schema.optionalKey(Schema.String),
      region_id: Schema.optionalKey(Schema.String),
      region: Schema.optionalKey(Schema.String),
      tag: Schema.optionalKey(Schema.String),
      id__n: Schema.optionalKey(Schema.String),
      id__lte: Schema.optionalKey(Schema.String),
      id__lt: Schema.optionalKey(Schema.String),
      id__gte: Schema.optionalKey(Schema.String),
      id__gt: Schema.optionalKey(Schema.String),
      cid__n: Schema.optionalKey(Schema.String),
      cid__ic: Schema.optionalKey(Schema.String),
      cid__nic: Schema.optionalKey(Schema.String),
      cid__iew: Schema.optionalKey(Schema.String),
      cid__niew: Schema.optionalKey(Schema.String),
      cid__isw: Schema.optionalKey(Schema.String),
      cid__nisw: Schema.optionalKey(Schema.String),
      cid__ie: Schema.optionalKey(Schema.String),
      cid__nie: Schema.optionalKey(Schema.String),
      install_date__n: Schema.optionalKey(Schema.String),
      install_date__lte: Schema.optionalKey(Schema.String),
      install_date__lt: Schema.optionalKey(Schema.String),
      install_date__gte: Schema.optionalKey(Schema.String),
      install_date__gt: Schema.optionalKey(Schema.String),
      commit_rate__n: Schema.optionalKey(Schema.String),
      commit_rate__lte: Schema.optionalKey(Schema.String),
      commit_rate__lt: Schema.optionalKey(Schema.String),
      commit_rate__gte: Schema.optionalKey(Schema.String),
      commit_rate__gt: Schema.optionalKey(Schema.String),
      tenant_group_id__n: Schema.optionalKey(Schema.String),
      tenant_group__n: Schema.optionalKey(Schema.String),
      tenant_id__n: Schema.optionalKey(Schema.String),
      tenant__n: Schema.optionalKey(Schema.String),
      provider_id__n: Schema.optionalKey(Schema.String),
      provider__n: Schema.optionalKey(Schema.String),
      type_id__n: Schema.optionalKey(Schema.String),
      type__n: Schema.optionalKey(Schema.String),
      status__n: Schema.optionalKey(Schema.String),
      site_id__n: Schema.optionalKey(Schema.String),
      site__n: Schema.optionalKey(Schema.String),
      region_id__n: Schema.optionalKey(Schema.String),
      region__n: Schema.optionalKey(Schema.String),
      tag__n: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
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
      offset: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: Schema.Number.check(Schema.isInt()),
      next: Schema.optionalKey(
        Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
      ),
      previous: Schema.optionalKey(
        Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
      ),
      results: Schema.Array(CircuitSchema),
    }),
  ),
})

export const postCircuitsCircuitsIndexHandler = defineHandler({
  json: Schema.toStandardSchemaV1(WritableCircuitSchema),
  response: Schema.toStandardSchemaV1(CircuitSchema),
})

export const getCircuitsCircuitsIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(CircuitSchema),
})

export const putCircuitsCircuitsIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  json: Schema.toStandardSchemaV1(WritableCircuitSchema),
  response: Schema.toStandardSchemaV1(CircuitSchema),
})

export const deleteCircuitsCircuitsIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
})

export const patchCircuitsCircuitsIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  json: Schema.toStandardSchemaV1(WritableCircuitSchema),
  response: Schema.toStandardSchemaV1(CircuitSchema),
})

export const getCircuitsProvidersIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.optionalKey(Schema.String),
      name: Schema.optionalKey(Schema.String),
      slug: Schema.optionalKey(Schema.String),
      asn: Schema.optionalKey(Schema.String),
      account: Schema.optionalKey(Schema.String),
      created: Schema.optionalKey(Schema.String),
      created__gte: Schema.optionalKey(Schema.String),
      created__lte: Schema.optionalKey(Schema.String),
      last_updated: Schema.optionalKey(Schema.String),
      last_updated__gte: Schema.optionalKey(Schema.String),
      last_updated__lte: Schema.optionalKey(Schema.String),
      q: Schema.optionalKey(Schema.String),
      region_id: Schema.optionalKey(Schema.String),
      region: Schema.optionalKey(Schema.String),
      site_id: Schema.optionalKey(Schema.String),
      site: Schema.optionalKey(Schema.String),
      tag: Schema.optionalKey(Schema.String),
      id__n: Schema.optionalKey(Schema.String),
      id__lte: Schema.optionalKey(Schema.String),
      id__lt: Schema.optionalKey(Schema.String),
      id__gte: Schema.optionalKey(Schema.String),
      id__gt: Schema.optionalKey(Schema.String),
      name__n: Schema.optionalKey(Schema.String),
      name__ic: Schema.optionalKey(Schema.String),
      name__nic: Schema.optionalKey(Schema.String),
      name__iew: Schema.optionalKey(Schema.String),
      name__niew: Schema.optionalKey(Schema.String),
      name__isw: Schema.optionalKey(Schema.String),
      name__nisw: Schema.optionalKey(Schema.String),
      name__ie: Schema.optionalKey(Schema.String),
      name__nie: Schema.optionalKey(Schema.String),
      slug__n: Schema.optionalKey(Schema.String),
      slug__ic: Schema.optionalKey(Schema.String),
      slug__nic: Schema.optionalKey(Schema.String),
      slug__iew: Schema.optionalKey(Schema.String),
      slug__niew: Schema.optionalKey(Schema.String),
      slug__isw: Schema.optionalKey(Schema.String),
      slug__nisw: Schema.optionalKey(Schema.String),
      slug__ie: Schema.optionalKey(Schema.String),
      slug__nie: Schema.optionalKey(Schema.String),
      asn__n: Schema.optionalKey(Schema.String),
      asn__lte: Schema.optionalKey(Schema.String),
      asn__lt: Schema.optionalKey(Schema.String),
      asn__gte: Schema.optionalKey(Schema.String),
      asn__gt: Schema.optionalKey(Schema.String),
      account__n: Schema.optionalKey(Schema.String),
      account__ic: Schema.optionalKey(Schema.String),
      account__nic: Schema.optionalKey(Schema.String),
      account__iew: Schema.optionalKey(Schema.String),
      account__niew: Schema.optionalKey(Schema.String),
      account__isw: Schema.optionalKey(Schema.String),
      account__nisw: Schema.optionalKey(Schema.String),
      account__ie: Schema.optionalKey(Schema.String),
      account__nie: Schema.optionalKey(Schema.String),
      region_id__n: Schema.optionalKey(Schema.String),
      region__n: Schema.optionalKey(Schema.String),
      site_id__n: Schema.optionalKey(Schema.String),
      site__n: Schema.optionalKey(Schema.String),
      tag__n: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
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
      offset: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: Schema.Number.check(Schema.isInt()),
      next: Schema.optionalKey(
        Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
      ),
      previous: Schema.optionalKey(
        Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
      ),
      results: Schema.Array(ProviderSchema),
    }),
  ),
})

export const postCircuitsProvidersIndexHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ProviderSchema),
  response: Schema.toStandardSchemaV1(ProviderSchema),
})

export const getCircuitsProvidersIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(ProviderSchema),
})

export const putCircuitsProvidersIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  json: Schema.toStandardSchemaV1(ProviderSchema),
  response: Schema.toStandardSchemaV1(ProviderSchema),
})

export const deleteCircuitsProvidersIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
})

export const patchCircuitsProvidersIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  json: Schema.toStandardSchemaV1(ProviderSchema),
  response: Schema.toStandardSchemaV1(ProviderSchema),
})

export const getCircuitsProvidersIdGraphsIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(ProviderSchema),
})

export const getDcimCablesIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.optionalKey(Schema.String),
      label: Schema.optionalKey(Schema.String),
      length: Schema.optionalKey(Schema.String),
      length_unit: Schema.optionalKey(Schema.String),
      q: Schema.optionalKey(Schema.String),
      type: Schema.optionalKey(Schema.String),
      status: Schema.optionalKey(Schema.String),
      color: Schema.optionalKey(Schema.String),
      device_id: Schema.optionalKey(Schema.String),
      device: Schema.optionalKey(Schema.String),
      rack_id: Schema.optionalKey(Schema.String),
      rack: Schema.optionalKey(Schema.String),
      site_id: Schema.optionalKey(Schema.String),
      site: Schema.optionalKey(Schema.String),
      tenant_id: Schema.optionalKey(Schema.String),
      tenant: Schema.optionalKey(Schema.String),
      id__n: Schema.optionalKey(Schema.String),
      id__lte: Schema.optionalKey(Schema.String),
      id__lt: Schema.optionalKey(Schema.String),
      id__gte: Schema.optionalKey(Schema.String),
      id__gt: Schema.optionalKey(Schema.String),
      label__n: Schema.optionalKey(Schema.String),
      label__ic: Schema.optionalKey(Schema.String),
      label__nic: Schema.optionalKey(Schema.String),
      label__iew: Schema.optionalKey(Schema.String),
      label__niew: Schema.optionalKey(Schema.String),
      label__isw: Schema.optionalKey(Schema.String),
      label__nisw: Schema.optionalKey(Schema.String),
      label__ie: Schema.optionalKey(Schema.String),
      label__nie: Schema.optionalKey(Schema.String),
      length__n: Schema.optionalKey(Schema.String),
      length__lte: Schema.optionalKey(Schema.String),
      length__lt: Schema.optionalKey(Schema.String),
      length__gte: Schema.optionalKey(Schema.String),
      length__gt: Schema.optionalKey(Schema.String),
      length_unit__n: Schema.optionalKey(Schema.String),
      type__n: Schema.optionalKey(Schema.String),
      status__n: Schema.optionalKey(Schema.String),
      color__n: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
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
      offset: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: Schema.Number.check(Schema.isInt()),
      next: Schema.optionalKey(
        Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
      ),
      previous: Schema.optionalKey(
        Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
      ),
      results: Schema.Array(CableSchema),
    }),
  ),
})

export const postDcimCablesIndexHandler = defineHandler({
  json: Schema.toStandardSchemaV1(WritableCableSchema),
  response: Schema.toStandardSchemaV1(CableSchema),
})

export const getDcimCablesIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(CableSchema),
})

export const putDcimCablesIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  json: Schema.toStandardSchemaV1(WritableCableSchema),
  response: Schema.toStandardSchemaV1(CableSchema),
})

export const deleteDcimCablesIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
})

export const patchDcimCablesIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  json: Schema.toStandardSchemaV1(WritableCableSchema),
  response: Schema.toStandardSchemaV1(CableSchema),
})

export const getDcimConnectedDeviceIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ peer_device: Schema.String, peer_interface: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(DeviceSchema),
})

export const getDcimConsoleConnectionsIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(Schema.String),
      connection_status: Schema.optionalKey(Schema.String),
      site: Schema.optionalKey(Schema.String),
      device_id: Schema.optionalKey(Schema.String),
      device: Schema.optionalKey(Schema.String),
      name__n: Schema.optionalKey(Schema.String),
      name__ic: Schema.optionalKey(Schema.String),
      name__nic: Schema.optionalKey(Schema.String),
      name__iew: Schema.optionalKey(Schema.String),
      name__niew: Schema.optionalKey(Schema.String),
      name__isw: Schema.optionalKey(Schema.String),
      name__nisw: Schema.optionalKey(Schema.String),
      name__ie: Schema.optionalKey(Schema.String),
      name__nie: Schema.optionalKey(Schema.String),
      connection_status__n: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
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
      offset: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: Schema.Number.check(Schema.isInt()),
      next: Schema.optionalKey(
        Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
      ),
      previous: Schema.optionalKey(
        Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
      ),
      results: Schema.Array(ConsolePortSchema),
    }),
  ),
})

export const getDcimConsolePortTemplatesIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.optionalKey(Schema.String),
      name: Schema.optionalKey(Schema.String),
      type: Schema.optionalKey(Schema.String),
      q: Schema.optionalKey(Schema.String),
      devicetype_id: Schema.optionalKey(Schema.String),
      id__n: Schema.optionalKey(Schema.String),
      id__lte: Schema.optionalKey(Schema.String),
      id__lt: Schema.optionalKey(Schema.String),
      id__gte: Schema.optionalKey(Schema.String),
      id__gt: Schema.optionalKey(Schema.String),
      name__n: Schema.optionalKey(Schema.String),
      name__ic: Schema.optionalKey(Schema.String),
      name__nic: Schema.optionalKey(Schema.String),
      name__iew: Schema.optionalKey(Schema.String),
      name__niew: Schema.optionalKey(Schema.String),
      name__isw: Schema.optionalKey(Schema.String),
      name__nisw: Schema.optionalKey(Schema.String),
      name__ie: Schema.optionalKey(Schema.String),
      name__nie: Schema.optionalKey(Schema.String),
      type__n: Schema.optionalKey(Schema.String),
      devicetype_id__n: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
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
      offset: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: Schema.Number.check(Schema.isInt()),
      next: Schema.optionalKey(
        Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
      ),
      previous: Schema.optionalKey(
        Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
      ),
      results: Schema.Array(ConsolePortTemplateSchema),
    }),
  ),
})

export const postDcimConsolePortTemplatesIndexHandler = defineHandler({
  json: Schema.toStandardSchemaV1(WritableConsolePortTemplateSchema),
  response: Schema.toStandardSchemaV1(ConsolePortTemplateSchema),
})

export const getDcimConsolePortTemplatesIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(ConsolePortTemplateSchema),
})

export const putDcimConsolePortTemplatesIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  json: Schema.toStandardSchemaV1(WritableConsolePortTemplateSchema),
  response: Schema.toStandardSchemaV1(ConsolePortTemplateSchema),
})

export const deleteDcimConsolePortTemplatesIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
})

export const patchDcimConsolePortTemplatesIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  json: Schema.toStandardSchemaV1(WritableConsolePortTemplateSchema),
  response: Schema.toStandardSchemaV1(ConsolePortTemplateSchema),
})

export const getDcimConsolePortsIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.optionalKey(Schema.String),
      name: Schema.optionalKey(Schema.String),
      description: Schema.optionalKey(Schema.String),
      connection_status: Schema.optionalKey(Schema.String),
      q: Schema.optionalKey(Schema.String),
      region_id: Schema.optionalKey(Schema.String),
      region: Schema.optionalKey(Schema.String),
      site_id: Schema.optionalKey(Schema.String),
      site: Schema.optionalKey(Schema.String),
      device_id: Schema.optionalKey(Schema.String),
      device: Schema.optionalKey(Schema.String),
      tag: Schema.optionalKey(Schema.String),
      type: Schema.optionalKey(Schema.String),
      cabled: Schema.optionalKey(Schema.String),
      id__n: Schema.optionalKey(Schema.String),
      id__lte: Schema.optionalKey(Schema.String),
      id__lt: Schema.optionalKey(Schema.String),
      id__gte: Schema.optionalKey(Schema.String),
      id__gt: Schema.optionalKey(Schema.String),
      name__n: Schema.optionalKey(Schema.String),
      name__ic: Schema.optionalKey(Schema.String),
      name__nic: Schema.optionalKey(Schema.String),
      name__iew: Schema.optionalKey(Schema.String),
      name__niew: Schema.optionalKey(Schema.String),
      name__isw: Schema.optionalKey(Schema.String),
      name__nisw: Schema.optionalKey(Schema.String),
      name__ie: Schema.optionalKey(Schema.String),
      name__nie: Schema.optionalKey(Schema.String),
      description__n: Schema.optionalKey(Schema.String),
      description__ic: Schema.optionalKey(Schema.String),
      description__nic: Schema.optionalKey(Schema.String),
      description__iew: Schema.optionalKey(Schema.String),
      description__niew: Schema.optionalKey(Schema.String),
      description__isw: Schema.optionalKey(Schema.String),
      description__nisw: Schema.optionalKey(Schema.String),
      description__ie: Schema.optionalKey(Schema.String),
      description__nie: Schema.optionalKey(Schema.String),
      connection_status__n: Schema.optionalKey(Schema.String),
      region_id__n: Schema.optionalKey(Schema.String),
      region__n: Schema.optionalKey(Schema.String),
      site_id__n: Schema.optionalKey(Schema.String),
      site__n: Schema.optionalKey(Schema.String),
      device_id__n: Schema.optionalKey(Schema.String),
      device__n: Schema.optionalKey(Schema.String),
      tag__n: Schema.optionalKey(Schema.String),
      type__n: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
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
      offset: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: Schema.Number.check(Schema.isInt()),
      next: Schema.optionalKey(
        Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
      ),
      previous: Schema.optionalKey(
        Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
      ),
      results: Schema.Array(ConsolePortSchema),
    }),
  ),
})

export const postDcimConsolePortsIndexHandler = defineHandler({
  json: Schema.toStandardSchemaV1(WritableConsolePortSchema),
  response: Schema.toStandardSchemaV1(ConsolePortSchema),
})

export const getDcimConsolePortsIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(ConsolePortSchema),
})

export const putDcimConsolePortsIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  json: Schema.toStandardSchemaV1(WritableConsolePortSchema),
  response: Schema.toStandardSchemaV1(ConsolePortSchema),
})

export const deleteDcimConsolePortsIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
})

export const patchDcimConsolePortsIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  json: Schema.toStandardSchemaV1(WritableConsolePortSchema),
  response: Schema.toStandardSchemaV1(ConsolePortSchema),
})

export const getDcimConsolePortsIdTraceIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(ConsolePortSchema),
})

export const getDcimConsoleServerPortTemplatesIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.optionalKey(Schema.String),
      name: Schema.optionalKey(Schema.String),
      type: Schema.optionalKey(Schema.String),
      q: Schema.optionalKey(Schema.String),
      devicetype_id: Schema.optionalKey(Schema.String),
      id__n: Schema.optionalKey(Schema.String),
      id__lte: Schema.optionalKey(Schema.String),
      id__lt: Schema.optionalKey(Schema.String),
      id__gte: Schema.optionalKey(Schema.String),
      id__gt: Schema.optionalKey(Schema.String),
      name__n: Schema.optionalKey(Schema.String),
      name__ic: Schema.optionalKey(Schema.String),
      name__nic: Schema.optionalKey(Schema.String),
      name__iew: Schema.optionalKey(Schema.String),
      name__niew: Schema.optionalKey(Schema.String),
      name__isw: Schema.optionalKey(Schema.String),
      name__nisw: Schema.optionalKey(Schema.String),
      name__ie: Schema.optionalKey(Schema.String),
      name__nie: Schema.optionalKey(Schema.String),
      type__n: Schema.optionalKey(Schema.String),
      devicetype_id__n: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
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
      offset: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: Schema.Number.check(Schema.isInt()),
      next: Schema.optionalKey(
        Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
      ),
      previous: Schema.optionalKey(
        Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
      ),
      results: Schema.Array(ConsoleServerPortTemplateSchema),
    }),
  ),
})

export const postDcimConsoleServerPortTemplatesIndexHandler = defineHandler({
  json: Schema.toStandardSchemaV1(WritableConsoleServerPortTemplateSchema),
  response: Schema.toStandardSchemaV1(ConsoleServerPortTemplateSchema),
})

export const getDcimConsoleServerPortTemplatesIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(ConsoleServerPortTemplateSchema),
})

export const putDcimConsoleServerPortTemplatesIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  json: Schema.toStandardSchemaV1(WritableConsoleServerPortTemplateSchema),
  response: Schema.toStandardSchemaV1(ConsoleServerPortTemplateSchema),
})

export const deleteDcimConsoleServerPortTemplatesIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
})

export const patchDcimConsoleServerPortTemplatesIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  json: Schema.toStandardSchemaV1(WritableConsoleServerPortTemplateSchema),
  response: Schema.toStandardSchemaV1(ConsoleServerPortTemplateSchema),
})

export const getDcimConsoleServerPortsIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.optionalKey(Schema.String),
      name: Schema.optionalKey(Schema.String),
      description: Schema.optionalKey(Schema.String),
      connection_status: Schema.optionalKey(Schema.String),
      q: Schema.optionalKey(Schema.String),
      region_id: Schema.optionalKey(Schema.String),
      region: Schema.optionalKey(Schema.String),
      site_id: Schema.optionalKey(Schema.String),
      site: Schema.optionalKey(Schema.String),
      device_id: Schema.optionalKey(Schema.String),
      device: Schema.optionalKey(Schema.String),
      tag: Schema.optionalKey(Schema.String),
      type: Schema.optionalKey(Schema.String),
      cabled: Schema.optionalKey(Schema.String),
      id__n: Schema.optionalKey(Schema.String),
      id__lte: Schema.optionalKey(Schema.String),
      id__lt: Schema.optionalKey(Schema.String),
      id__gte: Schema.optionalKey(Schema.String),
      id__gt: Schema.optionalKey(Schema.String),
      name__n: Schema.optionalKey(Schema.String),
      name__ic: Schema.optionalKey(Schema.String),
      name__nic: Schema.optionalKey(Schema.String),
      name__iew: Schema.optionalKey(Schema.String),
      name__niew: Schema.optionalKey(Schema.String),
      name__isw: Schema.optionalKey(Schema.String),
      name__nisw: Schema.optionalKey(Schema.String),
      name__ie: Schema.optionalKey(Schema.String),
      name__nie: Schema.optionalKey(Schema.String),
      description__n: Schema.optionalKey(Schema.String),
      description__ic: Schema.optionalKey(Schema.String),
      description__nic: Schema.optionalKey(Schema.String),
      description__iew: Schema.optionalKey(Schema.String),
      description__niew: Schema.optionalKey(Schema.String),
      description__isw: Schema.optionalKey(Schema.String),
      description__nisw: Schema.optionalKey(Schema.String),
      description__ie: Schema.optionalKey(Schema.String),
      description__nie: Schema.optionalKey(Schema.String),
      connection_status__n: Schema.optionalKey(Schema.String),
      region_id__n: Schema.optionalKey(Schema.String),
      region__n: Schema.optionalKey(Schema.String),
      site_id__n: Schema.optionalKey(Schema.String),
      site__n: Schema.optionalKey(Schema.String),
      device_id__n: Schema.optionalKey(Schema.String),
      device__n: Schema.optionalKey(Schema.String),
      tag__n: Schema.optionalKey(Schema.String),
      type__n: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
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
      offset: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: Schema.Number.check(Schema.isInt()),
      next: Schema.optionalKey(
        Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
      ),
      previous: Schema.optionalKey(
        Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
      ),
      results: Schema.Array(ConsoleServerPortSchema),
    }),
  ),
})

export const postDcimConsoleServerPortsIndexHandler = defineHandler({
  json: Schema.toStandardSchemaV1(WritableConsoleServerPortSchema),
  response: Schema.toStandardSchemaV1(ConsoleServerPortSchema),
})

export const getDcimConsoleServerPortsIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(ConsoleServerPortSchema),
})

export const putDcimConsoleServerPortsIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  json: Schema.toStandardSchemaV1(WritableConsoleServerPortSchema),
  response: Schema.toStandardSchemaV1(ConsoleServerPortSchema),
})

export const deleteDcimConsoleServerPortsIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
})

export const patchDcimConsoleServerPortsIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  json: Schema.toStandardSchemaV1(WritableConsoleServerPortSchema),
  response: Schema.toStandardSchemaV1(ConsoleServerPortSchema),
})

export const getDcimConsoleServerPortsIdTraceIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(ConsoleServerPortSchema),
})

export const getDcimDeviceBayTemplatesIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.optionalKey(Schema.String),
      name: Schema.optionalKey(Schema.String),
      q: Schema.optionalKey(Schema.String),
      devicetype_id: Schema.optionalKey(Schema.String),
      id__n: Schema.optionalKey(Schema.String),
      id__lte: Schema.optionalKey(Schema.String),
      id__lt: Schema.optionalKey(Schema.String),
      id__gte: Schema.optionalKey(Schema.String),
      id__gt: Schema.optionalKey(Schema.String),
      name__n: Schema.optionalKey(Schema.String),
      name__ic: Schema.optionalKey(Schema.String),
      name__nic: Schema.optionalKey(Schema.String),
      name__iew: Schema.optionalKey(Schema.String),
      name__niew: Schema.optionalKey(Schema.String),
      name__isw: Schema.optionalKey(Schema.String),
      name__nisw: Schema.optionalKey(Schema.String),
      name__ie: Schema.optionalKey(Schema.String),
      name__nie: Schema.optionalKey(Schema.String),
      devicetype_id__n: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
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
      offset: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: Schema.Number.check(Schema.isInt()),
      next: Schema.optionalKey(
        Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
      ),
      previous: Schema.optionalKey(
        Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
      ),
      results: Schema.Array(DeviceBayTemplateSchema),
    }),
  ),
})

export const postDcimDeviceBayTemplatesIndexHandler = defineHandler({
  json: Schema.toStandardSchemaV1(WritableDeviceBayTemplateSchema),
  response: Schema.toStandardSchemaV1(DeviceBayTemplateSchema),
})

export const getDcimDeviceBayTemplatesIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(DeviceBayTemplateSchema),
})

export const putDcimDeviceBayTemplatesIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  json: Schema.toStandardSchemaV1(WritableDeviceBayTemplateSchema),
  response: Schema.toStandardSchemaV1(DeviceBayTemplateSchema),
})

export const deleteDcimDeviceBayTemplatesIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
})

export const patchDcimDeviceBayTemplatesIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  json: Schema.toStandardSchemaV1(WritableDeviceBayTemplateSchema),
  response: Schema.toStandardSchemaV1(DeviceBayTemplateSchema),
})

export const getDcimDeviceBaysIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.optionalKey(Schema.String),
      name: Schema.optionalKey(Schema.String),
      description: Schema.optionalKey(Schema.String),
      q: Schema.optionalKey(Schema.String),
      region_id: Schema.optionalKey(Schema.String),
      region: Schema.optionalKey(Schema.String),
      site_id: Schema.optionalKey(Schema.String),
      site: Schema.optionalKey(Schema.String),
      device_id: Schema.optionalKey(Schema.String),
      device: Schema.optionalKey(Schema.String),
      tag: Schema.optionalKey(Schema.String),
      id__n: Schema.optionalKey(Schema.String),
      id__lte: Schema.optionalKey(Schema.String),
      id__lt: Schema.optionalKey(Schema.String),
      id__gte: Schema.optionalKey(Schema.String),
      id__gt: Schema.optionalKey(Schema.String),
      name__n: Schema.optionalKey(Schema.String),
      name__ic: Schema.optionalKey(Schema.String),
      name__nic: Schema.optionalKey(Schema.String),
      name__iew: Schema.optionalKey(Schema.String),
      name__niew: Schema.optionalKey(Schema.String),
      name__isw: Schema.optionalKey(Schema.String),
      name__nisw: Schema.optionalKey(Schema.String),
      name__ie: Schema.optionalKey(Schema.String),
      name__nie: Schema.optionalKey(Schema.String),
      description__n: Schema.optionalKey(Schema.String),
      description__ic: Schema.optionalKey(Schema.String),
      description__nic: Schema.optionalKey(Schema.String),
      description__iew: Schema.optionalKey(Schema.String),
      description__niew: Schema.optionalKey(Schema.String),
      description__isw: Schema.optionalKey(Schema.String),
      description__nisw: Schema.optionalKey(Schema.String),
      description__ie: Schema.optionalKey(Schema.String),
      description__nie: Schema.optionalKey(Schema.String),
      region_id__n: Schema.optionalKey(Schema.String),
      region__n: Schema.optionalKey(Schema.String),
      site_id__n: Schema.optionalKey(Schema.String),
      site__n: Schema.optionalKey(Schema.String),
      device_id__n: Schema.optionalKey(Schema.String),
      device__n: Schema.optionalKey(Schema.String),
      tag__n: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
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
      offset: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: Schema.Number.check(Schema.isInt()),
      next: Schema.optionalKey(
        Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
      ),
      previous: Schema.optionalKey(
        Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
      ),
      results: Schema.Array(DeviceBaySchema),
    }),
  ),
})

export const postDcimDeviceBaysIndexHandler = defineHandler({
  json: Schema.toStandardSchemaV1(WritableDeviceBaySchema),
  response: Schema.toStandardSchemaV1(DeviceBaySchema),
})

export const getDcimDeviceBaysIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(DeviceBaySchema),
})

export const putDcimDeviceBaysIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  json: Schema.toStandardSchemaV1(WritableDeviceBaySchema),
  response: Schema.toStandardSchemaV1(DeviceBaySchema),
})

export const deleteDcimDeviceBaysIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
})

export const patchDcimDeviceBaysIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  json: Schema.toStandardSchemaV1(WritableDeviceBaySchema),
  response: Schema.toStandardSchemaV1(DeviceBaySchema),
})

export const getDcimDeviceRolesIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.optionalKey(Schema.String),
      name: Schema.optionalKey(Schema.String),
      slug: Schema.optionalKey(Schema.String),
      color: Schema.optionalKey(Schema.String),
      vm_role: Schema.optionalKey(Schema.String),
      q: Schema.optionalKey(Schema.String),
      id__n: Schema.optionalKey(Schema.String),
      id__lte: Schema.optionalKey(Schema.String),
      id__lt: Schema.optionalKey(Schema.String),
      id__gte: Schema.optionalKey(Schema.String),
      id__gt: Schema.optionalKey(Schema.String),
      name__n: Schema.optionalKey(Schema.String),
      name__ic: Schema.optionalKey(Schema.String),
      name__nic: Schema.optionalKey(Schema.String),
      name__iew: Schema.optionalKey(Schema.String),
      name__niew: Schema.optionalKey(Schema.String),
      name__isw: Schema.optionalKey(Schema.String),
      name__nisw: Schema.optionalKey(Schema.String),
      name__ie: Schema.optionalKey(Schema.String),
      name__nie: Schema.optionalKey(Schema.String),
      slug__n: Schema.optionalKey(Schema.String),
      slug__ic: Schema.optionalKey(Schema.String),
      slug__nic: Schema.optionalKey(Schema.String),
      slug__iew: Schema.optionalKey(Schema.String),
      slug__niew: Schema.optionalKey(Schema.String),
      slug__isw: Schema.optionalKey(Schema.String),
      slug__nisw: Schema.optionalKey(Schema.String),
      slug__ie: Schema.optionalKey(Schema.String),
      slug__nie: Schema.optionalKey(Schema.String),
      color__n: Schema.optionalKey(Schema.String),
      color__ic: Schema.optionalKey(Schema.String),
      color__nic: Schema.optionalKey(Schema.String),
      color__iew: Schema.optionalKey(Schema.String),
      color__niew: Schema.optionalKey(Schema.String),
      color__isw: Schema.optionalKey(Schema.String),
      color__nisw: Schema.optionalKey(Schema.String),
      color__ie: Schema.optionalKey(Schema.String),
      color__nie: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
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
      offset: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: Schema.Number.check(Schema.isInt()),
      next: Schema.optionalKey(
        Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
      ),
      previous: Schema.optionalKey(
        Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
      ),
      results: Schema.Array(DeviceRoleSchema),
    }),
  ),
})

export const postDcimDeviceRolesIndexHandler = defineHandler({
  json: Schema.toStandardSchemaV1(DeviceRoleSchema),
  response: Schema.toStandardSchemaV1(DeviceRoleSchema),
})

export const getDcimDeviceRolesIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(DeviceRoleSchema),
})

export const putDcimDeviceRolesIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  json: Schema.toStandardSchemaV1(DeviceRoleSchema),
  response: Schema.toStandardSchemaV1(DeviceRoleSchema),
})

export const deleteDcimDeviceRolesIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
})

export const patchDcimDeviceRolesIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  json: Schema.toStandardSchemaV1(DeviceRoleSchema),
  response: Schema.toStandardSchemaV1(DeviceRoleSchema),
})

export const getDcimDeviceTypesIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.optionalKey(Schema.String),
      model: Schema.optionalKey(Schema.String),
      slug: Schema.optionalKey(Schema.String),
      part_number: Schema.optionalKey(Schema.String),
      u_height: Schema.optionalKey(Schema.String),
      is_full_depth: Schema.optionalKey(Schema.String),
      subdevice_role: Schema.optionalKey(Schema.String),
      created: Schema.optionalKey(Schema.String),
      created__gte: Schema.optionalKey(Schema.String),
      created__lte: Schema.optionalKey(Schema.String),
      last_updated: Schema.optionalKey(Schema.String),
      last_updated__gte: Schema.optionalKey(Schema.String),
      last_updated__lte: Schema.optionalKey(Schema.String),
      q: Schema.optionalKey(Schema.String),
      manufacturer_id: Schema.optionalKey(Schema.String),
      manufacturer: Schema.optionalKey(Schema.String),
      console_ports: Schema.optionalKey(Schema.String),
      console_server_ports: Schema.optionalKey(Schema.String),
      power_ports: Schema.optionalKey(Schema.String),
      power_outlets: Schema.optionalKey(Schema.String),
      interfaces: Schema.optionalKey(Schema.String),
      pass_through_ports: Schema.optionalKey(Schema.String),
      device_bays: Schema.optionalKey(Schema.String),
      tag: Schema.optionalKey(Schema.String),
      id__n: Schema.optionalKey(Schema.String),
      id__lte: Schema.optionalKey(Schema.String),
      id__lt: Schema.optionalKey(Schema.String),
      id__gte: Schema.optionalKey(Schema.String),
      id__gt: Schema.optionalKey(Schema.String),
      model__n: Schema.optionalKey(Schema.String),
      model__ic: Schema.optionalKey(Schema.String),
      model__nic: Schema.optionalKey(Schema.String),
      model__iew: Schema.optionalKey(Schema.String),
      model__niew: Schema.optionalKey(Schema.String),
      model__isw: Schema.optionalKey(Schema.String),
      model__nisw: Schema.optionalKey(Schema.String),
      model__ie: Schema.optionalKey(Schema.String),
      model__nie: Schema.optionalKey(Schema.String),
      slug__n: Schema.optionalKey(Schema.String),
      slug__ic: Schema.optionalKey(Schema.String),
      slug__nic: Schema.optionalKey(Schema.String),
      slug__iew: Schema.optionalKey(Schema.String),
      slug__niew: Schema.optionalKey(Schema.String),
      slug__isw: Schema.optionalKey(Schema.String),
      slug__nisw: Schema.optionalKey(Schema.String),
      slug__ie: Schema.optionalKey(Schema.String),
      slug__nie: Schema.optionalKey(Schema.String),
      part_number__n: Schema.optionalKey(Schema.String),
      part_number__ic: Schema.optionalKey(Schema.String),
      part_number__nic: Schema.optionalKey(Schema.String),
      part_number__iew: Schema.optionalKey(Schema.String),
      part_number__niew: Schema.optionalKey(Schema.String),
      part_number__isw: Schema.optionalKey(Schema.String),
      part_number__nisw: Schema.optionalKey(Schema.String),
      part_number__ie: Schema.optionalKey(Schema.String),
      part_number__nie: Schema.optionalKey(Schema.String),
      u_height__n: Schema.optionalKey(Schema.String),
      u_height__lte: Schema.optionalKey(Schema.String),
      u_height__lt: Schema.optionalKey(Schema.String),
      u_height__gte: Schema.optionalKey(Schema.String),
      u_height__gt: Schema.optionalKey(Schema.String),
      subdevice_role__n: Schema.optionalKey(Schema.String),
      manufacturer_id__n: Schema.optionalKey(Schema.String),
      manufacturer__n: Schema.optionalKey(Schema.String),
      tag__n: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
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
      offset: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: Schema.Number.check(Schema.isInt()),
      next: Schema.optionalKey(
        Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
      ),
      previous: Schema.optionalKey(
        Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
      ),
      results: Schema.Array(DeviceTypeSchema),
    }),
  ),
})

export const postDcimDeviceTypesIndexHandler = defineHandler({
  json: Schema.toStandardSchemaV1(WritableDeviceTypeSchema),
  response: Schema.toStandardSchemaV1(DeviceTypeSchema),
})

export const getDcimDeviceTypesIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(DeviceTypeSchema),
})

export const putDcimDeviceTypesIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  json: Schema.toStandardSchemaV1(WritableDeviceTypeSchema),
  response: Schema.toStandardSchemaV1(DeviceTypeSchema),
})

export const deleteDcimDeviceTypesIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
})

export const patchDcimDeviceTypesIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  json: Schema.toStandardSchemaV1(WritableDeviceTypeSchema),
  response: Schema.toStandardSchemaV1(DeviceTypeSchema),
})

export const getDcimDevicesIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.optionalKey(Schema.String),
      name: Schema.optionalKey(Schema.String),
      asset_tag: Schema.optionalKey(Schema.String),
      face: Schema.optionalKey(Schema.String),
      position: Schema.optionalKey(Schema.String),
      vc_position: Schema.optionalKey(Schema.String),
      vc_priority: Schema.optionalKey(Schema.String),
      tenant_group_id: Schema.optionalKey(Schema.String),
      tenant_group: Schema.optionalKey(Schema.String),
      tenant_id: Schema.optionalKey(Schema.String),
      tenant: Schema.optionalKey(Schema.String),
      local_context_data: Schema.optionalKey(Schema.String),
      created: Schema.optionalKey(Schema.String),
      created__gte: Schema.optionalKey(Schema.String),
      created__lte: Schema.optionalKey(Schema.String),
      last_updated: Schema.optionalKey(Schema.String),
      last_updated__gte: Schema.optionalKey(Schema.String),
      last_updated__lte: Schema.optionalKey(Schema.String),
      q: Schema.optionalKey(Schema.String),
      manufacturer_id: Schema.optionalKey(Schema.String),
      manufacturer: Schema.optionalKey(Schema.String),
      device_type_id: Schema.optionalKey(Schema.String),
      role_id: Schema.optionalKey(Schema.String),
      role: Schema.optionalKey(Schema.String),
      platform_id: Schema.optionalKey(Schema.String),
      platform: Schema.optionalKey(Schema.String),
      region_id: Schema.optionalKey(Schema.String),
      region: Schema.optionalKey(Schema.String),
      site_id: Schema.optionalKey(Schema.String),
      site: Schema.optionalKey(Schema.String),
      rack_group_id: Schema.optionalKey(Schema.String),
      rack_id: Schema.optionalKey(Schema.String),
      cluster_id: Schema.optionalKey(Schema.String),
      model: Schema.optionalKey(Schema.String),
      status: Schema.optionalKey(Schema.String),
      is_full_depth: Schema.optionalKey(Schema.String),
      mac_address: Schema.optionalKey(Schema.String),
      serial: Schema.optionalKey(Schema.String),
      has_primary_ip: Schema.optionalKey(Schema.String),
      virtual_chassis_id: Schema.optionalKey(Schema.String),
      virtual_chassis_member: Schema.optionalKey(Schema.String),
      console_ports: Schema.optionalKey(Schema.String),
      console_server_ports: Schema.optionalKey(Schema.String),
      power_ports: Schema.optionalKey(Schema.String),
      power_outlets: Schema.optionalKey(Schema.String),
      interfaces: Schema.optionalKey(Schema.String),
      pass_through_ports: Schema.optionalKey(Schema.String),
      device_bays: Schema.optionalKey(Schema.String),
      tag: Schema.optionalKey(Schema.String),
      id__n: Schema.optionalKey(Schema.String),
      id__lte: Schema.optionalKey(Schema.String),
      id__lt: Schema.optionalKey(Schema.String),
      id__gte: Schema.optionalKey(Schema.String),
      id__gt: Schema.optionalKey(Schema.String),
      name__n: Schema.optionalKey(Schema.String),
      name__ic: Schema.optionalKey(Schema.String),
      name__nic: Schema.optionalKey(Schema.String),
      name__iew: Schema.optionalKey(Schema.String),
      name__niew: Schema.optionalKey(Schema.String),
      name__isw: Schema.optionalKey(Schema.String),
      name__nisw: Schema.optionalKey(Schema.String),
      name__ie: Schema.optionalKey(Schema.String),
      name__nie: Schema.optionalKey(Schema.String),
      asset_tag__n: Schema.optionalKey(Schema.String),
      asset_tag__ic: Schema.optionalKey(Schema.String),
      asset_tag__nic: Schema.optionalKey(Schema.String),
      asset_tag__iew: Schema.optionalKey(Schema.String),
      asset_tag__niew: Schema.optionalKey(Schema.String),
      asset_tag__isw: Schema.optionalKey(Schema.String),
      asset_tag__nisw: Schema.optionalKey(Schema.String),
      asset_tag__ie: Schema.optionalKey(Schema.String),
      asset_tag__nie: Schema.optionalKey(Schema.String),
      face__n: Schema.optionalKey(Schema.String),
      position__n: Schema.optionalKey(Schema.String),
      position__lte: Schema.optionalKey(Schema.String),
      position__lt: Schema.optionalKey(Schema.String),
      position__gte: Schema.optionalKey(Schema.String),
      position__gt: Schema.optionalKey(Schema.String),
      vc_position__n: Schema.optionalKey(Schema.String),
      vc_position__lte: Schema.optionalKey(Schema.String),
      vc_position__lt: Schema.optionalKey(Schema.String),
      vc_position__gte: Schema.optionalKey(Schema.String),
      vc_position__gt: Schema.optionalKey(Schema.String),
      vc_priority__n: Schema.optionalKey(Schema.String),
      vc_priority__lte: Schema.optionalKey(Schema.String),
      vc_priority__lt: Schema.optionalKey(Schema.String),
      vc_priority__gte: Schema.optionalKey(Schema.String),
      vc_priority__gt: Schema.optionalKey(Schema.String),
      tenant_group_id__n: Schema.optionalKey(Schema.String),
      tenant_group__n: Schema.optionalKey(Schema.String),
      tenant_id__n: Schema.optionalKey(Schema.String),
      tenant__n: Schema.optionalKey(Schema.String),
      manufacturer_id__n: Schema.optionalKey(Schema.String),
      manufacturer__n: Schema.optionalKey(Schema.String),
      device_type_id__n: Schema.optionalKey(Schema.String),
      role_id__n: Schema.optionalKey(Schema.String),
      role__n: Schema.optionalKey(Schema.String),
      platform_id__n: Schema.optionalKey(Schema.String),
      platform__n: Schema.optionalKey(Schema.String),
      region_id__n: Schema.optionalKey(Schema.String),
      region__n: Schema.optionalKey(Schema.String),
      site_id__n: Schema.optionalKey(Schema.String),
      site__n: Schema.optionalKey(Schema.String),
      rack_group_id__n: Schema.optionalKey(Schema.String),
      rack_id__n: Schema.optionalKey(Schema.String),
      cluster_id__n: Schema.optionalKey(Schema.String),
      model__n: Schema.optionalKey(Schema.String),
      status__n: Schema.optionalKey(Schema.String),
      mac_address__n: Schema.optionalKey(Schema.String),
      mac_address__ic: Schema.optionalKey(Schema.String),
      mac_address__nic: Schema.optionalKey(Schema.String),
      mac_address__iew: Schema.optionalKey(Schema.String),
      mac_address__niew: Schema.optionalKey(Schema.String),
      mac_address__isw: Schema.optionalKey(Schema.String),
      mac_address__nisw: Schema.optionalKey(Schema.String),
      mac_address__ie: Schema.optionalKey(Schema.String),
      mac_address__nie: Schema.optionalKey(Schema.String),
      virtual_chassis_id__n: Schema.optionalKey(Schema.String),
      tag__n: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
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
      offset: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: Schema.Number.check(Schema.isInt()),
      next: Schema.optionalKey(
        Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
      ),
      previous: Schema.optionalKey(
        Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
      ),
      results: Schema.Array(DeviceWithConfigContextSchema),
    }),
  ),
})

export const postDcimDevicesIndexHandler = defineHandler({
  json: Schema.toStandardSchemaV1(WritableDeviceWithConfigContextSchema),
  response: Schema.toStandardSchemaV1(DeviceWithConfigContextSchema),
})

export const getDcimDevicesIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(DeviceWithConfigContextSchema),
})

export const putDcimDevicesIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  json: Schema.toStandardSchemaV1(WritableDeviceWithConfigContextSchema),
  response: Schema.toStandardSchemaV1(DeviceWithConfigContextSchema),
})

export const deleteDcimDevicesIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
})

export const patchDcimDevicesIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  json: Schema.toStandardSchemaV1(WritableDeviceWithConfigContextSchema),
  response: Schema.toStandardSchemaV1(DeviceWithConfigContextSchema),
})

export const getDcimDevicesIdGraphsIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(DeviceWithConfigContextSchema),
})

export const getDcimDevicesIdNapalmIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ method: Schema.String })),
  response: Schema.toStandardSchemaV1(DeviceNAPALMSchema),
})

export const getDcimFrontPortTemplatesIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.optionalKey(Schema.String),
      name: Schema.optionalKey(Schema.String),
      type: Schema.optionalKey(Schema.String),
      q: Schema.optionalKey(Schema.String),
      devicetype_id: Schema.optionalKey(Schema.String),
      id__n: Schema.optionalKey(Schema.String),
      id__lte: Schema.optionalKey(Schema.String),
      id__lt: Schema.optionalKey(Schema.String),
      id__gte: Schema.optionalKey(Schema.String),
      id__gt: Schema.optionalKey(Schema.String),
      name__n: Schema.optionalKey(Schema.String),
      name__ic: Schema.optionalKey(Schema.String),
      name__nic: Schema.optionalKey(Schema.String),
      name__iew: Schema.optionalKey(Schema.String),
      name__niew: Schema.optionalKey(Schema.String),
      name__isw: Schema.optionalKey(Schema.String),
      name__nisw: Schema.optionalKey(Schema.String),
      name__ie: Schema.optionalKey(Schema.String),
      name__nie: Schema.optionalKey(Schema.String),
      type__n: Schema.optionalKey(Schema.String),
      devicetype_id__n: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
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
      offset: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: Schema.Number.check(Schema.isInt()),
      next: Schema.optionalKey(
        Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
      ),
      previous: Schema.optionalKey(
        Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
      ),
      results: Schema.Array(FrontPortTemplateSchema),
    }),
  ),
})

export const postDcimFrontPortTemplatesIndexHandler = defineHandler({
  json: Schema.toStandardSchemaV1(WritableFrontPortTemplateSchema),
  response: Schema.toStandardSchemaV1(FrontPortTemplateSchema),
})

export const getDcimFrontPortTemplatesIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(FrontPortTemplateSchema),
})

export const putDcimFrontPortTemplatesIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  json: Schema.toStandardSchemaV1(WritableFrontPortTemplateSchema),
  response: Schema.toStandardSchemaV1(FrontPortTemplateSchema),
})

export const deleteDcimFrontPortTemplatesIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
})

export const patchDcimFrontPortTemplatesIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  json: Schema.toStandardSchemaV1(WritableFrontPortTemplateSchema),
  response: Schema.toStandardSchemaV1(FrontPortTemplateSchema),
})

export const getDcimFrontPortsIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.optionalKey(Schema.String),
      name: Schema.optionalKey(Schema.String),
      type: Schema.optionalKey(Schema.String),
      description: Schema.optionalKey(Schema.String),
      q: Schema.optionalKey(Schema.String),
      region_id: Schema.optionalKey(Schema.String),
      region: Schema.optionalKey(Schema.String),
      site_id: Schema.optionalKey(Schema.String),
      site: Schema.optionalKey(Schema.String),
      device_id: Schema.optionalKey(Schema.String),
      device: Schema.optionalKey(Schema.String),
      tag: Schema.optionalKey(Schema.String),
      cabled: Schema.optionalKey(Schema.String),
      id__n: Schema.optionalKey(Schema.String),
      id__lte: Schema.optionalKey(Schema.String),
      id__lt: Schema.optionalKey(Schema.String),
      id__gte: Schema.optionalKey(Schema.String),
      id__gt: Schema.optionalKey(Schema.String),
      name__n: Schema.optionalKey(Schema.String),
      name__ic: Schema.optionalKey(Schema.String),
      name__nic: Schema.optionalKey(Schema.String),
      name__iew: Schema.optionalKey(Schema.String),
      name__niew: Schema.optionalKey(Schema.String),
      name__isw: Schema.optionalKey(Schema.String),
      name__nisw: Schema.optionalKey(Schema.String),
      name__ie: Schema.optionalKey(Schema.String),
      name__nie: Schema.optionalKey(Schema.String),
      type__n: Schema.optionalKey(Schema.String),
      description__n: Schema.optionalKey(Schema.String),
      description__ic: Schema.optionalKey(Schema.String),
      description__nic: Schema.optionalKey(Schema.String),
      description__iew: Schema.optionalKey(Schema.String),
      description__niew: Schema.optionalKey(Schema.String),
      description__isw: Schema.optionalKey(Schema.String),
      description__nisw: Schema.optionalKey(Schema.String),
      description__ie: Schema.optionalKey(Schema.String),
      description__nie: Schema.optionalKey(Schema.String),
      region_id__n: Schema.optionalKey(Schema.String),
      region__n: Schema.optionalKey(Schema.String),
      site_id__n: Schema.optionalKey(Schema.String),
      site__n: Schema.optionalKey(Schema.String),
      device_id__n: Schema.optionalKey(Schema.String),
      device__n: Schema.optionalKey(Schema.String),
      tag__n: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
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
      offset: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: Schema.Number.check(Schema.isInt()),
      next: Schema.optionalKey(
        Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
      ),
      previous: Schema.optionalKey(
        Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
      ),
      results: Schema.Array(FrontPortSchema),
    }),
  ),
})

export const postDcimFrontPortsIndexHandler = defineHandler({
  json: Schema.toStandardSchemaV1(WritableFrontPortSchema),
  response: Schema.toStandardSchemaV1(FrontPortSchema),
})

export const getDcimFrontPortsIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(FrontPortSchema),
})

export const putDcimFrontPortsIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  json: Schema.toStandardSchemaV1(WritableFrontPortSchema),
  response: Schema.toStandardSchemaV1(FrontPortSchema),
})

export const deleteDcimFrontPortsIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
})

export const patchDcimFrontPortsIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  json: Schema.toStandardSchemaV1(WritableFrontPortSchema),
  response: Schema.toStandardSchemaV1(FrontPortSchema),
})

export const getDcimFrontPortsIdTraceIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(FrontPortSchema),
})

export const getDcimInterfaceConnectionsIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      connection_status: Schema.optionalKey(Schema.String),
      site: Schema.optionalKey(Schema.String),
      device_id: Schema.optionalKey(Schema.String),
      device: Schema.optionalKey(Schema.String),
      connection_status__n: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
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
      offset: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: Schema.Number.check(Schema.isInt()),
      next: Schema.optionalKey(
        Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
      ),
      previous: Schema.optionalKey(
        Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
      ),
      results: Schema.Array(InterfaceConnectionSchema),
    }),
  ),
})

export const getDcimInterfaceTemplatesIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.optionalKey(Schema.String),
      name: Schema.optionalKey(Schema.String),
      type: Schema.optionalKey(Schema.String),
      mgmt_only: Schema.optionalKey(Schema.String),
      q: Schema.optionalKey(Schema.String),
      devicetype_id: Schema.optionalKey(Schema.String),
      id__n: Schema.optionalKey(Schema.String),
      id__lte: Schema.optionalKey(Schema.String),
      id__lt: Schema.optionalKey(Schema.String),
      id__gte: Schema.optionalKey(Schema.String),
      id__gt: Schema.optionalKey(Schema.String),
      name__n: Schema.optionalKey(Schema.String),
      name__ic: Schema.optionalKey(Schema.String),
      name__nic: Schema.optionalKey(Schema.String),
      name__iew: Schema.optionalKey(Schema.String),
      name__niew: Schema.optionalKey(Schema.String),
      name__isw: Schema.optionalKey(Schema.String),
      name__nisw: Schema.optionalKey(Schema.String),
      name__ie: Schema.optionalKey(Schema.String),
      name__nie: Schema.optionalKey(Schema.String),
      type__n: Schema.optionalKey(Schema.String),
      devicetype_id__n: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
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
      offset: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: Schema.Number.check(Schema.isInt()),
      next: Schema.optionalKey(
        Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
      ),
      previous: Schema.optionalKey(
        Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
      ),
      results: Schema.Array(InterfaceTemplateSchema),
    }),
  ),
})

export const postDcimInterfaceTemplatesIndexHandler = defineHandler({
  json: Schema.toStandardSchemaV1(WritableInterfaceTemplateSchema),
  response: Schema.toStandardSchemaV1(InterfaceTemplateSchema),
})

export const getDcimInterfaceTemplatesIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(InterfaceTemplateSchema),
})

export const putDcimInterfaceTemplatesIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  json: Schema.toStandardSchemaV1(WritableInterfaceTemplateSchema),
  response: Schema.toStandardSchemaV1(InterfaceTemplateSchema),
})

export const deleteDcimInterfaceTemplatesIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
})

export const patchDcimInterfaceTemplatesIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  json: Schema.toStandardSchemaV1(WritableInterfaceTemplateSchema),
  response: Schema.toStandardSchemaV1(InterfaceTemplateSchema),
})

export const getDcimInterfacesIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.optionalKey(Schema.String),
      name: Schema.optionalKey(Schema.String),
      connection_status: Schema.optionalKey(Schema.String),
      type: Schema.optionalKey(Schema.String),
      enabled: Schema.optionalKey(Schema.String),
      mtu: Schema.optionalKey(Schema.String),
      mgmt_only: Schema.optionalKey(Schema.String),
      mode: Schema.optionalKey(Schema.String),
      description: Schema.optionalKey(Schema.String),
      q: Schema.optionalKey(Schema.String),
      region_id: Schema.optionalKey(Schema.String),
      region: Schema.optionalKey(Schema.String),
      site_id: Schema.optionalKey(Schema.String),
      site: Schema.optionalKey(Schema.String),
      device_id: Schema.optionalKey(Schema.String),
      device: Schema.optionalKey(Schema.String),
      tag: Schema.optionalKey(Schema.String),
      cabled: Schema.optionalKey(Schema.String),
      kind: Schema.optionalKey(Schema.String),
      lag_id: Schema.optionalKey(Schema.String),
      mac_address: Schema.optionalKey(Schema.String),
      vlan_id: Schema.optionalKey(Schema.String),
      vlan: Schema.optionalKey(Schema.String),
      id__n: Schema.optionalKey(Schema.String),
      id__lte: Schema.optionalKey(Schema.String),
      id__lt: Schema.optionalKey(Schema.String),
      id__gte: Schema.optionalKey(Schema.String),
      id__gt: Schema.optionalKey(Schema.String),
      name__n: Schema.optionalKey(Schema.String),
      name__ic: Schema.optionalKey(Schema.String),
      name__nic: Schema.optionalKey(Schema.String),
      name__iew: Schema.optionalKey(Schema.String),
      name__niew: Schema.optionalKey(Schema.String),
      name__isw: Schema.optionalKey(Schema.String),
      name__nisw: Schema.optionalKey(Schema.String),
      name__ie: Schema.optionalKey(Schema.String),
      name__nie: Schema.optionalKey(Schema.String),
      connection_status__n: Schema.optionalKey(Schema.String),
      type__n: Schema.optionalKey(Schema.String),
      mtu__n: Schema.optionalKey(Schema.String),
      mtu__lte: Schema.optionalKey(Schema.String),
      mtu__lt: Schema.optionalKey(Schema.String),
      mtu__gte: Schema.optionalKey(Schema.String),
      mtu__gt: Schema.optionalKey(Schema.String),
      mode__n: Schema.optionalKey(Schema.String),
      description__n: Schema.optionalKey(Schema.String),
      description__ic: Schema.optionalKey(Schema.String),
      description__nic: Schema.optionalKey(Schema.String),
      description__iew: Schema.optionalKey(Schema.String),
      description__niew: Schema.optionalKey(Schema.String),
      description__isw: Schema.optionalKey(Schema.String),
      description__nisw: Schema.optionalKey(Schema.String),
      description__ie: Schema.optionalKey(Schema.String),
      description__nie: Schema.optionalKey(Schema.String),
      region_id__n: Schema.optionalKey(Schema.String),
      region__n: Schema.optionalKey(Schema.String),
      site_id__n: Schema.optionalKey(Schema.String),
      site__n: Schema.optionalKey(Schema.String),
      tag__n: Schema.optionalKey(Schema.String),
      lag_id__n: Schema.optionalKey(Schema.String),
      mac_address__n: Schema.optionalKey(Schema.String),
      mac_address__ic: Schema.optionalKey(Schema.String),
      mac_address__nic: Schema.optionalKey(Schema.String),
      mac_address__iew: Schema.optionalKey(Schema.String),
      mac_address__niew: Schema.optionalKey(Schema.String),
      mac_address__isw: Schema.optionalKey(Schema.String),
      mac_address__nisw: Schema.optionalKey(Schema.String),
      mac_address__ie: Schema.optionalKey(Schema.String),
      mac_address__nie: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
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
      offset: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: Schema.Number.check(Schema.isInt()),
      next: Schema.optionalKey(
        Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
      ),
      previous: Schema.optionalKey(
        Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
      ),
      results: Schema.Array(DeviceInterfaceSchema),
    }),
  ),
})

export const postDcimInterfacesIndexHandler = defineHandler({
  json: Schema.toStandardSchemaV1(WritableDeviceInterfaceSchema),
  response: Schema.toStandardSchemaV1(DeviceInterfaceSchema),
})

export const getDcimInterfacesIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(DeviceInterfaceSchema),
})

export const putDcimInterfacesIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  json: Schema.toStandardSchemaV1(WritableDeviceInterfaceSchema),
  response: Schema.toStandardSchemaV1(DeviceInterfaceSchema),
})

export const deleteDcimInterfacesIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
})

export const patchDcimInterfacesIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  json: Schema.toStandardSchemaV1(WritableDeviceInterfaceSchema),
  response: Schema.toStandardSchemaV1(DeviceInterfaceSchema),
})

export const getDcimInterfacesIdGraphsIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(DeviceInterfaceSchema),
})

export const getDcimInterfacesIdTraceIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(DeviceInterfaceSchema),
})

export const getDcimInventoryItemsIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.optionalKey(Schema.String),
      name: Schema.optionalKey(Schema.String),
      part_id: Schema.optionalKey(Schema.String),
      asset_tag: Schema.optionalKey(Schema.String),
      discovered: Schema.optionalKey(Schema.String),
      q: Schema.optionalKey(Schema.String),
      region_id: Schema.optionalKey(Schema.String),
      region: Schema.optionalKey(Schema.String),
      site_id: Schema.optionalKey(Schema.String),
      site: Schema.optionalKey(Schema.String),
      device_id: Schema.optionalKey(Schema.String),
      device: Schema.optionalKey(Schema.String),
      tag: Schema.optionalKey(Schema.String),
      parent_id: Schema.optionalKey(Schema.String),
      manufacturer_id: Schema.optionalKey(Schema.String),
      manufacturer: Schema.optionalKey(Schema.String),
      serial: Schema.optionalKey(Schema.String),
      id__n: Schema.optionalKey(Schema.String),
      id__lte: Schema.optionalKey(Schema.String),
      id__lt: Schema.optionalKey(Schema.String),
      id__gte: Schema.optionalKey(Schema.String),
      id__gt: Schema.optionalKey(Schema.String),
      name__n: Schema.optionalKey(Schema.String),
      name__ic: Schema.optionalKey(Schema.String),
      name__nic: Schema.optionalKey(Schema.String),
      name__iew: Schema.optionalKey(Schema.String),
      name__niew: Schema.optionalKey(Schema.String),
      name__isw: Schema.optionalKey(Schema.String),
      name__nisw: Schema.optionalKey(Schema.String),
      name__ie: Schema.optionalKey(Schema.String),
      name__nie: Schema.optionalKey(Schema.String),
      part_id__n: Schema.optionalKey(Schema.String),
      part_id__ic: Schema.optionalKey(Schema.String),
      part_id__nic: Schema.optionalKey(Schema.String),
      part_id__iew: Schema.optionalKey(Schema.String),
      part_id__niew: Schema.optionalKey(Schema.String),
      part_id__isw: Schema.optionalKey(Schema.String),
      part_id__nisw: Schema.optionalKey(Schema.String),
      part_id__ie: Schema.optionalKey(Schema.String),
      part_id__nie: Schema.optionalKey(Schema.String),
      asset_tag__n: Schema.optionalKey(Schema.String),
      asset_tag__ic: Schema.optionalKey(Schema.String),
      asset_tag__nic: Schema.optionalKey(Schema.String),
      asset_tag__iew: Schema.optionalKey(Schema.String),
      asset_tag__niew: Schema.optionalKey(Schema.String),
      asset_tag__isw: Schema.optionalKey(Schema.String),
      asset_tag__nisw: Schema.optionalKey(Schema.String),
      asset_tag__ie: Schema.optionalKey(Schema.String),
      asset_tag__nie: Schema.optionalKey(Schema.String),
      region_id__n: Schema.optionalKey(Schema.String),
      region__n: Schema.optionalKey(Schema.String),
      site_id__n: Schema.optionalKey(Schema.String),
      site__n: Schema.optionalKey(Schema.String),
      device_id__n: Schema.optionalKey(Schema.String),
      device__n: Schema.optionalKey(Schema.String),
      tag__n: Schema.optionalKey(Schema.String),
      parent_id__n: Schema.optionalKey(Schema.String),
      manufacturer_id__n: Schema.optionalKey(Schema.String),
      manufacturer__n: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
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
      offset: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: Schema.Number.check(Schema.isInt()),
      next: Schema.optionalKey(
        Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
      ),
      previous: Schema.optionalKey(
        Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
      ),
      results: Schema.Array(InventoryItemSchema),
    }),
  ),
})

export const postDcimInventoryItemsIndexHandler = defineHandler({
  json: Schema.toStandardSchemaV1(WritableInventoryItemSchema),
  response: Schema.toStandardSchemaV1(InventoryItemSchema),
})

export const getDcimInventoryItemsIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(InventoryItemSchema),
})

export const putDcimInventoryItemsIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  json: Schema.toStandardSchemaV1(WritableInventoryItemSchema),
  response: Schema.toStandardSchemaV1(InventoryItemSchema),
})

export const deleteDcimInventoryItemsIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
})

export const patchDcimInventoryItemsIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  json: Schema.toStandardSchemaV1(WritableInventoryItemSchema),
  response: Schema.toStandardSchemaV1(InventoryItemSchema),
})

export const getDcimManufacturersIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.optionalKey(Schema.String),
      name: Schema.optionalKey(Schema.String),
      slug: Schema.optionalKey(Schema.String),
      description: Schema.optionalKey(Schema.String),
      q: Schema.optionalKey(Schema.String),
      id__n: Schema.optionalKey(Schema.String),
      id__lte: Schema.optionalKey(Schema.String),
      id__lt: Schema.optionalKey(Schema.String),
      id__gte: Schema.optionalKey(Schema.String),
      id__gt: Schema.optionalKey(Schema.String),
      name__n: Schema.optionalKey(Schema.String),
      name__ic: Schema.optionalKey(Schema.String),
      name__nic: Schema.optionalKey(Schema.String),
      name__iew: Schema.optionalKey(Schema.String),
      name__niew: Schema.optionalKey(Schema.String),
      name__isw: Schema.optionalKey(Schema.String),
      name__nisw: Schema.optionalKey(Schema.String),
      name__ie: Schema.optionalKey(Schema.String),
      name__nie: Schema.optionalKey(Schema.String),
      slug__n: Schema.optionalKey(Schema.String),
      slug__ic: Schema.optionalKey(Schema.String),
      slug__nic: Schema.optionalKey(Schema.String),
      slug__iew: Schema.optionalKey(Schema.String),
      slug__niew: Schema.optionalKey(Schema.String),
      slug__isw: Schema.optionalKey(Schema.String),
      slug__nisw: Schema.optionalKey(Schema.String),
      slug__ie: Schema.optionalKey(Schema.String),
      slug__nie: Schema.optionalKey(Schema.String),
      description__n: Schema.optionalKey(Schema.String),
      description__ic: Schema.optionalKey(Schema.String),
      description__nic: Schema.optionalKey(Schema.String),
      description__iew: Schema.optionalKey(Schema.String),
      description__niew: Schema.optionalKey(Schema.String),
      description__isw: Schema.optionalKey(Schema.String),
      description__nisw: Schema.optionalKey(Schema.String),
      description__ie: Schema.optionalKey(Schema.String),
      description__nie: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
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
      offset: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: Schema.Number.check(Schema.isInt()),
      next: Schema.optionalKey(
        Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
      ),
      previous: Schema.optionalKey(
        Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
      ),
      results: Schema.Array(ManufacturerSchema),
    }),
  ),
})

export const postDcimManufacturersIndexHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ManufacturerSchema),
  response: Schema.toStandardSchemaV1(ManufacturerSchema),
})

export const getDcimManufacturersIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(ManufacturerSchema),
})

export const putDcimManufacturersIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  json: Schema.toStandardSchemaV1(ManufacturerSchema),
  response: Schema.toStandardSchemaV1(ManufacturerSchema),
})

export const deleteDcimManufacturersIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
})

export const patchDcimManufacturersIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  json: Schema.toStandardSchemaV1(ManufacturerSchema),
  response: Schema.toStandardSchemaV1(ManufacturerSchema),
})

export const getDcimPlatformsIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.optionalKey(Schema.String),
      name: Schema.optionalKey(Schema.String),
      slug: Schema.optionalKey(Schema.String),
      napalm_driver: Schema.optionalKey(Schema.String),
      description: Schema.optionalKey(Schema.String),
      q: Schema.optionalKey(Schema.String),
      manufacturer_id: Schema.optionalKey(Schema.String),
      manufacturer: Schema.optionalKey(Schema.String),
      id__n: Schema.optionalKey(Schema.String),
      id__lte: Schema.optionalKey(Schema.String),
      id__lt: Schema.optionalKey(Schema.String),
      id__gte: Schema.optionalKey(Schema.String),
      id__gt: Schema.optionalKey(Schema.String),
      name__n: Schema.optionalKey(Schema.String),
      name__ic: Schema.optionalKey(Schema.String),
      name__nic: Schema.optionalKey(Schema.String),
      name__iew: Schema.optionalKey(Schema.String),
      name__niew: Schema.optionalKey(Schema.String),
      name__isw: Schema.optionalKey(Schema.String),
      name__nisw: Schema.optionalKey(Schema.String),
      name__ie: Schema.optionalKey(Schema.String),
      name__nie: Schema.optionalKey(Schema.String),
      slug__n: Schema.optionalKey(Schema.String),
      slug__ic: Schema.optionalKey(Schema.String),
      slug__nic: Schema.optionalKey(Schema.String),
      slug__iew: Schema.optionalKey(Schema.String),
      slug__niew: Schema.optionalKey(Schema.String),
      slug__isw: Schema.optionalKey(Schema.String),
      slug__nisw: Schema.optionalKey(Schema.String),
      slug__ie: Schema.optionalKey(Schema.String),
      slug__nie: Schema.optionalKey(Schema.String),
      napalm_driver__n: Schema.optionalKey(Schema.String),
      napalm_driver__ic: Schema.optionalKey(Schema.String),
      napalm_driver__nic: Schema.optionalKey(Schema.String),
      napalm_driver__iew: Schema.optionalKey(Schema.String),
      napalm_driver__niew: Schema.optionalKey(Schema.String),
      napalm_driver__isw: Schema.optionalKey(Schema.String),
      napalm_driver__nisw: Schema.optionalKey(Schema.String),
      napalm_driver__ie: Schema.optionalKey(Schema.String),
      napalm_driver__nie: Schema.optionalKey(Schema.String),
      description__n: Schema.optionalKey(Schema.String),
      description__ic: Schema.optionalKey(Schema.String),
      description__nic: Schema.optionalKey(Schema.String),
      description__iew: Schema.optionalKey(Schema.String),
      description__niew: Schema.optionalKey(Schema.String),
      description__isw: Schema.optionalKey(Schema.String),
      description__nisw: Schema.optionalKey(Schema.String),
      description__ie: Schema.optionalKey(Schema.String),
      description__nie: Schema.optionalKey(Schema.String),
      manufacturer_id__n: Schema.optionalKey(Schema.String),
      manufacturer__n: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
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
      offset: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: Schema.Number.check(Schema.isInt()),
      next: Schema.optionalKey(
        Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
      ),
      previous: Schema.optionalKey(
        Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
      ),
      results: Schema.Array(PlatformSchema),
    }),
  ),
})

export const postDcimPlatformsIndexHandler = defineHandler({
  json: Schema.toStandardSchemaV1(WritablePlatformSchema),
  response: Schema.toStandardSchemaV1(PlatformSchema),
})

export const getDcimPlatformsIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(PlatformSchema),
})

export const putDcimPlatformsIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  json: Schema.toStandardSchemaV1(WritablePlatformSchema),
  response: Schema.toStandardSchemaV1(PlatformSchema),
})

export const deleteDcimPlatformsIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
})

export const patchDcimPlatformsIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  json: Schema.toStandardSchemaV1(WritablePlatformSchema),
  response: Schema.toStandardSchemaV1(PlatformSchema),
})

export const getDcimPowerConnectionsIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(Schema.String),
      connection_status: Schema.optionalKey(Schema.String),
      site: Schema.optionalKey(Schema.String),
      device_id: Schema.optionalKey(Schema.String),
      device: Schema.optionalKey(Schema.String),
      name__n: Schema.optionalKey(Schema.String),
      name__ic: Schema.optionalKey(Schema.String),
      name__nic: Schema.optionalKey(Schema.String),
      name__iew: Schema.optionalKey(Schema.String),
      name__niew: Schema.optionalKey(Schema.String),
      name__isw: Schema.optionalKey(Schema.String),
      name__nisw: Schema.optionalKey(Schema.String),
      name__ie: Schema.optionalKey(Schema.String),
      name__nie: Schema.optionalKey(Schema.String),
      connection_status__n: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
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
      offset: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: Schema.Number.check(Schema.isInt()),
      next: Schema.optionalKey(
        Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
      ),
      previous: Schema.optionalKey(
        Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
      ),
      results: Schema.Array(PowerPortSchema),
    }),
  ),
})

export const getDcimPowerFeedsIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.optionalKey(Schema.String),
      name: Schema.optionalKey(Schema.String),
      status: Schema.optionalKey(Schema.String),
      type: Schema.optionalKey(Schema.String),
      supply: Schema.optionalKey(Schema.String),
      phase: Schema.optionalKey(Schema.String),
      voltage: Schema.optionalKey(Schema.String),
      amperage: Schema.optionalKey(Schema.String),
      max_utilization: Schema.optionalKey(Schema.String),
      created: Schema.optionalKey(Schema.String),
      created__gte: Schema.optionalKey(Schema.String),
      created__lte: Schema.optionalKey(Schema.String),
      last_updated: Schema.optionalKey(Schema.String),
      last_updated__gte: Schema.optionalKey(Schema.String),
      last_updated__lte: Schema.optionalKey(Schema.String),
      q: Schema.optionalKey(Schema.String),
      region_id: Schema.optionalKey(Schema.String),
      region: Schema.optionalKey(Schema.String),
      site_id: Schema.optionalKey(Schema.String),
      site: Schema.optionalKey(Schema.String),
      power_panel_id: Schema.optionalKey(Schema.String),
      rack_id: Schema.optionalKey(Schema.String),
      tag: Schema.optionalKey(Schema.String),
      id__n: Schema.optionalKey(Schema.String),
      id__lte: Schema.optionalKey(Schema.String),
      id__lt: Schema.optionalKey(Schema.String),
      id__gte: Schema.optionalKey(Schema.String),
      id__gt: Schema.optionalKey(Schema.String),
      name__n: Schema.optionalKey(Schema.String),
      name__ic: Schema.optionalKey(Schema.String),
      name__nic: Schema.optionalKey(Schema.String),
      name__iew: Schema.optionalKey(Schema.String),
      name__niew: Schema.optionalKey(Schema.String),
      name__isw: Schema.optionalKey(Schema.String),
      name__nisw: Schema.optionalKey(Schema.String),
      name__ie: Schema.optionalKey(Schema.String),
      name__nie: Schema.optionalKey(Schema.String),
      status__n: Schema.optionalKey(Schema.String),
      type__n: Schema.optionalKey(Schema.String),
      supply__n: Schema.optionalKey(Schema.String),
      phase__n: Schema.optionalKey(Schema.String),
      voltage__n: Schema.optionalKey(Schema.String),
      voltage__lte: Schema.optionalKey(Schema.String),
      voltage__lt: Schema.optionalKey(Schema.String),
      voltage__gte: Schema.optionalKey(Schema.String),
      voltage__gt: Schema.optionalKey(Schema.String),
      amperage__n: Schema.optionalKey(Schema.String),
      amperage__lte: Schema.optionalKey(Schema.String),
      amperage__lt: Schema.optionalKey(Schema.String),
      amperage__gte: Schema.optionalKey(Schema.String),
      amperage__gt: Schema.optionalKey(Schema.String),
      max_utilization__n: Schema.optionalKey(Schema.String),
      max_utilization__lte: Schema.optionalKey(Schema.String),
      max_utilization__lt: Schema.optionalKey(Schema.String),
      max_utilization__gte: Schema.optionalKey(Schema.String),
      max_utilization__gt: Schema.optionalKey(Schema.String),
      region_id__n: Schema.optionalKey(Schema.String),
      region__n: Schema.optionalKey(Schema.String),
      site_id__n: Schema.optionalKey(Schema.String),
      site__n: Schema.optionalKey(Schema.String),
      power_panel_id__n: Schema.optionalKey(Schema.String),
      rack_id__n: Schema.optionalKey(Schema.String),
      tag__n: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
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
      offset: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: Schema.Number.check(Schema.isInt()),
      next: Schema.optionalKey(
        Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
      ),
      previous: Schema.optionalKey(
        Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
      ),
      results: Schema.Array(PowerFeedSchema),
    }),
  ),
})

export const postDcimPowerFeedsIndexHandler = defineHandler({
  json: Schema.toStandardSchemaV1(WritablePowerFeedSchema),
  response: Schema.toStandardSchemaV1(PowerFeedSchema),
})

export const getDcimPowerFeedsIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(PowerFeedSchema),
})

export const putDcimPowerFeedsIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  json: Schema.toStandardSchemaV1(WritablePowerFeedSchema),
  response: Schema.toStandardSchemaV1(PowerFeedSchema),
})

export const deleteDcimPowerFeedsIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
})

export const patchDcimPowerFeedsIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  json: Schema.toStandardSchemaV1(WritablePowerFeedSchema),
  response: Schema.toStandardSchemaV1(PowerFeedSchema),
})

export const getDcimPowerOutletTemplatesIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.optionalKey(Schema.String),
      name: Schema.optionalKey(Schema.String),
      type: Schema.optionalKey(Schema.String),
      feed_leg: Schema.optionalKey(Schema.String),
      q: Schema.optionalKey(Schema.String),
      devicetype_id: Schema.optionalKey(Schema.String),
      id__n: Schema.optionalKey(Schema.String),
      id__lte: Schema.optionalKey(Schema.String),
      id__lt: Schema.optionalKey(Schema.String),
      id__gte: Schema.optionalKey(Schema.String),
      id__gt: Schema.optionalKey(Schema.String),
      name__n: Schema.optionalKey(Schema.String),
      name__ic: Schema.optionalKey(Schema.String),
      name__nic: Schema.optionalKey(Schema.String),
      name__iew: Schema.optionalKey(Schema.String),
      name__niew: Schema.optionalKey(Schema.String),
      name__isw: Schema.optionalKey(Schema.String),
      name__nisw: Schema.optionalKey(Schema.String),
      name__ie: Schema.optionalKey(Schema.String),
      name__nie: Schema.optionalKey(Schema.String),
      type__n: Schema.optionalKey(Schema.String),
      feed_leg__n: Schema.optionalKey(Schema.String),
      devicetype_id__n: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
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
      offset: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: Schema.Number.check(Schema.isInt()),
      next: Schema.optionalKey(
        Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
      ),
      previous: Schema.optionalKey(
        Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
      ),
      results: Schema.Array(PowerOutletTemplateSchema),
    }),
  ),
})

export const postDcimPowerOutletTemplatesIndexHandler = defineHandler({
  json: Schema.toStandardSchemaV1(WritablePowerOutletTemplateSchema),
  response: Schema.toStandardSchemaV1(PowerOutletTemplateSchema),
})

export const getDcimPowerOutletTemplatesIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(PowerOutletTemplateSchema),
})

export const putDcimPowerOutletTemplatesIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  json: Schema.toStandardSchemaV1(WritablePowerOutletTemplateSchema),
  response: Schema.toStandardSchemaV1(PowerOutletTemplateSchema),
})

export const deleteDcimPowerOutletTemplatesIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
})

export const patchDcimPowerOutletTemplatesIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  json: Schema.toStandardSchemaV1(WritablePowerOutletTemplateSchema),
  response: Schema.toStandardSchemaV1(PowerOutletTemplateSchema),
})

export const getDcimPowerOutletsIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.optionalKey(Schema.String),
      name: Schema.optionalKey(Schema.String),
      feed_leg: Schema.optionalKey(Schema.String),
      description: Schema.optionalKey(Schema.String),
      connection_status: Schema.optionalKey(Schema.String),
      q: Schema.optionalKey(Schema.String),
      region_id: Schema.optionalKey(Schema.String),
      region: Schema.optionalKey(Schema.String),
      site_id: Schema.optionalKey(Schema.String),
      site: Schema.optionalKey(Schema.String),
      device_id: Schema.optionalKey(Schema.String),
      device: Schema.optionalKey(Schema.String),
      tag: Schema.optionalKey(Schema.String),
      type: Schema.optionalKey(Schema.String),
      cabled: Schema.optionalKey(Schema.String),
      id__n: Schema.optionalKey(Schema.String),
      id__lte: Schema.optionalKey(Schema.String),
      id__lt: Schema.optionalKey(Schema.String),
      id__gte: Schema.optionalKey(Schema.String),
      id__gt: Schema.optionalKey(Schema.String),
      name__n: Schema.optionalKey(Schema.String),
      name__ic: Schema.optionalKey(Schema.String),
      name__nic: Schema.optionalKey(Schema.String),
      name__iew: Schema.optionalKey(Schema.String),
      name__niew: Schema.optionalKey(Schema.String),
      name__isw: Schema.optionalKey(Schema.String),
      name__nisw: Schema.optionalKey(Schema.String),
      name__ie: Schema.optionalKey(Schema.String),
      name__nie: Schema.optionalKey(Schema.String),
      feed_leg__n: Schema.optionalKey(Schema.String),
      description__n: Schema.optionalKey(Schema.String),
      description__ic: Schema.optionalKey(Schema.String),
      description__nic: Schema.optionalKey(Schema.String),
      description__iew: Schema.optionalKey(Schema.String),
      description__niew: Schema.optionalKey(Schema.String),
      description__isw: Schema.optionalKey(Schema.String),
      description__nisw: Schema.optionalKey(Schema.String),
      description__ie: Schema.optionalKey(Schema.String),
      description__nie: Schema.optionalKey(Schema.String),
      connection_status__n: Schema.optionalKey(Schema.String),
      region_id__n: Schema.optionalKey(Schema.String),
      region__n: Schema.optionalKey(Schema.String),
      site_id__n: Schema.optionalKey(Schema.String),
      site__n: Schema.optionalKey(Schema.String),
      device_id__n: Schema.optionalKey(Schema.String),
      device__n: Schema.optionalKey(Schema.String),
      tag__n: Schema.optionalKey(Schema.String),
      type__n: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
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
      offset: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: Schema.Number.check(Schema.isInt()),
      next: Schema.optionalKey(
        Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
      ),
      previous: Schema.optionalKey(
        Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
      ),
      results: Schema.Array(PowerOutletSchema),
    }),
  ),
})

export const postDcimPowerOutletsIndexHandler = defineHandler({
  json: Schema.toStandardSchemaV1(WritablePowerOutletSchema),
  response: Schema.toStandardSchemaV1(PowerOutletSchema),
})

export const getDcimPowerOutletsIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(PowerOutletSchema),
})

export const putDcimPowerOutletsIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  json: Schema.toStandardSchemaV1(WritablePowerOutletSchema),
  response: Schema.toStandardSchemaV1(PowerOutletSchema),
})

export const deleteDcimPowerOutletsIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
})

export const patchDcimPowerOutletsIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  json: Schema.toStandardSchemaV1(WritablePowerOutletSchema),
  response: Schema.toStandardSchemaV1(PowerOutletSchema),
})

export const getDcimPowerOutletsIdTraceIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(PowerOutletSchema),
})

export const getDcimPowerPanelsIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.optionalKey(Schema.String),
      name: Schema.optionalKey(Schema.String),
      q: Schema.optionalKey(Schema.String),
      region_id: Schema.optionalKey(Schema.String),
      region: Schema.optionalKey(Schema.String),
      site_id: Schema.optionalKey(Schema.String),
      site: Schema.optionalKey(Schema.String),
      rack_group_id: Schema.optionalKey(Schema.String),
      id__n: Schema.optionalKey(Schema.String),
      id__lte: Schema.optionalKey(Schema.String),
      id__lt: Schema.optionalKey(Schema.String),
      id__gte: Schema.optionalKey(Schema.String),
      id__gt: Schema.optionalKey(Schema.String),
      name__n: Schema.optionalKey(Schema.String),
      name__ic: Schema.optionalKey(Schema.String),
      name__nic: Schema.optionalKey(Schema.String),
      name__iew: Schema.optionalKey(Schema.String),
      name__niew: Schema.optionalKey(Schema.String),
      name__isw: Schema.optionalKey(Schema.String),
      name__nisw: Schema.optionalKey(Schema.String),
      name__ie: Schema.optionalKey(Schema.String),
      name__nie: Schema.optionalKey(Schema.String),
      region_id__n: Schema.optionalKey(Schema.String),
      region__n: Schema.optionalKey(Schema.String),
      site_id__n: Schema.optionalKey(Schema.String),
      site__n: Schema.optionalKey(Schema.String),
      rack_group_id__n: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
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
      offset: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: Schema.Number.check(Schema.isInt()),
      next: Schema.optionalKey(
        Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
      ),
      previous: Schema.optionalKey(
        Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
      ),
      results: Schema.Array(PowerPanelSchema),
    }),
  ),
})

export const postDcimPowerPanelsIndexHandler = defineHandler({
  json: Schema.toStandardSchemaV1(WritablePowerPanelSchema),
  response: Schema.toStandardSchemaV1(PowerPanelSchema),
})

export const getDcimPowerPanelsIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(PowerPanelSchema),
})

export const putDcimPowerPanelsIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  json: Schema.toStandardSchemaV1(WritablePowerPanelSchema),
  response: Schema.toStandardSchemaV1(PowerPanelSchema),
})

export const deleteDcimPowerPanelsIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
})

export const patchDcimPowerPanelsIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  json: Schema.toStandardSchemaV1(WritablePowerPanelSchema),
  response: Schema.toStandardSchemaV1(PowerPanelSchema),
})

export const getDcimPowerPortTemplatesIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.optionalKey(Schema.String),
      name: Schema.optionalKey(Schema.String),
      type: Schema.optionalKey(Schema.String),
      maximum_draw: Schema.optionalKey(Schema.String),
      allocated_draw: Schema.optionalKey(Schema.String),
      q: Schema.optionalKey(Schema.String),
      devicetype_id: Schema.optionalKey(Schema.String),
      id__n: Schema.optionalKey(Schema.String),
      id__lte: Schema.optionalKey(Schema.String),
      id__lt: Schema.optionalKey(Schema.String),
      id__gte: Schema.optionalKey(Schema.String),
      id__gt: Schema.optionalKey(Schema.String),
      name__n: Schema.optionalKey(Schema.String),
      name__ic: Schema.optionalKey(Schema.String),
      name__nic: Schema.optionalKey(Schema.String),
      name__iew: Schema.optionalKey(Schema.String),
      name__niew: Schema.optionalKey(Schema.String),
      name__isw: Schema.optionalKey(Schema.String),
      name__nisw: Schema.optionalKey(Schema.String),
      name__ie: Schema.optionalKey(Schema.String),
      name__nie: Schema.optionalKey(Schema.String),
      type__n: Schema.optionalKey(Schema.String),
      maximum_draw__n: Schema.optionalKey(Schema.String),
      maximum_draw__lte: Schema.optionalKey(Schema.String),
      maximum_draw__lt: Schema.optionalKey(Schema.String),
      maximum_draw__gte: Schema.optionalKey(Schema.String),
      maximum_draw__gt: Schema.optionalKey(Schema.String),
      allocated_draw__n: Schema.optionalKey(Schema.String),
      allocated_draw__lte: Schema.optionalKey(Schema.String),
      allocated_draw__lt: Schema.optionalKey(Schema.String),
      allocated_draw__gte: Schema.optionalKey(Schema.String),
      allocated_draw__gt: Schema.optionalKey(Schema.String),
      devicetype_id__n: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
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
      offset: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: Schema.Number.check(Schema.isInt()),
      next: Schema.optionalKey(
        Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
      ),
      previous: Schema.optionalKey(
        Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
      ),
      results: Schema.Array(PowerPortTemplateSchema),
    }),
  ),
})

export const postDcimPowerPortTemplatesIndexHandler = defineHandler({
  json: Schema.toStandardSchemaV1(WritablePowerPortTemplateSchema),
  response: Schema.toStandardSchemaV1(PowerPortTemplateSchema),
})

export const getDcimPowerPortTemplatesIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(PowerPortTemplateSchema),
})

export const putDcimPowerPortTemplatesIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  json: Schema.toStandardSchemaV1(WritablePowerPortTemplateSchema),
  response: Schema.toStandardSchemaV1(PowerPortTemplateSchema),
})

export const deleteDcimPowerPortTemplatesIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
})

export const patchDcimPowerPortTemplatesIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  json: Schema.toStandardSchemaV1(WritablePowerPortTemplateSchema),
  response: Schema.toStandardSchemaV1(PowerPortTemplateSchema),
})

export const getDcimPowerPortsIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.optionalKey(Schema.String),
      name: Schema.optionalKey(Schema.String),
      maximum_draw: Schema.optionalKey(Schema.String),
      allocated_draw: Schema.optionalKey(Schema.String),
      description: Schema.optionalKey(Schema.String),
      connection_status: Schema.optionalKey(Schema.String),
      q: Schema.optionalKey(Schema.String),
      region_id: Schema.optionalKey(Schema.String),
      region: Schema.optionalKey(Schema.String),
      site_id: Schema.optionalKey(Schema.String),
      site: Schema.optionalKey(Schema.String),
      device_id: Schema.optionalKey(Schema.String),
      device: Schema.optionalKey(Schema.String),
      tag: Schema.optionalKey(Schema.String),
      type: Schema.optionalKey(Schema.String),
      cabled: Schema.optionalKey(Schema.String),
      id__n: Schema.optionalKey(Schema.String),
      id__lte: Schema.optionalKey(Schema.String),
      id__lt: Schema.optionalKey(Schema.String),
      id__gte: Schema.optionalKey(Schema.String),
      id__gt: Schema.optionalKey(Schema.String),
      name__n: Schema.optionalKey(Schema.String),
      name__ic: Schema.optionalKey(Schema.String),
      name__nic: Schema.optionalKey(Schema.String),
      name__iew: Schema.optionalKey(Schema.String),
      name__niew: Schema.optionalKey(Schema.String),
      name__isw: Schema.optionalKey(Schema.String),
      name__nisw: Schema.optionalKey(Schema.String),
      name__ie: Schema.optionalKey(Schema.String),
      name__nie: Schema.optionalKey(Schema.String),
      maximum_draw__n: Schema.optionalKey(Schema.String),
      maximum_draw__lte: Schema.optionalKey(Schema.String),
      maximum_draw__lt: Schema.optionalKey(Schema.String),
      maximum_draw__gte: Schema.optionalKey(Schema.String),
      maximum_draw__gt: Schema.optionalKey(Schema.String),
      allocated_draw__n: Schema.optionalKey(Schema.String),
      allocated_draw__lte: Schema.optionalKey(Schema.String),
      allocated_draw__lt: Schema.optionalKey(Schema.String),
      allocated_draw__gte: Schema.optionalKey(Schema.String),
      allocated_draw__gt: Schema.optionalKey(Schema.String),
      description__n: Schema.optionalKey(Schema.String),
      description__ic: Schema.optionalKey(Schema.String),
      description__nic: Schema.optionalKey(Schema.String),
      description__iew: Schema.optionalKey(Schema.String),
      description__niew: Schema.optionalKey(Schema.String),
      description__isw: Schema.optionalKey(Schema.String),
      description__nisw: Schema.optionalKey(Schema.String),
      description__ie: Schema.optionalKey(Schema.String),
      description__nie: Schema.optionalKey(Schema.String),
      connection_status__n: Schema.optionalKey(Schema.String),
      region_id__n: Schema.optionalKey(Schema.String),
      region__n: Schema.optionalKey(Schema.String),
      site_id__n: Schema.optionalKey(Schema.String),
      site__n: Schema.optionalKey(Schema.String),
      device_id__n: Schema.optionalKey(Schema.String),
      device__n: Schema.optionalKey(Schema.String),
      tag__n: Schema.optionalKey(Schema.String),
      type__n: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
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
      offset: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: Schema.Number.check(Schema.isInt()),
      next: Schema.optionalKey(
        Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
      ),
      previous: Schema.optionalKey(
        Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
      ),
      results: Schema.Array(PowerPortSchema),
    }),
  ),
})

export const postDcimPowerPortsIndexHandler = defineHandler({
  json: Schema.toStandardSchemaV1(WritablePowerPortSchema),
  response: Schema.toStandardSchemaV1(PowerPortSchema),
})

export const getDcimPowerPortsIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(PowerPortSchema),
})

export const putDcimPowerPortsIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  json: Schema.toStandardSchemaV1(WritablePowerPortSchema),
  response: Schema.toStandardSchemaV1(PowerPortSchema),
})

export const deleteDcimPowerPortsIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
})

export const patchDcimPowerPortsIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  json: Schema.toStandardSchemaV1(WritablePowerPortSchema),
  response: Schema.toStandardSchemaV1(PowerPortSchema),
})

export const getDcimPowerPortsIdTraceIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(PowerPortSchema),
})

export const getDcimRackGroupsIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.optionalKey(Schema.String),
      name: Schema.optionalKey(Schema.String),
      slug: Schema.optionalKey(Schema.String),
      description: Schema.optionalKey(Schema.String),
      q: Schema.optionalKey(Schema.String),
      region_id: Schema.optionalKey(Schema.String),
      region: Schema.optionalKey(Schema.String),
      site_id: Schema.optionalKey(Schema.String),
      site: Schema.optionalKey(Schema.String),
      parent_id: Schema.optionalKey(Schema.String),
      parent: Schema.optionalKey(Schema.String),
      id__n: Schema.optionalKey(Schema.String),
      id__lte: Schema.optionalKey(Schema.String),
      id__lt: Schema.optionalKey(Schema.String),
      id__gte: Schema.optionalKey(Schema.String),
      id__gt: Schema.optionalKey(Schema.String),
      name__n: Schema.optionalKey(Schema.String),
      name__ic: Schema.optionalKey(Schema.String),
      name__nic: Schema.optionalKey(Schema.String),
      name__iew: Schema.optionalKey(Schema.String),
      name__niew: Schema.optionalKey(Schema.String),
      name__isw: Schema.optionalKey(Schema.String),
      name__nisw: Schema.optionalKey(Schema.String),
      name__ie: Schema.optionalKey(Schema.String),
      name__nie: Schema.optionalKey(Schema.String),
      slug__n: Schema.optionalKey(Schema.String),
      slug__ic: Schema.optionalKey(Schema.String),
      slug__nic: Schema.optionalKey(Schema.String),
      slug__iew: Schema.optionalKey(Schema.String),
      slug__niew: Schema.optionalKey(Schema.String),
      slug__isw: Schema.optionalKey(Schema.String),
      slug__nisw: Schema.optionalKey(Schema.String),
      slug__ie: Schema.optionalKey(Schema.String),
      slug__nie: Schema.optionalKey(Schema.String),
      description__n: Schema.optionalKey(Schema.String),
      description__ic: Schema.optionalKey(Schema.String),
      description__nic: Schema.optionalKey(Schema.String),
      description__iew: Schema.optionalKey(Schema.String),
      description__niew: Schema.optionalKey(Schema.String),
      description__isw: Schema.optionalKey(Schema.String),
      description__nisw: Schema.optionalKey(Schema.String),
      description__ie: Schema.optionalKey(Schema.String),
      description__nie: Schema.optionalKey(Schema.String),
      region_id__n: Schema.optionalKey(Schema.String),
      region__n: Schema.optionalKey(Schema.String),
      site_id__n: Schema.optionalKey(Schema.String),
      site__n: Schema.optionalKey(Schema.String),
      parent_id__n: Schema.optionalKey(Schema.String),
      parent__n: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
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
      offset: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: Schema.Number.check(Schema.isInt()),
      next: Schema.optionalKey(
        Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
      ),
      previous: Schema.optionalKey(
        Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
      ),
      results: Schema.Array(RackGroupSchema),
    }),
  ),
})

export const postDcimRackGroupsIndexHandler = defineHandler({
  json: Schema.toStandardSchemaV1(WritableRackGroupSchema),
  response: Schema.toStandardSchemaV1(RackGroupSchema),
})

export const getDcimRackGroupsIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(RackGroupSchema),
})

export const putDcimRackGroupsIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  json: Schema.toStandardSchemaV1(WritableRackGroupSchema),
  response: Schema.toStandardSchemaV1(RackGroupSchema),
})

export const deleteDcimRackGroupsIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
})

export const patchDcimRackGroupsIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  json: Schema.toStandardSchemaV1(WritableRackGroupSchema),
  response: Schema.toStandardSchemaV1(RackGroupSchema),
})

export const getDcimRackReservationsIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.optionalKey(Schema.String),
      created: Schema.optionalKey(Schema.String),
      tenant_group_id: Schema.optionalKey(Schema.String),
      tenant_group: Schema.optionalKey(Schema.String),
      tenant_id: Schema.optionalKey(Schema.String),
      tenant: Schema.optionalKey(Schema.String),
      q: Schema.optionalKey(Schema.String),
      rack_id: Schema.optionalKey(Schema.String),
      site_id: Schema.optionalKey(Schema.String),
      site: Schema.optionalKey(Schema.String),
      group_id: Schema.optionalKey(Schema.String),
      group: Schema.optionalKey(Schema.String),
      user_id: Schema.optionalKey(Schema.String),
      user: Schema.optionalKey(Schema.String),
      id__n: Schema.optionalKey(Schema.String),
      id__lte: Schema.optionalKey(Schema.String),
      id__lt: Schema.optionalKey(Schema.String),
      id__gte: Schema.optionalKey(Schema.String),
      id__gt: Schema.optionalKey(Schema.String),
      created__n: Schema.optionalKey(Schema.String),
      created__lte: Schema.optionalKey(Schema.String),
      created__lt: Schema.optionalKey(Schema.String),
      created__gte: Schema.optionalKey(Schema.String),
      created__gt: Schema.optionalKey(Schema.String),
      tenant_group_id__n: Schema.optionalKey(Schema.String),
      tenant_group__n: Schema.optionalKey(Schema.String),
      tenant_id__n: Schema.optionalKey(Schema.String),
      tenant__n: Schema.optionalKey(Schema.String),
      rack_id__n: Schema.optionalKey(Schema.String),
      site_id__n: Schema.optionalKey(Schema.String),
      site__n: Schema.optionalKey(Schema.String),
      group_id__n: Schema.optionalKey(Schema.String),
      group__n: Schema.optionalKey(Schema.String),
      user_id__n: Schema.optionalKey(Schema.String),
      user__n: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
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
      offset: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: Schema.Number.check(Schema.isInt()),
      next: Schema.optionalKey(
        Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
      ),
      previous: Schema.optionalKey(
        Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
      ),
      results: Schema.Array(RackReservationSchema),
    }),
  ),
})

export const postDcimRackReservationsIndexHandler = defineHandler({
  json: Schema.toStandardSchemaV1(WritableRackReservationSchema),
  response: Schema.toStandardSchemaV1(RackReservationSchema),
})

export const getDcimRackReservationsIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(RackReservationSchema),
})

export const putDcimRackReservationsIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  json: Schema.toStandardSchemaV1(WritableRackReservationSchema),
  response: Schema.toStandardSchemaV1(RackReservationSchema),
})

export const deleteDcimRackReservationsIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
})

export const patchDcimRackReservationsIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  json: Schema.toStandardSchemaV1(WritableRackReservationSchema),
  response: Schema.toStandardSchemaV1(RackReservationSchema),
})

export const getDcimRackRolesIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.optionalKey(Schema.String),
      name: Schema.optionalKey(Schema.String),
      slug: Schema.optionalKey(Schema.String),
      color: Schema.optionalKey(Schema.String),
      q: Schema.optionalKey(Schema.String),
      id__n: Schema.optionalKey(Schema.String),
      id__lte: Schema.optionalKey(Schema.String),
      id__lt: Schema.optionalKey(Schema.String),
      id__gte: Schema.optionalKey(Schema.String),
      id__gt: Schema.optionalKey(Schema.String),
      name__n: Schema.optionalKey(Schema.String),
      name__ic: Schema.optionalKey(Schema.String),
      name__nic: Schema.optionalKey(Schema.String),
      name__iew: Schema.optionalKey(Schema.String),
      name__niew: Schema.optionalKey(Schema.String),
      name__isw: Schema.optionalKey(Schema.String),
      name__nisw: Schema.optionalKey(Schema.String),
      name__ie: Schema.optionalKey(Schema.String),
      name__nie: Schema.optionalKey(Schema.String),
      slug__n: Schema.optionalKey(Schema.String),
      slug__ic: Schema.optionalKey(Schema.String),
      slug__nic: Schema.optionalKey(Schema.String),
      slug__iew: Schema.optionalKey(Schema.String),
      slug__niew: Schema.optionalKey(Schema.String),
      slug__isw: Schema.optionalKey(Schema.String),
      slug__nisw: Schema.optionalKey(Schema.String),
      slug__ie: Schema.optionalKey(Schema.String),
      slug__nie: Schema.optionalKey(Schema.String),
      color__n: Schema.optionalKey(Schema.String),
      color__ic: Schema.optionalKey(Schema.String),
      color__nic: Schema.optionalKey(Schema.String),
      color__iew: Schema.optionalKey(Schema.String),
      color__niew: Schema.optionalKey(Schema.String),
      color__isw: Schema.optionalKey(Schema.String),
      color__nisw: Schema.optionalKey(Schema.String),
      color__ie: Schema.optionalKey(Schema.String),
      color__nie: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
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
      offset: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: Schema.Number.check(Schema.isInt()),
      next: Schema.optionalKey(
        Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
      ),
      previous: Schema.optionalKey(
        Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
      ),
      results: Schema.Array(RackRoleSchema),
    }),
  ),
})

export const postDcimRackRolesIndexHandler = defineHandler({
  json: Schema.toStandardSchemaV1(RackRoleSchema),
  response: Schema.toStandardSchemaV1(RackRoleSchema),
})

export const getDcimRackRolesIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(RackRoleSchema),
})

export const putDcimRackRolesIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  json: Schema.toStandardSchemaV1(RackRoleSchema),
  response: Schema.toStandardSchemaV1(RackRoleSchema),
})

export const deleteDcimRackRolesIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
})

export const patchDcimRackRolesIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  json: Schema.toStandardSchemaV1(RackRoleSchema),
  response: Schema.toStandardSchemaV1(RackRoleSchema),
})

export const getDcimRacksIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.optionalKey(Schema.String),
      name: Schema.optionalKey(Schema.String),
      facility_id: Schema.optionalKey(Schema.String),
      asset_tag: Schema.optionalKey(Schema.String),
      type: Schema.optionalKey(Schema.String),
      width: Schema.optionalKey(Schema.String),
      u_height: Schema.optionalKey(Schema.String),
      desc_units: Schema.optionalKey(Schema.String),
      outer_width: Schema.optionalKey(Schema.String),
      outer_depth: Schema.optionalKey(Schema.String),
      outer_unit: Schema.optionalKey(Schema.String),
      tenant_group_id: Schema.optionalKey(Schema.String),
      tenant_group: Schema.optionalKey(Schema.String),
      tenant_id: Schema.optionalKey(Schema.String),
      tenant: Schema.optionalKey(Schema.String),
      created: Schema.optionalKey(Schema.String),
      created__gte: Schema.optionalKey(Schema.String),
      created__lte: Schema.optionalKey(Schema.String),
      last_updated: Schema.optionalKey(Schema.String),
      last_updated__gte: Schema.optionalKey(Schema.String),
      last_updated__lte: Schema.optionalKey(Schema.String),
      q: Schema.optionalKey(Schema.String),
      region_id: Schema.optionalKey(Schema.String),
      region: Schema.optionalKey(Schema.String),
      site_id: Schema.optionalKey(Schema.String),
      site: Schema.optionalKey(Schema.String),
      group_id: Schema.optionalKey(Schema.String),
      group: Schema.optionalKey(Schema.String),
      status: Schema.optionalKey(Schema.String),
      role_id: Schema.optionalKey(Schema.String),
      role: Schema.optionalKey(Schema.String),
      serial: Schema.optionalKey(Schema.String),
      tag: Schema.optionalKey(Schema.String),
      id__n: Schema.optionalKey(Schema.String),
      id__lte: Schema.optionalKey(Schema.String),
      id__lt: Schema.optionalKey(Schema.String),
      id__gte: Schema.optionalKey(Schema.String),
      id__gt: Schema.optionalKey(Schema.String),
      name__n: Schema.optionalKey(Schema.String),
      name__ic: Schema.optionalKey(Schema.String),
      name__nic: Schema.optionalKey(Schema.String),
      name__iew: Schema.optionalKey(Schema.String),
      name__niew: Schema.optionalKey(Schema.String),
      name__isw: Schema.optionalKey(Schema.String),
      name__nisw: Schema.optionalKey(Schema.String),
      name__ie: Schema.optionalKey(Schema.String),
      name__nie: Schema.optionalKey(Schema.String),
      facility_id__n: Schema.optionalKey(Schema.String),
      facility_id__ic: Schema.optionalKey(Schema.String),
      facility_id__nic: Schema.optionalKey(Schema.String),
      facility_id__iew: Schema.optionalKey(Schema.String),
      facility_id__niew: Schema.optionalKey(Schema.String),
      facility_id__isw: Schema.optionalKey(Schema.String),
      facility_id__nisw: Schema.optionalKey(Schema.String),
      facility_id__ie: Schema.optionalKey(Schema.String),
      facility_id__nie: Schema.optionalKey(Schema.String),
      asset_tag__n: Schema.optionalKey(Schema.String),
      asset_tag__ic: Schema.optionalKey(Schema.String),
      asset_tag__nic: Schema.optionalKey(Schema.String),
      asset_tag__iew: Schema.optionalKey(Schema.String),
      asset_tag__niew: Schema.optionalKey(Schema.String),
      asset_tag__isw: Schema.optionalKey(Schema.String),
      asset_tag__nisw: Schema.optionalKey(Schema.String),
      asset_tag__ie: Schema.optionalKey(Schema.String),
      asset_tag__nie: Schema.optionalKey(Schema.String),
      type__n: Schema.optionalKey(Schema.String),
      width__n: Schema.optionalKey(Schema.String),
      u_height__n: Schema.optionalKey(Schema.String),
      u_height__lte: Schema.optionalKey(Schema.String),
      u_height__lt: Schema.optionalKey(Schema.String),
      u_height__gte: Schema.optionalKey(Schema.String),
      u_height__gt: Schema.optionalKey(Schema.String),
      outer_width__n: Schema.optionalKey(Schema.String),
      outer_width__lte: Schema.optionalKey(Schema.String),
      outer_width__lt: Schema.optionalKey(Schema.String),
      outer_width__gte: Schema.optionalKey(Schema.String),
      outer_width__gt: Schema.optionalKey(Schema.String),
      outer_depth__n: Schema.optionalKey(Schema.String),
      outer_depth__lte: Schema.optionalKey(Schema.String),
      outer_depth__lt: Schema.optionalKey(Schema.String),
      outer_depth__gte: Schema.optionalKey(Schema.String),
      outer_depth__gt: Schema.optionalKey(Schema.String),
      outer_unit__n: Schema.optionalKey(Schema.String),
      tenant_group_id__n: Schema.optionalKey(Schema.String),
      tenant_group__n: Schema.optionalKey(Schema.String),
      tenant_id__n: Schema.optionalKey(Schema.String),
      tenant__n: Schema.optionalKey(Schema.String),
      region_id__n: Schema.optionalKey(Schema.String),
      region__n: Schema.optionalKey(Schema.String),
      site_id__n: Schema.optionalKey(Schema.String),
      site__n: Schema.optionalKey(Schema.String),
      group_id__n: Schema.optionalKey(Schema.String),
      group__n: Schema.optionalKey(Schema.String),
      status__n: Schema.optionalKey(Schema.String),
      role_id__n: Schema.optionalKey(Schema.String),
      role__n: Schema.optionalKey(Schema.String),
      tag__n: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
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
      offset: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: Schema.Number.check(Schema.isInt()),
      next: Schema.optionalKey(
        Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
      ),
      previous: Schema.optionalKey(
        Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
      ),
      results: Schema.Array(RackSchema),
    }),
  ),
})

export const postDcimRacksIndexHandler = defineHandler({
  json: Schema.toStandardSchemaV1(WritableRackSchema),
  response: Schema.toStandardSchemaV1(RackSchema),
})

export const getDcimRacksIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(RackSchema),
})

export const putDcimRacksIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  json: Schema.toStandardSchemaV1(WritableRackSchema),
  response: Schema.toStandardSchemaV1(RackSchema),
})

export const deleteDcimRacksIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
})

export const patchDcimRacksIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  json: Schema.toStandardSchemaV1(WritableRackSchema),
  response: Schema.toStandardSchemaV1(RackSchema),
})

export const getDcimRacksIdElevationIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      q: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ),
      ),
      face: Schema.Literals(['front', 'rear']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('front')),
      ),
      render: Schema.Literals(['json', 'svg']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('json')),
      ),
      unit_width: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(220))),
      unit_height: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(22))),
      legend_width: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(30))),
      exclude: Schema.optionalKey(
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
      expand_devices: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      include_images: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(RackUnitSchema)),
})

export const getDcimRearPortTemplatesIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.optionalKey(Schema.String),
      name: Schema.optionalKey(Schema.String),
      type: Schema.optionalKey(Schema.String),
      positions: Schema.optionalKey(Schema.String),
      q: Schema.optionalKey(Schema.String),
      devicetype_id: Schema.optionalKey(Schema.String),
      id__n: Schema.optionalKey(Schema.String),
      id__lte: Schema.optionalKey(Schema.String),
      id__lt: Schema.optionalKey(Schema.String),
      id__gte: Schema.optionalKey(Schema.String),
      id__gt: Schema.optionalKey(Schema.String),
      name__n: Schema.optionalKey(Schema.String),
      name__ic: Schema.optionalKey(Schema.String),
      name__nic: Schema.optionalKey(Schema.String),
      name__iew: Schema.optionalKey(Schema.String),
      name__niew: Schema.optionalKey(Schema.String),
      name__isw: Schema.optionalKey(Schema.String),
      name__nisw: Schema.optionalKey(Schema.String),
      name__ie: Schema.optionalKey(Schema.String),
      name__nie: Schema.optionalKey(Schema.String),
      type__n: Schema.optionalKey(Schema.String),
      positions__n: Schema.optionalKey(Schema.String),
      positions__lte: Schema.optionalKey(Schema.String),
      positions__lt: Schema.optionalKey(Schema.String),
      positions__gte: Schema.optionalKey(Schema.String),
      positions__gt: Schema.optionalKey(Schema.String),
      devicetype_id__n: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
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
      offset: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: Schema.Number.check(Schema.isInt()),
      next: Schema.optionalKey(
        Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
      ),
      previous: Schema.optionalKey(
        Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
      ),
      results: Schema.Array(RearPortTemplateSchema),
    }),
  ),
})

export const postDcimRearPortTemplatesIndexHandler = defineHandler({
  json: Schema.toStandardSchemaV1(WritableRearPortTemplateSchema),
  response: Schema.toStandardSchemaV1(RearPortTemplateSchema),
})

export const getDcimRearPortTemplatesIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(RearPortTemplateSchema),
})

export const putDcimRearPortTemplatesIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  json: Schema.toStandardSchemaV1(WritableRearPortTemplateSchema),
  response: Schema.toStandardSchemaV1(RearPortTemplateSchema),
})

export const deleteDcimRearPortTemplatesIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
})

export const patchDcimRearPortTemplatesIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  json: Schema.toStandardSchemaV1(WritableRearPortTemplateSchema),
  response: Schema.toStandardSchemaV1(RearPortTemplateSchema),
})

export const getDcimRearPortsIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.optionalKey(Schema.String),
      name: Schema.optionalKey(Schema.String),
      type: Schema.optionalKey(Schema.String),
      positions: Schema.optionalKey(Schema.String),
      description: Schema.optionalKey(Schema.String),
      q: Schema.optionalKey(Schema.String),
      region_id: Schema.optionalKey(Schema.String),
      region: Schema.optionalKey(Schema.String),
      site_id: Schema.optionalKey(Schema.String),
      site: Schema.optionalKey(Schema.String),
      device_id: Schema.optionalKey(Schema.String),
      device: Schema.optionalKey(Schema.String),
      tag: Schema.optionalKey(Schema.String),
      cabled: Schema.optionalKey(Schema.String),
      id__n: Schema.optionalKey(Schema.String),
      id__lte: Schema.optionalKey(Schema.String),
      id__lt: Schema.optionalKey(Schema.String),
      id__gte: Schema.optionalKey(Schema.String),
      id__gt: Schema.optionalKey(Schema.String),
      name__n: Schema.optionalKey(Schema.String),
      name__ic: Schema.optionalKey(Schema.String),
      name__nic: Schema.optionalKey(Schema.String),
      name__iew: Schema.optionalKey(Schema.String),
      name__niew: Schema.optionalKey(Schema.String),
      name__isw: Schema.optionalKey(Schema.String),
      name__nisw: Schema.optionalKey(Schema.String),
      name__ie: Schema.optionalKey(Schema.String),
      name__nie: Schema.optionalKey(Schema.String),
      type__n: Schema.optionalKey(Schema.String),
      positions__n: Schema.optionalKey(Schema.String),
      positions__lte: Schema.optionalKey(Schema.String),
      positions__lt: Schema.optionalKey(Schema.String),
      positions__gte: Schema.optionalKey(Schema.String),
      positions__gt: Schema.optionalKey(Schema.String),
      description__n: Schema.optionalKey(Schema.String),
      description__ic: Schema.optionalKey(Schema.String),
      description__nic: Schema.optionalKey(Schema.String),
      description__iew: Schema.optionalKey(Schema.String),
      description__niew: Schema.optionalKey(Schema.String),
      description__isw: Schema.optionalKey(Schema.String),
      description__nisw: Schema.optionalKey(Schema.String),
      description__ie: Schema.optionalKey(Schema.String),
      description__nie: Schema.optionalKey(Schema.String),
      region_id__n: Schema.optionalKey(Schema.String),
      region__n: Schema.optionalKey(Schema.String),
      site_id__n: Schema.optionalKey(Schema.String),
      site__n: Schema.optionalKey(Schema.String),
      device_id__n: Schema.optionalKey(Schema.String),
      device__n: Schema.optionalKey(Schema.String),
      tag__n: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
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
      offset: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: Schema.Number.check(Schema.isInt()),
      next: Schema.optionalKey(
        Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
      ),
      previous: Schema.optionalKey(
        Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
      ),
      results: Schema.Array(RearPortSchema),
    }),
  ),
})

export const postDcimRearPortsIndexHandler = defineHandler({
  json: Schema.toStandardSchemaV1(WritableRearPortSchema),
  response: Schema.toStandardSchemaV1(RearPortSchema),
})

export const getDcimRearPortsIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(RearPortSchema),
})

export const putDcimRearPortsIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  json: Schema.toStandardSchemaV1(WritableRearPortSchema),
  response: Schema.toStandardSchemaV1(RearPortSchema),
})

export const deleteDcimRearPortsIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
})

export const patchDcimRearPortsIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  json: Schema.toStandardSchemaV1(WritableRearPortSchema),
  response: Schema.toStandardSchemaV1(RearPortSchema),
})

export const getDcimRearPortsIdTraceIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(RearPortSchema),
})

export const getDcimRegionsIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.optionalKey(Schema.String),
      name: Schema.optionalKey(Schema.String),
      slug: Schema.optionalKey(Schema.String),
      description: Schema.optionalKey(Schema.String),
      q: Schema.optionalKey(Schema.String),
      parent_id: Schema.optionalKey(Schema.String),
      parent: Schema.optionalKey(Schema.String),
      id__n: Schema.optionalKey(Schema.String),
      id__lte: Schema.optionalKey(Schema.String),
      id__lt: Schema.optionalKey(Schema.String),
      id__gte: Schema.optionalKey(Schema.String),
      id__gt: Schema.optionalKey(Schema.String),
      name__n: Schema.optionalKey(Schema.String),
      name__ic: Schema.optionalKey(Schema.String),
      name__nic: Schema.optionalKey(Schema.String),
      name__iew: Schema.optionalKey(Schema.String),
      name__niew: Schema.optionalKey(Schema.String),
      name__isw: Schema.optionalKey(Schema.String),
      name__nisw: Schema.optionalKey(Schema.String),
      name__ie: Schema.optionalKey(Schema.String),
      name__nie: Schema.optionalKey(Schema.String),
      slug__n: Schema.optionalKey(Schema.String),
      slug__ic: Schema.optionalKey(Schema.String),
      slug__nic: Schema.optionalKey(Schema.String),
      slug__iew: Schema.optionalKey(Schema.String),
      slug__niew: Schema.optionalKey(Schema.String),
      slug__isw: Schema.optionalKey(Schema.String),
      slug__nisw: Schema.optionalKey(Schema.String),
      slug__ie: Schema.optionalKey(Schema.String),
      slug__nie: Schema.optionalKey(Schema.String),
      description__n: Schema.optionalKey(Schema.String),
      description__ic: Schema.optionalKey(Schema.String),
      description__nic: Schema.optionalKey(Schema.String),
      description__iew: Schema.optionalKey(Schema.String),
      description__niew: Schema.optionalKey(Schema.String),
      description__isw: Schema.optionalKey(Schema.String),
      description__nisw: Schema.optionalKey(Schema.String),
      description__ie: Schema.optionalKey(Schema.String),
      description__nie: Schema.optionalKey(Schema.String),
      parent_id__n: Schema.optionalKey(Schema.String),
      parent__n: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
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
      offset: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: Schema.Number.check(Schema.isInt()),
      next: Schema.optionalKey(
        Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
      ),
      previous: Schema.optionalKey(
        Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
      ),
      results: Schema.Array(RegionSchema),
    }),
  ),
})

export const postDcimRegionsIndexHandler = defineHandler({
  json: Schema.toStandardSchemaV1(WritableRegionSchema),
  response: Schema.toStandardSchemaV1(RegionSchema),
})

export const getDcimRegionsIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(RegionSchema),
})

export const putDcimRegionsIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  json: Schema.toStandardSchemaV1(WritableRegionSchema),
  response: Schema.toStandardSchemaV1(RegionSchema),
})

export const deleteDcimRegionsIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
})

export const patchDcimRegionsIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  json: Schema.toStandardSchemaV1(WritableRegionSchema),
  response: Schema.toStandardSchemaV1(RegionSchema),
})

export const getDcimSitesIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.optionalKey(Schema.String),
      name: Schema.optionalKey(Schema.String),
      slug: Schema.optionalKey(Schema.String),
      facility: Schema.optionalKey(Schema.String),
      asn: Schema.optionalKey(Schema.String),
      latitude: Schema.optionalKey(Schema.String),
      longitude: Schema.optionalKey(Schema.String),
      contact_name: Schema.optionalKey(Schema.String),
      contact_phone: Schema.optionalKey(Schema.String),
      contact_email: Schema.optionalKey(Schema.String),
      tenant_group_id: Schema.optionalKey(Schema.String),
      tenant_group: Schema.optionalKey(Schema.String),
      tenant_id: Schema.optionalKey(Schema.String),
      tenant: Schema.optionalKey(Schema.String),
      created: Schema.optionalKey(Schema.String),
      created__gte: Schema.optionalKey(Schema.String),
      created__lte: Schema.optionalKey(Schema.String),
      last_updated: Schema.optionalKey(Schema.String),
      last_updated__gte: Schema.optionalKey(Schema.String),
      last_updated__lte: Schema.optionalKey(Schema.String),
      q: Schema.optionalKey(Schema.String),
      status: Schema.optionalKey(Schema.String),
      region_id: Schema.optionalKey(Schema.String),
      region: Schema.optionalKey(Schema.String),
      tag: Schema.optionalKey(Schema.String),
      id__n: Schema.optionalKey(Schema.String),
      id__lte: Schema.optionalKey(Schema.String),
      id__lt: Schema.optionalKey(Schema.String),
      id__gte: Schema.optionalKey(Schema.String),
      id__gt: Schema.optionalKey(Schema.String),
      name__n: Schema.optionalKey(Schema.String),
      name__ic: Schema.optionalKey(Schema.String),
      name__nic: Schema.optionalKey(Schema.String),
      name__iew: Schema.optionalKey(Schema.String),
      name__niew: Schema.optionalKey(Schema.String),
      name__isw: Schema.optionalKey(Schema.String),
      name__nisw: Schema.optionalKey(Schema.String),
      name__ie: Schema.optionalKey(Schema.String),
      name__nie: Schema.optionalKey(Schema.String),
      slug__n: Schema.optionalKey(Schema.String),
      slug__ic: Schema.optionalKey(Schema.String),
      slug__nic: Schema.optionalKey(Schema.String),
      slug__iew: Schema.optionalKey(Schema.String),
      slug__niew: Schema.optionalKey(Schema.String),
      slug__isw: Schema.optionalKey(Schema.String),
      slug__nisw: Schema.optionalKey(Schema.String),
      slug__ie: Schema.optionalKey(Schema.String),
      slug__nie: Schema.optionalKey(Schema.String),
      facility__n: Schema.optionalKey(Schema.String),
      facility__ic: Schema.optionalKey(Schema.String),
      facility__nic: Schema.optionalKey(Schema.String),
      facility__iew: Schema.optionalKey(Schema.String),
      facility__niew: Schema.optionalKey(Schema.String),
      facility__isw: Schema.optionalKey(Schema.String),
      facility__nisw: Schema.optionalKey(Schema.String),
      facility__ie: Schema.optionalKey(Schema.String),
      facility__nie: Schema.optionalKey(Schema.String),
      asn__n: Schema.optionalKey(Schema.String),
      asn__lte: Schema.optionalKey(Schema.String),
      asn__lt: Schema.optionalKey(Schema.String),
      asn__gte: Schema.optionalKey(Schema.String),
      asn__gt: Schema.optionalKey(Schema.String),
      latitude__n: Schema.optionalKey(Schema.String),
      latitude__lte: Schema.optionalKey(Schema.String),
      latitude__lt: Schema.optionalKey(Schema.String),
      latitude__gte: Schema.optionalKey(Schema.String),
      latitude__gt: Schema.optionalKey(Schema.String),
      longitude__n: Schema.optionalKey(Schema.String),
      longitude__lte: Schema.optionalKey(Schema.String),
      longitude__lt: Schema.optionalKey(Schema.String),
      longitude__gte: Schema.optionalKey(Schema.String),
      longitude__gt: Schema.optionalKey(Schema.String),
      contact_name__n: Schema.optionalKey(Schema.String),
      contact_name__ic: Schema.optionalKey(Schema.String),
      contact_name__nic: Schema.optionalKey(Schema.String),
      contact_name__iew: Schema.optionalKey(Schema.String),
      contact_name__niew: Schema.optionalKey(Schema.String),
      contact_name__isw: Schema.optionalKey(Schema.String),
      contact_name__nisw: Schema.optionalKey(Schema.String),
      contact_name__ie: Schema.optionalKey(Schema.String),
      contact_name__nie: Schema.optionalKey(Schema.String),
      contact_phone__n: Schema.optionalKey(Schema.String),
      contact_phone__ic: Schema.optionalKey(Schema.String),
      contact_phone__nic: Schema.optionalKey(Schema.String),
      contact_phone__iew: Schema.optionalKey(Schema.String),
      contact_phone__niew: Schema.optionalKey(Schema.String),
      contact_phone__isw: Schema.optionalKey(Schema.String),
      contact_phone__nisw: Schema.optionalKey(Schema.String),
      contact_phone__ie: Schema.optionalKey(Schema.String),
      contact_phone__nie: Schema.optionalKey(Schema.String),
      contact_email__n: Schema.optionalKey(Schema.String),
      contact_email__ic: Schema.optionalKey(Schema.String),
      contact_email__nic: Schema.optionalKey(Schema.String),
      contact_email__iew: Schema.optionalKey(Schema.String),
      contact_email__niew: Schema.optionalKey(Schema.String),
      contact_email__isw: Schema.optionalKey(Schema.String),
      contact_email__nisw: Schema.optionalKey(Schema.String),
      contact_email__ie: Schema.optionalKey(Schema.String),
      contact_email__nie: Schema.optionalKey(Schema.String),
      tenant_group_id__n: Schema.optionalKey(Schema.String),
      tenant_group__n: Schema.optionalKey(Schema.String),
      tenant_id__n: Schema.optionalKey(Schema.String),
      tenant__n: Schema.optionalKey(Schema.String),
      status__n: Schema.optionalKey(Schema.String),
      region_id__n: Schema.optionalKey(Schema.String),
      region__n: Schema.optionalKey(Schema.String),
      tag__n: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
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
      offset: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: Schema.Number.check(Schema.isInt()),
      next: Schema.optionalKey(
        Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
      ),
      previous: Schema.optionalKey(
        Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
      ),
      results: Schema.Array(SiteSchema),
    }),
  ),
})

export const postDcimSitesIndexHandler = defineHandler({
  json: Schema.toStandardSchemaV1(WritableSiteSchema),
  response: Schema.toStandardSchemaV1(SiteSchema),
})

export const getDcimSitesIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(SiteSchema),
})

export const putDcimSitesIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  json: Schema.toStandardSchemaV1(WritableSiteSchema),
  response: Schema.toStandardSchemaV1(SiteSchema),
})

export const deleteDcimSitesIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
})

export const patchDcimSitesIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  json: Schema.toStandardSchemaV1(WritableSiteSchema),
  response: Schema.toStandardSchemaV1(SiteSchema),
})

export const getDcimSitesIdGraphsIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(SiteSchema),
})

export const getDcimVirtualChassisIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.optionalKey(Schema.String),
      domain: Schema.optionalKey(Schema.String),
      q: Schema.optionalKey(Schema.String),
      region_id: Schema.optionalKey(Schema.String),
      region: Schema.optionalKey(Schema.String),
      site_id: Schema.optionalKey(Schema.String),
      site: Schema.optionalKey(Schema.String),
      tenant_id: Schema.optionalKey(Schema.String),
      tenant: Schema.optionalKey(Schema.String),
      tag: Schema.optionalKey(Schema.String),
      id__n: Schema.optionalKey(Schema.String),
      id__lte: Schema.optionalKey(Schema.String),
      id__lt: Schema.optionalKey(Schema.String),
      id__gte: Schema.optionalKey(Schema.String),
      id__gt: Schema.optionalKey(Schema.String),
      domain__n: Schema.optionalKey(Schema.String),
      domain__ic: Schema.optionalKey(Schema.String),
      domain__nic: Schema.optionalKey(Schema.String),
      domain__iew: Schema.optionalKey(Schema.String),
      domain__niew: Schema.optionalKey(Schema.String),
      domain__isw: Schema.optionalKey(Schema.String),
      domain__nisw: Schema.optionalKey(Schema.String),
      domain__ie: Schema.optionalKey(Schema.String),
      domain__nie: Schema.optionalKey(Schema.String),
      region_id__n: Schema.optionalKey(Schema.String),
      region__n: Schema.optionalKey(Schema.String),
      site_id__n: Schema.optionalKey(Schema.String),
      site__n: Schema.optionalKey(Schema.String),
      tenant_id__n: Schema.optionalKey(Schema.String),
      tenant__n: Schema.optionalKey(Schema.String),
      tag__n: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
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
      offset: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: Schema.Number.check(Schema.isInt()),
      next: Schema.optionalKey(
        Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
      ),
      previous: Schema.optionalKey(
        Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
      ),
      results: Schema.Array(VirtualChassisSchema),
    }),
  ),
})

export const postDcimVirtualChassisIndexHandler = defineHandler({
  json: Schema.toStandardSchemaV1(WritableVirtualChassisSchema),
  response: Schema.toStandardSchemaV1(VirtualChassisSchema),
})

export const getDcimVirtualChassisIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(VirtualChassisSchema),
})

export const putDcimVirtualChassisIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  json: Schema.toStandardSchemaV1(WritableVirtualChassisSchema),
  response: Schema.toStandardSchemaV1(VirtualChassisSchema),
})

export const deleteDcimVirtualChassisIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
})

export const patchDcimVirtualChassisIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  json: Schema.toStandardSchemaV1(WritableVirtualChassisSchema),
  response: Schema.toStandardSchemaV1(VirtualChassisSchema),
})

export const getExtrasCustomFieldChoicesIndexHandler = defineHandler({})

export const getExtrasCustomFieldChoicesIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const getExtrasConfigContextsIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.optionalKey(Schema.String),
      name: Schema.optionalKey(Schema.String),
      is_active: Schema.optionalKey(Schema.String),
      q: Schema.optionalKey(Schema.String),
      region_id: Schema.optionalKey(Schema.String),
      region: Schema.optionalKey(Schema.String),
      site_id: Schema.optionalKey(Schema.String),
      site: Schema.optionalKey(Schema.String),
      role_id: Schema.optionalKey(Schema.String),
      role: Schema.optionalKey(Schema.String),
      platform_id: Schema.optionalKey(Schema.String),
      platform: Schema.optionalKey(Schema.String),
      cluster_group_id: Schema.optionalKey(Schema.String),
      cluster_group: Schema.optionalKey(Schema.String),
      cluster_id: Schema.optionalKey(Schema.String),
      tenant_group_id: Schema.optionalKey(Schema.String),
      tenant_group: Schema.optionalKey(Schema.String),
      tenant_id: Schema.optionalKey(Schema.String),
      tenant: Schema.optionalKey(Schema.String),
      tag: Schema.optionalKey(Schema.String),
      id__n: Schema.optionalKey(Schema.String),
      id__lte: Schema.optionalKey(Schema.String),
      id__lt: Schema.optionalKey(Schema.String),
      id__gte: Schema.optionalKey(Schema.String),
      id__gt: Schema.optionalKey(Schema.String),
      name__n: Schema.optionalKey(Schema.String),
      name__ic: Schema.optionalKey(Schema.String),
      name__nic: Schema.optionalKey(Schema.String),
      name__iew: Schema.optionalKey(Schema.String),
      name__niew: Schema.optionalKey(Schema.String),
      name__isw: Schema.optionalKey(Schema.String),
      name__nisw: Schema.optionalKey(Schema.String),
      name__ie: Schema.optionalKey(Schema.String),
      name__nie: Schema.optionalKey(Schema.String),
      region_id__n: Schema.optionalKey(Schema.String),
      region__n: Schema.optionalKey(Schema.String),
      site_id__n: Schema.optionalKey(Schema.String),
      site__n: Schema.optionalKey(Schema.String),
      role_id__n: Schema.optionalKey(Schema.String),
      role__n: Schema.optionalKey(Schema.String),
      platform_id__n: Schema.optionalKey(Schema.String),
      platform__n: Schema.optionalKey(Schema.String),
      cluster_group_id__n: Schema.optionalKey(Schema.String),
      cluster_group__n: Schema.optionalKey(Schema.String),
      cluster_id__n: Schema.optionalKey(Schema.String),
      tenant_group_id__n: Schema.optionalKey(Schema.String),
      tenant_group__n: Schema.optionalKey(Schema.String),
      tenant_id__n: Schema.optionalKey(Schema.String),
      tenant__n: Schema.optionalKey(Schema.String),
      tag__n: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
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
      offset: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: Schema.Number.check(Schema.isInt()),
      next: Schema.optionalKey(
        Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
      ),
      previous: Schema.optionalKey(
        Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
      ),
      results: Schema.Array(ConfigContextSchema),
    }),
  ),
})

export const postExtrasConfigContextsIndexHandler = defineHandler({
  json: Schema.toStandardSchemaV1(WritableConfigContextSchema),
  response: Schema.toStandardSchemaV1(ConfigContextSchema),
})

export const getExtrasConfigContextsIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(ConfigContextSchema),
})

export const putExtrasConfigContextsIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  json: Schema.toStandardSchemaV1(WritableConfigContextSchema),
  response: Schema.toStandardSchemaV1(ConfigContextSchema),
})

export const deleteExtrasConfigContextsIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
})

export const patchExtrasConfigContextsIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  json: Schema.toStandardSchemaV1(WritableConfigContextSchema),
  response: Schema.toStandardSchemaV1(ConfigContextSchema),
})

export const getExtrasExportTemplatesIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.optionalKey(Schema.String),
      content_type: Schema.optionalKey(Schema.String),
      name: Schema.optionalKey(Schema.String),
      template_language: Schema.optionalKey(Schema.String),
      id__n: Schema.optionalKey(Schema.String),
      id__lte: Schema.optionalKey(Schema.String),
      id__lt: Schema.optionalKey(Schema.String),
      id__gte: Schema.optionalKey(Schema.String),
      id__gt: Schema.optionalKey(Schema.String),
      content_type__n: Schema.optionalKey(Schema.String),
      name__n: Schema.optionalKey(Schema.String),
      name__ic: Schema.optionalKey(Schema.String),
      name__nic: Schema.optionalKey(Schema.String),
      name__iew: Schema.optionalKey(Schema.String),
      name__niew: Schema.optionalKey(Schema.String),
      name__isw: Schema.optionalKey(Schema.String),
      name__nisw: Schema.optionalKey(Schema.String),
      name__ie: Schema.optionalKey(Schema.String),
      name__nie: Schema.optionalKey(Schema.String),
      template_language__n: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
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
      offset: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: Schema.Number.check(Schema.isInt()),
      next: Schema.optionalKey(
        Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
      ),
      previous: Schema.optionalKey(
        Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
      ),
      results: Schema.Array(ExportTemplateSchema),
    }),
  ),
})

export const postExtrasExportTemplatesIndexHandler = defineHandler({
  json: Schema.toStandardSchemaV1(WritableExportTemplateSchema),
  response: Schema.toStandardSchemaV1(ExportTemplateSchema),
})

export const getExtrasExportTemplatesIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(ExportTemplateSchema),
})

export const putExtrasExportTemplatesIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  json: Schema.toStandardSchemaV1(WritableExportTemplateSchema),
  response: Schema.toStandardSchemaV1(ExportTemplateSchema),
})

export const deleteExtrasExportTemplatesIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
})

export const patchExtrasExportTemplatesIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  json: Schema.toStandardSchemaV1(WritableExportTemplateSchema),
  response: Schema.toStandardSchemaV1(ExportTemplateSchema),
})

export const getExtrasGraphsIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.optionalKey(Schema.String),
      type: Schema.optionalKey(Schema.String),
      name: Schema.optionalKey(Schema.String),
      template_language: Schema.optionalKey(Schema.String),
      id__n: Schema.optionalKey(Schema.String),
      id__lte: Schema.optionalKey(Schema.String),
      id__lt: Schema.optionalKey(Schema.String),
      id__gte: Schema.optionalKey(Schema.String),
      id__gt: Schema.optionalKey(Schema.String),
      type__n: Schema.optionalKey(Schema.String),
      name__n: Schema.optionalKey(Schema.String),
      name__ic: Schema.optionalKey(Schema.String),
      name__nic: Schema.optionalKey(Schema.String),
      name__iew: Schema.optionalKey(Schema.String),
      name__niew: Schema.optionalKey(Schema.String),
      name__isw: Schema.optionalKey(Schema.String),
      name__nisw: Schema.optionalKey(Schema.String),
      name__ie: Schema.optionalKey(Schema.String),
      name__nie: Schema.optionalKey(Schema.String),
      template_language__n: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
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
      offset: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: Schema.Number.check(Schema.isInt()),
      next: Schema.optionalKey(
        Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
      ),
      previous: Schema.optionalKey(
        Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
      ),
      results: Schema.Array(GraphSchema),
    }),
  ),
})

export const postExtrasGraphsIndexHandler = defineHandler({
  json: Schema.toStandardSchemaV1(GraphSchema),
  response: Schema.toStandardSchemaV1(GraphSchema),
})

export const getExtrasGraphsIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(GraphSchema),
})

export const putExtrasGraphsIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  json: Schema.toStandardSchemaV1(GraphSchema),
  response: Schema.toStandardSchemaV1(GraphSchema),
})

export const deleteExtrasGraphsIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
})

export const patchExtrasGraphsIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  json: Schema.toStandardSchemaV1(GraphSchema),
  response: Schema.toStandardSchemaV1(GraphSchema),
})

export const getExtrasImageAttachmentsIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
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
      offset: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: Schema.Number.check(Schema.isInt()),
      next: Schema.optionalKey(
        Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
      ),
      previous: Schema.optionalKey(
        Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
      ),
      results: Schema.Array(ImageAttachmentSchema),
    }),
  ),
})

export const postExtrasImageAttachmentsIndexHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ImageAttachmentSchema),
  response: Schema.toStandardSchemaV1(ImageAttachmentSchema),
})

export const getExtrasImageAttachmentsIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(ImageAttachmentSchema),
})

export const putExtrasImageAttachmentsIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  json: Schema.toStandardSchemaV1(ImageAttachmentSchema),
  response: Schema.toStandardSchemaV1(ImageAttachmentSchema),
})

export const deleteExtrasImageAttachmentsIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
})

export const patchExtrasImageAttachmentsIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  json: Schema.toStandardSchemaV1(ImageAttachmentSchema),
  response: Schema.toStandardSchemaV1(ImageAttachmentSchema),
})

export const getExtrasObjectChangesIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.optionalKey(Schema.String),
      user: Schema.optionalKey(Schema.String),
      user_name: Schema.optionalKey(Schema.String),
      request_id: Schema.optionalKey(Schema.String),
      action: Schema.optionalKey(Schema.String),
      changed_object_type: Schema.optionalKey(Schema.String),
      changed_object_id: Schema.optionalKey(Schema.String),
      object_repr: Schema.optionalKey(Schema.String),
      q: Schema.optionalKey(Schema.String),
      time: Schema.optionalKey(Schema.String),
      id__n: Schema.optionalKey(Schema.String),
      id__lte: Schema.optionalKey(Schema.String),
      id__lt: Schema.optionalKey(Schema.String),
      id__gte: Schema.optionalKey(Schema.String),
      id__gt: Schema.optionalKey(Schema.String),
      user__n: Schema.optionalKey(Schema.String),
      user_name__n: Schema.optionalKey(Schema.String),
      user_name__ic: Schema.optionalKey(Schema.String),
      user_name__nic: Schema.optionalKey(Schema.String),
      user_name__iew: Schema.optionalKey(Schema.String),
      user_name__niew: Schema.optionalKey(Schema.String),
      user_name__isw: Schema.optionalKey(Schema.String),
      user_name__nisw: Schema.optionalKey(Schema.String),
      user_name__ie: Schema.optionalKey(Schema.String),
      user_name__nie: Schema.optionalKey(Schema.String),
      action__n: Schema.optionalKey(Schema.String),
      changed_object_type__n: Schema.optionalKey(Schema.String),
      changed_object_id__n: Schema.optionalKey(Schema.String),
      changed_object_id__lte: Schema.optionalKey(Schema.String),
      changed_object_id__lt: Schema.optionalKey(Schema.String),
      changed_object_id__gte: Schema.optionalKey(Schema.String),
      changed_object_id__gt: Schema.optionalKey(Schema.String),
      object_repr__n: Schema.optionalKey(Schema.String),
      object_repr__ic: Schema.optionalKey(Schema.String),
      object_repr__nic: Schema.optionalKey(Schema.String),
      object_repr__iew: Schema.optionalKey(Schema.String),
      object_repr__niew: Schema.optionalKey(Schema.String),
      object_repr__isw: Schema.optionalKey(Schema.String),
      object_repr__nisw: Schema.optionalKey(Schema.String),
      object_repr__ie: Schema.optionalKey(Schema.String),
      object_repr__nie: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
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
      offset: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: Schema.Number.check(Schema.isInt()),
      next: Schema.optionalKey(
        Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
      ),
      previous: Schema.optionalKey(
        Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
      ),
      results: Schema.Array(ObjectChangeSchema),
    }),
  ),
})

export const getExtrasObjectChangesIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(ObjectChangeSchema),
})

export const getExtrasReportsIndexHandler = defineHandler({})

export const getExtrasReportsIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const postExtrasReportsIdRunIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const getExtrasScriptsIndexHandler = defineHandler({})

export const getExtrasScriptsIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const getExtrasTagsIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.optionalKey(Schema.String),
      name: Schema.optionalKey(Schema.String),
      slug: Schema.optionalKey(Schema.String),
      color: Schema.optionalKey(Schema.String),
      q: Schema.optionalKey(Schema.String),
      id__n: Schema.optionalKey(Schema.String),
      id__lte: Schema.optionalKey(Schema.String),
      id__lt: Schema.optionalKey(Schema.String),
      id__gte: Schema.optionalKey(Schema.String),
      id__gt: Schema.optionalKey(Schema.String),
      name__n: Schema.optionalKey(Schema.String),
      name__ic: Schema.optionalKey(Schema.String),
      name__nic: Schema.optionalKey(Schema.String),
      name__iew: Schema.optionalKey(Schema.String),
      name__niew: Schema.optionalKey(Schema.String),
      name__isw: Schema.optionalKey(Schema.String),
      name__nisw: Schema.optionalKey(Schema.String),
      name__ie: Schema.optionalKey(Schema.String),
      name__nie: Schema.optionalKey(Schema.String),
      slug__n: Schema.optionalKey(Schema.String),
      slug__ic: Schema.optionalKey(Schema.String),
      slug__nic: Schema.optionalKey(Schema.String),
      slug__iew: Schema.optionalKey(Schema.String),
      slug__niew: Schema.optionalKey(Schema.String),
      slug__isw: Schema.optionalKey(Schema.String),
      slug__nisw: Schema.optionalKey(Schema.String),
      slug__ie: Schema.optionalKey(Schema.String),
      slug__nie: Schema.optionalKey(Schema.String),
      color__n: Schema.optionalKey(Schema.String),
      color__ic: Schema.optionalKey(Schema.String),
      color__nic: Schema.optionalKey(Schema.String),
      color__iew: Schema.optionalKey(Schema.String),
      color__niew: Schema.optionalKey(Schema.String),
      color__isw: Schema.optionalKey(Schema.String),
      color__nisw: Schema.optionalKey(Schema.String),
      color__ie: Schema.optionalKey(Schema.String),
      color__nie: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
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
      offset: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: Schema.Number.check(Schema.isInt()),
      next: Schema.optionalKey(
        Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
      ),
      previous: Schema.optionalKey(
        Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
      ),
      results: Schema.Array(TagSchema),
    }),
  ),
})

export const postExtrasTagsIndexHandler = defineHandler({
  json: Schema.toStandardSchemaV1(TagSchema),
  response: Schema.toStandardSchemaV1(TagSchema),
})

export const getExtrasTagsIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(TagSchema),
})

export const putExtrasTagsIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  json: Schema.toStandardSchemaV1(TagSchema),
  response: Schema.toStandardSchemaV1(TagSchema),
})

export const deleteExtrasTagsIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
})

export const patchExtrasTagsIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  json: Schema.toStandardSchemaV1(TagSchema),
  response: Schema.toStandardSchemaV1(TagSchema),
})

export const getIpamAggregatesIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.optionalKey(Schema.String),
      date_added: Schema.optionalKey(Schema.String),
      created: Schema.optionalKey(Schema.String),
      created__gte: Schema.optionalKey(Schema.String),
      created__lte: Schema.optionalKey(Schema.String),
      last_updated: Schema.optionalKey(Schema.String),
      last_updated__gte: Schema.optionalKey(Schema.String),
      last_updated__lte: Schema.optionalKey(Schema.String),
      q: Schema.optionalKey(Schema.String),
      family: Schema.optionalKey(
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
      prefix: Schema.optionalKey(Schema.String),
      rir_id: Schema.optionalKey(Schema.String),
      rir: Schema.optionalKey(Schema.String),
      tag: Schema.optionalKey(Schema.String),
      id__n: Schema.optionalKey(Schema.String),
      id__lte: Schema.optionalKey(Schema.String),
      id__lt: Schema.optionalKey(Schema.String),
      id__gte: Schema.optionalKey(Schema.String),
      id__gt: Schema.optionalKey(Schema.String),
      date_added__n: Schema.optionalKey(Schema.String),
      date_added__lte: Schema.optionalKey(Schema.String),
      date_added__lt: Schema.optionalKey(Schema.String),
      date_added__gte: Schema.optionalKey(Schema.String),
      date_added__gt: Schema.optionalKey(Schema.String),
      rir_id__n: Schema.optionalKey(Schema.String),
      rir__n: Schema.optionalKey(Schema.String),
      tag__n: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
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
      offset: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: Schema.Number.check(Schema.isInt()),
      next: Schema.optionalKey(
        Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
      ),
      previous: Schema.optionalKey(
        Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
      ),
      results: Schema.Array(AggregateSchema),
    }),
  ),
})

export const postIpamAggregatesIndexHandler = defineHandler({
  json: Schema.toStandardSchemaV1(WritableAggregateSchema),
  response: Schema.toStandardSchemaV1(AggregateSchema),
})

export const getIpamAggregatesIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(AggregateSchema),
})

export const putIpamAggregatesIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  json: Schema.toStandardSchemaV1(WritableAggregateSchema),
  response: Schema.toStandardSchemaV1(AggregateSchema),
})

export const deleteIpamAggregatesIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
})

export const patchIpamAggregatesIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  json: Schema.toStandardSchemaV1(WritableAggregateSchema),
  response: Schema.toStandardSchemaV1(AggregateSchema),
})

export const getIpamIpAddressesIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.optionalKey(Schema.String),
      dns_name: Schema.optionalKey(Schema.String),
      tenant_group_id: Schema.optionalKey(Schema.String),
      tenant_group: Schema.optionalKey(Schema.String),
      tenant_id: Schema.optionalKey(Schema.String),
      tenant: Schema.optionalKey(Schema.String),
      created: Schema.optionalKey(Schema.String),
      created__gte: Schema.optionalKey(Schema.String),
      created__lte: Schema.optionalKey(Schema.String),
      last_updated: Schema.optionalKey(Schema.String),
      last_updated__gte: Schema.optionalKey(Schema.String),
      last_updated__lte: Schema.optionalKey(Schema.String),
      q: Schema.optionalKey(Schema.String),
      family: Schema.optionalKey(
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
      parent: Schema.optionalKey(Schema.String),
      address: Schema.optionalKey(Schema.String),
      mask_length: Schema.optionalKey(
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
      vrf_id: Schema.optionalKey(Schema.String),
      vrf: Schema.optionalKey(Schema.String),
      device: Schema.optionalKey(Schema.String),
      device_id: Schema.optionalKey(Schema.String),
      virtual_machine_id: Schema.optionalKey(Schema.String),
      virtual_machine: Schema.optionalKey(Schema.String),
      interface: Schema.optionalKey(Schema.String),
      interface_id: Schema.optionalKey(Schema.String),
      assigned_to_interface: Schema.optionalKey(Schema.String),
      status: Schema.optionalKey(Schema.String),
      role: Schema.optionalKey(Schema.String),
      tag: Schema.optionalKey(Schema.String),
      id__n: Schema.optionalKey(Schema.String),
      id__lte: Schema.optionalKey(Schema.String),
      id__lt: Schema.optionalKey(Schema.String),
      id__gte: Schema.optionalKey(Schema.String),
      id__gt: Schema.optionalKey(Schema.String),
      dns_name__n: Schema.optionalKey(Schema.String),
      dns_name__ic: Schema.optionalKey(Schema.String),
      dns_name__nic: Schema.optionalKey(Schema.String),
      dns_name__iew: Schema.optionalKey(Schema.String),
      dns_name__niew: Schema.optionalKey(Schema.String),
      dns_name__isw: Schema.optionalKey(Schema.String),
      dns_name__nisw: Schema.optionalKey(Schema.String),
      dns_name__ie: Schema.optionalKey(Schema.String),
      dns_name__nie: Schema.optionalKey(Schema.String),
      tenant_group_id__n: Schema.optionalKey(Schema.String),
      tenant_group__n: Schema.optionalKey(Schema.String),
      tenant_id__n: Schema.optionalKey(Schema.String),
      tenant__n: Schema.optionalKey(Schema.String),
      vrf_id__n: Schema.optionalKey(Schema.String),
      vrf__n: Schema.optionalKey(Schema.String),
      virtual_machine_id__n: Schema.optionalKey(Schema.String),
      virtual_machine__n: Schema.optionalKey(Schema.String),
      interface__n: Schema.optionalKey(Schema.String),
      interface_id__n: Schema.optionalKey(Schema.String),
      status__n: Schema.optionalKey(Schema.String),
      role__n: Schema.optionalKey(Schema.String),
      tag__n: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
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
      offset: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: Schema.Number.check(Schema.isInt()),
      next: Schema.optionalKey(
        Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
      ),
      previous: Schema.optionalKey(
        Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
      ),
      results: Schema.Array(IPAddressSchema),
    }),
  ),
})

export const postIpamIpAddressesIndexHandler = defineHandler({
  json: Schema.toStandardSchemaV1(WritableIPAddressSchema),
  response: Schema.toStandardSchemaV1(IPAddressSchema),
})

export const getIpamIpAddressesIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(IPAddressSchema),
})

export const putIpamIpAddressesIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  json: Schema.toStandardSchemaV1(WritableIPAddressSchema),
  response: Schema.toStandardSchemaV1(IPAddressSchema),
})

export const deleteIpamIpAddressesIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
})

export const patchIpamIpAddressesIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  json: Schema.toStandardSchemaV1(WritableIPAddressSchema),
  response: Schema.toStandardSchemaV1(IPAddressSchema),
})

export const getIpamPrefixesIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.optionalKey(Schema.String),
      is_pool: Schema.optionalKey(Schema.String),
      tenant_group_id: Schema.optionalKey(Schema.String),
      tenant_group: Schema.optionalKey(Schema.String),
      tenant_id: Schema.optionalKey(Schema.String),
      tenant: Schema.optionalKey(Schema.String),
      created: Schema.optionalKey(Schema.String),
      created__gte: Schema.optionalKey(Schema.String),
      created__lte: Schema.optionalKey(Schema.String),
      last_updated: Schema.optionalKey(Schema.String),
      last_updated__gte: Schema.optionalKey(Schema.String),
      last_updated__lte: Schema.optionalKey(Schema.String),
      q: Schema.optionalKey(Schema.String),
      family: Schema.optionalKey(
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
      prefix: Schema.optionalKey(Schema.String),
      within: Schema.optionalKey(Schema.String),
      within_include: Schema.optionalKey(Schema.String),
      contains: Schema.optionalKey(Schema.String),
      mask_length: Schema.optionalKey(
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
      vrf_id: Schema.optionalKey(Schema.String),
      vrf: Schema.optionalKey(Schema.String),
      region_id: Schema.optionalKey(Schema.String),
      region: Schema.optionalKey(Schema.String),
      site_id: Schema.optionalKey(Schema.String),
      site: Schema.optionalKey(Schema.String),
      vlan_id: Schema.optionalKey(Schema.String),
      vlan_vid: Schema.optionalKey(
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
      role_id: Schema.optionalKey(Schema.String),
      role: Schema.optionalKey(Schema.String),
      status: Schema.optionalKey(Schema.String),
      tag: Schema.optionalKey(Schema.String),
      id__n: Schema.optionalKey(Schema.String),
      id__lte: Schema.optionalKey(Schema.String),
      id__lt: Schema.optionalKey(Schema.String),
      id__gte: Schema.optionalKey(Schema.String),
      id__gt: Schema.optionalKey(Schema.String),
      tenant_group_id__n: Schema.optionalKey(Schema.String),
      tenant_group__n: Schema.optionalKey(Schema.String),
      tenant_id__n: Schema.optionalKey(Schema.String),
      tenant__n: Schema.optionalKey(Schema.String),
      vrf_id__n: Schema.optionalKey(Schema.String),
      vrf__n: Schema.optionalKey(Schema.String),
      region_id__n: Schema.optionalKey(Schema.String),
      region__n: Schema.optionalKey(Schema.String),
      site_id__n: Schema.optionalKey(Schema.String),
      site__n: Schema.optionalKey(Schema.String),
      vlan_id__n: Schema.optionalKey(Schema.String),
      role_id__n: Schema.optionalKey(Schema.String),
      role__n: Schema.optionalKey(Schema.String),
      status__n: Schema.optionalKey(Schema.String),
      tag__n: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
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
      offset: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: Schema.Number.check(Schema.isInt()),
      next: Schema.optionalKey(
        Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
      ),
      previous: Schema.optionalKey(
        Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
      ),
      results: Schema.Array(PrefixSchema),
    }),
  ),
})

export const postIpamPrefixesIndexHandler = defineHandler({
  json: Schema.toStandardSchemaV1(WritablePrefixSchema),
  response: Schema.toStandardSchemaV1(PrefixSchema),
})

export const getIpamPrefixesIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(PrefixSchema),
})

export const putIpamPrefixesIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  json: Schema.toStandardSchemaV1(WritablePrefixSchema),
  response: Schema.toStandardSchemaV1(PrefixSchema),
})

export const deleteIpamPrefixesIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
})

export const patchIpamPrefixesIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  json: Schema.toStandardSchemaV1(WritablePrefixSchema),
  response: Schema.toStandardSchemaV1(PrefixSchema),
})

export const getIpamPrefixesIdAvailableIpsIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(AvailableIPSchema)),
})

export const postIpamPrefixesIdAvailableIpsIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  json: Schema.toStandardSchemaV1(WritableAvailableIPSchema),
  response: Schema.toStandardSchemaV1(Schema.Array(AvailableIPSchema)),
})

export const getIpamPrefixesIdAvailablePrefixesIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(AvailablePrefixSchema)),
})

export const postIpamPrefixesIdAvailablePrefixesIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  json: Schema.toStandardSchemaV1(WritablePrefixSchema),
  response: Schema.toStandardSchemaV1(Schema.Array(AvailablePrefixSchema)),
})

export const getIpamRirsIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.optionalKey(Schema.String),
      name: Schema.optionalKey(Schema.String),
      slug: Schema.optionalKey(Schema.String),
      is_private: Schema.optionalKey(Schema.String),
      description: Schema.optionalKey(Schema.String),
      q: Schema.optionalKey(Schema.String),
      id__n: Schema.optionalKey(Schema.String),
      id__lte: Schema.optionalKey(Schema.String),
      id__lt: Schema.optionalKey(Schema.String),
      id__gte: Schema.optionalKey(Schema.String),
      id__gt: Schema.optionalKey(Schema.String),
      name__n: Schema.optionalKey(Schema.String),
      name__ic: Schema.optionalKey(Schema.String),
      name__nic: Schema.optionalKey(Schema.String),
      name__iew: Schema.optionalKey(Schema.String),
      name__niew: Schema.optionalKey(Schema.String),
      name__isw: Schema.optionalKey(Schema.String),
      name__nisw: Schema.optionalKey(Schema.String),
      name__ie: Schema.optionalKey(Schema.String),
      name__nie: Schema.optionalKey(Schema.String),
      slug__n: Schema.optionalKey(Schema.String),
      slug__ic: Schema.optionalKey(Schema.String),
      slug__nic: Schema.optionalKey(Schema.String),
      slug__iew: Schema.optionalKey(Schema.String),
      slug__niew: Schema.optionalKey(Schema.String),
      slug__isw: Schema.optionalKey(Schema.String),
      slug__nisw: Schema.optionalKey(Schema.String),
      slug__ie: Schema.optionalKey(Schema.String),
      slug__nie: Schema.optionalKey(Schema.String),
      description__n: Schema.optionalKey(Schema.String),
      description__ic: Schema.optionalKey(Schema.String),
      description__nic: Schema.optionalKey(Schema.String),
      description__iew: Schema.optionalKey(Schema.String),
      description__niew: Schema.optionalKey(Schema.String),
      description__isw: Schema.optionalKey(Schema.String),
      description__nisw: Schema.optionalKey(Schema.String),
      description__ie: Schema.optionalKey(Schema.String),
      description__nie: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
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
      offset: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: Schema.Number.check(Schema.isInt()),
      next: Schema.optionalKey(
        Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
      ),
      previous: Schema.optionalKey(
        Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
      ),
      results: Schema.Array(RIRSchema),
    }),
  ),
})

export const postIpamRirsIndexHandler = defineHandler({
  json: Schema.toStandardSchemaV1(RIRSchema),
  response: Schema.toStandardSchemaV1(RIRSchema),
})

export const getIpamRirsIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(RIRSchema),
})

export const putIpamRirsIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  json: Schema.toStandardSchemaV1(RIRSchema),
  response: Schema.toStandardSchemaV1(RIRSchema),
})

export const deleteIpamRirsIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
})

export const patchIpamRirsIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  json: Schema.toStandardSchemaV1(RIRSchema),
  response: Schema.toStandardSchemaV1(RIRSchema),
})

export const getIpamRolesIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.optionalKey(Schema.String),
      name: Schema.optionalKey(Schema.String),
      slug: Schema.optionalKey(Schema.String),
      q: Schema.optionalKey(Schema.String),
      id__n: Schema.optionalKey(Schema.String),
      id__lte: Schema.optionalKey(Schema.String),
      id__lt: Schema.optionalKey(Schema.String),
      id__gte: Schema.optionalKey(Schema.String),
      id__gt: Schema.optionalKey(Schema.String),
      name__n: Schema.optionalKey(Schema.String),
      name__ic: Schema.optionalKey(Schema.String),
      name__nic: Schema.optionalKey(Schema.String),
      name__iew: Schema.optionalKey(Schema.String),
      name__niew: Schema.optionalKey(Schema.String),
      name__isw: Schema.optionalKey(Schema.String),
      name__nisw: Schema.optionalKey(Schema.String),
      name__ie: Schema.optionalKey(Schema.String),
      name__nie: Schema.optionalKey(Schema.String),
      slug__n: Schema.optionalKey(Schema.String),
      slug__ic: Schema.optionalKey(Schema.String),
      slug__nic: Schema.optionalKey(Schema.String),
      slug__iew: Schema.optionalKey(Schema.String),
      slug__niew: Schema.optionalKey(Schema.String),
      slug__isw: Schema.optionalKey(Schema.String),
      slug__nisw: Schema.optionalKey(Schema.String),
      slug__ie: Schema.optionalKey(Schema.String),
      slug__nie: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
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
      offset: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: Schema.Number.check(Schema.isInt()),
      next: Schema.optionalKey(
        Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
      ),
      previous: Schema.optionalKey(
        Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
      ),
      results: Schema.Array(RoleSchema),
    }),
  ),
})

export const postIpamRolesIndexHandler = defineHandler({
  json: Schema.toStandardSchemaV1(RoleSchema),
  response: Schema.toStandardSchemaV1(RoleSchema),
})

export const getIpamRolesIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(RoleSchema),
})

export const putIpamRolesIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  json: Schema.toStandardSchemaV1(RoleSchema),
  response: Schema.toStandardSchemaV1(RoleSchema),
})

export const deleteIpamRolesIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
})

export const patchIpamRolesIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  json: Schema.toStandardSchemaV1(RoleSchema),
  response: Schema.toStandardSchemaV1(RoleSchema),
})

export const getIpamServicesIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.optionalKey(Schema.String),
      name: Schema.optionalKey(Schema.String),
      protocol: Schema.optionalKey(Schema.String),
      port: Schema.optionalKey(Schema.String),
      created: Schema.optionalKey(Schema.String),
      created__gte: Schema.optionalKey(Schema.String),
      created__lte: Schema.optionalKey(Schema.String),
      last_updated: Schema.optionalKey(Schema.String),
      last_updated__gte: Schema.optionalKey(Schema.String),
      last_updated__lte: Schema.optionalKey(Schema.String),
      q: Schema.optionalKey(Schema.String),
      device_id: Schema.optionalKey(Schema.String),
      device: Schema.optionalKey(Schema.String),
      virtual_machine_id: Schema.optionalKey(Schema.String),
      virtual_machine: Schema.optionalKey(Schema.String),
      tag: Schema.optionalKey(Schema.String),
      id__n: Schema.optionalKey(Schema.String),
      id__lte: Schema.optionalKey(Schema.String),
      id__lt: Schema.optionalKey(Schema.String),
      id__gte: Schema.optionalKey(Schema.String),
      id__gt: Schema.optionalKey(Schema.String),
      name__n: Schema.optionalKey(Schema.String),
      name__ic: Schema.optionalKey(Schema.String),
      name__nic: Schema.optionalKey(Schema.String),
      name__iew: Schema.optionalKey(Schema.String),
      name__niew: Schema.optionalKey(Schema.String),
      name__isw: Schema.optionalKey(Schema.String),
      name__nisw: Schema.optionalKey(Schema.String),
      name__ie: Schema.optionalKey(Schema.String),
      name__nie: Schema.optionalKey(Schema.String),
      protocol__n: Schema.optionalKey(Schema.String),
      port__n: Schema.optionalKey(Schema.String),
      port__lte: Schema.optionalKey(Schema.String),
      port__lt: Schema.optionalKey(Schema.String),
      port__gte: Schema.optionalKey(Schema.String),
      port__gt: Schema.optionalKey(Schema.String),
      device_id__n: Schema.optionalKey(Schema.String),
      device__n: Schema.optionalKey(Schema.String),
      virtual_machine_id__n: Schema.optionalKey(Schema.String),
      virtual_machine__n: Schema.optionalKey(Schema.String),
      tag__n: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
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
      offset: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: Schema.Number.check(Schema.isInt()),
      next: Schema.optionalKey(
        Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
      ),
      previous: Schema.optionalKey(
        Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
      ),
      results: Schema.Array(ServiceSchema),
    }),
  ),
})

export const postIpamServicesIndexHandler = defineHandler({
  json: Schema.toStandardSchemaV1(WritableServiceSchema),
  response: Schema.toStandardSchemaV1(ServiceSchema),
})

export const getIpamServicesIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(ServiceSchema),
})

export const putIpamServicesIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  json: Schema.toStandardSchemaV1(WritableServiceSchema),
  response: Schema.toStandardSchemaV1(ServiceSchema),
})

export const deleteIpamServicesIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
})

export const patchIpamServicesIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  json: Schema.toStandardSchemaV1(WritableServiceSchema),
  response: Schema.toStandardSchemaV1(ServiceSchema),
})

export const getIpamVlanGroupsIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.optionalKey(Schema.String),
      name: Schema.optionalKey(Schema.String),
      slug: Schema.optionalKey(Schema.String),
      description: Schema.optionalKey(Schema.String),
      q: Schema.optionalKey(Schema.String),
      region_id: Schema.optionalKey(Schema.String),
      region: Schema.optionalKey(Schema.String),
      site_id: Schema.optionalKey(Schema.String),
      site: Schema.optionalKey(Schema.String),
      id__n: Schema.optionalKey(Schema.String),
      id__lte: Schema.optionalKey(Schema.String),
      id__lt: Schema.optionalKey(Schema.String),
      id__gte: Schema.optionalKey(Schema.String),
      id__gt: Schema.optionalKey(Schema.String),
      name__n: Schema.optionalKey(Schema.String),
      name__ic: Schema.optionalKey(Schema.String),
      name__nic: Schema.optionalKey(Schema.String),
      name__iew: Schema.optionalKey(Schema.String),
      name__niew: Schema.optionalKey(Schema.String),
      name__isw: Schema.optionalKey(Schema.String),
      name__nisw: Schema.optionalKey(Schema.String),
      name__ie: Schema.optionalKey(Schema.String),
      name__nie: Schema.optionalKey(Schema.String),
      slug__n: Schema.optionalKey(Schema.String),
      slug__ic: Schema.optionalKey(Schema.String),
      slug__nic: Schema.optionalKey(Schema.String),
      slug__iew: Schema.optionalKey(Schema.String),
      slug__niew: Schema.optionalKey(Schema.String),
      slug__isw: Schema.optionalKey(Schema.String),
      slug__nisw: Schema.optionalKey(Schema.String),
      slug__ie: Schema.optionalKey(Schema.String),
      slug__nie: Schema.optionalKey(Schema.String),
      description__n: Schema.optionalKey(Schema.String),
      description__ic: Schema.optionalKey(Schema.String),
      description__nic: Schema.optionalKey(Schema.String),
      description__iew: Schema.optionalKey(Schema.String),
      description__niew: Schema.optionalKey(Schema.String),
      description__isw: Schema.optionalKey(Schema.String),
      description__nisw: Schema.optionalKey(Schema.String),
      description__ie: Schema.optionalKey(Schema.String),
      description__nie: Schema.optionalKey(Schema.String),
      region_id__n: Schema.optionalKey(Schema.String),
      region__n: Schema.optionalKey(Schema.String),
      site_id__n: Schema.optionalKey(Schema.String),
      site__n: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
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
      offset: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: Schema.Number.check(Schema.isInt()),
      next: Schema.optionalKey(
        Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
      ),
      previous: Schema.optionalKey(
        Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
      ),
      results: Schema.Array(VLANGroupSchema),
    }),
  ),
})

export const postIpamVlanGroupsIndexHandler = defineHandler({
  json: Schema.toStandardSchemaV1(WritableVLANGroupSchema),
  response: Schema.toStandardSchemaV1(VLANGroupSchema),
})

export const getIpamVlanGroupsIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(VLANGroupSchema),
})

export const putIpamVlanGroupsIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  json: Schema.toStandardSchemaV1(WritableVLANGroupSchema),
  response: Schema.toStandardSchemaV1(VLANGroupSchema),
})

export const deleteIpamVlanGroupsIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
})

export const patchIpamVlanGroupsIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  json: Schema.toStandardSchemaV1(WritableVLANGroupSchema),
  response: Schema.toStandardSchemaV1(VLANGroupSchema),
})

export const getIpamVlansIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.optionalKey(Schema.String),
      vid: Schema.optionalKey(Schema.String),
      name: Schema.optionalKey(Schema.String),
      tenant_group_id: Schema.optionalKey(Schema.String),
      tenant_group: Schema.optionalKey(Schema.String),
      tenant_id: Schema.optionalKey(Schema.String),
      tenant: Schema.optionalKey(Schema.String),
      created: Schema.optionalKey(Schema.String),
      created__gte: Schema.optionalKey(Schema.String),
      created__lte: Schema.optionalKey(Schema.String),
      last_updated: Schema.optionalKey(Schema.String),
      last_updated__gte: Schema.optionalKey(Schema.String),
      last_updated__lte: Schema.optionalKey(Schema.String),
      q: Schema.optionalKey(Schema.String),
      region_id: Schema.optionalKey(Schema.String),
      region: Schema.optionalKey(Schema.String),
      site_id: Schema.optionalKey(Schema.String),
      site: Schema.optionalKey(Schema.String),
      group_id: Schema.optionalKey(Schema.String),
      group: Schema.optionalKey(Schema.String),
      role_id: Schema.optionalKey(Schema.String),
      role: Schema.optionalKey(Schema.String),
      status: Schema.optionalKey(Schema.String),
      tag: Schema.optionalKey(Schema.String),
      id__n: Schema.optionalKey(Schema.String),
      id__lte: Schema.optionalKey(Schema.String),
      id__lt: Schema.optionalKey(Schema.String),
      id__gte: Schema.optionalKey(Schema.String),
      id__gt: Schema.optionalKey(Schema.String),
      vid__n: Schema.optionalKey(Schema.String),
      vid__lte: Schema.optionalKey(Schema.String),
      vid__lt: Schema.optionalKey(Schema.String),
      vid__gte: Schema.optionalKey(Schema.String),
      vid__gt: Schema.optionalKey(Schema.String),
      name__n: Schema.optionalKey(Schema.String),
      name__ic: Schema.optionalKey(Schema.String),
      name__nic: Schema.optionalKey(Schema.String),
      name__iew: Schema.optionalKey(Schema.String),
      name__niew: Schema.optionalKey(Schema.String),
      name__isw: Schema.optionalKey(Schema.String),
      name__nisw: Schema.optionalKey(Schema.String),
      name__ie: Schema.optionalKey(Schema.String),
      name__nie: Schema.optionalKey(Schema.String),
      tenant_group_id__n: Schema.optionalKey(Schema.String),
      tenant_group__n: Schema.optionalKey(Schema.String),
      tenant_id__n: Schema.optionalKey(Schema.String),
      tenant__n: Schema.optionalKey(Schema.String),
      region_id__n: Schema.optionalKey(Schema.String),
      region__n: Schema.optionalKey(Schema.String),
      site_id__n: Schema.optionalKey(Schema.String),
      site__n: Schema.optionalKey(Schema.String),
      group_id__n: Schema.optionalKey(Schema.String),
      group__n: Schema.optionalKey(Schema.String),
      role_id__n: Schema.optionalKey(Schema.String),
      role__n: Schema.optionalKey(Schema.String),
      status__n: Schema.optionalKey(Schema.String),
      tag__n: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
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
      offset: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: Schema.Number.check(Schema.isInt()),
      next: Schema.optionalKey(
        Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
      ),
      previous: Schema.optionalKey(
        Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
      ),
      results: Schema.Array(VLANSchema),
    }),
  ),
})

export const postIpamVlansIndexHandler = defineHandler({
  json: Schema.toStandardSchemaV1(WritableVLANSchema),
  response: Schema.toStandardSchemaV1(VLANSchema),
})

export const getIpamVlansIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(VLANSchema),
})

export const putIpamVlansIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  json: Schema.toStandardSchemaV1(WritableVLANSchema),
  response: Schema.toStandardSchemaV1(VLANSchema),
})

export const deleteIpamVlansIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
})

export const patchIpamVlansIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  json: Schema.toStandardSchemaV1(WritableVLANSchema),
  response: Schema.toStandardSchemaV1(VLANSchema),
})

export const getIpamVrfsIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.optionalKey(Schema.String),
      name: Schema.optionalKey(Schema.String),
      rd: Schema.optionalKey(Schema.String),
      enforce_unique: Schema.optionalKey(Schema.String),
      tenant_group_id: Schema.optionalKey(Schema.String),
      tenant_group: Schema.optionalKey(Schema.String),
      tenant_id: Schema.optionalKey(Schema.String),
      tenant: Schema.optionalKey(Schema.String),
      created: Schema.optionalKey(Schema.String),
      created__gte: Schema.optionalKey(Schema.String),
      created__lte: Schema.optionalKey(Schema.String),
      last_updated: Schema.optionalKey(Schema.String),
      last_updated__gte: Schema.optionalKey(Schema.String),
      last_updated__lte: Schema.optionalKey(Schema.String),
      q: Schema.optionalKey(Schema.String),
      tag: Schema.optionalKey(Schema.String),
      id__n: Schema.optionalKey(Schema.String),
      id__lte: Schema.optionalKey(Schema.String),
      id__lt: Schema.optionalKey(Schema.String),
      id__gte: Schema.optionalKey(Schema.String),
      id__gt: Schema.optionalKey(Schema.String),
      name__n: Schema.optionalKey(Schema.String),
      name__ic: Schema.optionalKey(Schema.String),
      name__nic: Schema.optionalKey(Schema.String),
      name__iew: Schema.optionalKey(Schema.String),
      name__niew: Schema.optionalKey(Schema.String),
      name__isw: Schema.optionalKey(Schema.String),
      name__nisw: Schema.optionalKey(Schema.String),
      name__ie: Schema.optionalKey(Schema.String),
      name__nie: Schema.optionalKey(Schema.String),
      rd__n: Schema.optionalKey(Schema.String),
      rd__ic: Schema.optionalKey(Schema.String),
      rd__nic: Schema.optionalKey(Schema.String),
      rd__iew: Schema.optionalKey(Schema.String),
      rd__niew: Schema.optionalKey(Schema.String),
      rd__isw: Schema.optionalKey(Schema.String),
      rd__nisw: Schema.optionalKey(Schema.String),
      rd__ie: Schema.optionalKey(Schema.String),
      rd__nie: Schema.optionalKey(Schema.String),
      tenant_group_id__n: Schema.optionalKey(Schema.String),
      tenant_group__n: Schema.optionalKey(Schema.String),
      tenant_id__n: Schema.optionalKey(Schema.String),
      tenant__n: Schema.optionalKey(Schema.String),
      tag__n: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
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
      offset: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: Schema.Number.check(Schema.isInt()),
      next: Schema.optionalKey(
        Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
      ),
      previous: Schema.optionalKey(
        Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
      ),
      results: Schema.Array(VRFSchema),
    }),
  ),
})

export const postIpamVrfsIndexHandler = defineHandler({
  json: Schema.toStandardSchemaV1(WritableVRFSchema),
  response: Schema.toStandardSchemaV1(VRFSchema),
})

export const getIpamVrfsIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(VRFSchema),
})

export const putIpamVrfsIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  json: Schema.toStandardSchemaV1(WritableVRFSchema),
  response: Schema.toStandardSchemaV1(VRFSchema),
})

export const deleteIpamVrfsIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
})

export const patchIpamVrfsIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  json: Schema.toStandardSchemaV1(WritableVRFSchema),
  response: Schema.toStandardSchemaV1(VRFSchema),
})

export const getSecretsGenerateRsaKeyPairIndexHandler = defineHandler({})

export const postSecretsGetSessionKeyIndexHandler = defineHandler({})

export const getSecretsSecretRolesIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.optionalKey(Schema.String),
      name: Schema.optionalKey(Schema.String),
      slug: Schema.optionalKey(Schema.String),
      q: Schema.optionalKey(Schema.String),
      id__n: Schema.optionalKey(Schema.String),
      id__lte: Schema.optionalKey(Schema.String),
      id__lt: Schema.optionalKey(Schema.String),
      id__gte: Schema.optionalKey(Schema.String),
      id__gt: Schema.optionalKey(Schema.String),
      name__n: Schema.optionalKey(Schema.String),
      name__ic: Schema.optionalKey(Schema.String),
      name__nic: Schema.optionalKey(Schema.String),
      name__iew: Schema.optionalKey(Schema.String),
      name__niew: Schema.optionalKey(Schema.String),
      name__isw: Schema.optionalKey(Schema.String),
      name__nisw: Schema.optionalKey(Schema.String),
      name__ie: Schema.optionalKey(Schema.String),
      name__nie: Schema.optionalKey(Schema.String),
      slug__n: Schema.optionalKey(Schema.String),
      slug__ic: Schema.optionalKey(Schema.String),
      slug__nic: Schema.optionalKey(Schema.String),
      slug__iew: Schema.optionalKey(Schema.String),
      slug__niew: Schema.optionalKey(Schema.String),
      slug__isw: Schema.optionalKey(Schema.String),
      slug__nisw: Schema.optionalKey(Schema.String),
      slug__ie: Schema.optionalKey(Schema.String),
      slug__nie: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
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
      offset: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: Schema.Number.check(Schema.isInt()),
      next: Schema.optionalKey(
        Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
      ),
      previous: Schema.optionalKey(
        Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
      ),
      results: Schema.Array(SecretRoleSchema),
    }),
  ),
})

export const postSecretsSecretRolesIndexHandler = defineHandler({
  json: Schema.toStandardSchemaV1(SecretRoleSchema),
  response: Schema.toStandardSchemaV1(SecretRoleSchema),
})

export const getSecretsSecretRolesIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(SecretRoleSchema),
})

export const putSecretsSecretRolesIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  json: Schema.toStandardSchemaV1(SecretRoleSchema),
  response: Schema.toStandardSchemaV1(SecretRoleSchema),
})

export const deleteSecretsSecretRolesIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
})

export const patchSecretsSecretRolesIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  json: Schema.toStandardSchemaV1(SecretRoleSchema),
  response: Schema.toStandardSchemaV1(SecretRoleSchema),
})

export const getSecretsSecretsIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.optionalKey(Schema.String),
      name: Schema.optionalKey(Schema.String),
      created: Schema.optionalKey(Schema.String),
      created__gte: Schema.optionalKey(Schema.String),
      created__lte: Schema.optionalKey(Schema.String),
      last_updated: Schema.optionalKey(Schema.String),
      last_updated__gte: Schema.optionalKey(Schema.String),
      last_updated__lte: Schema.optionalKey(Schema.String),
      q: Schema.optionalKey(Schema.String),
      role_id: Schema.optionalKey(Schema.String),
      role: Schema.optionalKey(Schema.String),
      device_id: Schema.optionalKey(Schema.String),
      device: Schema.optionalKey(Schema.String),
      tag: Schema.optionalKey(Schema.String),
      id__n: Schema.optionalKey(Schema.String),
      id__lte: Schema.optionalKey(Schema.String),
      id__lt: Schema.optionalKey(Schema.String),
      id__gte: Schema.optionalKey(Schema.String),
      id__gt: Schema.optionalKey(Schema.String),
      name__n: Schema.optionalKey(Schema.String),
      name__ic: Schema.optionalKey(Schema.String),
      name__nic: Schema.optionalKey(Schema.String),
      name__iew: Schema.optionalKey(Schema.String),
      name__niew: Schema.optionalKey(Schema.String),
      name__isw: Schema.optionalKey(Schema.String),
      name__nisw: Schema.optionalKey(Schema.String),
      name__ie: Schema.optionalKey(Schema.String),
      name__nie: Schema.optionalKey(Schema.String),
      role_id__n: Schema.optionalKey(Schema.String),
      role__n: Schema.optionalKey(Schema.String),
      device_id__n: Schema.optionalKey(Schema.String),
      device__n: Schema.optionalKey(Schema.String),
      tag__n: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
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
      offset: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: Schema.Number.check(Schema.isInt()),
      next: Schema.optionalKey(
        Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
      ),
      previous: Schema.optionalKey(
        Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
      ),
      results: Schema.Array(SecretSchema),
    }),
  ),
})

export const postSecretsSecretsIndexHandler = defineHandler({
  json: Schema.toStandardSchemaV1(WritableSecretSchema),
  response: Schema.toStandardSchemaV1(SecretSchema),
})

export const getSecretsSecretsIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(SecretSchema),
})

export const putSecretsSecretsIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  json: Schema.toStandardSchemaV1(WritableSecretSchema),
  response: Schema.toStandardSchemaV1(SecretSchema),
})

export const deleteSecretsSecretsIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
})

export const patchSecretsSecretsIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  json: Schema.toStandardSchemaV1(WritableSecretSchema),
  response: Schema.toStandardSchemaV1(SecretSchema),
})

export const getTenancyTenantGroupsIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.optionalKey(Schema.String),
      name: Schema.optionalKey(Schema.String),
      slug: Schema.optionalKey(Schema.String),
      description: Schema.optionalKey(Schema.String),
      q: Schema.optionalKey(Schema.String),
      parent_id: Schema.optionalKey(Schema.String),
      parent: Schema.optionalKey(Schema.String),
      id__n: Schema.optionalKey(Schema.String),
      id__lte: Schema.optionalKey(Schema.String),
      id__lt: Schema.optionalKey(Schema.String),
      id__gte: Schema.optionalKey(Schema.String),
      id__gt: Schema.optionalKey(Schema.String),
      name__n: Schema.optionalKey(Schema.String),
      name__ic: Schema.optionalKey(Schema.String),
      name__nic: Schema.optionalKey(Schema.String),
      name__iew: Schema.optionalKey(Schema.String),
      name__niew: Schema.optionalKey(Schema.String),
      name__isw: Schema.optionalKey(Schema.String),
      name__nisw: Schema.optionalKey(Schema.String),
      name__ie: Schema.optionalKey(Schema.String),
      name__nie: Schema.optionalKey(Schema.String),
      slug__n: Schema.optionalKey(Schema.String),
      slug__ic: Schema.optionalKey(Schema.String),
      slug__nic: Schema.optionalKey(Schema.String),
      slug__iew: Schema.optionalKey(Schema.String),
      slug__niew: Schema.optionalKey(Schema.String),
      slug__isw: Schema.optionalKey(Schema.String),
      slug__nisw: Schema.optionalKey(Schema.String),
      slug__ie: Schema.optionalKey(Schema.String),
      slug__nie: Schema.optionalKey(Schema.String),
      description__n: Schema.optionalKey(Schema.String),
      description__ic: Schema.optionalKey(Schema.String),
      description__nic: Schema.optionalKey(Schema.String),
      description__iew: Schema.optionalKey(Schema.String),
      description__niew: Schema.optionalKey(Schema.String),
      description__isw: Schema.optionalKey(Schema.String),
      description__nisw: Schema.optionalKey(Schema.String),
      description__ie: Schema.optionalKey(Schema.String),
      description__nie: Schema.optionalKey(Schema.String),
      parent_id__n: Schema.optionalKey(Schema.String),
      parent__n: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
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
      offset: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: Schema.Number.check(Schema.isInt()),
      next: Schema.optionalKey(
        Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
      ),
      previous: Schema.optionalKey(
        Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
      ),
      results: Schema.Array(TenantGroupSchema),
    }),
  ),
})

export const postTenancyTenantGroupsIndexHandler = defineHandler({
  json: Schema.toStandardSchemaV1(WritableTenantGroupSchema),
  response: Schema.toStandardSchemaV1(TenantGroupSchema),
})

export const getTenancyTenantGroupsIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(TenantGroupSchema),
})

export const putTenancyTenantGroupsIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  json: Schema.toStandardSchemaV1(WritableTenantGroupSchema),
  response: Schema.toStandardSchemaV1(TenantGroupSchema),
})

export const deleteTenancyTenantGroupsIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
})

export const patchTenancyTenantGroupsIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  json: Schema.toStandardSchemaV1(WritableTenantGroupSchema),
  response: Schema.toStandardSchemaV1(TenantGroupSchema),
})

export const getTenancyTenantsIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.optionalKey(Schema.String),
      name: Schema.optionalKey(Schema.String),
      slug: Schema.optionalKey(Schema.String),
      created: Schema.optionalKey(Schema.String),
      created__gte: Schema.optionalKey(Schema.String),
      created__lte: Schema.optionalKey(Schema.String),
      last_updated: Schema.optionalKey(Schema.String),
      last_updated__gte: Schema.optionalKey(Schema.String),
      last_updated__lte: Schema.optionalKey(Schema.String),
      q: Schema.optionalKey(Schema.String),
      group_id: Schema.optionalKey(Schema.String),
      group: Schema.optionalKey(Schema.String),
      tag: Schema.optionalKey(Schema.String),
      id__n: Schema.optionalKey(Schema.String),
      id__lte: Schema.optionalKey(Schema.String),
      id__lt: Schema.optionalKey(Schema.String),
      id__gte: Schema.optionalKey(Schema.String),
      id__gt: Schema.optionalKey(Schema.String),
      name__n: Schema.optionalKey(Schema.String),
      name__ic: Schema.optionalKey(Schema.String),
      name__nic: Schema.optionalKey(Schema.String),
      name__iew: Schema.optionalKey(Schema.String),
      name__niew: Schema.optionalKey(Schema.String),
      name__isw: Schema.optionalKey(Schema.String),
      name__nisw: Schema.optionalKey(Schema.String),
      name__ie: Schema.optionalKey(Schema.String),
      name__nie: Schema.optionalKey(Schema.String),
      slug__n: Schema.optionalKey(Schema.String),
      slug__ic: Schema.optionalKey(Schema.String),
      slug__nic: Schema.optionalKey(Schema.String),
      slug__iew: Schema.optionalKey(Schema.String),
      slug__niew: Schema.optionalKey(Schema.String),
      slug__isw: Schema.optionalKey(Schema.String),
      slug__nisw: Schema.optionalKey(Schema.String),
      slug__ie: Schema.optionalKey(Schema.String),
      slug__nie: Schema.optionalKey(Schema.String),
      group_id__n: Schema.optionalKey(Schema.String),
      group__n: Schema.optionalKey(Schema.String),
      tag__n: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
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
      offset: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: Schema.Number.check(Schema.isInt()),
      next: Schema.optionalKey(
        Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
      ),
      previous: Schema.optionalKey(
        Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
      ),
      results: Schema.Array(TenantSchema),
    }),
  ),
})

export const postTenancyTenantsIndexHandler = defineHandler({
  json: Schema.toStandardSchemaV1(WritableTenantSchema),
  response: Schema.toStandardSchemaV1(TenantSchema),
})

export const getTenancyTenantsIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(TenantSchema),
})

export const putTenancyTenantsIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  json: Schema.toStandardSchemaV1(WritableTenantSchema),
  response: Schema.toStandardSchemaV1(TenantSchema),
})

export const deleteTenancyTenantsIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
})

export const patchTenancyTenantsIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  json: Schema.toStandardSchemaV1(WritableTenantSchema),
  response: Schema.toStandardSchemaV1(TenantSchema),
})

export const getVirtualizationClusterGroupsIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.optionalKey(Schema.String),
      name: Schema.optionalKey(Schema.String),
      slug: Schema.optionalKey(Schema.String),
      description: Schema.optionalKey(Schema.String),
      q: Schema.optionalKey(Schema.String),
      id__n: Schema.optionalKey(Schema.String),
      id__lte: Schema.optionalKey(Schema.String),
      id__lt: Schema.optionalKey(Schema.String),
      id__gte: Schema.optionalKey(Schema.String),
      id__gt: Schema.optionalKey(Schema.String),
      name__n: Schema.optionalKey(Schema.String),
      name__ic: Schema.optionalKey(Schema.String),
      name__nic: Schema.optionalKey(Schema.String),
      name__iew: Schema.optionalKey(Schema.String),
      name__niew: Schema.optionalKey(Schema.String),
      name__isw: Schema.optionalKey(Schema.String),
      name__nisw: Schema.optionalKey(Schema.String),
      name__ie: Schema.optionalKey(Schema.String),
      name__nie: Schema.optionalKey(Schema.String),
      slug__n: Schema.optionalKey(Schema.String),
      slug__ic: Schema.optionalKey(Schema.String),
      slug__nic: Schema.optionalKey(Schema.String),
      slug__iew: Schema.optionalKey(Schema.String),
      slug__niew: Schema.optionalKey(Schema.String),
      slug__isw: Schema.optionalKey(Schema.String),
      slug__nisw: Schema.optionalKey(Schema.String),
      slug__ie: Schema.optionalKey(Schema.String),
      slug__nie: Schema.optionalKey(Schema.String),
      description__n: Schema.optionalKey(Schema.String),
      description__ic: Schema.optionalKey(Schema.String),
      description__nic: Schema.optionalKey(Schema.String),
      description__iew: Schema.optionalKey(Schema.String),
      description__niew: Schema.optionalKey(Schema.String),
      description__isw: Schema.optionalKey(Schema.String),
      description__nisw: Schema.optionalKey(Schema.String),
      description__ie: Schema.optionalKey(Schema.String),
      description__nie: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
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
      offset: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: Schema.Number.check(Schema.isInt()),
      next: Schema.optionalKey(
        Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
      ),
      previous: Schema.optionalKey(
        Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
      ),
      results: Schema.Array(ClusterGroupSchema),
    }),
  ),
})

export const postVirtualizationClusterGroupsIndexHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ClusterGroupSchema),
  response: Schema.toStandardSchemaV1(ClusterGroupSchema),
})

export const getVirtualizationClusterGroupsIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(ClusterGroupSchema),
})

export const putVirtualizationClusterGroupsIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  json: Schema.toStandardSchemaV1(ClusterGroupSchema),
  response: Schema.toStandardSchemaV1(ClusterGroupSchema),
})

export const deleteVirtualizationClusterGroupsIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
})

export const patchVirtualizationClusterGroupsIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  json: Schema.toStandardSchemaV1(ClusterGroupSchema),
  response: Schema.toStandardSchemaV1(ClusterGroupSchema),
})

export const getVirtualizationClusterTypesIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.optionalKey(Schema.String),
      name: Schema.optionalKey(Schema.String),
      slug: Schema.optionalKey(Schema.String),
      description: Schema.optionalKey(Schema.String),
      q: Schema.optionalKey(Schema.String),
      id__n: Schema.optionalKey(Schema.String),
      id__lte: Schema.optionalKey(Schema.String),
      id__lt: Schema.optionalKey(Schema.String),
      id__gte: Schema.optionalKey(Schema.String),
      id__gt: Schema.optionalKey(Schema.String),
      name__n: Schema.optionalKey(Schema.String),
      name__ic: Schema.optionalKey(Schema.String),
      name__nic: Schema.optionalKey(Schema.String),
      name__iew: Schema.optionalKey(Schema.String),
      name__niew: Schema.optionalKey(Schema.String),
      name__isw: Schema.optionalKey(Schema.String),
      name__nisw: Schema.optionalKey(Schema.String),
      name__ie: Schema.optionalKey(Schema.String),
      name__nie: Schema.optionalKey(Schema.String),
      slug__n: Schema.optionalKey(Schema.String),
      slug__ic: Schema.optionalKey(Schema.String),
      slug__nic: Schema.optionalKey(Schema.String),
      slug__iew: Schema.optionalKey(Schema.String),
      slug__niew: Schema.optionalKey(Schema.String),
      slug__isw: Schema.optionalKey(Schema.String),
      slug__nisw: Schema.optionalKey(Schema.String),
      slug__ie: Schema.optionalKey(Schema.String),
      slug__nie: Schema.optionalKey(Schema.String),
      description__n: Schema.optionalKey(Schema.String),
      description__ic: Schema.optionalKey(Schema.String),
      description__nic: Schema.optionalKey(Schema.String),
      description__iew: Schema.optionalKey(Schema.String),
      description__niew: Schema.optionalKey(Schema.String),
      description__isw: Schema.optionalKey(Schema.String),
      description__nisw: Schema.optionalKey(Schema.String),
      description__ie: Schema.optionalKey(Schema.String),
      description__nie: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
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
      offset: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: Schema.Number.check(Schema.isInt()),
      next: Schema.optionalKey(
        Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
      ),
      previous: Schema.optionalKey(
        Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
      ),
      results: Schema.Array(ClusterTypeSchema),
    }),
  ),
})

export const postVirtualizationClusterTypesIndexHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ClusterTypeSchema),
  response: Schema.toStandardSchemaV1(ClusterTypeSchema),
})

export const getVirtualizationClusterTypesIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(ClusterTypeSchema),
})

export const putVirtualizationClusterTypesIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  json: Schema.toStandardSchemaV1(ClusterTypeSchema),
  response: Schema.toStandardSchemaV1(ClusterTypeSchema),
})

export const deleteVirtualizationClusterTypesIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
})

export const patchVirtualizationClusterTypesIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  json: Schema.toStandardSchemaV1(ClusterTypeSchema),
  response: Schema.toStandardSchemaV1(ClusterTypeSchema),
})

export const getVirtualizationClustersIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.optionalKey(Schema.String),
      name: Schema.optionalKey(Schema.String),
      tenant_group_id: Schema.optionalKey(Schema.String),
      tenant_group: Schema.optionalKey(Schema.String),
      tenant_id: Schema.optionalKey(Schema.String),
      tenant: Schema.optionalKey(Schema.String),
      created: Schema.optionalKey(Schema.String),
      created__gte: Schema.optionalKey(Schema.String),
      created__lte: Schema.optionalKey(Schema.String),
      last_updated: Schema.optionalKey(Schema.String),
      last_updated__gte: Schema.optionalKey(Schema.String),
      last_updated__lte: Schema.optionalKey(Schema.String),
      q: Schema.optionalKey(Schema.String),
      region_id: Schema.optionalKey(Schema.String),
      region: Schema.optionalKey(Schema.String),
      site_id: Schema.optionalKey(Schema.String),
      site: Schema.optionalKey(Schema.String),
      group_id: Schema.optionalKey(Schema.String),
      group: Schema.optionalKey(Schema.String),
      type_id: Schema.optionalKey(Schema.String),
      type: Schema.optionalKey(Schema.String),
      tag: Schema.optionalKey(Schema.String),
      id__n: Schema.optionalKey(Schema.String),
      id__lte: Schema.optionalKey(Schema.String),
      id__lt: Schema.optionalKey(Schema.String),
      id__gte: Schema.optionalKey(Schema.String),
      id__gt: Schema.optionalKey(Schema.String),
      name__n: Schema.optionalKey(Schema.String),
      name__ic: Schema.optionalKey(Schema.String),
      name__nic: Schema.optionalKey(Schema.String),
      name__iew: Schema.optionalKey(Schema.String),
      name__niew: Schema.optionalKey(Schema.String),
      name__isw: Schema.optionalKey(Schema.String),
      name__nisw: Schema.optionalKey(Schema.String),
      name__ie: Schema.optionalKey(Schema.String),
      name__nie: Schema.optionalKey(Schema.String),
      tenant_group_id__n: Schema.optionalKey(Schema.String),
      tenant_group__n: Schema.optionalKey(Schema.String),
      tenant_id__n: Schema.optionalKey(Schema.String),
      tenant__n: Schema.optionalKey(Schema.String),
      region_id__n: Schema.optionalKey(Schema.String),
      region__n: Schema.optionalKey(Schema.String),
      site_id__n: Schema.optionalKey(Schema.String),
      site__n: Schema.optionalKey(Schema.String),
      group_id__n: Schema.optionalKey(Schema.String),
      group__n: Schema.optionalKey(Schema.String),
      type_id__n: Schema.optionalKey(Schema.String),
      type__n: Schema.optionalKey(Schema.String),
      tag__n: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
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
      offset: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: Schema.Number.check(Schema.isInt()),
      next: Schema.optionalKey(
        Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
      ),
      previous: Schema.optionalKey(
        Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
      ),
      results: Schema.Array(ClusterSchema),
    }),
  ),
})

export const postVirtualizationClustersIndexHandler = defineHandler({
  json: Schema.toStandardSchemaV1(WritableClusterSchema),
  response: Schema.toStandardSchemaV1(ClusterSchema),
})

export const getVirtualizationClustersIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(ClusterSchema),
})

export const putVirtualizationClustersIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  json: Schema.toStandardSchemaV1(WritableClusterSchema),
  response: Schema.toStandardSchemaV1(ClusterSchema),
})

export const deleteVirtualizationClustersIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
})

export const patchVirtualizationClustersIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  json: Schema.toStandardSchemaV1(WritableClusterSchema),
  response: Schema.toStandardSchemaV1(ClusterSchema),
})

export const getVirtualizationInterfacesIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.optionalKey(Schema.String),
      name: Schema.optionalKey(Schema.String),
      enabled: Schema.optionalKey(Schema.String),
      mtu: Schema.optionalKey(Schema.String),
      q: Schema.optionalKey(Schema.String),
      virtual_machine_id: Schema.optionalKey(Schema.String),
      virtual_machine: Schema.optionalKey(Schema.String),
      mac_address: Schema.optionalKey(Schema.String),
      id__n: Schema.optionalKey(Schema.String),
      id__lte: Schema.optionalKey(Schema.String),
      id__lt: Schema.optionalKey(Schema.String),
      id__gte: Schema.optionalKey(Schema.String),
      id__gt: Schema.optionalKey(Schema.String),
      name__n: Schema.optionalKey(Schema.String),
      name__ic: Schema.optionalKey(Schema.String),
      name__nic: Schema.optionalKey(Schema.String),
      name__iew: Schema.optionalKey(Schema.String),
      name__niew: Schema.optionalKey(Schema.String),
      name__isw: Schema.optionalKey(Schema.String),
      name__nisw: Schema.optionalKey(Schema.String),
      name__ie: Schema.optionalKey(Schema.String),
      name__nie: Schema.optionalKey(Schema.String),
      mtu__n: Schema.optionalKey(Schema.String),
      mtu__lte: Schema.optionalKey(Schema.String),
      mtu__lt: Schema.optionalKey(Schema.String),
      mtu__gte: Schema.optionalKey(Schema.String),
      mtu__gt: Schema.optionalKey(Schema.String),
      virtual_machine_id__n: Schema.optionalKey(Schema.String),
      virtual_machine__n: Schema.optionalKey(Schema.String),
      mac_address__n: Schema.optionalKey(Schema.String),
      mac_address__ic: Schema.optionalKey(Schema.String),
      mac_address__nic: Schema.optionalKey(Schema.String),
      mac_address__iew: Schema.optionalKey(Schema.String),
      mac_address__niew: Schema.optionalKey(Schema.String),
      mac_address__isw: Schema.optionalKey(Schema.String),
      mac_address__nisw: Schema.optionalKey(Schema.String),
      mac_address__ie: Schema.optionalKey(Schema.String),
      mac_address__nie: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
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
      offset: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: Schema.Number.check(Schema.isInt()),
      next: Schema.optionalKey(
        Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
      ),
      previous: Schema.optionalKey(
        Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
      ),
      results: Schema.Array(VirtualMachineInterfaceSchema),
    }),
  ),
})

export const postVirtualizationInterfacesIndexHandler = defineHandler({
  json: Schema.toStandardSchemaV1(WritableVirtualMachineInterfaceSchema),
  response: Schema.toStandardSchemaV1(VirtualMachineInterfaceSchema),
})

export const getVirtualizationInterfacesIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(VirtualMachineInterfaceSchema),
})

export const putVirtualizationInterfacesIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  json: Schema.toStandardSchemaV1(WritableVirtualMachineInterfaceSchema),
  response: Schema.toStandardSchemaV1(VirtualMachineInterfaceSchema),
})

export const deleteVirtualizationInterfacesIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
})

export const patchVirtualizationInterfacesIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  json: Schema.toStandardSchemaV1(WritableVirtualMachineInterfaceSchema),
  response: Schema.toStandardSchemaV1(VirtualMachineInterfaceSchema),
})

export const getVirtualizationVirtualMachinesIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.optionalKey(Schema.String),
      name: Schema.optionalKey(Schema.String),
      cluster: Schema.optionalKey(Schema.String),
      vcpus: Schema.optionalKey(Schema.String),
      memory: Schema.optionalKey(Schema.String),
      disk: Schema.optionalKey(Schema.String),
      local_context_data: Schema.optionalKey(Schema.String),
      tenant_group_id: Schema.optionalKey(Schema.String),
      tenant_group: Schema.optionalKey(Schema.String),
      tenant_id: Schema.optionalKey(Schema.String),
      tenant: Schema.optionalKey(Schema.String),
      created: Schema.optionalKey(Schema.String),
      created__gte: Schema.optionalKey(Schema.String),
      created__lte: Schema.optionalKey(Schema.String),
      last_updated: Schema.optionalKey(Schema.String),
      last_updated__gte: Schema.optionalKey(Schema.String),
      last_updated__lte: Schema.optionalKey(Schema.String),
      q: Schema.optionalKey(Schema.String),
      status: Schema.optionalKey(Schema.String),
      cluster_group_id: Schema.optionalKey(Schema.String),
      cluster_group: Schema.optionalKey(Schema.String),
      cluster_type_id: Schema.optionalKey(Schema.String),
      cluster_type: Schema.optionalKey(Schema.String),
      cluster_id: Schema.optionalKey(Schema.String),
      region_id: Schema.optionalKey(Schema.String),
      region: Schema.optionalKey(Schema.String),
      site_id: Schema.optionalKey(Schema.String),
      site: Schema.optionalKey(Schema.String),
      role_id: Schema.optionalKey(Schema.String),
      role: Schema.optionalKey(Schema.String),
      platform_id: Schema.optionalKey(Schema.String),
      platform: Schema.optionalKey(Schema.String),
      mac_address: Schema.optionalKey(Schema.String),
      tag: Schema.optionalKey(Schema.String),
      id__n: Schema.optionalKey(Schema.String),
      id__lte: Schema.optionalKey(Schema.String),
      id__lt: Schema.optionalKey(Schema.String),
      id__gte: Schema.optionalKey(Schema.String),
      id__gt: Schema.optionalKey(Schema.String),
      name__n: Schema.optionalKey(Schema.String),
      name__ic: Schema.optionalKey(Schema.String),
      name__nic: Schema.optionalKey(Schema.String),
      name__iew: Schema.optionalKey(Schema.String),
      name__niew: Schema.optionalKey(Schema.String),
      name__isw: Schema.optionalKey(Schema.String),
      name__nisw: Schema.optionalKey(Schema.String),
      name__ie: Schema.optionalKey(Schema.String),
      name__nie: Schema.optionalKey(Schema.String),
      cluster__n: Schema.optionalKey(Schema.String),
      vcpus__n: Schema.optionalKey(Schema.String),
      vcpus__lte: Schema.optionalKey(Schema.String),
      vcpus__lt: Schema.optionalKey(Schema.String),
      vcpus__gte: Schema.optionalKey(Schema.String),
      vcpus__gt: Schema.optionalKey(Schema.String),
      memory__n: Schema.optionalKey(Schema.String),
      memory__lte: Schema.optionalKey(Schema.String),
      memory__lt: Schema.optionalKey(Schema.String),
      memory__gte: Schema.optionalKey(Schema.String),
      memory__gt: Schema.optionalKey(Schema.String),
      disk__n: Schema.optionalKey(Schema.String),
      disk__lte: Schema.optionalKey(Schema.String),
      disk__lt: Schema.optionalKey(Schema.String),
      disk__gte: Schema.optionalKey(Schema.String),
      disk__gt: Schema.optionalKey(Schema.String),
      tenant_group_id__n: Schema.optionalKey(Schema.String),
      tenant_group__n: Schema.optionalKey(Schema.String),
      tenant_id__n: Schema.optionalKey(Schema.String),
      tenant__n: Schema.optionalKey(Schema.String),
      status__n: Schema.optionalKey(Schema.String),
      cluster_group_id__n: Schema.optionalKey(Schema.String),
      cluster_group__n: Schema.optionalKey(Schema.String),
      cluster_type_id__n: Schema.optionalKey(Schema.String),
      cluster_type__n: Schema.optionalKey(Schema.String),
      cluster_id__n: Schema.optionalKey(Schema.String),
      region_id__n: Schema.optionalKey(Schema.String),
      region__n: Schema.optionalKey(Schema.String),
      site_id__n: Schema.optionalKey(Schema.String),
      site__n: Schema.optionalKey(Schema.String),
      role_id__n: Schema.optionalKey(Schema.String),
      role__n: Schema.optionalKey(Schema.String),
      platform_id__n: Schema.optionalKey(Schema.String),
      platform__n: Schema.optionalKey(Schema.String),
      mac_address__n: Schema.optionalKey(Schema.String),
      mac_address__ic: Schema.optionalKey(Schema.String),
      mac_address__nic: Schema.optionalKey(Schema.String),
      mac_address__iew: Schema.optionalKey(Schema.String),
      mac_address__niew: Schema.optionalKey(Schema.String),
      mac_address__isw: Schema.optionalKey(Schema.String),
      mac_address__nisw: Schema.optionalKey(Schema.String),
      mac_address__ie: Schema.optionalKey(Schema.String),
      mac_address__nie: Schema.optionalKey(Schema.String),
      tag__n: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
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
      offset: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: Schema.Number.check(Schema.isInt()),
      next: Schema.optionalKey(
        Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
      ),
      previous: Schema.optionalKey(
        Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
      ),
      results: Schema.Array(VirtualMachineWithConfigContextSchema),
    }),
  ),
})

export const postVirtualizationVirtualMachinesIndexHandler = defineHandler({
  json: Schema.toStandardSchemaV1(WritableVirtualMachineWithConfigContextSchema),
  response: Schema.toStandardSchemaV1(VirtualMachineWithConfigContextSchema),
})

export const getVirtualizationVirtualMachinesIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(VirtualMachineWithConfigContextSchema),
})

export const putVirtualizationVirtualMachinesIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  json: Schema.toStandardSchemaV1(WritableVirtualMachineWithConfigContextSchema),
  response: Schema.toStandardSchemaV1(VirtualMachineWithConfigContextSchema),
})

export const deleteVirtualizationVirtualMachinesIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
})

export const patchVirtualizationVirtualMachinesIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  json: Schema.toStandardSchemaV1(WritableVirtualMachineWithConfigContextSchema),
  response: Schema.toStandardSchemaV1(VirtualMachineWithConfigContextSchema),
})
