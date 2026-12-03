import { resolver } from 'hono-openapi'
import { Effect, Schema } from 'effect'

export const NestedTagSchema = Schema.Struct({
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
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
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
}).annotate({ identifier: 'NestedTag' })

export type NestedTag = Schema.Schema.Type<typeof NestedTagSchema>

export const NestedTenantSchema = Schema.NullOr(
  Schema.Struct({
    display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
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
  }),
).annotate({ identifier: 'NestedTenant' })

export type NestedTenant = Schema.Schema.Type<typeof NestedTenantSchema>

export const ASNSchema = Schema.Struct({
  asn: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(4294967295),
  ).annotate({ description: '32-bit autonomous system number' }),
  comments: Schema.optionalKey(Schema.String),
  created: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  last_updated: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ readOnly: true }),
  ),
  provider_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
  rir: Schema.Number.check(Schema.isInt()),
  site_count: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
  tenant: Schema.optionalKey(NestedTenantSchema),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
}).annotate({ identifier: 'ASN' })

export type ASN = Schema.Schema.Type<typeof ASNSchema>

export const NestedRIRSchema = Schema.Struct({
  aggregate_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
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
}).annotate({ identifier: 'NestedRIR' })

export type NestedRIR = Schema.Schema.Type<typeof NestedRIRSchema>

export const AggregateSchema = Schema.Struct({
  comments: Schema.optionalKey(Schema.String),
  created: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  family: Schema.optionalKey(
    Schema.Struct({
      label: Schema.Literals(['IPv4', 'IPv6']),
      value: Schema.Literals([4, 6]),
    }).annotate({ readOnly: true }),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  last_updated: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ readOnly: true }),
  ),
  prefix: Schema.String,
  rir: NestedRIRSchema,
  tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
  tenant: Schema.optionalKey(NestedTenantSchema),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
}).annotate({ identifier: 'Aggregate' })

export type Aggregate = Schema.Schema.Type<typeof AggregateSchema>

export const NestedVRFSchema = Schema.NullOr(
  Schema.Struct({
    display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
    name: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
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
  }),
).annotate({ identifier: 'NestedVRF' })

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
}).annotate({ identifier: 'AvailableIP' })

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
}).annotate({ identifier: 'AvailablePrefix' })

export type AvailablePrefix = Schema.Schema.Type<typeof AvailablePrefixSchema>

export const NestedVLANGroupSchema = Schema.Struct({
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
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
  vlan_count: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
}).annotate({ identifier: 'NestedVLANGroup' })

export type NestedVLANGroup = Schema.Schema.Type<typeof NestedVLANGroupSchema>

export const AvailableVLANSchema = Schema.Struct({
  group: Schema.optionalKey(NestedVLANGroupSchema),
  vid: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
}).annotate({ identifier: 'AvailableVLAN' })

export type AvailableVLAN = Schema.Schema.Type<typeof AvailableVLANSchema>

export const GenericObjectSchema = Schema.Struct({
  object: Schema.optionalKey(Schema.Struct({}).annotate({ readOnly: true })),
  object_id: Schema.Number.check(Schema.isInt()),
  object_type: Schema.String,
}).annotate({ identifier: 'GenericObject' })

export type GenericObject = Schema.Schema.Type<typeof GenericObjectSchema>

export const CableSchema = Schema.Struct({
  a_terminations: Schema.optionalKey(Schema.Array(GenericObjectSchema)),
  b_terminations: Schema.optionalKey(Schema.Array(GenericObjectSchema)),
  color: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[0-9a-f]{6}$/),
      Schema.makeFilter((input) => [...input].length <= 6, {
        expected: 'a string of at most 6 characters',
      }),
    ),
  ),
  comments: Schema.optionalKey(Schema.String),
  created: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  label: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ),
  ),
  last_updated: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ readOnly: true }),
  ),
  length: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  length_unit: Schema.optionalKey(
    Schema.Struct({
      label: Schema.Literals(['Kilometers', 'Meters', 'Centimeters', 'Miles', 'Feet', 'Inches']),
      value: Schema.Literals(['km', 'm', 'cm', 'mi', 'ft', 'in']),
    }),
  ),
  status: Schema.optionalKey(
    Schema.Struct({
      label: Schema.Literals(['Connected', 'Planned', 'Decommissioning']),
      value: Schema.Literals(['connected', 'planned', 'decommissioning']),
    }),
  ),
  tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
  tenant: Schema.optionalKey(NestedTenantSchema),
  type: Schema.optionalKey(
    Schema.Literals([
      'cat3',
      'cat5',
      'cat5e',
      'cat6',
      'cat6a',
      'cat7',
      'cat7a',
      'cat8',
      'dac-active',
      'dac-passive',
      'mrj21-trunk',
      'coaxial',
      'mmf',
      'mmf-om1',
      'mmf-om2',
      'mmf-om3',
      'mmf-om4',
      'mmf-om5',
      'smf',
      'smf-os1',
      'smf-os2',
      'aoc',
      'power',
    ]),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
}).annotate({ identifier: 'Cable' })

export type Cable = Schema.Schema.Type<typeof CableSchema>

export const CableTerminationSchema = Schema.Struct({
  cable: Schema.Number.check(Schema.isInt()),
  cable_end: Schema.Literals(['A', 'B']),
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  termination: Schema.optionalKey(Schema.Struct({}).annotate({ readOnly: true })),
  termination_id: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(9223372036854776000),
  ),
  termination_type: Schema.String,
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
}).annotate({ identifier: 'CableTermination' })

export type CableTermination = Schema.Schema.Type<typeof CableTerminationSchema>

export const NestedProviderSchema = Schema.Struct({
  circuit_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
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
}).annotate({ identifier: 'NestedProvider' })

export type NestedProvider = Schema.Schema.Type<typeof NestedProviderSchema>

export const NestedProviderNetworkSchema = Schema.NullOr(
  Schema.Struct({
    display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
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
  }),
).annotate({ identifier: 'NestedProviderNetwork' })

export type NestedProviderNetwork = Schema.Schema.Type<typeof NestedProviderNetworkSchema>

export const NestedSiteSchema = Schema.NullOr(
  Schema.Struct({
    display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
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
  }),
).annotate({ identifier: 'NestedSite' })

export type NestedSite = Schema.Schema.Type<typeof NestedSiteSchema>

export const CircuitCircuitTerminationSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ),
  ),
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  port_speed: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(2147483647),
      ),
    ),
  ),
  provider_network: NestedProviderNetworkSchema,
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
}).annotate({ identifier: 'CircuitCircuitTermination' })

export type CircuitCircuitTermination = Schema.Schema.Type<typeof CircuitCircuitTerminationSchema>

export const NestedCircuitTypeSchema = Schema.Struct({
  circuit_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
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
}).annotate({ identifier: 'NestedCircuitType' })

export type NestedCircuitType = Schema.Schema.Type<typeof NestedCircuitTypeSchema>

export const CircuitSchema = Schema.Struct({
  cid: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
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
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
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
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
  tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
  tenant: Schema.optionalKey(NestedTenantSchema),
  termination_a: Schema.optionalKey(CircuitCircuitTerminationSchema),
  termination_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
  ),
  termination_z: Schema.optionalKey(CircuitCircuitTerminationSchema),
  type: NestedCircuitTypeSchema,
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
}).annotate({ identifier: 'Circuit' })

export type Circuit = Schema.Schema.Type<typeof CircuitSchema>

export const NestedCableSchema = Schema.Struct({
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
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
}).annotate({ identifier: 'NestedCable' })

export type NestedCable = Schema.Schema.Type<typeof NestedCableSchema>

export const NestedCircuitSchema = Schema.Struct({
  cid: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ),
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
}).annotate({ identifier: 'NestedCircuit' })

export type NestedCircuit = Schema.Schema.Type<typeof NestedCircuitSchema>

export const CircuitTerminationSchema = Schema.Struct({
  _occupied: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
  cable: Schema.optionalKey(NestedCableSchema),
  cable_end: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ readOnly: true }),
  ),
  circuit: NestedCircuitSchema,
  created: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  last_updated: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ readOnly: true }),
  ),
  link_peers: Schema.optionalKey(
    Schema.Array(Schema.NullOr(Schema.String)).annotate({
      description: '\nReturn the appropriate serializer for the link termination model.\n',
      readOnly: true,
    }),
  ),
  link_peers_type: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  mark_connected: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Treat as if a cable is connected' }),
  ),
  port_speed: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(2147483647),
      ),
    ),
  ),
  pp_info: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ),
  ),
  provider_network: Schema.optionalKey(NestedProviderNetworkSchema),
  site: Schema.optionalKey(NestedSiteSchema),
  tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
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
}).annotate({ identifier: 'CircuitTermination' })

export type CircuitTermination = Schema.Schema.Type<typeof CircuitTerminationSchema>

export const CircuitTypeSchema = Schema.Struct({
  circuit_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
  created: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  last_updated: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
  slug: Schema.String.check(
    Schema.isPattern(/^[-a-zA-Z0-9_]+$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ),
  tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
}).annotate({ identifier: 'CircuitType' })

export type CircuitType = Schema.Schema.Type<typeof CircuitTypeSchema>

export const NestedClusterGroupSchema = Schema.Struct({
  cluster_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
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
}).annotate({ identifier: 'NestedClusterGroup' })

export type NestedClusterGroup = Schema.Schema.Type<typeof NestedClusterGroupSchema>

export const NestedClusterTypeSchema = Schema.Struct({
  cluster_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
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
}).annotate({ identifier: 'NestedClusterType' })

export type NestedClusterType = Schema.Schema.Type<typeof NestedClusterTypeSchema>

export const ClusterSchema = Schema.Struct({
  comments: Schema.optionalKey(Schema.String),
  created: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  group: Schema.optionalKey(NestedClusterGroupSchema),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  last_updated: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
  status: Schema.optionalKey(
    Schema.Struct({
      label: Schema.Literals(['Planned', 'Staging', 'Active', 'Decommissioning', 'Offline']),
      value: Schema.Literals(['planned', 'staging', 'active', 'decommissioning', 'offline']),
    }),
  ),
  tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
  tenant: Schema.optionalKey(NestedTenantSchema),
  type: NestedClusterTypeSchema,
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
  virtualmachine_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
}).annotate({ identifier: 'Cluster' })

export type Cluster = Schema.Schema.Type<typeof ClusterSchema>

export const ClusterGroupSchema = Schema.Struct({
  cluster_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
  created: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  last_updated: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
  slug: Schema.String.check(
    Schema.isPattern(/^[-a-zA-Z0-9_]+$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ),
  tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
}).annotate({ identifier: 'ClusterGroup' })

export type ClusterGroup = Schema.Schema.Type<typeof ClusterGroupSchema>

export const ClusterTypeSchema = Schema.Struct({
  cluster_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
  created: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  last_updated: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
  slug: Schema.String.check(
    Schema.isPattern(/^[-a-zA-Z0-9_]+$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ),
  tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
}).annotate({ identifier: 'ClusterType' })

export type ClusterType = Schema.Schema.Type<typeof ClusterTypeSchema>

export const ModuleNestedModuleBaySchema = Schema.Struct({
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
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
}).annotate({ identifier: 'ModuleNestedModuleBay' })

export type ModuleNestedModuleBay = Schema.Schema.Type<typeof ModuleNestedModuleBaySchema>

export const ComponentNestedModuleSchema = Schema.NullOr(
  Schema.Struct({
    device: Schema.Number.check(Schema.isInt()),
    display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
    module_bay: Schema.optionalKey(ModuleNestedModuleBaySchema),
    url: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        readOnly: true,
      }),
    ),
  }),
).annotate({ identifier: 'ComponentNestedModule' })

export type ComponentNestedModule = Schema.Schema.Type<typeof ComponentNestedModuleSchema>

export const NestedClusterSchema = Schema.NullOr(
  Schema.Struct({
    display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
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
  }),
).annotate({ identifier: 'NestedCluster' })

export type NestedCluster = Schema.Schema.Type<typeof NestedClusterSchema>

export const NestedManufacturerSchema = Schema.Struct({
  devicetype_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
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
}).annotate({ identifier: 'NestedManufacturer' })

export type NestedManufacturer = Schema.Schema.Type<typeof NestedManufacturerSchema>

export const NestedDeviceTypeSchema = Schema.Struct({
  device_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  manufacturer: Schema.optionalKey(NestedManufacturerSchema),
  model: Schema.String.check(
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
}).annotate({ identifier: 'NestedDeviceType' })

export type NestedDeviceType = Schema.Schema.Type<typeof NestedDeviceTypeSchema>

export const NestedLocationSchema = Schema.NullOr(
  Schema.Struct({
    _depth: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
    display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
    name: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ),
    rack_count: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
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
  }),
).annotate({ identifier: 'NestedLocation' })

export type NestedLocation = Schema.Schema.Type<typeof NestedLocationSchema>

export const NestedPlatformSchema = Schema.NullOr(
  Schema.Struct({
    device_count: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
    ),
    display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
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
  }),
).annotate({ identifier: 'NestedPlatform' })

export type NestedPlatform = Schema.Schema.Type<typeof NestedPlatformSchema>

export const NestedRegionSchema = Schema.NullOr(
  Schema.Struct({
    _depth: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
    display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
    name: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ),
    site_count: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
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
  }),
).annotate({ identifier: 'NestedRegion' })

export type NestedRegion = Schema.Schema.Type<typeof NestedRegionSchema>

export const NestedDeviceRoleSchema = Schema.Struct({
  device_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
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
}).annotate({ identifier: 'NestedDeviceRole' })

export type NestedDeviceRole = Schema.Schema.Type<typeof NestedDeviceRoleSchema>

export const NestedSiteGroupSchema = Schema.NullOr(
  Schema.Struct({
    _depth: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
    display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
    name: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ),
    site_count: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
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
  }),
).annotate({ identifier: 'NestedSiteGroup' })

export type NestedSiteGroup = Schema.Schema.Type<typeof NestedSiteGroupSchema>

export const NestedTenantGroupSchema = Schema.Struct({
  _depth: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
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
  tenant_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
}).annotate({ identifier: 'NestedTenantGroup' })

export type NestedTenantGroup = Schema.Schema.Type<typeof NestedTenantGroupSchema>

export const ConfigContextSchema = Schema.Struct({
  cluster_groups: Schema.optionalKey(
    Schema.Array(NestedClusterGroupSchema).check(Schema.isUnique()),
  ),
  cluster_types: Schema.optionalKey(Schema.Array(NestedClusterTypeSchema).check(Schema.isUnique())),
  clusters: Schema.optionalKey(Schema.Array(NestedClusterSchema).check(Schema.isUnique())),
  created: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ readOnly: true }),
  ),
  data: Schema.Struct({}),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ),
  ),
  device_types: Schema.optionalKey(Schema.Array(NestedDeviceTypeSchema).check(Schema.isUnique())),
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  is_active: Schema.optionalKey(Schema.Boolean),
  last_updated: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ readOnly: true }),
  ),
  locations: Schema.optionalKey(Schema.Array(NestedLocationSchema).check(Schema.isUnique())),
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
  site_groups: Schema.optionalKey(Schema.Array(NestedSiteGroupSchema).check(Schema.isUnique())),
  sites: Schema.optionalKey(Schema.Array(NestedSiteSchema).check(Schema.isUnique())),
  tags: Schema.optionalKey(
    Schema.Array(Schema.String.check(Schema.isPattern(/^[-\w]+$/))).check(Schema.isUnique()),
  ),
  tenant_groups: Schema.optionalKey(Schema.Array(NestedTenantGroupSchema).check(Schema.isUnique())),
  tenants: Schema.optionalKey(Schema.Array(NestedTenantSchema).check(Schema.isUnique())),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
  weight: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(32767),
    ),
  ),
}).annotate({ identifier: 'ConfigContext' })

export type ConfigContext = Schema.Schema.Type<typeof ConfigContextSchema>

export const NestedDeviceSchema = Schema.Struct({
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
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
}).annotate({ identifier: 'NestedDevice' })

export type NestedDevice = Schema.Schema.Type<typeof NestedDeviceSchema>

export const ConsolePortSchema = Schema.Struct({
  _occupied: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
  cable: Schema.optionalKey(NestedCableSchema),
  cable_end: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ readOnly: true }),
  ),
  connected_endpoints: Schema.optionalKey(
    Schema.Array(Schema.NullOr(Schema.String)).annotate({
      description: '\nReturn the appropriate serializer for the type of connected object.\n',
      readOnly: true,
    }),
  ),
  connected_endpoints_reachable: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
  connected_endpoints_type: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  created: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
  device: NestedDeviceSchema,
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  label: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 64, {
        expected: 'a string of at most 64 characters',
      }),
    ).annotate({ description: 'Physical label' }),
  ),
  last_updated: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ readOnly: true }),
  ),
  link_peers: Schema.optionalKey(
    Schema.Array(Schema.NullOr(Schema.String)).annotate({
      description: '\nReturn the appropriate serializer for the link termination model.\n',
      readOnly: true,
    }),
  ),
  link_peers_type: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  mark_connected: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Treat as if a cable is connected' }),
  ),
  module: Schema.optionalKey(ComponentNestedModuleSchema),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
  speed: Schema.optionalKey(
    Schema.NullOr(
      Schema.Struct({
        label: Schema.Literals([
          '1200 bps',
          '2400 bps',
          '4800 bps',
          '9600 bps',
          '19.2 kbps',
          '38.4 kbps',
          '57.6 kbps',
          '115.2 kbps',
        ]),
        value: Schema.Literals([1200, 2400, 4800, 9600, 19200, 38400, 57600, 115200]),
      }),
    ),
  ),
  tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
  type: Schema.optionalKey(
    Schema.Struct({
      label: Schema.Literals([
        'DE-9',
        'DB-25',
        'RJ-11',
        'RJ-12',
        'RJ-45',
        'Mini-DIN 8',
        'USB Type A',
        'USB Type B',
        'USB Type C',
        'USB Mini A',
        'USB Mini B',
        'USB Micro A',
        'USB Micro B',
        'USB Micro AB',
        'Other',
      ]),
      value: Schema.Literals([
        'de-9',
        'db-25',
        'rj-11',
        'rj-12',
        'rj-45',
        'mini-din-8',
        'usb-a',
        'usb-b',
        'usb-c',
        'usb-mini-a',
        'usb-mini-b',
        'usb-micro-a',
        'usb-micro-b',
        'usb-micro-ab',
        'other',
      ]),
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
}).annotate({ identifier: 'ConsolePort' })

export type ConsolePort = Schema.Schema.Type<typeof ConsolePortSchema>

export const NestedModuleTypeSchema = Schema.NullOr(
  Schema.Struct({
    display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
    manufacturer: Schema.optionalKey(NestedManufacturerSchema),
    model: Schema.String.check(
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
  }),
).annotate({ identifier: 'NestedModuleType' })

export type NestedModuleType = Schema.Schema.Type<typeof NestedModuleTypeSchema>

export const ConsolePortTemplateSchema = Schema.Struct({
  created: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ readOnly: true }),
  ),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ),
  ),
  device_type: Schema.optionalKey(NestedDeviceTypeSchema),
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  label: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 64, {
        expected: 'a string of at most 64 characters',
      }),
    ).annotate({ description: 'Physical label' }),
  ),
  last_updated: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ readOnly: true }),
  ),
  module_type: Schema.optionalKey(NestedModuleTypeSchema),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ).annotate({
    description:
      '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
  }),
  type: Schema.optionalKey(
    Schema.Struct({
      label: Schema.Literals([
        'DE-9',
        'DB-25',
        'RJ-11',
        'RJ-12',
        'RJ-45',
        'Mini-DIN 8',
        'USB Type A',
        'USB Type B',
        'USB Type C',
        'USB Mini A',
        'USB Mini B',
        'USB Micro A',
        'USB Micro B',
        'USB Micro AB',
        'Other',
      ]),
      value: Schema.Literals([
        'de-9',
        'db-25',
        'rj-11',
        'rj-12',
        'rj-45',
        'mini-din-8',
        'usb-a',
        'usb-b',
        'usb-c',
        'usb-mini-a',
        'usb-mini-b',
        'usb-micro-a',
        'usb-micro-b',
        'usb-micro-ab',
        'other',
      ]),
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
}).annotate({ identifier: 'ConsolePortTemplate' })

export type ConsolePortTemplate = Schema.Schema.Type<typeof ConsolePortTemplateSchema>

export const ConsoleServerPortSchema = Schema.Struct({
  _occupied: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
  cable: Schema.optionalKey(NestedCableSchema),
  cable_end: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ readOnly: true }),
  ),
  connected_endpoints: Schema.optionalKey(
    Schema.Array(Schema.NullOr(Schema.String)).annotate({
      description: '\nReturn the appropriate serializer for the type of connected object.\n',
      readOnly: true,
    }),
  ),
  connected_endpoints_reachable: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
  connected_endpoints_type: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  created: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
  device: NestedDeviceSchema,
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  label: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 64, {
        expected: 'a string of at most 64 characters',
      }),
    ).annotate({ description: 'Physical label' }),
  ),
  last_updated: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ readOnly: true }),
  ),
  link_peers: Schema.optionalKey(
    Schema.Array(Schema.NullOr(Schema.String)).annotate({
      description: '\nReturn the appropriate serializer for the link termination model.\n',
      readOnly: true,
    }),
  ),
  link_peers_type: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  mark_connected: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Treat as if a cable is connected' }),
  ),
  module: Schema.optionalKey(ComponentNestedModuleSchema),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
  speed: Schema.optionalKey(
    Schema.NullOr(
      Schema.Struct({
        label: Schema.Literals([
          '1200 bps',
          '2400 bps',
          '4800 bps',
          '9600 bps',
          '19.2 kbps',
          '38.4 kbps',
          '57.6 kbps',
          '115.2 kbps',
        ]),
        value: Schema.Literals([1200, 2400, 4800, 9600, 19200, 38400, 57600, 115200]),
      }),
    ),
  ),
  tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
  type: Schema.optionalKey(
    Schema.Struct({
      label: Schema.Literals([
        'DE-9',
        'DB-25',
        'RJ-11',
        'RJ-12',
        'RJ-45',
        'Mini-DIN 8',
        'USB Type A',
        'USB Type B',
        'USB Type C',
        'USB Mini A',
        'USB Mini B',
        'USB Micro A',
        'USB Micro B',
        'USB Micro AB',
        'Other',
      ]),
      value: Schema.Literals([
        'de-9',
        'db-25',
        'rj-11',
        'rj-12',
        'rj-45',
        'mini-din-8',
        'usb-a',
        'usb-b',
        'usb-c',
        'usb-mini-a',
        'usb-mini-b',
        'usb-micro-a',
        'usb-micro-b',
        'usb-micro-ab',
        'other',
      ]),
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
}).annotate({ identifier: 'ConsoleServerPort' })

export type ConsoleServerPort = Schema.Schema.Type<typeof ConsoleServerPortSchema>

export const ConsoleServerPortTemplateSchema = Schema.Struct({
  created: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ readOnly: true }),
  ),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ),
  ),
  device_type: Schema.optionalKey(NestedDeviceTypeSchema),
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  label: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 64, {
        expected: 'a string of at most 64 characters',
      }),
    ).annotate({ description: 'Physical label' }),
  ),
  last_updated: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ readOnly: true }),
  ),
  module_type: Schema.optionalKey(NestedModuleTypeSchema),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ).annotate({
    description:
      '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
  }),
  type: Schema.optionalKey(
    Schema.Struct({
      label: Schema.Literals([
        'DE-9',
        'DB-25',
        'RJ-11',
        'RJ-12',
        'RJ-45',
        'Mini-DIN 8',
        'USB Type A',
        'USB Type B',
        'USB Type C',
        'USB Mini A',
        'USB Mini B',
        'USB Micro A',
        'USB Micro B',
        'USB Micro AB',
        'Other',
      ]),
      value: Schema.Literals([
        'de-9',
        'db-25',
        'rj-11',
        'rj-12',
        'rj-45',
        'mini-din-8',
        'usb-a',
        'usb-b',
        'usb-c',
        'usb-mini-a',
        'usb-mini-b',
        'usb-micro-a',
        'usb-micro-b',
        'usb-micro-ab',
        'other',
      ]),
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
}).annotate({ identifier: 'ConsoleServerPortTemplate' })

export type ConsoleServerPortTemplate = Schema.Schema.Type<typeof ConsoleServerPortTemplateSchema>

export const NestedContactGroupSchema = Schema.NullOr(
  Schema.Struct({
    _depth: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
    contact_count: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
    ),
    display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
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
  }),
).annotate({ identifier: 'NestedContactGroup' })

export type NestedContactGroup = Schema.Schema.Type<typeof NestedContactGroupSchema>

export const ContactSchema = Schema.Struct({
  address: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ),
  ),
  comments: Schema.optionalKey(Schema.String),
  created: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  email: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
      Schema.makeFilter((input) => [...input].length <= 254, {
        expected: 'a string of at most 254 characters',
      }),
    ),
  ),
  group: Schema.optionalKey(NestedContactGroupSchema),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  last_updated: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ readOnly: true }),
  ),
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
  phone: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ),
  ),
  tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
  title: Schema.optionalKey(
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
}).annotate({ identifier: 'Contact' })

export type Contact = Schema.Schema.Type<typeof ContactSchema>

export const NestedContactSchema = Schema.Struct({
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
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
}).annotate({ identifier: 'NestedContact' })

export type NestedContact = Schema.Schema.Type<typeof NestedContactSchema>

export const NestedContactRoleSchema = Schema.NullOr(
  Schema.Struct({
    display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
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
  }),
).annotate({ identifier: 'NestedContactRole' })

export type NestedContactRole = Schema.Schema.Type<typeof NestedContactRoleSchema>

export const ContactAssignmentSchema = Schema.Struct({
  contact: NestedContactSchema,
  content_type: Schema.String,
  created: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ readOnly: true }),
  ),
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  last_updated: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ readOnly: true }),
  ),
  object: Schema.optionalKey(Schema.Struct({}).annotate({ readOnly: true })),
  object_id: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(9223372036854776000),
  ),
  priority: Schema.optionalKey(
    Schema.Struct({
      label: Schema.Literals(['Primary', 'Secondary', 'Tertiary', 'Inactive']),
      value: Schema.Literals(['primary', 'secondary', 'tertiary', 'inactive']),
    }),
  ),
  role: Schema.optionalKey(NestedContactRoleSchema),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
}).annotate({ identifier: 'ContactAssignment' })

export type ContactAssignment = Schema.Schema.Type<typeof ContactAssignmentSchema>

export const ContactGroupSchema = Schema.Struct({
  _depth: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  contact_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
  created: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  last_updated: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
  parent: Schema.optionalKey(NestedContactGroupSchema),
  slug: Schema.String.check(
    Schema.isPattern(/^[-a-zA-Z0-9_]+$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ),
  tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
}).annotate({ identifier: 'ContactGroup' })

export type ContactGroup = Schema.Schema.Type<typeof ContactGroupSchema>

export const ContactRoleSchema = Schema.Struct({
  created: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  last_updated: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
  slug: Schema.String.check(
    Schema.isPattern(/^[-a-zA-Z0-9_]+$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ),
  tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
}).annotate({ identifier: 'ContactRole' })

export type ContactRole = Schema.Schema.Type<typeof ContactRoleSchema>

export const ContentTypeSchema = Schema.Struct({
  app_label: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ),
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  model: Schema.String.check(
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
}).annotate({ identifier: 'ContentType' })

export type ContentType = Schema.Schema.Type<typeof ContentTypeSchema>

export const CustomFieldSchema = Schema.Struct({
  choices: Schema.optionalKey(
    Schema.NullOr(
      Schema.Array(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 100, {
            expected: 'a string of at most 100 characters',
          }),
        ),
      ),
    ).annotate({ description: 'Comma-separated list of available choices (for selection fields)' }),
  ),
  content_types: Schema.Array(Schema.String).check(Schema.isUnique()),
  created: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ readOnly: true }),
  ),
  data_type: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  default: Schema.optionalKey(
    Schema.NullOr(Schema.Struct({})).annotate({
      description:
        'Default value for the field (must be a JSON value). Encapsulate strings with double quotes (e.g. "Foo").',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ),
  ),
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  filter_logic: Schema.optionalKey(
    Schema.Struct({
      label: Schema.Literals(['Disabled', 'Loose', 'Exact']),
      value: Schema.Literals(['disabled', 'loose', 'exact']),
    }),
  ),
  group_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ).annotate({ description: 'Custom fields within the same group will be displayed together' }),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  label: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ).annotate({
      description:
        "Name of the field as displayed to users (if not provided, the field's name will be used)",
    }),
  ),
  last_updated: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ readOnly: true }),
  ),
  name: Schema.String.check(
    Schema.isPattern(/^[a-z0-9_]+$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ).annotate({ description: 'Internal field name' }),
  object_type: Schema.optionalKey(Schema.String),
  required: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If true, this field is required when creating new objects or editing an existing object.',
    }),
  ),
  search_weight: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(32767),
    ).annotate({
      description:
        'Weighting for search. Lower values are considered more important. Fields with a search weight of zero will be ignored.',
    }),
  ),
  type: Schema.Struct({
    label: Schema.Literals([
      'Text',
      'Text (long)',
      'Integer',
      'Decimal',
      'Boolean (true/false)',
      'Date',
      'URL',
      'JSON',
      'Selection',
      'Multiple selection',
      'Object',
      'Multiple objects',
    ]),
    value: Schema.Literals([
      'text',
      'longtext',
      'integer',
      'decimal',
      'boolean',
      'date',
      'url',
      'json',
      'select',
      'multiselect',
      'object',
      'multiobject',
    ]),
  }),
  ui_visibility: Schema.optionalKey(
    Schema.Struct({
      label: Schema.Literals(['Read/Write', 'Read-only', 'Hidden']),
      value: Schema.Literals(['read-write', 'read-only', 'hidden']),
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
  validation_maximum: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(-2147483648),
        Schema.isLessThanOrEqualTo(2147483647),
      ),
    ).annotate({ description: 'Maximum allowed value (for numeric fields)' }),
  ),
  validation_minimum: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(-2147483648),
        Schema.isLessThanOrEqualTo(2147483647),
      ),
    ).annotate({ description: 'Minimum allowed value (for numeric fields)' }),
  ),
  validation_regex: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 500, {
        expected: 'a string of at most 500 characters',
      }),
    ).annotate({
      description:
        'Regular expression to enforce on text field values. Use ^ and $ to force matching of entire string. For example, <code>^[A-Z]{3}$</code> will limit values to exactly three uppercase letters.',
    }),
  ),
  weight: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(32767),
    ).annotate({ description: 'Fields with higher weights appear lower in a form.' }),
  ),
}).annotate({ identifier: 'CustomField' })

export type CustomField = Schema.Schema.Type<typeof CustomFieldSchema>

export const CustomLinkSchema = Schema.Struct({
  button_class: Schema.optionalKey(
    Schema.Literals([
      'outline-dark',
      'blue',
      'indigo',
      'purple',
      'pink',
      'red',
      'orange',
      'yellow',
      'green',
      'teal',
      'cyan',
      'gray',
      'black',
      'white',
      'ghost-dark',
    ]).annotate({
      description: 'The class of the first link in a group will be used for the dropdown button',
    }),
  ),
  content_types: Schema.Array(Schema.String).check(Schema.isUnique()),
  created: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ readOnly: true }),
  ),
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  enabled: Schema.optionalKey(Schema.Boolean),
  group_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ).annotate({ description: 'Links with the same group will appear as a dropdown menu' }),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  last_updated: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ readOnly: true }),
  ),
  link_text: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'Jinja2 template code for link text' }),
  link_url: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'Jinja2 template code for link URL' }),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ),
  new_window: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Force link to open in a new window' }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
  weight: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(32767),
    ),
  ),
}).annotate({ identifier: 'CustomLink' })

export type CustomLink = Schema.Schema.Type<typeof CustomLinkSchema>

export const NestedIPAddressSchema = Schema.Struct({
  address: Schema.String.annotate({ description: 'IPv4 or IPv6 address (with mask)' }),
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  family: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
}).annotate({ identifier: 'NestedIPAddress' })

export type NestedIPAddress = Schema.Schema.Type<typeof NestedIPAddressSchema>

export const NestedRackSchema = Schema.NullOr(
  Schema.Struct({
    device_count: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
    ),
    display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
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
  }),
).annotate({ identifier: 'NestedRack' })

export type NestedRack = Schema.Schema.Type<typeof NestedRackSchema>

export const NestedVirtualChassisSchema = Schema.NullOr(
  Schema.Struct({
    display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
    master: NestedDeviceSchema,
    member_count: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
    ),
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
  }),
).annotate({ identifier: 'NestedVirtualChassis' })

export type NestedVirtualChassis = Schema.Schema.Type<typeof NestedVirtualChassisSchema>

export const DeviceSchema = Schema.Struct({
  airflow: Schema.optionalKey(
    Schema.Struct({
      label: Schema.Literals([
        'Front to rear',
        'Rear to front',
        'Left to right',
        'Right to left',
        'Side to rear',
        'Passive',
        'Mixed',
      ]),
      value: Schema.Literals([
        'front-to-rear',
        'rear-to-front',
        'left-to-right',
        'right-to-left',
        'side-to-rear',
        'passive',
        'mixed',
      ]),
    }),
  ),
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
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
  device_role: NestedDeviceRoleSchema,
  device_type: NestedDeviceTypeSchema,
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  face: Schema.optionalKey(
    Schema.Struct({
      label: Schema.Literals(['Front', 'Rear']),
      value: Schema.Literals(['front', 'rear']),
    }),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  last_updated: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ readOnly: true }),
  ),
  local_context_data: Schema.optionalKey(Schema.NullOr(Schema.Struct({}))),
  location: Schema.optionalKey(NestedLocationSchema),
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
    Schema.NullOr(Schema.Number.check(Schema.isGreaterThanOrEqualTo(0.5))),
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
  tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
  tenant: Schema.optionalKey(NestedTenantSchema),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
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
}).annotate({ identifier: 'Device' })

export type Device = Schema.Schema.Type<typeof DeviceSchema>

export const DeviceBaySchema = Schema.Struct({
  created: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
  device: NestedDeviceSchema,
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  installed_device: Schema.optionalKey(NestedDeviceSchema),
  label: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 64, {
        expected: 'a string of at most 64 characters',
      }),
    ).annotate({ description: 'Physical label' }),
  ),
  last_updated: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
  tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
}).annotate({ identifier: 'DeviceBay' })

export type DeviceBay = Schema.Schema.Type<typeof DeviceBaySchema>

export const DeviceBayTemplateSchema = Schema.Struct({
  created: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ readOnly: true }),
  ),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ),
  ),
  device_type: NestedDeviceTypeSchema,
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  label: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 64, {
        expected: 'a string of at most 64 characters',
      }),
    ).annotate({ description: 'Physical label' }),
  ),
  last_updated: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
  ).annotate({
    description:
      '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
  }),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
}).annotate({ identifier: 'DeviceBayTemplate' })

export type DeviceBayTemplate = Schema.Schema.Type<typeof DeviceBayTemplateSchema>

export const DeviceNAPALMSchema = Schema.Struct({ method: Schema.Struct({}) }).annotate({
  identifier: 'DeviceNAPALM',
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
  created: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  last_updated: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
  slug: Schema.String.check(
    Schema.isPattern(/^[-a-zA-Z0-9_]+$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ),
  tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
  virtualmachine_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
  vm_role: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Virtual machines may be assigned to this role' }),
  ),
}).annotate({ identifier: 'DeviceRole' })

export type DeviceRole = Schema.Schema.Type<typeof DeviceRoleSchema>

export const DeviceTypeSchema = Schema.Struct({
  airflow: Schema.optionalKey(
    Schema.Struct({
      label: Schema.Literals([
        'Front to rear',
        'Rear to front',
        'Left to right',
        'Right to left',
        'Side to rear',
        'Passive',
        'Mixed',
      ]),
      value: Schema.Literals([
        'front-to-rear',
        'rear-to-front',
        'left-to-right',
        'right-to-left',
        'side-to-rear',
        'passive',
        'mixed',
      ]),
    }),
  ),
  comments: Schema.optionalKey(Schema.String),
  created: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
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
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ readOnly: true }),
  ),
  manufacturer: NestedManufacturerSchema,
  model: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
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
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ),
  subdevice_role: Schema.optionalKey(
    Schema.Struct({
      label: Schema.Literals(['Parent', 'Child']),
      value: Schema.Literals(['parent', 'child']),
    }),
  ),
  tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
  u_height: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).pipe(
    Schema.withDecodingDefault(Effect.succeed(1)),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
  weight: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  weight_unit: Schema.optionalKey(
    Schema.Struct({
      label: Schema.Literals(['Kilograms', 'Grams', 'Pounds', 'Ounces']),
      value: Schema.Literals(['kg', 'g', 'lb', 'oz']),
    }),
  ),
}).annotate({ identifier: 'DeviceType' })

export type DeviceType = Schema.Schema.Type<typeof DeviceTypeSchema>

export const DeviceWithConfigContextSchema = Schema.Struct({
  airflow: Schema.optionalKey(
    Schema.Struct({
      label: Schema.Literals([
        'Front to rear',
        'Rear to front',
        'Left to right',
        'Right to left',
        'Side to rear',
        'Passive',
        'Mixed',
      ]),
      value: Schema.Literals([
        'front-to-rear',
        'rear-to-front',
        'left-to-right',
        'right-to-left',
        'side-to-rear',
        'passive',
        'mixed',
      ]),
    }),
  ),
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
  config_context: Schema.optionalKey(Schema.Struct({}).annotate({ readOnly: true })),
  created: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
  device_role: NestedDeviceRoleSchema,
  device_type: NestedDeviceTypeSchema,
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  face: Schema.optionalKey(
    Schema.Struct({
      label: Schema.Literals(['Front', 'Rear']),
      value: Schema.Literals(['front', 'rear']),
    }),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  last_updated: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ readOnly: true }),
  ),
  local_context_data: Schema.optionalKey(Schema.NullOr(Schema.Struct({}))),
  location: Schema.optionalKey(NestedLocationSchema),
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
    Schema.NullOr(Schema.Number.check(Schema.isGreaterThanOrEqualTo(0.5))),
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
  tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
  tenant: Schema.optionalKey(NestedTenantSchema),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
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
}).annotate({ identifier: 'DeviceWithConfigContext' })

export type DeviceWithConfigContext = Schema.Schema.Type<typeof DeviceWithConfigContextSchema>

export const ExportTemplateSchema = Schema.Struct({
  as_attachment: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Download file as attachment' }),
  ),
  content_types: Schema.Array(Schema.String).check(Schema.isUnique()),
  created: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ readOnly: true }),
  ),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ),
  ),
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  file_extension: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 15, {
        expected: 'a string of at most 15 characters',
      }),
    ).annotate({ description: 'Extension to append to the rendered filename' }),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  last_updated: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ readOnly: true }),
  ),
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
      'Jinja2 template code. The list of objects being exported is passed as a context variable named <code>queryset</code>.',
  }),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
}).annotate({ identifier: 'ExportTemplate' })

export type ExportTemplate = Schema.Schema.Type<typeof ExportTemplateSchema>

export const FHRPGroupSchema = Schema.Struct({
  auth_key: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ),
  ),
  auth_type: Schema.optionalKey(Schema.Literals(['plaintext', 'md5'])),
  comments: Schema.optionalKey(Schema.String),
  created: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  group_id: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(32767),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  ip_addresses: Schema.optionalKey(
    Schema.Array(NestedIPAddressSchema).annotate({ readOnly: true }),
  ),
  last_updated: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
  protocol: Schema.Literals(['vrrp2', 'vrrp3', 'carp', 'clusterxl', 'hsrp', 'glbp', 'other']),
  tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
}).annotate({ identifier: 'FHRPGroup' })

export type FHRPGroup = Schema.Schema.Type<typeof FHRPGroupSchema>

export const NestedFHRPGroupSchema = Schema.Struct({
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  group_id: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(32767),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  protocol: Schema.Literals(['vrrp2', 'vrrp3', 'carp', 'clusterxl', 'hsrp', 'glbp', 'other']),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
}).annotate({ identifier: 'NestedFHRPGroup' })

export type NestedFHRPGroup = Schema.Schema.Type<typeof NestedFHRPGroupSchema>

export const FHRPGroupAssignmentSchema = Schema.Struct({
  created: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ readOnly: true }),
  ),
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  group: NestedFHRPGroupSchema,
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  interface: Schema.optionalKey(Schema.Struct({}).annotate({ readOnly: true })),
  interface_id: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(9223372036854776000),
  ),
  interface_type: Schema.String,
  last_updated: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ readOnly: true }),
  ),
  priority: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(255),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
}).annotate({ identifier: 'FHRPGroupAssignment' })

export type FHRPGroupAssignment = Schema.Schema.Type<typeof FHRPGroupAssignmentSchema>

export const FrontPortRearPortSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ),
  ),
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  label: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 64, {
        expected: 'a string of at most 64 characters',
      }),
    ).annotate({ description: 'Physical label' }),
  ),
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
}).annotate({ identifier: 'FrontPortRearPort' })

export type FrontPortRearPort = Schema.Schema.Type<typeof FrontPortRearPortSchema>

export const FrontPortSchema = Schema.Struct({
  _occupied: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
  cable: Schema.optionalKey(NestedCableSchema),
  cable_end: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ readOnly: true }),
  ),
  color: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[0-9a-f]{6}$/),
      Schema.makeFilter((input) => [...input].length <= 6, {
        expected: 'a string of at most 6 characters',
      }),
    ),
  ),
  created: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
  device: NestedDeviceSchema,
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  label: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 64, {
        expected: 'a string of at most 64 characters',
      }),
    ).annotate({ description: 'Physical label' }),
  ),
  last_updated: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ readOnly: true }),
  ),
  link_peers: Schema.optionalKey(
    Schema.Array(Schema.NullOr(Schema.String)).annotate({
      description: '\nReturn the appropriate serializer for the link termination model.\n',
      readOnly: true,
    }),
  ),
  link_peers_type: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  mark_connected: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Treat as if a cable is connected' }),
  ),
  module: Schema.optionalKey(ComponentNestedModuleSchema),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
  rear_port: FrontPortRearPortSchema,
  rear_port_position: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(1024),
    ),
  ),
  tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
  type: Schema.Struct({
    label: Schema.Literals([
      '8P8C',
      '8P6C',
      '8P4C',
      '8P2C',
      '6P6C',
      '6P4C',
      '6P2C',
      '4P4C',
      '4P2C',
      'GG45',
      'TERA 4P',
      'TERA 2P',
      'TERA 1P',
      '110 Punch',
      'BNC',
      'F Connector',
      'N Connector',
      'MRJ21',
      'FC',
      'LC',
      'LC/PC',
      'LC/UPC',
      'LC/APC',
      'LSH',
      'LSH/PC',
      'LSH/UPC',
      'LSH/APC',
      'MPO',
      'MTRJ',
      'SC',
      'SC/PC',
      'SC/UPC',
      'SC/APC',
      'ST',
      'CS',
      'SN',
      'SMA 905',
      'SMA 906',
      'URM-P2',
      'URM-P4',
      'URM-P8',
      'Splice',
      'Other',
    ]),
    value: Schema.Literals([
      '8p8c',
      '8p6c',
      '8p4c',
      '8p2c',
      '6p6c',
      '6p4c',
      '6p2c',
      '4p4c',
      '4p2c',
      'gg45',
      'tera-4p',
      'tera-2p',
      'tera-1p',
      '110-punch',
      'bnc',
      'f',
      'n',
      'mrj21',
      'fc',
      'lc',
      'lc-pc',
      'lc-upc',
      'lc-apc',
      'lsh',
      'lsh-pc',
      'lsh-upc',
      'lsh-apc',
      'mpo',
      'mtrj',
      'sc',
      'sc-pc',
      'sc-upc',
      'sc-apc',
      'st',
      'cs',
      'sn',
      'sma-905',
      'sma-906',
      'urm-p2',
      'urm-p4',
      'urm-p8',
      'splice',
      'other',
    ]),
  }),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
}).annotate({ identifier: 'FrontPort' })

export type FrontPort = Schema.Schema.Type<typeof FrontPortSchema>

export const NestedRearPortTemplateSchema = Schema.Struct({
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ).annotate({
    description:
      '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
  }),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
}).annotate({ identifier: 'NestedRearPortTemplate' })

export type NestedRearPortTemplate = Schema.Schema.Type<typeof NestedRearPortTemplateSchema>

export const FrontPortTemplateSchema = Schema.Struct({
  color: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[0-9a-f]{6}$/),
      Schema.makeFilter((input) => [...input].length <= 6, {
        expected: 'a string of at most 6 characters',
      }),
    ),
  ),
  created: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ readOnly: true }),
  ),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ),
  ),
  device_type: Schema.optionalKey(NestedDeviceTypeSchema),
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  label: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 64, {
        expected: 'a string of at most 64 characters',
      }),
    ).annotate({ description: 'Physical label' }),
  ),
  last_updated: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ readOnly: true }),
  ),
  module_type: Schema.optionalKey(NestedModuleTypeSchema),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ).annotate({
    description:
      '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
  }),
  rear_port: NestedRearPortTemplateSchema,
  rear_port_position: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(1024),
    ),
  ),
  type: Schema.Struct({
    label: Schema.Literals([
      '8P8C',
      '8P6C',
      '8P4C',
      '8P2C',
      '6P6C',
      '6P4C',
      '6P2C',
      '4P4C',
      '4P2C',
      'GG45',
      'TERA 4P',
      'TERA 2P',
      'TERA 1P',
      '110 Punch',
      'BNC',
      'F Connector',
      'N Connector',
      'MRJ21',
      'FC',
      'LC',
      'LC/PC',
      'LC/UPC',
      'LC/APC',
      'LSH',
      'LSH/PC',
      'LSH/UPC',
      'LSH/APC',
      'MPO',
      'MTRJ',
      'SC',
      'SC/PC',
      'SC/UPC',
      'SC/APC',
      'ST',
      'CS',
      'SN',
      'SMA 905',
      'SMA 906',
      'URM-P2',
      'URM-P4',
      'URM-P8',
      'Splice',
      'Other',
    ]),
    value: Schema.Literals([
      '8p8c',
      '8p6c',
      '8p4c',
      '8p2c',
      '6p6c',
      '6p4c',
      '6p2c',
      '4p4c',
      '4p2c',
      'gg45',
      'tera-4p',
      'tera-2p',
      'tera-1p',
      '110-punch',
      'bnc',
      'f',
      'n',
      'mrj21',
      'fc',
      'lc',
      'lc-pc',
      'lc-upc',
      'lc-apc',
      'lsh',
      'lsh-pc',
      'lsh-upc',
      'lsh-apc',
      'mpo',
      'mtrj',
      'sc',
      'sc-pc',
      'sc-upc',
      'sc-apc',
      'st',
      'cs',
      'sn',
      'sma-905',
      'sma-906',
      'urm-p2',
      'urm-p4',
      'urm-p8',
      'splice',
      'other',
    ]),
  }),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
}).annotate({ identifier: 'FrontPortTemplate' })

export type FrontPortTemplate = Schema.Schema.Type<typeof FrontPortTemplateSchema>

export const GroupSchema = Schema.Struct({
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 150, {
      expected: 'a string of at most 150 characters',
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
  user_count: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
}).annotate({ identifier: 'Group' })

export type Group = Schema.Schema.Type<typeof GroupSchema>

export const IPAddressSchema = Schema.Struct({
  address: Schema.String.annotate({ description: 'IPv4 or IPv6 address (with mask)' }),
  assigned_object: Schema.optionalKey(Schema.Struct({}).annotate({ readOnly: true })),
  assigned_object_id: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(9223372036854776000),
      ),
    ),
  ),
  assigned_object_type: Schema.optionalKey(Schema.NullOr(Schema.String)),
  comments: Schema.optionalKey(Schema.String),
  created: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  dns_name: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^([0-9A-Za-z_-]+|\*)(\.[0-9A-Za-z_-]+)*\.?$/),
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
  last_updated: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ readOnly: true }),
  ),
  nat_inside: Schema.optionalKey(NestedIPAddressSchema),
  nat_outside: Schema.optionalKey(Schema.Array(NestedIPAddressSchema).annotate({ readOnly: true })),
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
      label: Schema.Literals(['Active', 'Reserved', 'Deprecated', 'DHCP', 'SLAAC']),
      value: Schema.Literals(['active', 'reserved', 'deprecated', 'dhcp', 'slaac']),
    }),
  ),
  tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
  tenant: Schema.optionalKey(NestedTenantSchema),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
  vrf: Schema.optionalKey(NestedVRFSchema),
}).annotate({ identifier: 'IPAddress' })

export type IPAddress = Schema.Schema.Type<typeof IPAddressSchema>

export const IPNetworkSchema = Schema.Struct({}).annotate({ identifier: 'IPNetwork' })

export type IPNetwork = Schema.Schema.Type<typeof IPNetworkSchema>

export const NestedRoleSchema = Schema.NullOr(
  Schema.Struct({
    display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
    name: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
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
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ),
    url: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        readOnly: true,
      }),
    ),
    vlan_count: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
    ),
  }),
).annotate({ identifier: 'NestedRole' })

export type NestedRole = Schema.Schema.Type<typeof NestedRoleSchema>

export const IPRangeSchema = Schema.Struct({
  children: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  comments: Schema.optionalKey(Schema.String),
  created: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  end_address: Schema.String.annotate({ description: 'IPv4 or IPv6 address (with mask)' }),
  family: Schema.optionalKey(
    Schema.Struct({
      label: Schema.Literals(['IPv4', 'IPv6']),
      value: Schema.Literals([4, 6]),
    }).annotate({ readOnly: true }),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  last_updated: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ readOnly: true }),
  ),
  role: Schema.optionalKey(NestedRoleSchema),
  size: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  start_address: Schema.String.annotate({ description: 'IPv4 or IPv6 address (with mask)' }),
  status: Schema.optionalKey(
    Schema.Struct({
      label: Schema.Literals(['Active', 'Reserved', 'Deprecated']),
      value: Schema.Literals(['active', 'reserved', 'deprecated']),
    }),
  ),
  tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
  tenant: Schema.optionalKey(NestedTenantSchema),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
  vrf: Schema.optionalKey(NestedVRFSchema),
}).annotate({ identifier: 'IPRange' })

export type IPRange = Schema.Schema.Type<typeof IPRangeSchema>

export const ImageAttachmentSchema = Schema.Struct({
  content_type: Schema.String,
  created: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ readOnly: true }),
  ),
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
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
  last_updated: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ readOnly: true }),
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
    Schema.isLessThanOrEqualTo(9223372036854776000),
  ),
  parent: Schema.optionalKey(Schema.Struct({}).annotate({ readOnly: true })),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
}).annotate({ identifier: 'ImageAttachment' })

export type ImageAttachment = Schema.Schema.Type<typeof ImageAttachmentSchema>

export const NestedInterfaceSchema = Schema.NullOr(
  Schema.Struct({
    _occupied: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
    cable: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
    device: Schema.optionalKey(NestedDeviceSchema),
    display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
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
  }),
).annotate({ identifier: 'NestedInterface' })

export type NestedInterface = Schema.Schema.Type<typeof NestedInterfaceSchema>

export const NestedL2VPNSchema = Schema.Struct({
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  identifier: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(-9223372036854776000),
        Schema.isLessThanOrEqualTo(9223372036854776000),
      ),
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
  slug: Schema.String.check(
    Schema.isPattern(/^[-a-zA-Z0-9_]+$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ),
  type: Schema.Literals([
    'vpws',
    'vpls',
    'vxlan',
    'vxlan-evpn',
    'mpls-evpn',
    'pbb-evpn',
    'epl',
    'evpl',
    'ep-lan',
    'evp-lan',
    'ep-tree',
    'evp-tree',
  ]),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
}).annotate({ identifier: 'NestedL2VPN' })

export type NestedL2VPN = Schema.Schema.Type<typeof NestedL2VPNSchema>

export const NestedL2VPNTerminationSchema = Schema.Struct({
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  l2vpn: NestedL2VPNSchema,
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
}).annotate({ identifier: 'NestedL2VPNTermination' })

export type NestedL2VPNTermination = Schema.Schema.Type<typeof NestedL2VPNTerminationSchema>

export const NestedVLANSchema = Schema.NullOr(
  Schema.Struct({
    display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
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
  }),
).annotate({ identifier: 'NestedVLAN' })

export type NestedVLAN = Schema.Schema.Type<typeof NestedVLANSchema>

export const NestedVirtualDeviceContextSchema = Schema.Struct({
  device: NestedDeviceSchema,
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  identifier: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(32767),
      ),
    ).annotate({ description: 'Numeric identifier unique to the parent device' }),
  ),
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
}).annotate({ identifier: 'NestedVirtualDeviceContext' })

export type NestedVirtualDeviceContext = Schema.Schema.Type<typeof NestedVirtualDeviceContextSchema>

export const NestedWirelessLANSchema = Schema.Struct({
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  ssid: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 32, {
      expected: 'a string of at most 32 characters',
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
}).annotate({ identifier: 'NestedWirelessLAN' })

export type NestedWirelessLAN = Schema.Schema.Type<typeof NestedWirelessLANSchema>

export const NestedWirelessLinkSchema = Schema.Struct({
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  ssid: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 32, {
        expected: 'a string of at most 32 characters',
      }),
    ),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
}).annotate({ identifier: 'NestedWirelessLink' })

export type NestedWirelessLink = Schema.Schema.Type<typeof NestedWirelessLinkSchema>

export const InterfaceSchema = Schema.Struct({
  _occupied: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
  bridge: Schema.optionalKey(NestedInterfaceSchema),
  cable: Schema.optionalKey(NestedCableSchema),
  cable_end: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ readOnly: true }),
  ),
  connected_endpoints: Schema.optionalKey(
    Schema.Array(Schema.NullOr(Schema.String)).annotate({
      description: '\nReturn the appropriate serializer for the type of connected object.\n',
      readOnly: true,
    }),
  ),
  connected_endpoints_reachable: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
  connected_endpoints_type: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  count_fhrp_groups: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
  count_ipaddresses: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
  created: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
  device: NestedDeviceSchema,
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  duplex: Schema.optionalKey(
    Schema.Struct({
      label: Schema.Literals(['Half', 'Full', 'Auto']),
      value: Schema.Literals(['half', 'full', 'auto']),
    }),
  ),
  enabled: Schema.optionalKey(Schema.Boolean),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  l2vpn_termination: Schema.optionalKey(NestedL2VPNTerminationSchema),
  label: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 64, {
        expected: 'a string of at most 64 characters',
      }),
    ).annotate({ description: 'Physical label' }),
  ),
  lag: Schema.optionalKey(NestedInterfaceSchema),
  last_updated: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ readOnly: true }),
  ),
  link_peers: Schema.optionalKey(
    Schema.Array(Schema.NullOr(Schema.String)).annotate({
      description: '\nReturn the appropriate serializer for the link termination model.\n',
      readOnly: true,
    }),
  ),
  link_peers_type: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  mac_address: Schema.optionalKey(Schema.NullOr(Schema.String)),
  mark_connected: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Treat as if a cable is connected' }),
  ),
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
  module: Schema.optionalKey(ComponentNestedModuleSchema),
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
  parent: Schema.optionalKey(NestedInterfaceSchema),
  poe_mode: Schema.optionalKey(
    Schema.Struct({ label: Schema.Literals(['PD', 'PSE']), value: Schema.Literals(['pd', 'pse']) }),
  ),
  poe_type: Schema.optionalKey(
    Schema.Struct({
      label: Schema.Literals([
        '802.3af (Type 1)',
        '802.3at (Type 2)',
        '802.3az (Type 2)',
        '802.3bt (Type 3)',
        '802.3bt (Type 4)',
        'Passive 24V (2-pair)',
        'Passive 24V (4-pair)',
        'Passive 48V (2-pair)',
        'Passive 48V (4-pair)',
      ]),
      value: Schema.Literals([
        'type1-ieee802.3af',
        'type2-ieee802.3at',
        'type2-ieee802.3az',
        'type3-ieee802.3bt',
        'type4-ieee802.3bt',
        'passive-24v-2pair',
        'passive-24v-4pair',
        'passive-48v-2pair',
        'passive-48v-4pair',
      ]),
    }),
  ),
  rf_channel: Schema.optionalKey(
    Schema.Struct({
      label: Schema.Literals([
        '1 (2412 MHz)',
        '2 (2417 MHz)',
        '3 (2422 MHz)',
        '4 (2427 MHz)',
        '5 (2432 MHz)',
        '6 (2437 MHz)',
        '7 (2442 MHz)',
        '8 (2447 MHz)',
        '9 (2452 MHz)',
        '10 (2457 MHz)',
        '11 (2462 MHz)',
        '12 (2467 MHz)',
        '13 (2472 MHz)',
        '32 (5160/20 MHz)',
        '34 (5170/40 MHz)',
        '36 (5180/20 MHz)',
        '38 (5190/40 MHz)',
        '40 (5200/20 MHz)',
        '42 (5210/80 MHz)',
        '44 (5220/20 MHz)',
        '46 (5230/40 MHz)',
        '48 (5240/20 MHz)',
        '50 (5250/160 MHz)',
        '52 (5260/20 MHz)',
        '54 (5270/40 MHz)',
        '56 (5280/20 MHz)',
        '58 (5290/80 MHz)',
        '60 (5300/20 MHz)',
        '62 (5310/40 MHz)',
        '64 (5320/20 MHz)',
        '100 (5500/20 MHz)',
        '102 (5510/40 MHz)',
        '104 (5520/20 MHz)',
        '106 (5530/80 MHz)',
        '108 (5540/20 MHz)',
        '110 (5550/40 MHz)',
        '112 (5560/20 MHz)',
        '114 (5570/160 MHz)',
        '116 (5580/20 MHz)',
        '118 (5590/40 MHz)',
        '120 (5600/20 MHz)',
        '122 (5610/80 MHz)',
        '124 (5620/20 MHz)',
        '126 (5630/40 MHz)',
        '128 (5640/20 MHz)',
        '132 (5660/20 MHz)',
        '134 (5670/40 MHz)',
        '136 (5680/20 MHz)',
        '138 (5690/80 MHz)',
        '140 (5700/20 MHz)',
        '142 (5710/40 MHz)',
        '144 (5720/20 MHz)',
        '149 (5745/20 MHz)',
        '151 (5755/40 MHz)',
        '153 (5765/20 MHz)',
        '155 (5775/80 MHz)',
        '157 (5785/20 MHz)',
        '159 (5795/40 MHz)',
        '161 (5805/20 MHz)',
        '163 (5815/160 MHz)',
        '165 (5825/20 MHz)',
        '167 (5835/40 MHz)',
        '169 (5845/20 MHz)',
        '171 (5855/80 MHz)',
        '173 (5865/20 MHz)',
        '175 (5875/40 MHz)',
        '177 (5885/20 MHz)',
        '1 (5955/20 MHz)',
        '3 (5965/40 MHz)',
        '5 (5975/20 MHz)',
        '7 (5985/80 MHz)',
        '9 (5995/20 MHz)',
        '11 (6005/40 MHz)',
        '13 (6015/20 MHz)',
        '15 (6025/160 MHz)',
        '17 (6035/20 MHz)',
        '19 (6045/40 MHz)',
        '21 (6055/20 MHz)',
        '23 (6065/80 MHz)',
        '25 (6075/20 MHz)',
        '27 (6085/40 MHz)',
        '29 (6095/20 MHz)',
        '31 (6105/320 MHz)',
        '33 (6115/20 MHz)',
        '35 (6125/40 MHz)',
        '37 (6135/20 MHz)',
        '39 (6145/80 MHz)',
        '41 (6155/20 MHz)',
        '43 (6165/40 MHz)',
        '45 (6175/20 MHz)',
        '47 (6185/160 MHz)',
        '49 (6195/20 MHz)',
        '51 (6205/40 MHz)',
        '53 (6215/20 MHz)',
        '55 (6225/80 MHz)',
        '57 (6235/20 MHz)',
        '59 (6245/40 MHz)',
        '61 (6255/20 MHz)',
        '65 (6275/20 MHz)',
        '67 (6285/40 MHz)',
        '69 (6295/20 MHz)',
        '71 (6305/80 MHz)',
        '73 (6315/20 MHz)',
        '75 (6325/40 MHz)',
        '77 (6335/20 MHz)',
        '79 (6345/160 MHz)',
        '81 (6355/20 MHz)',
        '83 (6365/40 MHz)',
        '85 (6375/20 MHz)',
        '87 (6385/80 MHz)',
        '89 (6395/20 MHz)',
        '91 (6405/40 MHz)',
        '93 (6415/20 MHz)',
        '95 (6425/320 MHz)',
        '97 (6435/20 MHz)',
        '99 (6445/40 MHz)',
        '101 (6455/20 MHz)',
        '103 (6465/80 MHz)',
        '105 (6475/20 MHz)',
        '107 (6485/40 MHz)',
        '109 (6495/20 MHz)',
        '111 (6505/160 MHz)',
        '113 (6515/20 MHz)',
        '115 (6525/40 MHz)',
        '117 (6535/20 MHz)',
        '119 (6545/80 MHz)',
        '121 (6555/20 MHz)',
        '123 (6565/40 MHz)',
        '125 (6575/20 MHz)',
        '129 (6595/20 MHz)',
        '131 (6605/40 MHz)',
        '133 (6615/20 MHz)',
        '135 (6625/80 MHz)',
        '137 (6635/20 MHz)',
        '139 (6645/40 MHz)',
        '141 (6655/20 MHz)',
        '143 (6665/160 MHz)',
        '145 (6675/20 MHz)',
        '147 (6685/40 MHz)',
        '149 (6695/20 MHz)',
        '151 (6705/80 MHz)',
        '153 (6715/20 MHz)',
        '155 (6725/40 MHz)',
        '157 (6735/20 MHz)',
        '159 (6745/320 MHz)',
        '161 (6755/20 MHz)',
        '163 (6765/40 MHz)',
        '165 (6775/20 MHz)',
        '167 (6785/80 MHz)',
        '169 (6795/20 MHz)',
        '171 (6805/40 MHz)',
        '173 (6815/20 MHz)',
        '175 (6825/160 MHz)',
        '177 (6835/20 MHz)',
        '179 (6845/40 MHz)',
        '181 (6855/20 MHz)',
        '183 (6865/80 MHz)',
        '185 (6875/20 MHz)',
        '187 (6885/40 MHz)',
        '189 (6895/20 MHz)',
        '193 (6915/20 MHz)',
        '195 (6925/40 MHz)',
        '197 (6935/20 MHz)',
        '199 (6945/80 MHz)',
        '201 (6955/20 MHz)',
        '203 (6965/40 MHz)',
        '205 (6975/20 MHz)',
        '207 (6985/160 MHz)',
        '209 (6995/20 MHz)',
        '211 (7005/40 MHz)',
        '213 (7015/20 MHz)',
        '215 (7025/80 MHz)',
        '217 (7035/20 MHz)',
        '219 (7045/40 MHz)',
        '221 (7055/20 MHz)',
        '225 (7075/20 MHz)',
        '227 (7085/40 MHz)',
        '229 (7095/20 MHz)',
        '233 (7115/20 MHz)',
        '1 (58.32/2.16 GHz)',
        '2 (60.48/2.16 GHz)',
        '3 (62.64/2.16 GHz)',
        '4 (64.80/2.16 GHz)',
        '5 (66.96/2.16 GHz)',
        '6 (69.12/2.16 GHz)',
        '9 (59.40/4.32 GHz)',
        '10 (61.56/4.32 GHz)',
        '11 (63.72/4.32 GHz)',
        '12 (65.88/4.32 GHz)',
        '13 (68.04/4.32 GHz)',
        '17 (60.48/6.48 GHz)',
        '18 (62.64/6.48 GHz)',
        '19 (64.80/6.48 GHz)',
        '20 (66.96/6.48 GHz)',
        '25 (61.56/8.64 GHz)',
        '26 (63.72/8.64 GHz)',
        '27 (65.88/8.64 GHz)',
      ]),
      value: Schema.Literals([
        '2.4g-1-2412-22',
        '2.4g-2-2417-22',
        '2.4g-3-2422-22',
        '2.4g-4-2427-22',
        '2.4g-5-2432-22',
        '2.4g-6-2437-22',
        '2.4g-7-2442-22',
        '2.4g-8-2447-22',
        '2.4g-9-2452-22',
        '2.4g-10-2457-22',
        '2.4g-11-2462-22',
        '2.4g-12-2467-22',
        '2.4g-13-2472-22',
        '5g-32-5160-20',
        '5g-34-5170-40',
        '5g-36-5180-20',
        '5g-38-5190-40',
        '5g-40-5200-20',
        '5g-42-5210-80',
        '5g-44-5220-20',
        '5g-46-5230-40',
        '5g-48-5240-20',
        '5g-50-5250-160',
        '5g-52-5260-20',
        '5g-54-5270-40',
        '5g-56-5280-20',
        '5g-58-5290-80',
        '5g-60-5300-20',
        '5g-62-5310-40',
        '5g-64-5320-20',
        '5g-100-5500-20',
        '5g-102-5510-40',
        '5g-104-5520-20',
        '5g-106-5530-80',
        '5g-108-5540-20',
        '5g-110-5550-40',
        '5g-112-5560-20',
        '5g-114-5570-160',
        '5g-116-5580-20',
        '5g-118-5590-40',
        '5g-120-5600-20',
        '5g-122-5610-80',
        '5g-124-5620-20',
        '5g-126-5630-40',
        '5g-128-5640-20',
        '5g-132-5660-20',
        '5g-134-5670-40',
        '5g-136-5680-20',
        '5g-138-5690-80',
        '5g-140-5700-20',
        '5g-142-5710-40',
        '5g-144-5720-20',
        '5g-149-5745-20',
        '5g-151-5755-40',
        '5g-153-5765-20',
        '5g-155-5775-80',
        '5g-157-5785-20',
        '5g-159-5795-40',
        '5g-161-5805-20',
        '5g-163-5815-160',
        '5g-165-5825-20',
        '5g-167-5835-40',
        '5g-169-5845-20',
        '5g-171-5855-80',
        '5g-173-5865-20',
        '5g-175-5875-40',
        '5g-177-5885-20',
        '6g-1-5955-20',
        '6g-3-5965-40',
        '6g-5-5975-20',
        '6g-7-5985-80',
        '6g-9-5995-20',
        '6g-11-6005-40',
        '6g-13-6015-20',
        '6g-15-6025-160',
        '6g-17-6035-20',
        '6g-19-6045-40',
        '6g-21-6055-20',
        '6g-23-6065-80',
        '6g-25-6075-20',
        '6g-27-6085-40',
        '6g-29-6095-20',
        '6g-31-6105-320',
        '6g-33-6115-20',
        '6g-35-6125-40',
        '6g-37-6135-20',
        '6g-39-6145-80',
        '6g-41-6155-20',
        '6g-43-6165-40',
        '6g-45-6175-20',
        '6g-47-6185-160',
        '6g-49-6195-20',
        '6g-51-6205-40',
        '6g-53-6215-20',
        '6g-55-6225-80',
        '6g-57-6235-20',
        '6g-59-6245-40',
        '6g-61-6255-20',
        '6g-65-6275-20',
        '6g-67-6285-40',
        '6g-69-6295-20',
        '6g-71-6305-80',
        '6g-73-6315-20',
        '6g-75-6325-40',
        '6g-77-6335-20',
        '6g-79-6345-160',
        '6g-81-6355-20',
        '6g-83-6365-40',
        '6g-85-6375-20',
        '6g-87-6385-80',
        '6g-89-6395-20',
        '6g-91-6405-40',
        '6g-93-6415-20',
        '6g-95-6425-320',
        '6g-97-6435-20',
        '6g-99-6445-40',
        '6g-101-6455-20',
        '6g-103-6465-80',
        '6g-105-6475-20',
        '6g-107-6485-40',
        '6g-109-6495-20',
        '6g-111-6505-160',
        '6g-113-6515-20',
        '6g-115-6525-40',
        '6g-117-6535-20',
        '6g-119-6545-80',
        '6g-121-6555-20',
        '6g-123-6565-40',
        '6g-125-6575-20',
        '6g-129-6595-20',
        '6g-131-6605-40',
        '6g-133-6615-20',
        '6g-135-6625-80',
        '6g-137-6635-20',
        '6g-139-6645-40',
        '6g-141-6655-20',
        '6g-143-6665-160',
        '6g-145-6675-20',
        '6g-147-6685-40',
        '6g-149-6695-20',
        '6g-151-6705-80',
        '6g-153-6715-20',
        '6g-155-6725-40',
        '6g-157-6735-20',
        '6g-159-6745-320',
        '6g-161-6755-20',
        '6g-163-6765-40',
        '6g-165-6775-20',
        '6g-167-6785-80',
        '6g-169-6795-20',
        '6g-171-6805-40',
        '6g-173-6815-20',
        '6g-175-6825-160',
        '6g-177-6835-20',
        '6g-179-6845-40',
        '6g-181-6855-20',
        '6g-183-6865-80',
        '6g-185-6875-20',
        '6g-187-6885-40',
        '6g-189-6895-20',
        '6g-193-6915-20',
        '6g-195-6925-40',
        '6g-197-6935-20',
        '6g-199-6945-80',
        '6g-201-6955-20',
        '6g-203-6965-40',
        '6g-205-6975-20',
        '6g-207-6985-160',
        '6g-209-6995-20',
        '6g-211-7005-40',
        '6g-213-7015-20',
        '6g-215-7025-80',
        '6g-217-7035-20',
        '6g-219-7045-40',
        '6g-221-7055-20',
        '6g-225-7075-20',
        '6g-227-7085-40',
        '6g-229-7095-20',
        '6g-233-7115-20',
        '60g-1-58320-2160',
        '60g-2-60480-2160',
        '60g-3-62640-2160',
        '60g-4-64800-2160',
        '60g-5-66960-2160',
        '60g-6-69120-2160',
        '60g-9-59400-4320',
        '60g-10-61560-4320',
        '60g-11-63720-4320',
        '60g-12-65880-4320',
        '60g-13-68040-4320',
        '60g-17-60480-6480',
        '60g-18-62640-6480',
        '60g-19-64800-6480',
        '60g-20-66960-6480',
        '60g-25-61560-6480',
        '60g-26-63720-6480',
        '60g-27-65880-6480',
      ]),
    }),
  ),
  rf_channel_frequency: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  rf_channel_width: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  rf_role: Schema.optionalKey(
    Schema.Struct({
      label: Schema.Literals(['Access point', 'Station']),
      value: Schema.Literals(['ap', 'station']),
    }),
  ),
  speed: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(2147483647),
      ),
    ),
  ),
  tagged_vlans: Schema.optionalKey(Schema.Array(NestedVLANSchema).check(Schema.isUnique())),
  tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
  tx_power: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(127),
      ),
    ),
  ),
  type: Schema.Struct({
    label: Schema.Literals([
      'Virtual',
      'Bridge',
      'Link Aggregation Group (LAG)',
      '100BASE-FX (10/100ME FIBER)',
      '100BASE-LFX (10/100ME FIBER)',
      '100BASE-TX (10/100ME)',
      '100BASE-T1 (10/100ME Single Pair)',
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
      'SFP56 (50GE)',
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
      'QSFP-DD (800GE)',
      'OSFP (800GE)',
      '1000BASE-KX (1GE)',
      '10GBASE-KR (10GE)',
      '10GBASE-KX4 (10GE)',
      '25GBASE-KR (25GE)',
      '40GBASE-KR4 (40GE)',
      '50GBASE-KR (50GE)',
      '100GBASE-KP4 (100GE)',
      '100GBASE-KR2 (100GE)',
      '100GBASE-KR4 (100GE)',
      'IEEE 802.11a',
      'IEEE 802.11b/g',
      'IEEE 802.11n',
      'IEEE 802.11ac',
      'IEEE 802.11ad',
      'IEEE 802.11ax',
      'IEEE 802.11ay',
      'IEEE 802.15.1 (Bluetooth)',
      'Other (Wireless)',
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
      'QSFP+ (64GFC)',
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
      'xDSL',
      'DOCSIS',
      'GPON (2.5 Gbps / 1.25 Gps)',
      'XG-PON (10 Gbps / 2.5 Gbps)',
      'XGS-PON (10 Gbps)',
      'NG-PON2 (TWDM-PON) (4x10 Gbps)',
      'EPON (1 Gbps)',
      '10G-EPON (10 Gbps)',
      'Cisco StackWise',
      'Cisco StackWise Plus',
      'Cisco FlexStack',
      'Cisco FlexStack Plus',
      'Cisco StackWise-80',
      'Cisco StackWise-160',
      'Cisco StackWise-320',
      'Cisco StackWise-480',
      'Cisco StackWise-1T',
      'Juniper VCP',
      'Extreme SummitStack',
      'Extreme SummitStack-128',
      'Extreme SummitStack-256',
      'Extreme SummitStack-512',
      'Other',
    ]),
    value: Schema.Literals([
      'virtual',
      'bridge',
      'lag',
      '100base-fx',
      '100base-lfx',
      '100base-tx',
      '100base-t1',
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
      '50gbase-x-sfp56',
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
      '800gbase-x-qsfpdd',
      '800gbase-x-osfp',
      '1000base-kx',
      '10gbase-kr',
      '10gbase-kx4',
      '25gbase-kr',
      '40gbase-kr4',
      '50gbase-kr',
      '100gbase-kp4',
      '100gbase-kr2',
      '100gbase-kr4',
      'ieee802.11a',
      'ieee802.11g',
      'ieee802.11n',
      'ieee802.11ac',
      'ieee802.11ad',
      'ieee802.11ax',
      'ieee802.11ay',
      'ieee802.15.1',
      'other-wireless',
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
      '64gfc-qsfpp',
      '128gfc-qsfp28',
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
      'xdsl',
      'docsis',
      'gpon',
      'xg-pon',
      'xgs-pon',
      'ng-pon2',
      'epon',
      '10g-epon',
      'cisco-stackwise',
      'cisco-stackwise-plus',
      'cisco-flexstack',
      'cisco-flexstack-plus',
      'cisco-stackwise-80',
      'cisco-stackwise-160',
      'cisco-stackwise-320',
      'cisco-stackwise-480',
      'cisco-stackwise-1t',
      'juniper-vcp',
      'extreme-summitstack',
      'extreme-summitstack-128',
      'extreme-summitstack-256',
      'extreme-summitstack-512',
      'other',
    ]),
  }),
  untagged_vlan: Schema.optionalKey(NestedVLANSchema),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
  vdcs: Schema.optionalKey(Schema.Array(NestedVirtualDeviceContextSchema).check(Schema.isUnique())),
  vrf: Schema.optionalKey(NestedVRFSchema),
  wireless_lans: Schema.optionalKey(Schema.Array(NestedWirelessLANSchema).check(Schema.isUnique())),
  wireless_link: Schema.optionalKey(NestedWirelessLinkSchema),
  wwn: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: '64-bit World Wide Name' }),
  ),
}).annotate({ identifier: 'Interface' })

export type Interface = Schema.Schema.Type<typeof InterfaceSchema>

export const InterfaceTemplateSchema = Schema.Struct({
  created: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ readOnly: true }),
  ),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ),
  ),
  device_type: Schema.optionalKey(NestedDeviceTypeSchema),
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  label: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 64, {
        expected: 'a string of at most 64 characters',
      }),
    ).annotate({ description: 'Physical label' }),
  ),
  last_updated: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ readOnly: true }),
  ),
  mgmt_only: Schema.optionalKey(Schema.Boolean),
  module_type: Schema.optionalKey(NestedModuleTypeSchema),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ).annotate({
    description:
      '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
  }),
  poe_mode: Schema.optionalKey(
    Schema.Struct({ label: Schema.Literals(['PD', 'PSE']), value: Schema.Literals(['pd', 'pse']) }),
  ),
  poe_type: Schema.optionalKey(
    Schema.Struct({
      label: Schema.Literals([
        '802.3af (Type 1)',
        '802.3at (Type 2)',
        '802.3az (Type 2)',
        '802.3bt (Type 3)',
        '802.3bt (Type 4)',
        'Passive 24V (2-pair)',
        'Passive 24V (4-pair)',
        'Passive 48V (2-pair)',
        'Passive 48V (4-pair)',
      ]),
      value: Schema.Literals([
        'type1-ieee802.3af',
        'type2-ieee802.3at',
        'type2-ieee802.3az',
        'type3-ieee802.3bt',
        'type4-ieee802.3bt',
        'passive-24v-2pair',
        'passive-24v-4pair',
        'passive-48v-2pair',
        'passive-48v-4pair',
      ]),
    }),
  ),
  type: Schema.Struct({
    label: Schema.Literals([
      'Virtual',
      'Bridge',
      'Link Aggregation Group (LAG)',
      '100BASE-FX (10/100ME FIBER)',
      '100BASE-LFX (10/100ME FIBER)',
      '100BASE-TX (10/100ME)',
      '100BASE-T1 (10/100ME Single Pair)',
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
      'SFP56 (50GE)',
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
      'QSFP-DD (800GE)',
      'OSFP (800GE)',
      '1000BASE-KX (1GE)',
      '10GBASE-KR (10GE)',
      '10GBASE-KX4 (10GE)',
      '25GBASE-KR (25GE)',
      '40GBASE-KR4 (40GE)',
      '50GBASE-KR (50GE)',
      '100GBASE-KP4 (100GE)',
      '100GBASE-KR2 (100GE)',
      '100GBASE-KR4 (100GE)',
      'IEEE 802.11a',
      'IEEE 802.11b/g',
      'IEEE 802.11n',
      'IEEE 802.11ac',
      'IEEE 802.11ad',
      'IEEE 802.11ax',
      'IEEE 802.11ay',
      'IEEE 802.15.1 (Bluetooth)',
      'Other (Wireless)',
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
      'QSFP+ (64GFC)',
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
      'xDSL',
      'DOCSIS',
      'GPON (2.5 Gbps / 1.25 Gps)',
      'XG-PON (10 Gbps / 2.5 Gbps)',
      'XGS-PON (10 Gbps)',
      'NG-PON2 (TWDM-PON) (4x10 Gbps)',
      'EPON (1 Gbps)',
      '10G-EPON (10 Gbps)',
      'Cisco StackWise',
      'Cisco StackWise Plus',
      'Cisco FlexStack',
      'Cisco FlexStack Plus',
      'Cisco StackWise-80',
      'Cisco StackWise-160',
      'Cisco StackWise-320',
      'Cisco StackWise-480',
      'Cisco StackWise-1T',
      'Juniper VCP',
      'Extreme SummitStack',
      'Extreme SummitStack-128',
      'Extreme SummitStack-256',
      'Extreme SummitStack-512',
      'Other',
    ]),
    value: Schema.Literals([
      'virtual',
      'bridge',
      'lag',
      '100base-fx',
      '100base-lfx',
      '100base-tx',
      '100base-t1',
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
      '50gbase-x-sfp56',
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
      '800gbase-x-qsfpdd',
      '800gbase-x-osfp',
      '1000base-kx',
      '10gbase-kr',
      '10gbase-kx4',
      '25gbase-kr',
      '40gbase-kr4',
      '50gbase-kr',
      '100gbase-kp4',
      '100gbase-kr2',
      '100gbase-kr4',
      'ieee802.11a',
      'ieee802.11g',
      'ieee802.11n',
      'ieee802.11ac',
      'ieee802.11ad',
      'ieee802.11ax',
      'ieee802.11ay',
      'ieee802.15.1',
      'other-wireless',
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
      '64gfc-qsfpp',
      '128gfc-qsfp28',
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
      'xdsl',
      'docsis',
      'gpon',
      'xg-pon',
      'xgs-pon',
      'ng-pon2',
      'epon',
      '10g-epon',
      'cisco-stackwise',
      'cisco-stackwise-plus',
      'cisco-flexstack',
      'cisco-flexstack-plus',
      'cisco-stackwise-80',
      'cisco-stackwise-160',
      'cisco-stackwise-320',
      'cisco-stackwise-480',
      'cisco-stackwise-1t',
      'juniper-vcp',
      'extreme-summitstack',
      'extreme-summitstack-128',
      'extreme-summitstack-256',
      'extreme-summitstack-512',
      'other',
    ]),
  }),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
}).annotate({ identifier: 'InterfaceTemplate' })

export type InterfaceTemplate = Schema.Schema.Type<typeof InterfaceTemplateSchema>

export const NestedInventoryItemRoleSchema = Schema.NullOr(
  Schema.Struct({
    display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
    inventoryitem_count: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
    ),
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
  }),
).annotate({ identifier: 'NestedInventoryItemRole' })

export type NestedInventoryItemRole = Schema.Schema.Type<typeof NestedInventoryItemRoleSchema>

export const InventoryItemSchema = Schema.Struct({
  _depth: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  asset_tag: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    ).annotate({ description: 'A unique tag used to identify this item' }),
  ),
  component: Schema.optionalKey(Schema.Struct({}).annotate({ readOnly: true })),
  component_id: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(9223372036854776000),
      ),
    ),
  ),
  component_type: Schema.optionalKey(Schema.NullOr(Schema.String)),
  created: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
  device: NestedDeviceSchema,
  discovered: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'This item was automatically discovered' }),
  ),
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  label: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 64, {
        expected: 'a string of at most 64 characters',
      }),
    ).annotate({ description: 'Physical label' }),
  ),
  last_updated: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ readOnly: true }),
  ),
  manufacturer: Schema.optionalKey(NestedManufacturerSchema),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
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
  role: Schema.optionalKey(NestedInventoryItemRoleSchema),
  serial: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ),
  ),
  tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
}).annotate({ identifier: 'InventoryItem' })

export type InventoryItem = Schema.Schema.Type<typeof InventoryItemSchema>

export const InventoryItemRoleSchema = Schema.Struct({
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
  created: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  inventoryitem_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
  last_updated: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
  slug: Schema.String.check(
    Schema.isPattern(/^[-a-zA-Z0-9_]+$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ),
  tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
}).annotate({ identifier: 'InventoryItemRole' })

export type InventoryItemRole = Schema.Schema.Type<typeof InventoryItemRoleSchema>

export const InventoryItemTemplateSchema = Schema.Struct({
  _depth: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  component: Schema.optionalKey(Schema.Struct({}).annotate({ readOnly: true })),
  component_id: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(9223372036854776000),
      ),
    ),
  ),
  component_type: Schema.optionalKey(Schema.NullOr(Schema.String)),
  created: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ readOnly: true }),
  ),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ),
  ),
  device_type: NestedDeviceTypeSchema,
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  label: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 64, {
        expected: 'a string of at most 64 characters',
      }),
    ).annotate({ description: 'Physical label' }),
  ),
  last_updated: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ readOnly: true }),
  ),
  manufacturer: Schema.optionalKey(NestedManufacturerSchema),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ).annotate({
    description:
      '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
  }),
  parent: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  part_id: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ).annotate({ description: 'Manufacturer-assigned part identifier' }),
  ),
  role: Schema.optionalKey(NestedInventoryItemRoleSchema),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
}).annotate({ identifier: 'InventoryItemTemplate' })

export type InventoryItemTemplate = Schema.Schema.Type<typeof InventoryItemTemplateSchema>

export const NestedUserSchema = Schema.Struct({
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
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
}).annotate({ identifier: 'NestedUser' })

export type NestedUser = Schema.Schema.Type<typeof NestedUserSchema>

export const JobResultSchema = Schema.Struct({
  completed: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  created: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  data: Schema.optionalKey(Schema.NullOr(Schema.Struct({}))),
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  interval: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(2147483647),
      ),
    ).annotate({ description: 'Recurrence interval (in minutes)' }),
  ),
  job_id: Schema.String.check(Schema.isUUID()),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ),
  obj_type: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  scheduled: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  started: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  status: Schema.optionalKey(
    Schema.Struct({
      label: Schema.Literals(['Pending', 'Scheduled', 'Running', 'Completed', 'Errored', 'Failed']),
      value: Schema.Literals(['pending', 'scheduled', 'running', 'completed', 'errored', 'failed']),
    }).annotate({ readOnly: true }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
  user: Schema.optionalKey(NestedUserSchema),
}).annotate({ identifier: 'JobResult' })

export type JobResult = Schema.Schema.Type<typeof JobResultSchema>

export const JournalEntrySchema = Schema.Struct({
  assigned_object: Schema.optionalKey(Schema.Struct({}).annotate({ readOnly: true })),
  assigned_object_id: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(9223372036854776000),
  ),
  assigned_object_type: Schema.String,
  comments: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  created: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ readOnly: true }),
  ),
  created_by: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  custom_fields: Schema.Struct({}).pipe(Schema.withDecodingDefault(Effect.succeed({}))),
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  kind: Schema.optionalKey(
    Schema.Struct({
      label: Schema.Literals(['Info', 'Success', 'Warning', 'Danger']),
      value: Schema.Literals(['info', 'success', 'warning', 'danger']),
    }),
  ),
  last_updated: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ readOnly: true }),
  ),
  tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
}).annotate({ identifier: 'JournalEntry' })

export type JournalEntry = Schema.Schema.Type<typeof JournalEntrySchema>

export const NestedRouteTargetSchema = Schema.Struct({
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 21, {
      expected: 'a string of at most 21 characters',
    }),
  ).annotate({ description: 'Route target value (formatted in accordance with RFC 4360)' }),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
}).annotate({ identifier: 'NestedRouteTarget' })

export type NestedRouteTarget = Schema.Schema.Type<typeof NestedRouteTargetSchema>

export const L2VPNSchema = Schema.Struct({
  comments: Schema.optionalKey(Schema.String),
  created: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  export_targets: Schema.optionalKey(
    Schema.Array(NestedRouteTargetSchema).check(Schema.isUnique()),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  identifier: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(-9223372036854776000),
        Schema.isLessThanOrEqualTo(9223372036854776000),
      ),
    ),
  ),
  import_targets: Schema.optionalKey(
    Schema.Array(NestedRouteTargetSchema).check(Schema.isUnique()),
  ),
  last_updated: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
  slug: Schema.String.check(
    Schema.isPattern(/^[-a-zA-Z0-9_]+$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ),
  tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
  tenant: Schema.optionalKey(NestedTenantSchema),
  type: Schema.optionalKey(
    Schema.Struct({
      label: Schema.Literals([
        'VPWS',
        'VPLS',
        'VXLAN',
        'VXLAN-EVPN',
        'MPLS EVPN',
        'PBB EVPN',
        'EPL',
        'EVPL',
        'Ethernet Private LAN',
        'Ethernet Virtual Private LAN',
        'Ethernet Private Tree',
        'Ethernet Virtual Private Tree',
      ]),
      value: Schema.Literals([
        'vpws',
        'vpls',
        'vxlan',
        'vxlan-evpn',
        'mpls-evpn',
        'pbb-evpn',
        'epl',
        'evpl',
        'ep-lan',
        'evp-lan',
        'ep-tree',
        'evp-tree',
      ]),
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
}).annotate({ identifier: 'L2VPN' })

export type L2VPN = Schema.Schema.Type<typeof L2VPNSchema>

export const L2VPNTerminationSchema = Schema.Struct({
  assigned_object: Schema.optionalKey(Schema.Struct({}).annotate({ readOnly: true })),
  assigned_object_id: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(9223372036854776000),
  ),
  assigned_object_type: Schema.String,
  created: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ readOnly: true }),
  ),
  custom_fields: Schema.Struct({}).pipe(Schema.withDecodingDefault(Effect.succeed({}))),
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  l2vpn: NestedL2VPNSchema,
  last_updated: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ readOnly: true }),
  ),
  tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
}).annotate({ identifier: 'L2VPNTermination' })

export type L2VPNTermination = Schema.Schema.Type<typeof L2VPNTerminationSchema>

export const LocationSchema = Schema.Struct({
  _depth: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  created: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  last_updated: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
  parent: Schema.optionalKey(NestedLocationSchema),
  rack_count: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  site: NestedSiteSchema,
  slug: Schema.String.check(
    Schema.isPattern(/^[-a-zA-Z0-9_]+$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ),
  status: Schema.optionalKey(
    Schema.Struct({
      label: Schema.Literals(['Planned', 'Staging', 'Active', 'Decommissioning', 'Retired']),
      value: Schema.Literals(['planned', 'staging', 'active', 'decommissioning', 'retired']),
    }),
  ),
  tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
  tenant: Schema.optionalKey(NestedTenantSchema),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
}).annotate({ identifier: 'Location' })

export type Location = Schema.Schema.Type<typeof LocationSchema>

export const ManufacturerSchema = Schema.Struct({
  created: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
  devicetype_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  inventoryitem_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
  last_updated: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
  platform_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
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
  tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
}).annotate({ identifier: 'Manufacturer' })

export type Manufacturer = Schema.Schema.Type<typeof ManufacturerSchema>

export const NestedModuleSchema = Schema.Struct({
  device: Schema.optionalKey(NestedDeviceSchema),
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  module_bay: Schema.optionalKey(ModuleNestedModuleBaySchema),
  module_type: Schema.optionalKey(NestedModuleTypeSchema),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
}).annotate({ identifier: 'NestedModule' })

export type NestedModule = Schema.Schema.Type<typeof NestedModuleSchema>

export const NestedModuleBaySchema = Schema.Struct({
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  module: Schema.optionalKey(NestedModuleSchema),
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
}).annotate({ identifier: 'NestedModuleBay' })

export type NestedModuleBay = Schema.Schema.Type<typeof NestedModuleBaySchema>

export const ModuleSchema = Schema.Struct({
  asset_tag: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    ).annotate({ description: 'A unique tag used to identify this device' }),
  ),
  comments: Schema.optionalKey(Schema.String),
  created: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
  device: NestedDeviceSchema,
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  last_updated: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ readOnly: true }),
  ),
  module_bay: NestedModuleBaySchema,
  module_type: NestedModuleTypeSchema,
  serial: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ),
  ),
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
  tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
}).annotate({ identifier: 'Module' })

export type Module = Schema.Schema.Type<typeof ModuleSchema>

export const ModuleBayNestedModuleSchema = Schema.NullOr(
  Schema.Struct({
    display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
    serial: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    ),
    url: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        readOnly: true,
      }),
    ),
  }),
).annotate({ identifier: 'ModuleBayNestedModule' })

export type ModuleBayNestedModule = Schema.Schema.Type<typeof ModuleBayNestedModuleSchema>

export const ModuleBaySchema = Schema.Struct({
  created: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
  device: NestedDeviceSchema,
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  installed_module: Schema.optionalKey(ModuleBayNestedModuleSchema),
  label: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 64, {
        expected: 'a string of at most 64 characters',
      }),
    ).annotate({ description: 'Physical label' }),
  ),
  last_updated: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
  position: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 30, {
        expected: 'a string of at most 30 characters',
      }),
    ).annotate({ description: 'Identifier to reference when renaming installed components' }),
  ),
  tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
}).annotate({ identifier: 'ModuleBay' })

export type ModuleBay = Schema.Schema.Type<typeof ModuleBaySchema>

export const ModuleBayTemplateSchema = Schema.Struct({
  created: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ readOnly: true }),
  ),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ),
  ),
  device_type: NestedDeviceTypeSchema,
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  label: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 64, {
        expected: 'a string of at most 64 characters',
      }),
    ).annotate({ description: 'Physical label' }),
  ),
  last_updated: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
  ).annotate({
    description:
      '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
  }),
  position: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 30, {
        expected: 'a string of at most 30 characters',
      }),
    ).annotate({ description: 'Identifier to reference when renaming installed components' }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
}).annotate({ identifier: 'ModuleBayTemplate' })

export type ModuleBayTemplate = Schema.Schema.Type<typeof ModuleBayTemplateSchema>

export const ModuleTypeSchema = Schema.Struct({
  comments: Schema.optionalKey(Schema.String),
  created: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  last_updated: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ readOnly: true }),
  ),
  manufacturer: NestedManufacturerSchema,
  model: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ),
  part_number: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ).annotate({ description: 'Discrete part number (optional)' }),
  ),
  tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
  weight: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  weight_unit: Schema.optionalKey(
    Schema.Struct({
      label: Schema.Literals(['Kilograms', 'Grams', 'Pounds', 'Ounces']),
      value: Schema.Literals(['kg', 'g', 'lb', 'oz']),
    }),
  ),
}).annotate({ identifier: 'ModuleType' })

export type ModuleType = Schema.Schema.Type<typeof ModuleTypeSchema>

export const NestedASNSchema = Schema.Struct({
  asn: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(4294967295),
  ).annotate({ description: '32-bit autonomous system number' }),
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
}).annotate({ identifier: 'NestedASN' })

export type NestedASN = Schema.Schema.Type<typeof NestedASNSchema>

export const NestedGroupSchema = Schema.Struct({
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 150, {
      expected: 'a string of at most 150 characters',
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
}).annotate({ identifier: 'NestedGroup' })

export type NestedGroup = Schema.Schema.Type<typeof NestedGroupSchema>

export const NestedPowerPanelSchema = Schema.Struct({
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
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
}).annotate({ identifier: 'NestedPowerPanel' })

export type NestedPowerPanel = Schema.Schema.Type<typeof NestedPowerPanelSchema>

export const NestedPowerPortSchema = Schema.NullOr(
  Schema.Struct({
    _occupied: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
    cable: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
    device: Schema.optionalKey(NestedDeviceSchema),
    display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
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
  }),
).annotate({ identifier: 'NestedPowerPort' })

export type NestedPowerPort = Schema.Schema.Type<typeof NestedPowerPortSchema>

export const NestedPowerPortTemplateSchema = Schema.NullOr(
  Schema.Struct({
    display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
    name: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 64, {
        expected: 'a string of at most 64 characters',
      }),
    ).annotate({
      description:
        '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
    }),
    url: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        readOnly: true,
      }),
    ),
  }),
).annotate({ identifier: 'NestedPowerPortTemplate' })

export type NestedPowerPortTemplate = Schema.Schema.Type<typeof NestedPowerPortTemplateSchema>

export const NestedRackRoleSchema = Schema.NullOr(
  Schema.Struct({
    display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
    name: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ),
    rack_count: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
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
  }),
).annotate({ identifier: 'NestedRackRole' })

export type NestedRackRole = Schema.Schema.Type<typeof NestedRackRoleSchema>

export const NestedVirtualMachineSchema = Schema.NullOr(
  Schema.Struct({
    display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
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
  }),
).annotate({ identifier: 'NestedVirtualMachine' })

export type NestedVirtualMachine = Schema.Schema.Type<typeof NestedVirtualMachineSchema>

export const NestedVMInterfaceSchema = Schema.NullOr(
  Schema.Struct({
    display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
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
    virtual_machine: Schema.optionalKey(NestedVirtualMachineSchema),
  }),
).annotate({ identifier: 'NestedVMInterface' })

export type NestedVMInterface = Schema.Schema.Type<typeof NestedVMInterfaceSchema>

export const NestedWirelessLANGroupSchema = Schema.NullOr(
  Schema.Struct({
    _depth: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
    display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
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
    wirelesslan_count: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
    ),
  }),
).annotate({ identifier: 'NestedWirelessLANGroup' })

export type NestedWirelessLANGroup = Schema.Schema.Type<typeof NestedWirelessLANGroupSchema>

export const ObjectChangeSchema = Schema.Struct({
  action: Schema.optionalKey(
    Schema.Struct({
      label: Schema.Literals(['Created', 'Updated', 'Deleted']),
      value: Schema.Literals(['create', 'update', 'delete']),
    }).annotate({ readOnly: true }),
  ),
  changed_object: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: '\nSerialize a nested representation of the changed object.\n',
      readOnly: true,
    }),
  ),
  changed_object_id: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(9223372036854776000),
  ),
  changed_object_type: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  postchange_data: Schema.optionalKey(
    Schema.NullOr(Schema.Struct({})).annotate({ readOnly: true }),
  ),
  prechange_data: Schema.optionalKey(Schema.NullOr(Schema.Struct({})).annotate({ readOnly: true })),
  request_id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  time: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
  user: Schema.optionalKey(NestedUserSchema),
  user_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ readOnly: true }),
  ),
}).annotate({ identifier: 'ObjectChange' })

export type ObjectChange = Schema.Schema.Type<typeof ObjectChangeSchema>

export const ObjectPermissionSchema = Schema.Struct({
  actions: Schema.Array(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 30, {
        expected: 'a string of at most 30 characters',
      }),
    ),
  ).annotate({ description: 'The list of actions granted by this permission' }),
  constraints: Schema.optionalKey(
    Schema.NullOr(Schema.Struct({})).annotate({
      description: 'Queryset filter matching the applicable objects of the selected type(s)',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ),
  ),
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  enabled: Schema.optionalKey(Schema.Boolean),
  groups: Schema.optionalKey(Schema.Array(NestedGroupSchema).check(Schema.isUnique())),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ),
  object_types: Schema.Array(Schema.String).check(Schema.isUnique()),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
  users: Schema.optionalKey(Schema.Array(NestedUserSchema).check(Schema.isUnique())),
}).annotate({ identifier: 'ObjectPermission' })

export type ObjectPermission = Schema.Schema.Type<typeof ObjectPermissionSchema>

export const PlatformSchema = Schema.Struct({
  created: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  last_updated: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ readOnly: true }),
  ),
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
    Schema.NullOr(Schema.Struct({})).annotate({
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
  tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
  virtualmachine_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
}).annotate({ identifier: 'Platform' })

export type Platform = Schema.Schema.Type<typeof PlatformSchema>

export const PowerFeedSchema = Schema.Struct({
  _occupied: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
  amperage: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(32767),
    ),
  ),
  cable: Schema.optionalKey(NestedCableSchema),
  cable_end: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ readOnly: true }),
  ),
  comments: Schema.optionalKey(Schema.String),
  connected_endpoints: Schema.optionalKey(
    Schema.Array(Schema.NullOr(Schema.String)).annotate({
      description: '\nReturn the appropriate serializer for the type of connected object.\n',
      readOnly: true,
    }),
  ),
  connected_endpoints_reachable: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
  connected_endpoints_type: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  created: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  last_updated: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ readOnly: true }),
  ),
  link_peers: Schema.optionalKey(
    Schema.Array(Schema.NullOr(Schema.String)).annotate({
      description: '\nReturn the appropriate serializer for the link termination model.\n',
      readOnly: true,
    }),
  ),
  link_peers_type: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  mark_connected: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Treat as if a cable is connected' }),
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
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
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
  tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
  type: Schema.Struct({
    label: Schema.Literals(['Primary', 'Redundant']),
    value: Schema.Literals(['primary', 'redundant']),
  }).pipe(Schema.withDecodingDefault(Effect.succeed({ label: 'Primary', value: 'primary' }))),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
  voltage: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(-32768),
      Schema.isLessThanOrEqualTo(32767),
    ),
  ),
}).annotate({ identifier: 'PowerFeed' })

export type PowerFeed = Schema.Schema.Type<typeof PowerFeedSchema>

export const PowerOutletSchema = Schema.Struct({
  _occupied: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
  cable: Schema.optionalKey(NestedCableSchema),
  cable_end: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ readOnly: true }),
  ),
  connected_endpoints: Schema.optionalKey(
    Schema.Array(Schema.NullOr(Schema.String)).annotate({
      description: '\nReturn the appropriate serializer for the type of connected object.\n',
      readOnly: true,
    }),
  ),
  connected_endpoints_reachable: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
  connected_endpoints_type: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  created: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
  device: NestedDeviceSchema,
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  feed_leg: Schema.optionalKey(
    Schema.Struct({
      label: Schema.Literals(['A', 'B', 'C']),
      value: Schema.Literals(['A', 'B', 'C']),
    }),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  label: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 64, {
        expected: 'a string of at most 64 characters',
      }),
    ).annotate({ description: 'Physical label' }),
  ),
  last_updated: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ readOnly: true }),
  ),
  link_peers: Schema.optionalKey(
    Schema.Array(Schema.NullOr(Schema.String)).annotate({
      description: '\nReturn the appropriate serializer for the link termination model.\n',
      readOnly: true,
    }),
  ),
  link_peers_type: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  mark_connected: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Treat as if a cable is connected' }),
  ),
  module: Schema.optionalKey(ComponentNestedModuleSchema),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
  power_port: Schema.optionalKey(NestedPowerPortSchema),
  tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
  type: Schema.optionalKey(
    Schema.Struct({
      label: Schema.Literals([
        'C5',
        'C7',
        'C13',
        'C15',
        'C19',
        'C21',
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
        'NEMA 15-15R',
        'NEMA 15-20R',
        'NEMA 15-30R',
        'NEMA 15-50R',
        'NEMA 15-60R',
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
        'NEMA L15-20R',
        'NEMA L15-30R',
        'NEMA L15-50R',
        'NEMA L15-60R',
        'NEMA L21-20R',
        'NEMA L21-30R',
        'NEMA L22-30R',
        'CS6360C',
        'CS6364C',
        'CS8164C',
        'CS8264C',
        'CS8364C',
        'CS8464C',
        'ITA Type E (CEE 7/5)',
        'ITA Type F (CEE 7/3)',
        'ITA Type G (BS 1363)',
        'ITA Type H',
        'ITA Type I',
        'ITA Type J',
        'ITA Type K',
        'ITA Type L (CEI 23-50)',
        'ITA Type M (BS 546)',
        'ITA Type N',
        'ITA Type O',
        'ITA Multistandard',
        'USB Type A',
        'USB Micro B',
        'USB Type C',
        'DC Terminal',
        'HDOT Cx',
        'Saf-D-Grid',
        'Neutrik powerCON (20A)',
        'Neutrik powerCON (32A)',
        'Neutrik powerCON TRUE1',
        'Neutrik powerCON TRUE1 TOP',
        'Ubiquiti SmartPower',
        'Hardwired',
        'Other',
      ]),
      value: Schema.Literals([
        'iec-60320-c5',
        'iec-60320-c7',
        'iec-60320-c13',
        'iec-60320-c15',
        'iec-60320-c19',
        'iec-60320-c21',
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
        'nema-15-15r',
        'nema-15-20r',
        'nema-15-30r',
        'nema-15-50r',
        'nema-15-60r',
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
        'nema-l15-20r',
        'nema-l15-30r',
        'nema-l15-50r',
        'nema-l15-60r',
        'nema-l21-20r',
        'nema-l21-30r',
        'nema-l22-30r',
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
        'ita-multistandard',
        'usb-a',
        'usb-micro-b',
        'usb-c',
        'dc-terminal',
        'hdot-cx',
        'saf-d-grid',
        'neutrik-powercon-20a',
        'neutrik-powercon-32a',
        'neutrik-powercon-true1',
        'neutrik-powercon-true1-top',
        'ubiquiti-smartpower',
        'hardwired',
        'other',
      ]),
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
}).annotate({ identifier: 'PowerOutlet' })

export type PowerOutlet = Schema.Schema.Type<typeof PowerOutletSchema>

export const PowerOutletTemplateSchema = Schema.Struct({
  created: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ readOnly: true }),
  ),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ),
  ),
  device_type: Schema.optionalKey(NestedDeviceTypeSchema),
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  feed_leg: Schema.optionalKey(
    Schema.Struct({
      label: Schema.Literals(['A', 'B', 'C']),
      value: Schema.Literals(['A', 'B', 'C']),
    }),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  label: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 64, {
        expected: 'a string of at most 64 characters',
      }),
    ).annotate({ description: 'Physical label' }),
  ),
  last_updated: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ readOnly: true }),
  ),
  module_type: Schema.optionalKey(NestedModuleTypeSchema),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ).annotate({
    description:
      '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
  }),
  power_port: Schema.optionalKey(NestedPowerPortTemplateSchema),
  type: Schema.optionalKey(
    Schema.Struct({
      label: Schema.Literals([
        'C5',
        'C7',
        'C13',
        'C15',
        'C19',
        'C21',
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
        'NEMA 15-15R',
        'NEMA 15-20R',
        'NEMA 15-30R',
        'NEMA 15-50R',
        'NEMA 15-60R',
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
        'NEMA L15-20R',
        'NEMA L15-30R',
        'NEMA L15-50R',
        'NEMA L15-60R',
        'NEMA L21-20R',
        'NEMA L21-30R',
        'NEMA L22-30R',
        'CS6360C',
        'CS6364C',
        'CS8164C',
        'CS8264C',
        'CS8364C',
        'CS8464C',
        'ITA Type E (CEE 7/5)',
        'ITA Type F (CEE 7/3)',
        'ITA Type G (BS 1363)',
        'ITA Type H',
        'ITA Type I',
        'ITA Type J',
        'ITA Type K',
        'ITA Type L (CEI 23-50)',
        'ITA Type M (BS 546)',
        'ITA Type N',
        'ITA Type O',
        'ITA Multistandard',
        'USB Type A',
        'USB Micro B',
        'USB Type C',
        'DC Terminal',
        'HDOT Cx',
        'Saf-D-Grid',
        'Neutrik powerCON (20A)',
        'Neutrik powerCON (32A)',
        'Neutrik powerCON TRUE1',
        'Neutrik powerCON TRUE1 TOP',
        'Ubiquiti SmartPower',
        'Hardwired',
        'Other',
      ]),
      value: Schema.Literals([
        'iec-60320-c5',
        'iec-60320-c7',
        'iec-60320-c13',
        'iec-60320-c15',
        'iec-60320-c19',
        'iec-60320-c21',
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
        'nema-15-15r',
        'nema-15-20r',
        'nema-15-30r',
        'nema-15-50r',
        'nema-15-60r',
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
        'nema-l15-20r',
        'nema-l15-30r',
        'nema-l15-50r',
        'nema-l15-60r',
        'nema-l21-20r',
        'nema-l21-30r',
        'nema-l22-30r',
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
        'ita-multistandard',
        'usb-a',
        'usb-micro-b',
        'usb-c',
        'dc-terminal',
        'hdot-cx',
        'saf-d-grid',
        'neutrik-powercon-20a',
        'neutrik-powercon-32a',
        'neutrik-powercon-true1',
        'neutrik-powercon-true1-top',
        'ubiquiti-smartpower',
        'hardwired',
        'other',
      ]),
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
}).annotate({ identifier: 'PowerOutletTemplate' })

export type PowerOutletTemplate = Schema.Schema.Type<typeof PowerOutletTemplateSchema>

export const PowerPanelSchema = Schema.Struct({
  comments: Schema.optionalKey(Schema.String),
  created: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  last_updated: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ readOnly: true }),
  ),
  location: Schema.optionalKey(NestedLocationSchema),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ),
  powerfeed_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
  site: NestedSiteSchema,
  tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
}).annotate({ identifier: 'PowerPanel' })

export type PowerPanel = Schema.Schema.Type<typeof PowerPanelSchema>

export const PowerPortSchema = Schema.Struct({
  _occupied: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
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
  cable_end: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ readOnly: true }),
  ),
  connected_endpoints: Schema.optionalKey(
    Schema.Array(Schema.NullOr(Schema.String)).annotate({
      description: '\nReturn the appropriate serializer for the type of connected object.\n',
      readOnly: true,
    }),
  ),
  connected_endpoints_reachable: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
  connected_endpoints_type: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  created: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
  device: NestedDeviceSchema,
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  label: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 64, {
        expected: 'a string of at most 64 characters',
      }),
    ).annotate({ description: 'Physical label' }),
  ),
  last_updated: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ readOnly: true }),
  ),
  link_peers: Schema.optionalKey(
    Schema.Array(Schema.NullOr(Schema.String)).annotate({
      description: '\nReturn the appropriate serializer for the link termination model.\n',
      readOnly: true,
    }),
  ),
  link_peers_type: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  mark_connected: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Treat as if a cable is connected' }),
  ),
  maximum_draw: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(32767),
      ),
    ).annotate({ description: 'Maximum power draw (watts)' }),
  ),
  module: Schema.optionalKey(ComponentNestedModuleSchema),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
  tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
  type: Schema.optionalKey(
    Schema.Struct({
      label: Schema.Literals([
        'C6',
        'C8',
        'C14',
        'C16',
        'C20',
        'C22',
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
        'NEMA 15-15P',
        'NEMA 15-20P',
        'NEMA 15-30P',
        'NEMA 15-50P',
        'NEMA 15-60P',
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
        'NEMA L15-20P',
        'NEMA L15-30P',
        'NEMA L15-50P',
        'NEMA L15-60P',
        'NEMA L21-20P',
        'NEMA L21-30P',
        'NEMA L22-30P',
        'CS6361C',
        'CS6365C',
        'CS8165C',
        'CS8265C',
        'CS8365C',
        'CS8465C',
        'ITA Type C (CEE 7/16)',
        'ITA Type E (CEE 7/6)',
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
        'USB Type A',
        'USB Type B',
        'USB Type C',
        'USB Mini A',
        'USB Mini B',
        'USB Micro A',
        'USB Micro B',
        'USB Micro AB',
        'USB 3.0 Type B',
        'USB 3.0 Micro B',
        'DC Terminal',
        'Saf-D-Grid',
        'Neutrik powerCON (20A)',
        'Neutrik powerCON (32A)',
        'Neutrik powerCON TRUE1',
        'Neutrik powerCON TRUE1 TOP',
        'Ubiquiti SmartPower',
        'Hardwired',
        'Other',
      ]),
      value: Schema.Literals([
        'iec-60320-c6',
        'iec-60320-c8',
        'iec-60320-c14',
        'iec-60320-c16',
        'iec-60320-c20',
        'iec-60320-c22',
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
        'nema-15-15p',
        'nema-15-20p',
        'nema-15-30p',
        'nema-15-50p',
        'nema-15-60p',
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
        'nema-l15-20p',
        'nema-l15-30p',
        'nema-l15-50p',
        'nema-l15-60p',
        'nema-l21-20p',
        'nema-l21-30p',
        'nema-l22-30p',
        'cs6361c',
        'cs6365c',
        'cs8165c',
        'cs8265c',
        'cs8365c',
        'cs8465c',
        'ita-c',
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
        'usb-a',
        'usb-b',
        'usb-c',
        'usb-mini-a',
        'usb-mini-b',
        'usb-micro-a',
        'usb-micro-b',
        'usb-micro-ab',
        'usb-3-b',
        'usb-3-micro-b',
        'dc-terminal',
        'saf-d-grid',
        'neutrik-powercon-20',
        'neutrik-powercon-32',
        'neutrik-powercon-true1',
        'neutrik-powercon-true1-top',
        'ubiquiti-smartpower',
        'hardwired',
        'other',
      ]),
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
}).annotate({ identifier: 'PowerPort' })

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
  created: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ readOnly: true }),
  ),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ),
  ),
  device_type: Schema.optionalKey(NestedDeviceTypeSchema),
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  label: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 64, {
        expected: 'a string of at most 64 characters',
      }),
    ).annotate({ description: 'Physical label' }),
  ),
  last_updated: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ readOnly: true }),
  ),
  maximum_draw: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(32767),
      ),
    ).annotate({ description: 'Maximum power draw (watts)' }),
  ),
  module_type: Schema.optionalKey(NestedModuleTypeSchema),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ).annotate({
    description:
      '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
  }),
  type: Schema.optionalKey(
    Schema.Struct({
      label: Schema.Literals([
        'C6',
        'C8',
        'C14',
        'C16',
        'C20',
        'C22',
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
        'NEMA 15-15P',
        'NEMA 15-20P',
        'NEMA 15-30P',
        'NEMA 15-50P',
        'NEMA 15-60P',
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
        'NEMA L15-20P',
        'NEMA L15-30P',
        'NEMA L15-50P',
        'NEMA L15-60P',
        'NEMA L21-20P',
        'NEMA L21-30P',
        'NEMA L22-30P',
        'CS6361C',
        'CS6365C',
        'CS8165C',
        'CS8265C',
        'CS8365C',
        'CS8465C',
        'ITA Type C (CEE 7/16)',
        'ITA Type E (CEE 7/6)',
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
        'USB Type A',
        'USB Type B',
        'USB Type C',
        'USB Mini A',
        'USB Mini B',
        'USB Micro A',
        'USB Micro B',
        'USB Micro AB',
        'USB 3.0 Type B',
        'USB 3.0 Micro B',
        'DC Terminal',
        'Saf-D-Grid',
        'Neutrik powerCON (20A)',
        'Neutrik powerCON (32A)',
        'Neutrik powerCON TRUE1',
        'Neutrik powerCON TRUE1 TOP',
        'Ubiquiti SmartPower',
        'Hardwired',
        'Other',
      ]),
      value: Schema.Literals([
        'iec-60320-c6',
        'iec-60320-c8',
        'iec-60320-c14',
        'iec-60320-c16',
        'iec-60320-c20',
        'iec-60320-c22',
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
        'nema-15-15p',
        'nema-15-20p',
        'nema-15-30p',
        'nema-15-50p',
        'nema-15-60p',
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
        'nema-l15-20p',
        'nema-l15-30p',
        'nema-l15-50p',
        'nema-l15-60p',
        'nema-l21-20p',
        'nema-l21-30p',
        'nema-l22-30p',
        'cs6361c',
        'cs6365c',
        'cs8165c',
        'cs8265c',
        'cs8365c',
        'cs8465c',
        'ita-c',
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
        'usb-a',
        'usb-b',
        'usb-c',
        'usb-mini-a',
        'usb-mini-b',
        'usb-micro-a',
        'usb-micro-b',
        'usb-micro-ab',
        'usb-3-b',
        'usb-3-micro-b',
        'dc-terminal',
        'saf-d-grid',
        'neutrik-powercon-20',
        'neutrik-powercon-32',
        'neutrik-powercon-true1',
        'neutrik-powercon-true1-top',
        'ubiquiti-smartpower',
        'hardwired',
        'other',
      ]),
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
}).annotate({ identifier: 'PowerPortTemplate' })

export type PowerPortTemplate = Schema.Schema.Type<typeof PowerPortTemplateSchema>

export const PrefixSchema = Schema.Struct({
  _depth: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  children: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  comments: Schema.optionalKey(Schema.String),
  created: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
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
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ readOnly: true }),
  ),
  mark_utilized: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Treat as 100% utilized' }),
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
  tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
  tenant: Schema.optionalKey(NestedTenantSchema),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
  vlan: Schema.optionalKey(NestedVLANSchema),
  vrf: Schema.optionalKey(NestedVRFSchema),
}).annotate({ identifier: 'Prefix' })

export type Prefix = Schema.Schema.Type<typeof PrefixSchema>

export const PrefixLengthSchema = Schema.Struct({
  prefix_length: Schema.Number.check(Schema.isInt()),
}).annotate({ identifier: 'PrefixLength' })

export type PrefixLength = Schema.Schema.Type<typeof PrefixLengthSchema>

export const ProviderSchema = Schema.Struct({
  account: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 30, {
        expected: 'a string of at most 30 characters',
      }),
    ),
  ),
  asns: Schema.optionalKey(Schema.Array(NestedASNSchema).check(Schema.isUnique())),
  circuit_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
  comments: Schema.optionalKey(Schema.String),
  created: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  last_updated: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
  slug: Schema.String.check(
    Schema.isPattern(/^[-a-zA-Z0-9_]+$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ),
  tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
}).annotate({ identifier: 'Provider' })

export type Provider = Schema.Schema.Type<typeof ProviderSchema>

export const ProviderNetworkSchema = Schema.Struct({
  comments: Schema.optionalKey(Schema.String),
  created: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  last_updated: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
  provider: NestedProviderSchema,
  service_id: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ),
  ),
  tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
}).annotate({ identifier: 'ProviderNetwork' })

export type ProviderNetwork = Schema.Schema.Type<typeof ProviderNetworkSchema>

export const RIRSchema = Schema.Struct({
  aggregate_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
  created: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  is_private: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'IP space managed by this RIR is considered private' }),
  ),
  last_updated: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
  slug: Schema.String.check(
    Schema.isPattern(/^[-a-zA-Z0-9_]+$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ),
  tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
}).annotate({ identifier: 'RIR' })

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
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ readOnly: true }),
  ),
  custom_fields: Schema.Struct({}).pipe(Schema.withDecodingDefault(Effect.succeed({}))),
  desc_units: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Units are numbered top-to-bottom' }),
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
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  facility_id: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    ),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  last_updated: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ readOnly: true }),
  ),
  location: Schema.optionalKey(NestedLocationSchema),
  max_weight: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(2147483647),
      ),
    ).annotate({ description: 'Maximum load capacity for the rack' }),
  ),
  mounting_depth: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(32767),
      ),
    ).annotate({
      description:
        'Maximum depth of a mounted device, in millimeters. For four-post racks, this is the distance between the front and rear rails.',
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
  tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
  tenant: Schema.optionalKey(NestedTenantSchema),
  type: Schema.optionalKey(
    Schema.Struct({
      label: Schema.Literals([
        '2-post frame',
        '4-post frame',
        '4-post cabinet',
        'Wall-mounted frame',
        'Wall-mounted frame (vertical)',
        'Wall-mounted cabinet',
        'Wall-mounted cabinet (vertical)',
      ]),
      value: Schema.Literals([
        '2-post-frame',
        '4-post-frame',
        '4-post-cabinet',
        'wall-frame',
        'wall-frame-vertical',
        'wall-cabinet',
        'wall-cabinet-vertical',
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
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
  weight: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  weight_unit: Schema.optionalKey(
    Schema.Struct({
      label: Schema.Literals(['Kilograms', 'Grams', 'Pounds', 'Ounces']),
      value: Schema.Literals(['kg', 'g', 'lb', 'oz']),
    }),
  ),
  width: Schema.optionalKey(
    Schema.Struct({
      label: Schema.Literals(['10 inches', '19 inches', '21 inches', '23 inches']),
      value: Schema.Literals([10, 19, 21, 23]),
    }),
  ),
}).annotate({ identifier: 'Rack' })

export type Rack = Schema.Schema.Type<typeof RackSchema>

export const RackReservationSchema = Schema.Struct({
  comments: Schema.optionalKey(Schema.String),
  created: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ readOnly: true }),
  ),
  custom_fields: Schema.Struct({}).pipe(Schema.withDecodingDefault(Effect.succeed({}))),
  description: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ),
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  last_updated: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ readOnly: true }),
  ),
  rack: NestedRackSchema,
  tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
  tenant: Schema.optionalKey(NestedTenantSchema),
  units: Schema.Array(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(32767),
    ),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
  user: NestedUserSchema,
}).annotate({ identifier: 'RackReservation' })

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
  created: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  last_updated: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
  rack_count: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  slug: Schema.String.check(
    Schema.isPattern(/^[-a-zA-Z0-9_]+$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ),
  tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
}).annotate({ identifier: 'RackRole' })

export type RackRole = Schema.Schema.Type<typeof RackRoleSchema>

export const RackUnitSchema = Schema.Struct({
  device: Schema.optionalKey(NestedDeviceSchema),
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  face: Schema.optionalKey(
    Schema.Struct({
      label: Schema.Literals(['Front', 'Rear']),
      value: Schema.Literals(['front', 'rear']),
    }).annotate({ readOnly: true }),
  ),
  id: Schema.optionalKey(Schema.Number.annotate({ readOnly: true })),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ readOnly: true }),
  ),
  occupied: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
}).annotate({ identifier: 'RackUnit' })

export type RackUnit = Schema.Schema.Type<typeof RackUnitSchema>

export const RearPortSchema = Schema.Struct({
  _occupied: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
  cable: Schema.optionalKey(NestedCableSchema),
  cable_end: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ readOnly: true }),
  ),
  color: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[0-9a-f]{6}$/),
      Schema.makeFilter((input) => [...input].length <= 6, {
        expected: 'a string of at most 6 characters',
      }),
    ),
  ),
  created: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
  device: NestedDeviceSchema,
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  label: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 64, {
        expected: 'a string of at most 64 characters',
      }),
    ).annotate({ description: 'Physical label' }),
  ),
  last_updated: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ readOnly: true }),
  ),
  link_peers: Schema.optionalKey(
    Schema.Array(Schema.NullOr(Schema.String)).annotate({
      description: '\nReturn the appropriate serializer for the link termination model.\n',
      readOnly: true,
    }),
  ),
  link_peers_type: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  mark_connected: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Treat as if a cable is connected' }),
  ),
  module: Schema.optionalKey(ComponentNestedModuleSchema),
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
      Schema.isLessThanOrEqualTo(1024),
    ),
  ),
  tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
  type: Schema.Struct({
    label: Schema.Literals([
      '8P8C',
      '8P6C',
      '8P4C',
      '8P2C',
      '6P6C',
      '6P4C',
      '6P2C',
      '4P4C',
      '4P2C',
      'GG45',
      'TERA 4P',
      'TERA 2P',
      'TERA 1P',
      '110 Punch',
      'BNC',
      'F Connector',
      'N Connector',
      'MRJ21',
      'FC',
      'LC',
      'LC/PC',
      'LC/UPC',
      'LC/APC',
      'LSH',
      'LSH/PC',
      'LSH/UPC',
      'LSH/APC',
      'MPO',
      'MTRJ',
      'SC',
      'SC/PC',
      'SC/UPC',
      'SC/APC',
      'ST',
      'CS',
      'SN',
      'SMA 905',
      'SMA 906',
      'URM-P2',
      'URM-P4',
      'URM-P8',
      'Splice',
      'Other',
    ]),
    value: Schema.Literals([
      '8p8c',
      '8p6c',
      '8p4c',
      '8p2c',
      '6p6c',
      '6p4c',
      '6p2c',
      '4p4c',
      '4p2c',
      'gg45',
      'tera-4p',
      'tera-2p',
      'tera-1p',
      '110-punch',
      'bnc',
      'f',
      'n',
      'mrj21',
      'fc',
      'lc',
      'lc-pc',
      'lc-upc',
      'lc-apc',
      'lsh',
      'lsh-pc',
      'lsh-upc',
      'lsh-apc',
      'mpo',
      'mtrj',
      'sc',
      'sc-pc',
      'sc-upc',
      'sc-apc',
      'st',
      'cs',
      'sn',
      'sma-905',
      'sma-906',
      'urm-p2',
      'urm-p4',
      'urm-p8',
      'splice',
      'other',
    ]),
  }),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
}).annotate({ identifier: 'RearPort' })

export type RearPort = Schema.Schema.Type<typeof RearPortSchema>

export const RearPortTemplateSchema = Schema.Struct({
  color: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[0-9a-f]{6}$/),
      Schema.makeFilter((input) => [...input].length <= 6, {
        expected: 'a string of at most 6 characters',
      }),
    ),
  ),
  created: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ readOnly: true }),
  ),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ),
  ),
  device_type: Schema.optionalKey(NestedDeviceTypeSchema),
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  label: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 64, {
        expected: 'a string of at most 64 characters',
      }),
    ).annotate({ description: 'Physical label' }),
  ),
  last_updated: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ readOnly: true }),
  ),
  module_type: Schema.optionalKey(NestedModuleTypeSchema),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ).annotate({
    description:
      '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
  }),
  positions: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(1024),
    ),
  ),
  type: Schema.Struct({
    label: Schema.Literals([
      '8P8C',
      '8P6C',
      '8P4C',
      '8P2C',
      '6P6C',
      '6P4C',
      '6P2C',
      '4P4C',
      '4P2C',
      'GG45',
      'TERA 4P',
      'TERA 2P',
      'TERA 1P',
      '110 Punch',
      'BNC',
      'F Connector',
      'N Connector',
      'MRJ21',
      'FC',
      'LC',
      'LC/PC',
      'LC/UPC',
      'LC/APC',
      'LSH',
      'LSH/PC',
      'LSH/UPC',
      'LSH/APC',
      'MPO',
      'MTRJ',
      'SC',
      'SC/PC',
      'SC/UPC',
      'SC/APC',
      'ST',
      'CS',
      'SN',
      'SMA 905',
      'SMA 906',
      'URM-P2',
      'URM-P4',
      'URM-P8',
      'Splice',
      'Other',
    ]),
    value: Schema.Literals([
      '8p8c',
      '8p6c',
      '8p4c',
      '8p2c',
      '6p6c',
      '6p4c',
      '6p2c',
      '4p4c',
      '4p2c',
      'gg45',
      'tera-4p',
      'tera-2p',
      'tera-1p',
      '110-punch',
      'bnc',
      'f',
      'n',
      'mrj21',
      'fc',
      'lc',
      'lc-pc',
      'lc-upc',
      'lc-apc',
      'lsh',
      'lsh-pc',
      'lsh-upc',
      'lsh-apc',
      'mpo',
      'mtrj',
      'sc',
      'sc-pc',
      'sc-upc',
      'sc-apc',
      'st',
      'cs',
      'sn',
      'sma-905',
      'sma-906',
      'urm-p2',
      'urm-p4',
      'urm-p8',
      'splice',
      'other',
    ]),
  }),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
}).annotate({ identifier: 'RearPortTemplate' })

export type RearPortTemplate = Schema.Schema.Type<typeof RearPortTemplateSchema>

export const RegionSchema = Schema.Struct({
  _depth: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  created: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  last_updated: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
  parent: Schema.optionalKey(NestedRegionSchema),
  site_count: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  slug: Schema.String.check(
    Schema.isPattern(/^[-a-zA-Z0-9_]+$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ),
  tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
}).annotate({ identifier: 'Region' })

export type Region = Schema.Schema.Type<typeof RegionSchema>

export const RoleSchema = Schema.Struct({
  created: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  last_updated: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
  prefix_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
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
  tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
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
}).annotate({ identifier: 'Role' })

export type Role = Schema.Schema.Type<typeof RoleSchema>

export const RouteTargetSchema = Schema.Struct({
  comments: Schema.optionalKey(Schema.String),
  created: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  last_updated: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ readOnly: true }),
  ),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 21, {
      expected: 'a string of at most 21 characters',
    }),
  ).annotate({ description: 'Route target value (formatted in accordance with RFC 4360)' }),
  tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
  tenant: Schema.optionalKey(NestedTenantSchema),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
}).annotate({ identifier: 'RouteTarget' })

export type RouteTarget = Schema.Schema.Type<typeof RouteTargetSchema>

export const SavedFilterSchema = Schema.Struct({
  content_types: Schema.Array(Schema.String).check(Schema.isUnique()),
  created: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ readOnly: true }),
  ),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ),
  ),
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  enabled: Schema.optionalKey(Schema.Boolean),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  last_updated: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
  parameters: Schema.Struct({}),
  shared: Schema.optionalKey(Schema.Boolean),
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
  user: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  weight: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(32767),
    ),
  ),
}).annotate({ identifier: 'SavedFilter' })

export type SavedFilter = Schema.Schema.Type<typeof SavedFilterSchema>

export const ServiceSchema = Schema.Struct({
  comments: Schema.optionalKey(Schema.String),
  created: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  ipaddresses: Schema.optionalKey(Schema.Array(NestedIPAddressSchema).check(Schema.isUnique())),
  last_updated: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
  ports: Schema.Array(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(65535),
    ),
  ),
  protocol: Schema.optionalKey(
    Schema.Struct({
      label: Schema.Literals(['TCP', 'UDP', 'SCTP']),
      value: Schema.Literals(['tcp', 'udp', 'sctp']),
    }),
  ),
  tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
  virtual_machine: Schema.optionalKey(NestedVirtualMachineSchema),
}).annotate({ identifier: 'Service' })

export type Service = Schema.Schema.Type<typeof ServiceSchema>

export const ServiceTemplateSchema = Schema.Struct({
  comments: Schema.optionalKey(Schema.String),
  created: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  last_updated: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
  ports: Schema.Array(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(65535),
    ),
  ),
  protocol: Schema.optionalKey(
    Schema.Struct({
      label: Schema.Literals(['TCP', 'UDP', 'SCTP']),
      value: Schema.Literals(['tcp', 'udp', 'sctp']),
    }),
  ),
  tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
}).annotate({ identifier: 'ServiceTemplate' })

export type ServiceTemplate = Schema.Schema.Type<typeof ServiceTemplateSchema>

export const SiteSchema = Schema.Struct({
  asns: Schema.optionalKey(Schema.Array(NestedASNSchema).check(Schema.isUnique())),
  circuit_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
  comments: Schema.optionalKey(Schema.String),
  created: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  facility: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ).annotate({ description: 'Local facility ID or description' }),
  ),
  group: Schema.optionalKey(NestedSiteGroupSchema),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  last_updated: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ readOnly: true }),
  ),
  latitude: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: 'GPS coordinate (latitude)' }),
  ),
  longitude: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: 'GPS coordinate (longitude)' }),
  ),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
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
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ),
  status: Schema.optionalKey(
    Schema.Struct({
      label: Schema.Literals(['Planned', 'Staging', 'Active', 'Decommissioning', 'Retired']),
      value: Schema.Literals(['planned', 'staging', 'active', 'decommissioning', 'retired']),
    }),
  ),
  tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
  tenant: Schema.optionalKey(NestedTenantSchema),
  time_zone: Schema.optionalKey(Schema.NullOr(Schema.String)),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
  virtualmachine_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
  vlan_count: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
}).annotate({ identifier: 'Site' })

export type Site = Schema.Schema.Type<typeof SiteSchema>

export const SiteGroupSchema = Schema.Struct({
  _depth: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  created: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  last_updated: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
  parent: Schema.optionalKey(NestedSiteGroupSchema),
  site_count: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  slug: Schema.String.check(
    Schema.isPattern(/^[-a-zA-Z0-9_]+$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ),
  tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
}).annotate({ identifier: 'SiteGroup' })

export type SiteGroup = Schema.Schema.Type<typeof SiteGroupSchema>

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
  created: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ readOnly: true }),
  ),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ),
  ),
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  last_updated: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
  slug: Schema.String.check(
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
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
}).annotate({ identifier: 'Tag' })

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
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  group: Schema.optionalKey(NestedTenantGroupSchema),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  ipaddress_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
  last_updated: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ),
  tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
  virtualmachine_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
  vlan_count: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  vrf_count: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
}).annotate({ identifier: 'Tenant' })

export type Tenant = Schema.Schema.Type<typeof TenantSchema>

export const TenantGroupSchema = Schema.Struct({
  _depth: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  created: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  last_updated: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
  parent: Schema.optionalKey(NestedTenantGroupSchema),
  slug: Schema.String.check(
    Schema.isPattern(/^[-a-zA-Z0-9_]+$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ),
  tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
  tenant_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
}).annotate({ identifier: 'TenantGroup' })

export type TenantGroup = Schema.Schema.Type<typeof TenantGroupSchema>

export const TokenSchema = Schema.Struct({
  allowed_ips: Schema.Array(IPNetworkSchema).pipe(Schema.withDecodingDefault(Effect.succeed([]))),
  created: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ),
  ),
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  expires: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  key: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 40, {
        expected: 'a string of 40 characters',
      }),
    ),
  ),
  last_used: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
  user: NestedUserSchema,
  write_enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Permit create/update/delete operations using this key',
    }),
  ),
}).annotate({ identifier: 'Token' })

export type Token = Schema.Schema.Type<typeof TokenSchema>

export const UserSchema = Schema.Struct({
  date_joined: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  email: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
      Schema.makeFilter((input) => [...input].length <= 254, {
        expected: 'a string of at most 254 characters',
      }),
    ),
  ),
  first_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 150, {
        expected: 'a string of at most 150 characters',
      }),
    ),
  ),
  groups: Schema.optionalKey(Schema.Array(NestedGroupSchema).check(Schema.isUnique())),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  is_active: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Designates whether this user should be treated as active. Unselect this instead of deleting accounts.',
    }),
  ),
  is_staff: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Designates whether the user can log into this admin site.',
    }),
  ),
  last_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 150, {
        expected: 'a string of at most 150 characters',
      }),
    ),
  ),
  password: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 128, {
      expected: 'a string of at most 128 characters',
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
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
}).annotate({ identifier: 'User' })

export type User = Schema.Schema.Type<typeof UserSchema>

export const VLANSchema = Schema.Struct({
  comments: Schema.optionalKey(Schema.String),
  created: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  group: Schema.optionalKey(NestedVLANGroupSchema),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  l2vpn_termination: Schema.optionalKey(NestedL2VPNTerminationSchema),
  last_updated: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
  tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
  tenant: Schema.optionalKey(NestedTenantSchema),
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
}).annotate({ identifier: 'VLAN' })

export type VLAN = Schema.Schema.Type<typeof VLANSchema>

export const VLANGroupSchema = Schema.Struct({
  created: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  last_updated: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ readOnly: true }),
  ),
  max_vid: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(4094),
    ).annotate({ description: 'Highest permissible ID of a child VLAN' }),
  ),
  min_vid: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(4094),
    ).annotate({ description: 'Lowest permissible ID of a child VLAN' }),
  ),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ),
  scope: Schema.optionalKey(Schema.Struct({}).annotate({ readOnly: true })),
  scope_id: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  scope_type: Schema.optionalKey(Schema.NullOr(Schema.String)),
  slug: Schema.String.check(
    Schema.isPattern(/^[-a-zA-Z0-9_]+$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ),
  tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
  vlan_count: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
}).annotate({ identifier: 'VLANGroup' })

export type VLANGroup = Schema.Schema.Type<typeof VLANGroupSchema>

export const VMInterfaceSchema = Schema.Struct({
  bridge: Schema.optionalKey(NestedVMInterfaceSchema),
  count_fhrp_groups: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
  count_ipaddresses: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
  created: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  enabled: Schema.optionalKey(Schema.Boolean),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  l2vpn_termination: Schema.optionalKey(NestedL2VPNTerminationSchema),
  last_updated: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ readOnly: true }),
  ),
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
  parent: Schema.optionalKey(NestedVMInterfaceSchema),
  tagged_vlans: Schema.optionalKey(Schema.Array(NestedVLANSchema).check(Schema.isUnique())),
  tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
  untagged_vlan: Schema.optionalKey(NestedVLANSchema),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
  virtual_machine: NestedVirtualMachineSchema,
  vrf: Schema.optionalKey(NestedVRFSchema),
}).annotate({ identifier: 'VMInterface' })

export type VMInterface = Schema.Schema.Type<typeof VMInterfaceSchema>

export const VRFSchema = Schema.Struct({
  comments: Schema.optionalKey(Schema.String),
  created: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  enforce_unique: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Prevent duplicate prefixes/IP addresses within this VRF',
    }),
  ),
  export_targets: Schema.optionalKey(
    Schema.Array(NestedRouteTargetSchema).check(Schema.isUnique()),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  import_targets: Schema.optionalKey(
    Schema.Array(NestedRouteTargetSchema).check(Schema.isUnique()),
  ),
  ipaddress_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
  last_updated: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
  tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
  tenant: Schema.optionalKey(NestedTenantSchema),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
}).annotate({ identifier: 'VRF' })

export type VRF = Schema.Schema.Type<typeof VRFSchema>

export const VirtualChassisSchema = Schema.Struct({
  comments: Schema.optionalKey(Schema.String),
  created: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  domain: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 30, {
        expected: 'a string of at most 30 characters',
      }),
    ),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  last_updated: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ readOnly: true }),
  ),
  master: Schema.optionalKey(NestedDeviceSchema),
  member_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
  tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
}).annotate({ identifier: 'VirtualChassis' })

export type VirtualChassis = Schema.Schema.Type<typeof VirtualChassisSchema>

export const VirtualDeviceContextSchema = Schema.Struct({
  comments: Schema.optionalKey(Schema.String),
  created: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
  device: NestedDeviceSchema,
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  identifier: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(32767),
      ),
    ).annotate({ description: 'Numeric identifier unique to the parent device' }),
  ),
  interface_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
  last_updated: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
  primary_ip: Schema.optionalKey(NestedIPAddressSchema),
  primary_ip4: Schema.optionalKey(NestedIPAddressSchema),
  primary_ip6: Schema.optionalKey(NestedIPAddressSchema),
  status: Schema.Literals(['active', 'planned', 'offline']),
  tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
  tenant: Schema.optionalKey(NestedTenantSchema),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
}).annotate({ identifier: 'VirtualDeviceContext' })

export type VirtualDeviceContext = Schema.Schema.Type<typeof VirtualDeviceContextSchema>

export const VirtualMachineWithConfigContextSchema = Schema.Struct({
  cluster: Schema.optionalKey(NestedClusterSchema),
  comments: Schema.optionalKey(Schema.String),
  config_context: Schema.optionalKey(Schema.Struct({}).annotate({ readOnly: true })),
  created: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
  disk: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(2147483647),
      ),
    ),
  ),
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  last_updated: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ readOnly: true }),
  ),
  local_context_data: Schema.optionalKey(Schema.NullOr(Schema.Struct({}))),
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
  tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
  tenant: Schema.optionalKey(NestedTenantSchema),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
  vcpus: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isGreaterThanOrEqualTo(0.01))),
  ),
}).annotate({ identifier: 'VirtualMachineWithConfigContext' })

export type VirtualMachineWithConfigContext = Schema.Schema.Type<
  typeof VirtualMachineWithConfigContextSchema
>

export const WebhookSchema = Schema.Struct({
  additional_headers: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'User-supplied HTTP headers to be sent with the request in addition to the HTTP content type. Headers should be defined in the format <code>Name: Value</code>. Jinja2 template processing is supported with the same context as the request body (below).',
    }),
  ),
  body_template: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Jinja2 template for a custom request body. If blank, a JSON object representing the change will be included. Available context data includes: <code>event</code>, <code>model</code>, <code>timestamp</code>, <code>username</code>, <code>request_id</code>, and <code>data</code>.',
    }),
  ),
  ca_file_path: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 4096, {
          expected: 'a string of at most 4096 characters',
        }),
      ),
    ).annotate({
      description:
        'The specific CA certificate file to use for SSL verification. Leave blank to use the system defaults.',
    }),
  ),
  conditions: Schema.optionalKey(
    Schema.NullOr(Schema.Struct({})).annotate({
      description: 'A set of conditions which determine whether the webhook will be generated.',
    }),
  ),
  content_types: Schema.Array(Schema.String).check(Schema.isUnique()),
  created: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ readOnly: true }),
  ),
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  enabled: Schema.optionalKey(Schema.Boolean),
  http_content_type: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ).annotate({
      description:
        'The complete list of official content types is available <a href="https://www.iana.org/assignments/media-types/media-types.xhtml">here</a>.',
    }),
  ),
  http_method: Schema.optionalKey(Schema.Literals(['GET', 'POST', 'PUT', 'PATCH', 'DELETE'])),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  last_updated: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ readOnly: true }),
  ),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 150, {
      expected: 'a string of at most 150 characters',
    }),
  ),
  payload_url: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 500, {
      expected: 'a string of at most 500 characters',
    }),
  ).annotate({
    description:
      'This URL will be called using the HTTP method defined when the webhook is called. Jinja2 template processing is supported with the same context as the request body.',
  }),
  secret: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description:
        "When provided, the request will include a 'X-Hook-Signature' header containing a HMAC hex digest of the payload body using the secret as the key. The secret is not transmitted in the request.",
    }),
  ),
  ssl_verification: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Enable SSL certificate verification. Disable with caution!',
    }),
  ),
  type_create: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Call this webhook when a matching object is created.',
    }),
  ),
  type_delete: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Call this webhook when a matching object is deleted.',
    }),
  ),
  type_update: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Call this webhook when a matching object is updated.',
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
}).annotate({ identifier: 'Webhook' })

export type Webhook = Schema.Schema.Type<typeof WebhookSchema>

export const WirelessLANSchema = Schema.Struct({
  auth_cipher: Schema.optionalKey(
    Schema.Struct({
      label: Schema.Literals(['Auto', 'TKIP', 'AES']),
      value: Schema.Literals(['auto', 'tkip', 'aes']),
    }),
  ),
  auth_psk: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 64, {
        expected: 'a string of at most 64 characters',
      }),
    ),
  ),
  auth_type: Schema.optionalKey(
    Schema.Struct({
      label: Schema.Literals(['Open', 'WEP', 'WPA Personal (PSK)', 'WPA Enterprise']),
      value: Schema.Literals(['open', 'wep', 'wpa-personal', 'wpa-enterprise']),
    }),
  ),
  comments: Schema.optionalKey(Schema.String),
  created: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  group: Schema.optionalKey(NestedWirelessLANGroupSchema),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  last_updated: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ readOnly: true }),
  ),
  ssid: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 32, {
      expected: 'a string of at most 32 characters',
    }),
  ),
  status: Schema.optionalKey(
    Schema.Struct({
      label: Schema.Literals(['Active', 'Reserved', 'Disabled', 'Deprecated']),
      value: Schema.Literals(['active', 'reserved', 'disabled', 'deprecated']),
    }),
  ),
  tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
  tenant: Schema.optionalKey(NestedTenantSchema),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
  vlan: Schema.optionalKey(NestedVLANSchema),
}).annotate({ identifier: 'WirelessLAN' })

export type WirelessLAN = Schema.Schema.Type<typeof WirelessLANSchema>

export const WirelessLANGroupSchema = Schema.Struct({
  _depth: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  created: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  last_updated: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
  parent: Schema.optionalKey(NestedWirelessLANGroupSchema),
  slug: Schema.String.check(
    Schema.isPattern(/^[-a-zA-Z0-9_]+$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ),
  tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
  wirelesslan_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
}).annotate({ identifier: 'WirelessLANGroup' })

export type WirelessLANGroup = Schema.Schema.Type<typeof WirelessLANGroupSchema>

export const WirelessLinkSchema = Schema.Struct({
  auth_cipher: Schema.optionalKey(
    Schema.Struct({
      label: Schema.Literals(['Auto', 'TKIP', 'AES']),
      value: Schema.Literals(['auto', 'tkip', 'aes']),
    }),
  ),
  auth_psk: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 64, {
        expected: 'a string of at most 64 characters',
      }),
    ),
  ),
  auth_type: Schema.optionalKey(
    Schema.Struct({
      label: Schema.Literals(['Open', 'WEP', 'WPA Personal (PSK)', 'WPA Enterprise']),
      value: Schema.Literals(['open', 'wep', 'wpa-personal', 'wpa-enterprise']),
    }),
  ),
  comments: Schema.optionalKey(Schema.String),
  created: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  interface_a: NestedInterfaceSchema,
  interface_b: NestedInterfaceSchema,
  last_updated: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ readOnly: true }),
  ),
  ssid: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 32, {
        expected: 'a string of at most 32 characters',
      }),
    ),
  ),
  status: Schema.optionalKey(
    Schema.Struct({
      label: Schema.Literals(['Connected', 'Planned', 'Decommissioning']),
      value: Schema.Literals(['connected', 'planned', 'decommissioning']),
    }),
  ),
  tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
  tenant: Schema.optionalKey(NestedTenantSchema),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
}).annotate({ identifier: 'WirelessLink' })

export type WirelessLink = Schema.Schema.Type<typeof WirelessLinkSchema>

export const WritableASNSchema = Schema.Struct({
  asn: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(4294967295),
  ).annotate({ description: '32-bit autonomous system number' }),
  comments: Schema.optionalKey(Schema.String),
  created: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  last_updated: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ readOnly: true }),
  ),
  provider_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
  rir: Schema.Number.check(Schema.isInt()),
  site_count: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
  tenant: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
}).annotate({ identifier: 'WritableASN' })

export type WritableASN = Schema.Schema.Type<typeof WritableASNSchema>

export const WritableAggregateSchema = Schema.Struct({
  comments: Schema.optionalKey(Schema.String),
  created: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  family: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  last_updated: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ readOnly: true }),
  ),
  prefix: Schema.String,
  rir: Schema.Number.check(Schema.isInt()),
  tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
  tenant: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
}).annotate({ identifier: 'WritableAggregate' })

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
}).annotate({ identifier: 'WritableAvailableIP' })

export type WritableAvailableIP = Schema.Schema.Type<typeof WritableAvailableIPSchema>

export const WritableCableSchema = Schema.Struct({
  a_terminations: Schema.optionalKey(Schema.Array(GenericObjectSchema)),
  b_terminations: Schema.optionalKey(Schema.Array(GenericObjectSchema)),
  color: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[0-9a-f]{6}$/),
      Schema.makeFilter((input) => [...input].length <= 6, {
        expected: 'a string of at most 6 characters',
      }),
    ),
  ),
  comments: Schema.optionalKey(Schema.String),
  created: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  label: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ),
  ),
  last_updated: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ readOnly: true }),
  ),
  length: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  length_unit: Schema.optionalKey(Schema.Literals(['km', 'm', 'cm', 'mi', 'ft', 'in'])),
  status: Schema.optionalKey(Schema.Literals(['connected', 'planned', 'decommissioning'])),
  tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
  tenant: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  type: Schema.optionalKey(
    Schema.Literals([
      'cat3',
      'cat5',
      'cat5e',
      'cat6',
      'cat6a',
      'cat7',
      'cat7a',
      'cat8',
      'dac-active',
      'dac-passive',
      'mrj21-trunk',
      'coaxial',
      'mmf',
      'mmf-om1',
      'mmf-om2',
      'mmf-om3',
      'mmf-om4',
      'mmf-om5',
      'smf',
      'smf-os1',
      'smf-os2',
      'aoc',
      'power',
    ]),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
}).annotate({ identifier: 'WritableCable' })

export type WritableCable = Schema.Schema.Type<typeof WritableCableSchema>

export const WritableCircuitSchema = Schema.Struct({
  cid: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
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
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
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
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
  tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
  tenant: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  termination_a: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({ readOnly: true }),
  ),
  termination_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
  ),
  termination_z: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({ readOnly: true }),
  ),
  type: Schema.Number.check(Schema.isInt()),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
}).annotate({ identifier: 'WritableCircuit' })

export type WritableCircuit = Schema.Schema.Type<typeof WritableCircuitSchema>

export const WritableCircuitTerminationSchema = Schema.Struct({
  _occupied: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
  cable: Schema.optionalKey(NestedCableSchema),
  cable_end: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ readOnly: true }),
  ),
  circuit: Schema.Number.check(Schema.isInt()),
  created: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  last_updated: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ readOnly: true }),
  ),
  link_peers: Schema.optionalKey(
    Schema.Array(Schema.NullOr(Schema.String)).annotate({
      description: '\nReturn the appropriate serializer for the link termination model.\n',
      readOnly: true,
    }),
  ),
  link_peers_type: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  mark_connected: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Treat as if a cable is connected' }),
  ),
  port_speed: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(2147483647),
      ),
    ),
  ),
  pp_info: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ),
  ),
  provider_network: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  site: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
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
}).annotate({ identifier: 'WritableCircuitTermination' })

export type WritableCircuitTermination = Schema.Schema.Type<typeof WritableCircuitTerminationSchema>

export const WritableClusterSchema = Schema.Struct({
  comments: Schema.optionalKey(Schema.String),
  created: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  group: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  last_updated: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
  status: Schema.optionalKey(
    Schema.Literals(['planned', 'staging', 'active', 'decommissioning', 'offline']),
  ),
  tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
  tenant: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  type: Schema.Number.check(Schema.isInt()),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
  virtualmachine_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
}).annotate({ identifier: 'WritableCluster' })

export type WritableCluster = Schema.Schema.Type<typeof WritableClusterSchema>

export const WritableConfigContextSchema = Schema.Struct({
  cluster_groups: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt())).check(Schema.isUnique()),
  ),
  cluster_types: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt())).check(Schema.isUnique()),
  ),
  clusters: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt())).check(Schema.isUnique()),
  ),
  created: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ readOnly: true }),
  ),
  data: Schema.Struct({}),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ),
  ),
  device_types: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt())).check(Schema.isUnique()),
  ),
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  is_active: Schema.optionalKey(Schema.Boolean),
  last_updated: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ readOnly: true }),
  ),
  locations: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt())).check(Schema.isUnique()),
  ),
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
  site_groups: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt())).check(Schema.isUnique()),
  ),
  sites: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt())).check(Schema.isUnique()),
  ),
  tags: Schema.optionalKey(
    Schema.Array(Schema.String.check(Schema.isPattern(/^[-\w]+$/))).check(Schema.isUnique()),
  ),
  tenant_groups: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt())).check(Schema.isUnique()),
  ),
  tenants: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt())).check(Schema.isUnique()),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
  weight: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(32767),
    ),
  ),
}).annotate({ identifier: 'WritableConfigContext' })

export type WritableConfigContext = Schema.Schema.Type<typeof WritableConfigContextSchema>

export const WritableConsolePortSchema = Schema.Struct({
  _occupied: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
  cable: Schema.optionalKey(NestedCableSchema),
  cable_end: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ readOnly: true }),
  ),
  connected_endpoints: Schema.optionalKey(
    Schema.Array(Schema.NullOr(Schema.String)).annotate({
      description: '\nReturn the appropriate serializer for the type of connected object.\n',
      readOnly: true,
    }),
  ),
  connected_endpoints_reachable: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
  connected_endpoints_type: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  created: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
  device: Schema.Number.check(Schema.isInt()),
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  label: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 64, {
        expected: 'a string of at most 64 characters',
      }),
    ).annotate({ description: 'Physical label' }),
  ),
  last_updated: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ readOnly: true }),
  ),
  link_peers: Schema.optionalKey(
    Schema.Array(Schema.NullOr(Schema.String)).annotate({
      description: '\nReturn the appropriate serializer for the link termination model.\n',
      readOnly: true,
    }),
  ),
  link_peers_type: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  mark_connected: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Treat as if a cable is connected' }),
  ),
  module: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
  speed: Schema.optionalKey(
    Schema.NullOr(Schema.Literals([1200, 2400, 4800, 9600, 19200, 38400, 57600, 115200])).annotate({
      description: 'Port speed in bits per second',
    }),
  ),
  tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
  type: Schema.optionalKey(
    Schema.Literals([
      'de-9',
      'db-25',
      'rj-11',
      'rj-12',
      'rj-45',
      'mini-din-8',
      'usb-a',
      'usb-b',
      'usb-c',
      'usb-mini-a',
      'usb-mini-b',
      'usb-micro-a',
      'usb-micro-b',
      'usb-micro-ab',
      'other',
    ]).annotate({ description: 'Physical port type' }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
}).annotate({ identifier: 'WritableConsolePort' })

export type WritableConsolePort = Schema.Schema.Type<typeof WritableConsolePortSchema>

export const WritableConsolePortTemplateSchema = Schema.Struct({
  created: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ readOnly: true }),
  ),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ),
  ),
  device_type: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  label: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 64, {
        expected: 'a string of at most 64 characters',
      }),
    ).annotate({ description: 'Physical label' }),
  ),
  last_updated: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ readOnly: true }),
  ),
  module_type: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ).annotate({
    description:
      '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
  }),
  type: Schema.optionalKey(
    Schema.Literals([
      'de-9',
      'db-25',
      'rj-11',
      'rj-12',
      'rj-45',
      'mini-din-8',
      'usb-a',
      'usb-b',
      'usb-c',
      'usb-mini-a',
      'usb-mini-b',
      'usb-micro-a',
      'usb-micro-b',
      'usb-micro-ab',
      'other',
    ]),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
}).annotate({ identifier: 'WritableConsolePortTemplate' })

export type WritableConsolePortTemplate = Schema.Schema.Type<
  typeof WritableConsolePortTemplateSchema
>

export const WritableConsoleServerPortSchema = Schema.Struct({
  _occupied: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
  cable: Schema.optionalKey(NestedCableSchema),
  cable_end: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ readOnly: true }),
  ),
  connected_endpoints: Schema.optionalKey(
    Schema.Array(Schema.NullOr(Schema.String)).annotate({
      description: '\nReturn the appropriate serializer for the type of connected object.\n',
      readOnly: true,
    }),
  ),
  connected_endpoints_reachable: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
  connected_endpoints_type: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  created: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
  device: Schema.Number.check(Schema.isInt()),
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  label: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 64, {
        expected: 'a string of at most 64 characters',
      }),
    ).annotate({ description: 'Physical label' }),
  ),
  last_updated: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ readOnly: true }),
  ),
  link_peers: Schema.optionalKey(
    Schema.Array(Schema.NullOr(Schema.String)).annotate({
      description: '\nReturn the appropriate serializer for the link termination model.\n',
      readOnly: true,
    }),
  ),
  link_peers_type: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  mark_connected: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Treat as if a cable is connected' }),
  ),
  module: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
  speed: Schema.optionalKey(
    Schema.NullOr(Schema.Literals([1200, 2400, 4800, 9600, 19200, 38400, 57600, 115200])).annotate({
      description: 'Port speed in bits per second',
    }),
  ),
  tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
  type: Schema.optionalKey(
    Schema.Literals([
      'de-9',
      'db-25',
      'rj-11',
      'rj-12',
      'rj-45',
      'mini-din-8',
      'usb-a',
      'usb-b',
      'usb-c',
      'usb-mini-a',
      'usb-mini-b',
      'usb-micro-a',
      'usb-micro-b',
      'usb-micro-ab',
      'other',
    ]).annotate({ description: 'Physical port type' }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
}).annotate({ identifier: 'WritableConsoleServerPort' })

export type WritableConsoleServerPort = Schema.Schema.Type<typeof WritableConsoleServerPortSchema>

export const WritableConsoleServerPortTemplateSchema = Schema.Struct({
  created: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ readOnly: true }),
  ),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ),
  ),
  device_type: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  label: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 64, {
        expected: 'a string of at most 64 characters',
      }),
    ).annotate({ description: 'Physical label' }),
  ),
  last_updated: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ readOnly: true }),
  ),
  module_type: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ).annotate({
    description:
      '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
  }),
  type: Schema.optionalKey(
    Schema.Literals([
      'de-9',
      'db-25',
      'rj-11',
      'rj-12',
      'rj-45',
      'mini-din-8',
      'usb-a',
      'usb-b',
      'usb-c',
      'usb-mini-a',
      'usb-mini-b',
      'usb-micro-a',
      'usb-micro-b',
      'usb-micro-ab',
      'other',
    ]),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
}).annotate({ identifier: 'WritableConsoleServerPortTemplate' })

export type WritableConsoleServerPortTemplate = Schema.Schema.Type<
  typeof WritableConsoleServerPortTemplateSchema
>

export const WritableContactSchema = Schema.Struct({
  address: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ),
  ),
  comments: Schema.optionalKey(Schema.String),
  created: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  email: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
      Schema.makeFilter((input) => [...input].length <= 254, {
        expected: 'a string of at most 254 characters',
      }),
    ),
  ),
  group: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  last_updated: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ readOnly: true }),
  ),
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
  phone: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ),
  ),
  tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
  title: Schema.optionalKey(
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
}).annotate({ identifier: 'WritableContact' })

export type WritableContact = Schema.Schema.Type<typeof WritableContactSchema>

export const WritableContactAssignmentSchema = Schema.Struct({
  contact: Schema.Number.check(Schema.isInt()),
  content_type: Schema.String,
  created: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ readOnly: true }),
  ),
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  last_updated: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ readOnly: true }),
  ),
  object: Schema.optionalKey(Schema.Struct({}).annotate({ readOnly: true })),
  object_id: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(9223372036854776000),
  ),
  priority: Schema.optionalKey(Schema.Literals(['primary', 'secondary', 'tertiary', 'inactive'])),
  role: Schema.Number.check(Schema.isInt()),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
}).annotate({ identifier: 'WritableContactAssignment' })

export type WritableContactAssignment = Schema.Schema.Type<typeof WritableContactAssignmentSchema>

export const WritableContactGroupSchema = Schema.Struct({
  _depth: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  contact_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
  created: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  last_updated: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
  parent: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  slug: Schema.String.check(
    Schema.isPattern(/^[-a-zA-Z0-9_]+$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ),
  tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
}).annotate({ identifier: 'WritableContactGroup' })

export type WritableContactGroup = Schema.Schema.Type<typeof WritableContactGroupSchema>

export const WritableCreateAvailableVLANSchema = Schema.Struct({
  custom_fields: Schema.Struct({}).pipe(Schema.withDecodingDefault(Effect.succeed({}))),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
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
  role: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  site: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  status: Schema.optionalKey(Schema.Literals(['active', 'reserved', 'deprecated'])),
  tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
  tenant: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
}).annotate({ identifier: 'WritableCreateAvailableVLAN' })

export type WritableCreateAvailableVLAN = Schema.Schema.Type<
  typeof WritableCreateAvailableVLANSchema
>

export const WritableCustomFieldSchema = Schema.Struct({
  choices: Schema.optionalKey(
    Schema.NullOr(
      Schema.Array(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 100, {
            expected: 'a string of at most 100 characters',
          }),
        ),
      ),
    ).annotate({ description: 'Comma-separated list of available choices (for selection fields)' }),
  ),
  content_types: Schema.Array(Schema.String).check(Schema.isUnique()),
  created: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ readOnly: true }),
  ),
  data_type: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  default: Schema.optionalKey(
    Schema.NullOr(Schema.Struct({})).annotate({
      description:
        'Default value for the field (must be a JSON value). Encapsulate strings with double quotes (e.g. "Foo").',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ),
  ),
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  filter_logic: Schema.optionalKey(
    Schema.Literals(['disabled', 'loose', 'exact']).annotate({
      description: 'Loose matches any instance of a given string; exact matches the entire field.',
    }),
  ),
  group_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ).annotate({ description: 'Custom fields within the same group will be displayed together' }),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  label: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ).annotate({
      description:
        "Name of the field as displayed to users (if not provided, the field's name will be used)",
    }),
  ),
  last_updated: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ readOnly: true }),
  ),
  name: Schema.String.check(
    Schema.isPattern(/^[a-z0-9_]+$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ).annotate({ description: 'Internal field name' }),
  object_type: Schema.optionalKey(Schema.String),
  required: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If true, this field is required when creating new objects or editing an existing object.',
    }),
  ),
  search_weight: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(32767),
    ).annotate({
      description:
        'Weighting for search. Lower values are considered more important. Fields with a search weight of zero will be ignored.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals([
      'text',
      'longtext',
      'integer',
      'decimal',
      'boolean',
      'date',
      'url',
      'json',
      'select',
      'multiselect',
      'object',
      'multiobject',
    ]).annotate({ description: 'The type of data this custom field holds' }),
  ),
  ui_visibility: Schema.optionalKey(
    Schema.Literals(['read-write', 'read-only', 'hidden']).annotate({
      description: 'Specifies the visibility of custom field in the UI',
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
  validation_maximum: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(-2147483648),
        Schema.isLessThanOrEqualTo(2147483647),
      ),
    ).annotate({ description: 'Maximum allowed value (for numeric fields)' }),
  ),
  validation_minimum: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(-2147483648),
        Schema.isLessThanOrEqualTo(2147483647),
      ),
    ).annotate({ description: 'Minimum allowed value (for numeric fields)' }),
  ),
  validation_regex: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 500, {
        expected: 'a string of at most 500 characters',
      }),
    ).annotate({
      description:
        'Regular expression to enforce on text field values. Use ^ and $ to force matching of entire string. For example, <code>^[A-Z]{3}$</code> will limit values to exactly three uppercase letters.',
    }),
  ),
  weight: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(32767),
    ).annotate({ description: 'Fields with higher weights appear lower in a form.' }),
  ),
}).annotate({ identifier: 'WritableCustomField' })

export type WritableCustomField = Schema.Schema.Type<typeof WritableCustomFieldSchema>

export const WritableDeviceBaySchema = Schema.Struct({
  created: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
  device: Schema.Number.check(Schema.isInt()),
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  installed_device: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  label: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 64, {
        expected: 'a string of at most 64 characters',
      }),
    ).annotate({ description: 'Physical label' }),
  ),
  last_updated: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
  tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
}).annotate({ identifier: 'WritableDeviceBay' })

export type WritableDeviceBay = Schema.Schema.Type<typeof WritableDeviceBaySchema>

export const WritableDeviceBayTemplateSchema = Schema.Struct({
  created: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ readOnly: true }),
  ),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ),
  ),
  device_type: Schema.Number.check(Schema.isInt()),
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  label: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 64, {
        expected: 'a string of at most 64 characters',
      }),
    ).annotate({ description: 'Physical label' }),
  ),
  last_updated: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
  ).annotate({
    description:
      '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
  }),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
}).annotate({ identifier: 'WritableDeviceBayTemplate' })

export type WritableDeviceBayTemplate = Schema.Schema.Type<typeof WritableDeviceBayTemplateSchema>

export const WritableDeviceTypeSchema = Schema.Struct({
  airflow: Schema.optionalKey(
    Schema.Literals([
      'front-to-rear',
      'rear-to-front',
      'left-to-right',
      'right-to-left',
      'side-to-rear',
      'passive',
      'mixed',
    ]),
  ),
  comments: Schema.optionalKey(Schema.String),
  created: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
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
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ readOnly: true }),
  ),
  manufacturer: Schema.Number.check(Schema.isInt()),
  model: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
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
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ),
  subdevice_role: Schema.optionalKey(
    Schema.Literals(['parent', 'child']).annotate({
      description:
        'Parent devices house child devices in device bays. Leave blank if this device type is neither a parent nor a child.',
    }),
  ),
  tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
  u_height: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).pipe(
    Schema.withDecodingDefault(Effect.succeed(1)),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
  weight: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  weight_unit: Schema.optionalKey(Schema.Literals(['kg', 'g', 'lb', 'oz'])),
}).annotate({ identifier: 'WritableDeviceType' })

export type WritableDeviceType = Schema.Schema.Type<typeof WritableDeviceTypeSchema>

export const WritableDeviceWithConfigContextSchema = Schema.Struct({
  airflow: Schema.optionalKey(
    Schema.Literals([
      'front-to-rear',
      'rear-to-front',
      'left-to-right',
      'right-to-left',
      'side-to-rear',
      'passive',
      'mixed',
    ]),
  ),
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
  config_context: Schema.optionalKey(Schema.Struct({}).annotate({ readOnly: true })),
  created: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
  device_role: Schema.Number.check(Schema.isInt()),
  device_type: Schema.Number.check(Schema.isInt()),
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  face: Schema.optionalKey(Schema.Literals(['front', 'rear'])),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  last_updated: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ readOnly: true }),
  ),
  local_context_data: Schema.optionalKey(Schema.NullOr(Schema.Struct({}))),
  location: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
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
    Schema.NullOr(Schema.Number.check(Schema.isGreaterThanOrEqualTo(0.5))),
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
  tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
  tenant: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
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
}).annotate({ identifier: 'WritableDeviceWithConfigContext' })

export type WritableDeviceWithConfigContext = Schema.Schema.Type<
  typeof WritableDeviceWithConfigContextSchema
>

export const WritableFHRPGroupAssignmentSchema = Schema.Struct({
  created: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ readOnly: true }),
  ),
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  group: Schema.Number.check(Schema.isInt()),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  interface: Schema.optionalKey(Schema.Struct({}).annotate({ readOnly: true })),
  interface_id: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(9223372036854776000),
  ),
  interface_type: Schema.String,
  last_updated: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ readOnly: true }),
  ),
  priority: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(255),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
}).annotate({ identifier: 'WritableFHRPGroupAssignment' })

export type WritableFHRPGroupAssignment = Schema.Schema.Type<
  typeof WritableFHRPGroupAssignmentSchema
>

export const WritableFrontPortSchema = Schema.Struct({
  _occupied: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
  cable: Schema.optionalKey(NestedCableSchema),
  cable_end: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ readOnly: true }),
  ),
  color: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[0-9a-f]{6}$/),
      Schema.makeFilter((input) => [...input].length <= 6, {
        expected: 'a string of at most 6 characters',
      }),
    ),
  ),
  created: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
  device: Schema.Number.check(Schema.isInt()),
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  label: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 64, {
        expected: 'a string of at most 64 characters',
      }),
    ).annotate({ description: 'Physical label' }),
  ),
  last_updated: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ readOnly: true }),
  ),
  link_peers: Schema.optionalKey(
    Schema.Array(Schema.NullOr(Schema.String)).annotate({
      description: '\nReturn the appropriate serializer for the link termination model.\n',
      readOnly: true,
    }),
  ),
  link_peers_type: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  mark_connected: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Treat as if a cable is connected' }),
  ),
  module: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
  rear_port: Schema.Number.check(Schema.isInt()),
  rear_port_position: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(1024),
    ),
  ),
  tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
  type: Schema.Literals([
    '8p8c',
    '8p6c',
    '8p4c',
    '8p2c',
    '6p6c',
    '6p4c',
    '6p2c',
    '4p4c',
    '4p2c',
    'gg45',
    'tera-4p',
    'tera-2p',
    'tera-1p',
    '110-punch',
    'bnc',
    'f',
    'n',
    'mrj21',
    'fc',
    'lc',
    'lc-pc',
    'lc-upc',
    'lc-apc',
    'lsh',
    'lsh-pc',
    'lsh-upc',
    'lsh-apc',
    'mpo',
    'mtrj',
    'sc',
    'sc-pc',
    'sc-upc',
    'sc-apc',
    'st',
    'cs',
    'sn',
    'sma-905',
    'sma-906',
    'urm-p2',
    'urm-p4',
    'urm-p8',
    'splice',
    'other',
  ]),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
}).annotate({ identifier: 'WritableFrontPort' })

export type WritableFrontPort = Schema.Schema.Type<typeof WritableFrontPortSchema>

export const WritableFrontPortTemplateSchema = Schema.Struct({
  color: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[0-9a-f]{6}$/),
      Schema.makeFilter((input) => [...input].length <= 6, {
        expected: 'a string of at most 6 characters',
      }),
    ),
  ),
  created: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ readOnly: true }),
  ),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ),
  ),
  device_type: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  label: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 64, {
        expected: 'a string of at most 64 characters',
      }),
    ).annotate({ description: 'Physical label' }),
  ),
  last_updated: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ readOnly: true }),
  ),
  module_type: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ).annotate({
    description:
      '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
  }),
  rear_port: Schema.Number.check(Schema.isInt()),
  rear_port_position: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(1024),
    ),
  ),
  type: Schema.Literals([
    '8p8c',
    '8p6c',
    '8p4c',
    '8p2c',
    '6p6c',
    '6p4c',
    '6p2c',
    '4p4c',
    '4p2c',
    'gg45',
    'tera-4p',
    'tera-2p',
    'tera-1p',
    '110-punch',
    'bnc',
    'f',
    'n',
    'mrj21',
    'fc',
    'lc',
    'lc-pc',
    'lc-upc',
    'lc-apc',
    'lsh',
    'lsh-pc',
    'lsh-upc',
    'lsh-apc',
    'mpo',
    'mtrj',
    'sc',
    'sc-pc',
    'sc-upc',
    'sc-apc',
    'st',
    'cs',
    'sn',
    'sma-905',
    'sma-906',
    'urm-p2',
    'urm-p4',
    'urm-p8',
    'splice',
    'other',
  ]),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
}).annotate({ identifier: 'WritableFrontPortTemplate' })

export type WritableFrontPortTemplate = Schema.Schema.Type<typeof WritableFrontPortTemplateSchema>

export const WritableIPAddressSchema = Schema.Struct({
  address: Schema.String.annotate({ description: 'IPv4 or IPv6 address (with mask)' }),
  assigned_object: Schema.optionalKey(Schema.Struct({}).annotate({ readOnly: true })),
  assigned_object_id: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(9223372036854776000),
      ),
    ),
  ),
  assigned_object_type: Schema.optionalKey(Schema.NullOr(Schema.String)),
  comments: Schema.optionalKey(Schema.String),
  created: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  dns_name: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^([0-9A-Za-z_-]+|\*)(\.[0-9A-Za-z_-]+)*\.?$/),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: 'Hostname or FQDN (not case-sensitive)' }),
  ),
  family: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  last_updated: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ readOnly: true }),
  ),
  nat_inside: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'The IP for which this address is the "outside" IP',
    }),
  ),
  nat_outside: Schema.optionalKey(Schema.Array(NestedIPAddressSchema).annotate({ readOnly: true })),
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
    Schema.Literals(['active', 'reserved', 'deprecated', 'dhcp', 'slaac']).annotate({
      description: 'The operational status of this IP',
    }),
  ),
  tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
  tenant: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
  vrf: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
}).annotate({ identifier: 'WritableIPAddress' })

export type WritableIPAddress = Schema.Schema.Type<typeof WritableIPAddressSchema>

export const WritableIPRangeSchema = Schema.Struct({
  children: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  comments: Schema.optionalKey(Schema.String),
  created: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  end_address: Schema.String.annotate({ description: 'IPv4 or IPv6 address (with mask)' }),
  family: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  last_updated: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ readOnly: true }),
  ),
  role: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'The primary function of this range',
    }),
  ),
  size: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  start_address: Schema.String.annotate({ description: 'IPv4 or IPv6 address (with mask)' }),
  status: Schema.optionalKey(
    Schema.Literals(['active', 'reserved', 'deprecated']).annotate({
      description: 'Operational status of this range',
    }),
  ),
  tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
  tenant: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
  vrf: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
}).annotate({ identifier: 'WritableIPRange' })

export type WritableIPRange = Schema.Schema.Type<typeof WritableIPRangeSchema>

export const WritableInterfaceSchema = Schema.Struct({
  _occupied: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
  bridge: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  cable: Schema.optionalKey(NestedCableSchema),
  cable_end: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ readOnly: true }),
  ),
  connected_endpoints: Schema.optionalKey(
    Schema.Array(Schema.NullOr(Schema.String)).annotate({
      description: '\nReturn the appropriate serializer for the type of connected object.\n',
      readOnly: true,
    }),
  ),
  connected_endpoints_reachable: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
  connected_endpoints_type: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  count_fhrp_groups: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
  count_ipaddresses: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
  created: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
  device: Schema.Number.check(Schema.isInt()),
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  duplex: Schema.optionalKey(Schema.NullOr(Schema.Literals(['half', 'full', 'auto']))),
  enabled: Schema.optionalKey(Schema.Boolean),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  l2vpn_termination: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  label: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 64, {
        expected: 'a string of at most 64 characters',
      }),
    ).annotate({ description: 'Physical label' }),
  ),
  lag: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  last_updated: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ readOnly: true }),
  ),
  link_peers: Schema.optionalKey(
    Schema.Array(Schema.NullOr(Schema.String)).annotate({
      description: '\nReturn the appropriate serializer for the link termination model.\n',
      readOnly: true,
    }),
  ),
  link_peers_type: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  mac_address: Schema.optionalKey(Schema.NullOr(Schema.String)),
  mark_connected: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Treat as if a cable is connected' }),
  ),
  mgmt_only: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'This interface is used only for out-of-band management',
    }),
  ),
  mode: Schema.optionalKey(Schema.Literals(['access', 'tagged', 'tagged-all'])),
  module: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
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
  parent: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  poe_mode: Schema.optionalKey(Schema.Literals(['pd', 'pse'])),
  poe_type: Schema.optionalKey(
    Schema.Literals([
      'type1-ieee802.3af',
      'type2-ieee802.3at',
      'type2-ieee802.3az',
      'type3-ieee802.3bt',
      'type4-ieee802.3bt',
      'passive-24v-2pair',
      'passive-24v-4pair',
      'passive-48v-2pair',
      'passive-48v-4pair',
    ]),
  ),
  rf_channel: Schema.optionalKey(
    Schema.Literals([
      '2.4g-1-2412-22',
      '2.4g-2-2417-22',
      '2.4g-3-2422-22',
      '2.4g-4-2427-22',
      '2.4g-5-2432-22',
      '2.4g-6-2437-22',
      '2.4g-7-2442-22',
      '2.4g-8-2447-22',
      '2.4g-9-2452-22',
      '2.4g-10-2457-22',
      '2.4g-11-2462-22',
      '2.4g-12-2467-22',
      '2.4g-13-2472-22',
      '5g-32-5160-20',
      '5g-34-5170-40',
      '5g-36-5180-20',
      '5g-38-5190-40',
      '5g-40-5200-20',
      '5g-42-5210-80',
      '5g-44-5220-20',
      '5g-46-5230-40',
      '5g-48-5240-20',
      '5g-50-5250-160',
      '5g-52-5260-20',
      '5g-54-5270-40',
      '5g-56-5280-20',
      '5g-58-5290-80',
      '5g-60-5300-20',
      '5g-62-5310-40',
      '5g-64-5320-20',
      '5g-100-5500-20',
      '5g-102-5510-40',
      '5g-104-5520-20',
      '5g-106-5530-80',
      '5g-108-5540-20',
      '5g-110-5550-40',
      '5g-112-5560-20',
      '5g-114-5570-160',
      '5g-116-5580-20',
      '5g-118-5590-40',
      '5g-120-5600-20',
      '5g-122-5610-80',
      '5g-124-5620-20',
      '5g-126-5630-40',
      '5g-128-5640-20',
      '5g-132-5660-20',
      '5g-134-5670-40',
      '5g-136-5680-20',
      '5g-138-5690-80',
      '5g-140-5700-20',
      '5g-142-5710-40',
      '5g-144-5720-20',
      '5g-149-5745-20',
      '5g-151-5755-40',
      '5g-153-5765-20',
      '5g-155-5775-80',
      '5g-157-5785-20',
      '5g-159-5795-40',
      '5g-161-5805-20',
      '5g-163-5815-160',
      '5g-165-5825-20',
      '5g-167-5835-40',
      '5g-169-5845-20',
      '5g-171-5855-80',
      '5g-173-5865-20',
      '5g-175-5875-40',
      '5g-177-5885-20',
      '6g-1-5955-20',
      '6g-3-5965-40',
      '6g-5-5975-20',
      '6g-7-5985-80',
      '6g-9-5995-20',
      '6g-11-6005-40',
      '6g-13-6015-20',
      '6g-15-6025-160',
      '6g-17-6035-20',
      '6g-19-6045-40',
      '6g-21-6055-20',
      '6g-23-6065-80',
      '6g-25-6075-20',
      '6g-27-6085-40',
      '6g-29-6095-20',
      '6g-31-6105-320',
      '6g-33-6115-20',
      '6g-35-6125-40',
      '6g-37-6135-20',
      '6g-39-6145-80',
      '6g-41-6155-20',
      '6g-43-6165-40',
      '6g-45-6175-20',
      '6g-47-6185-160',
      '6g-49-6195-20',
      '6g-51-6205-40',
      '6g-53-6215-20',
      '6g-55-6225-80',
      '6g-57-6235-20',
      '6g-59-6245-40',
      '6g-61-6255-20',
      '6g-65-6275-20',
      '6g-67-6285-40',
      '6g-69-6295-20',
      '6g-71-6305-80',
      '6g-73-6315-20',
      '6g-75-6325-40',
      '6g-77-6335-20',
      '6g-79-6345-160',
      '6g-81-6355-20',
      '6g-83-6365-40',
      '6g-85-6375-20',
      '6g-87-6385-80',
      '6g-89-6395-20',
      '6g-91-6405-40',
      '6g-93-6415-20',
      '6g-95-6425-320',
      '6g-97-6435-20',
      '6g-99-6445-40',
      '6g-101-6455-20',
      '6g-103-6465-80',
      '6g-105-6475-20',
      '6g-107-6485-40',
      '6g-109-6495-20',
      '6g-111-6505-160',
      '6g-113-6515-20',
      '6g-115-6525-40',
      '6g-117-6535-20',
      '6g-119-6545-80',
      '6g-121-6555-20',
      '6g-123-6565-40',
      '6g-125-6575-20',
      '6g-129-6595-20',
      '6g-131-6605-40',
      '6g-133-6615-20',
      '6g-135-6625-80',
      '6g-137-6635-20',
      '6g-139-6645-40',
      '6g-141-6655-20',
      '6g-143-6665-160',
      '6g-145-6675-20',
      '6g-147-6685-40',
      '6g-149-6695-20',
      '6g-151-6705-80',
      '6g-153-6715-20',
      '6g-155-6725-40',
      '6g-157-6735-20',
      '6g-159-6745-320',
      '6g-161-6755-20',
      '6g-163-6765-40',
      '6g-165-6775-20',
      '6g-167-6785-80',
      '6g-169-6795-20',
      '6g-171-6805-40',
      '6g-173-6815-20',
      '6g-175-6825-160',
      '6g-177-6835-20',
      '6g-179-6845-40',
      '6g-181-6855-20',
      '6g-183-6865-80',
      '6g-185-6875-20',
      '6g-187-6885-40',
      '6g-189-6895-20',
      '6g-193-6915-20',
      '6g-195-6925-40',
      '6g-197-6935-20',
      '6g-199-6945-80',
      '6g-201-6955-20',
      '6g-203-6965-40',
      '6g-205-6975-20',
      '6g-207-6985-160',
      '6g-209-6995-20',
      '6g-211-7005-40',
      '6g-213-7015-20',
      '6g-215-7025-80',
      '6g-217-7035-20',
      '6g-219-7045-40',
      '6g-221-7055-20',
      '6g-225-7075-20',
      '6g-227-7085-40',
      '6g-229-7095-20',
      '6g-233-7115-20',
      '60g-1-58320-2160',
      '60g-2-60480-2160',
      '60g-3-62640-2160',
      '60g-4-64800-2160',
      '60g-5-66960-2160',
      '60g-6-69120-2160',
      '60g-9-59400-4320',
      '60g-10-61560-4320',
      '60g-11-63720-4320',
      '60g-12-65880-4320',
      '60g-13-68040-4320',
      '60g-17-60480-6480',
      '60g-18-62640-6480',
      '60g-19-64800-6480',
      '60g-20-66960-6480',
      '60g-25-61560-6480',
      '60g-26-63720-6480',
      '60g-27-65880-6480',
    ]),
  ),
  rf_channel_frequency: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  rf_channel_width: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  rf_role: Schema.optionalKey(Schema.Literals(['ap', 'station'])),
  speed: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(2147483647),
      ),
    ),
  ),
  tagged_vlans: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt())).check(Schema.isUnique()),
  ),
  tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
  tx_power: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(127),
      ),
    ),
  ),
  type: Schema.Literals([
    'virtual',
    'bridge',
    'lag',
    '100base-fx',
    '100base-lfx',
    '100base-tx',
    '100base-t1',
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
    '50gbase-x-sfp56',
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
    '800gbase-x-qsfpdd',
    '800gbase-x-osfp',
    '1000base-kx',
    '10gbase-kr',
    '10gbase-kx4',
    '25gbase-kr',
    '40gbase-kr4',
    '50gbase-kr',
    '100gbase-kp4',
    '100gbase-kr2',
    '100gbase-kr4',
    'ieee802.11a',
    'ieee802.11g',
    'ieee802.11n',
    'ieee802.11ac',
    'ieee802.11ad',
    'ieee802.11ax',
    'ieee802.11ay',
    'ieee802.15.1',
    'other-wireless',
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
    '64gfc-qsfpp',
    '128gfc-qsfp28',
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
    'xdsl',
    'docsis',
    'gpon',
    'xg-pon',
    'xgs-pon',
    'ng-pon2',
    'epon',
    '10g-epon',
    'cisco-stackwise',
    'cisco-stackwise-plus',
    'cisco-flexstack',
    'cisco-flexstack-plus',
    'cisco-stackwise-80',
    'cisco-stackwise-160',
    'cisco-stackwise-320',
    'cisco-stackwise-480',
    'cisco-stackwise-1t',
    'juniper-vcp',
    'extreme-summitstack',
    'extreme-summitstack-128',
    'extreme-summitstack-256',
    'extreme-summitstack-512',
    'other',
  ]),
  untagged_vlan: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
  vdcs: Schema.Array(Schema.Number.check(Schema.isInt())).check(Schema.isUnique()),
  vrf: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  wireless_lans: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt())).check(Schema.isUnique()),
  ),
  wireless_link: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  wwn: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: '64-bit World Wide Name' }),
  ),
}).annotate({ identifier: 'WritableInterface' })

export type WritableInterface = Schema.Schema.Type<typeof WritableInterfaceSchema>

export const WritableInterfaceTemplateSchema = Schema.Struct({
  created: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ readOnly: true }),
  ),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ),
  ),
  device_type: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  label: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 64, {
        expected: 'a string of at most 64 characters',
      }),
    ).annotate({ description: 'Physical label' }),
  ),
  last_updated: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ readOnly: true }),
  ),
  mgmt_only: Schema.optionalKey(Schema.Boolean),
  module_type: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ).annotate({
    description:
      '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
  }),
  poe_mode: Schema.optionalKey(Schema.Literals(['pd', 'pse'])),
  poe_type: Schema.optionalKey(
    Schema.Literals([
      'type1-ieee802.3af',
      'type2-ieee802.3at',
      'type2-ieee802.3az',
      'type3-ieee802.3bt',
      'type4-ieee802.3bt',
      'passive-24v-2pair',
      'passive-24v-4pair',
      'passive-48v-2pair',
      'passive-48v-4pair',
    ]),
  ),
  type: Schema.Literals([
    'virtual',
    'bridge',
    'lag',
    '100base-fx',
    '100base-lfx',
    '100base-tx',
    '100base-t1',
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
    '50gbase-x-sfp56',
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
    '800gbase-x-qsfpdd',
    '800gbase-x-osfp',
    '1000base-kx',
    '10gbase-kr',
    '10gbase-kx4',
    '25gbase-kr',
    '40gbase-kr4',
    '50gbase-kr',
    '100gbase-kp4',
    '100gbase-kr2',
    '100gbase-kr4',
    'ieee802.11a',
    'ieee802.11g',
    'ieee802.11n',
    'ieee802.11ac',
    'ieee802.11ad',
    'ieee802.11ax',
    'ieee802.11ay',
    'ieee802.15.1',
    'other-wireless',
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
    '64gfc-qsfpp',
    '128gfc-qsfp28',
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
    'xdsl',
    'docsis',
    'gpon',
    'xg-pon',
    'xgs-pon',
    'ng-pon2',
    'epon',
    '10g-epon',
    'cisco-stackwise',
    'cisco-stackwise-plus',
    'cisco-flexstack',
    'cisco-flexstack-plus',
    'cisco-stackwise-80',
    'cisco-stackwise-160',
    'cisco-stackwise-320',
    'cisco-stackwise-480',
    'cisco-stackwise-1t',
    'juniper-vcp',
    'extreme-summitstack',
    'extreme-summitstack-128',
    'extreme-summitstack-256',
    'extreme-summitstack-512',
    'other',
  ]),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
}).annotate({ identifier: 'WritableInterfaceTemplate' })

export type WritableInterfaceTemplate = Schema.Schema.Type<typeof WritableInterfaceTemplateSchema>

export const WritableInventoryItemSchema = Schema.Struct({
  _depth: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  asset_tag: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    ).annotate({ description: 'A unique tag used to identify this item' }),
  ),
  component: Schema.optionalKey(Schema.Struct({}).annotate({ readOnly: true })),
  component_id: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(9223372036854776000),
      ),
    ),
  ),
  component_type: Schema.optionalKey(Schema.NullOr(Schema.String)),
  created: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
  device: Schema.Number.check(Schema.isInt()),
  discovered: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'This item was automatically discovered' }),
  ),
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  label: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 64, {
        expected: 'a string of at most 64 characters',
      }),
    ).annotate({ description: 'Physical label' }),
  ),
  last_updated: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ readOnly: true }),
  ),
  manufacturer: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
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
  role: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  serial: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ),
  ),
  tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
}).annotate({ identifier: 'WritableInventoryItem' })

export type WritableInventoryItem = Schema.Schema.Type<typeof WritableInventoryItemSchema>

export const WritableInventoryItemTemplateSchema = Schema.Struct({
  _depth: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  component: Schema.optionalKey(Schema.Struct({}).annotate({ readOnly: true })),
  component_id: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(9223372036854776000),
      ),
    ),
  ),
  component_type: Schema.optionalKey(Schema.NullOr(Schema.String)),
  created: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ readOnly: true }),
  ),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ),
  ),
  device_type: Schema.Number.check(Schema.isInt()),
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  label: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 64, {
        expected: 'a string of at most 64 characters',
      }),
    ).annotate({ description: 'Physical label' }),
  ),
  last_updated: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ readOnly: true }),
  ),
  manufacturer: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ).annotate({
    description:
      '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
  }),
  parent: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  part_id: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ).annotate({ description: 'Manufacturer-assigned part identifier' }),
  ),
  role: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
}).annotate({ identifier: 'WritableInventoryItemTemplate' })

export type WritableInventoryItemTemplate = Schema.Schema.Type<
  typeof WritableInventoryItemTemplateSchema
>

export const WritableJournalEntrySchema = Schema.Struct({
  assigned_object: Schema.optionalKey(Schema.Struct({}).annotate({ readOnly: true })),
  assigned_object_id: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(9223372036854776000),
  ),
  assigned_object_type: Schema.String,
  comments: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  created: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ readOnly: true }),
  ),
  created_by: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  custom_fields: Schema.Struct({}).pipe(Schema.withDecodingDefault(Effect.succeed({}))),
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  kind: Schema.optionalKey(Schema.Literals(['info', 'success', 'warning', 'danger'])),
  last_updated: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ readOnly: true }),
  ),
  tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
}).annotate({ identifier: 'WritableJournalEntry' })

export type WritableJournalEntry = Schema.Schema.Type<typeof WritableJournalEntrySchema>

export const WritableL2VPNSchema = Schema.Struct({
  comments: Schema.optionalKey(Schema.String),
  created: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  export_targets: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt())).check(Schema.isUnique()),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  identifier: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(-9223372036854776000),
        Schema.isLessThanOrEqualTo(9223372036854776000),
      ),
    ),
  ),
  import_targets: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt())).check(Schema.isUnique()),
  ),
  last_updated: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
  slug: Schema.String.check(
    Schema.isPattern(/^[-a-zA-Z0-9_]+$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ),
  tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
  tenant: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  type: Schema.Literals([
    'vpws',
    'vpls',
    'vxlan',
    'vxlan-evpn',
    'mpls-evpn',
    'pbb-evpn',
    'epl',
    'evpl',
    'ep-lan',
    'evp-lan',
    'ep-tree',
    'evp-tree',
  ]),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
}).annotate({ identifier: 'WritableL2VPN' })

export type WritableL2VPN = Schema.Schema.Type<typeof WritableL2VPNSchema>

export const WritableL2VPNTerminationSchema = Schema.Struct({
  assigned_object: Schema.optionalKey(Schema.Struct({}).annotate({ readOnly: true })),
  assigned_object_id: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(9223372036854776000),
  ),
  assigned_object_type: Schema.String,
  created: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ readOnly: true }),
  ),
  custom_fields: Schema.Struct({}).pipe(Schema.withDecodingDefault(Effect.succeed({}))),
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  l2vpn: Schema.Number.check(Schema.isInt()),
  last_updated: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ readOnly: true }),
  ),
  tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
}).annotate({ identifier: 'WritableL2VPNTermination' })

export type WritableL2VPNTermination = Schema.Schema.Type<typeof WritableL2VPNTerminationSchema>

export const WritableLocationSchema = Schema.Struct({
  _depth: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  created: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  last_updated: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
  parent: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  rack_count: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  site: Schema.Number.check(Schema.isInt()),
  slug: Schema.String.check(
    Schema.isPattern(/^[-a-zA-Z0-9_]+$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['planned', 'staging', 'active', 'decommissioning', 'retired']),
  ),
  tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
  tenant: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
}).annotate({ identifier: 'WritableLocation' })

export type WritableLocation = Schema.Schema.Type<typeof WritableLocationSchema>

export const WritableModuleSchema = Schema.Struct({
  asset_tag: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    ).annotate({ description: 'A unique tag used to identify this device' }),
  ),
  comments: Schema.optionalKey(Schema.String),
  created: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
  device: Schema.Number.check(Schema.isInt()),
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  last_updated: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ readOnly: true }),
  ),
  module_bay: Schema.Number.check(Schema.isInt()),
  module_type: Schema.Number.check(Schema.isInt()),
  serial: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['offline', 'active', 'planned', 'staged', 'failed', 'decommissioning']),
  ),
  tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
}).annotate({ identifier: 'WritableModule' })

export type WritableModule = Schema.Schema.Type<typeof WritableModuleSchema>

export const WritableModuleBaySchema = Schema.Struct({
  created: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
  device: Schema.Number.check(Schema.isInt()),
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  installed_module: Schema.Number.check(Schema.isInt()),
  label: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 64, {
        expected: 'a string of at most 64 characters',
      }),
    ).annotate({ description: 'Physical label' }),
  ),
  last_updated: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
  position: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 30, {
        expected: 'a string of at most 30 characters',
      }),
    ).annotate({ description: 'Identifier to reference when renaming installed components' }),
  ),
  tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
}).annotate({ identifier: 'WritableModuleBay' })

export type WritableModuleBay = Schema.Schema.Type<typeof WritableModuleBaySchema>

export const WritableModuleBayTemplateSchema = Schema.Struct({
  created: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ readOnly: true }),
  ),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ),
  ),
  device_type: Schema.Number.check(Schema.isInt()),
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  label: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 64, {
        expected: 'a string of at most 64 characters',
      }),
    ).annotate({ description: 'Physical label' }),
  ),
  last_updated: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
  ).annotate({
    description:
      '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
  }),
  position: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 30, {
        expected: 'a string of at most 30 characters',
      }),
    ).annotate({ description: 'Identifier to reference when renaming installed components' }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
}).annotate({ identifier: 'WritableModuleBayTemplate' })

export type WritableModuleBayTemplate = Schema.Schema.Type<typeof WritableModuleBayTemplateSchema>

export const WritableModuleTypeSchema = Schema.Struct({
  comments: Schema.optionalKey(Schema.String),
  created: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  last_updated: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ readOnly: true }),
  ),
  manufacturer: Schema.Number.check(Schema.isInt()),
  model: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ),
  part_number: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ).annotate({ description: 'Discrete part number (optional)' }),
  ),
  tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
  weight: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  weight_unit: Schema.optionalKey(Schema.Literals(['kg', 'g', 'lb', 'oz'])),
}).annotate({ identifier: 'WritableModuleType' })

export type WritableModuleType = Schema.Schema.Type<typeof WritableModuleTypeSchema>

export const WritableObjectPermissionSchema = Schema.Struct({
  actions: Schema.Array(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 30, {
        expected: 'a string of at most 30 characters',
      }),
    ),
  ).annotate({ description: 'The list of actions granted by this permission' }),
  constraints: Schema.optionalKey(
    Schema.NullOr(Schema.Struct({})).annotate({
      description: 'Queryset filter matching the applicable objects of the selected type(s)',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ),
  ),
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  enabled: Schema.optionalKey(Schema.Boolean),
  groups: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt())).check(Schema.isUnique()),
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
  object_types: Schema.Array(Schema.String).check(Schema.isUnique()),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
  users: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt())).check(Schema.isUnique()),
  ),
}).annotate({ identifier: 'WritableObjectPermission' })

export type WritableObjectPermission = Schema.Schema.Type<typeof WritableObjectPermissionSchema>

export const WritablePlatformSchema = Schema.Struct({
  created: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  last_updated: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ readOnly: true }),
  ),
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
    Schema.NullOr(Schema.Struct({})).annotate({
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
  tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
  virtualmachine_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
}).annotate({ identifier: 'WritablePlatform' })

export type WritablePlatform = Schema.Schema.Type<typeof WritablePlatformSchema>

export const WritablePowerFeedSchema = Schema.Struct({
  _occupied: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
  amperage: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(32767),
    ),
  ),
  cable: Schema.optionalKey(NestedCableSchema),
  cable_end: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ readOnly: true }),
  ),
  comments: Schema.optionalKey(Schema.String),
  connected_endpoints: Schema.optionalKey(
    Schema.Array(Schema.NullOr(Schema.String)).annotate({
      description: '\nReturn the appropriate serializer for the type of connected object.\n',
      readOnly: true,
    }),
  ),
  connected_endpoints_reachable: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
  connected_endpoints_type: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  created: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  last_updated: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ readOnly: true }),
  ),
  link_peers: Schema.optionalKey(
    Schema.Array(Schema.NullOr(Schema.String)).annotate({
      description: '\nReturn the appropriate serializer for the link termination model.\n',
      readOnly: true,
    }),
  ),
  link_peers_type: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  mark_connected: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Treat as if a cable is connected' }),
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
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ),
  phase: Schema.optionalKey(Schema.Literals(['single-phase', 'three-phase'])),
  power_panel: Schema.Number.check(Schema.isInt()),
  rack: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  status: Schema.optionalKey(Schema.Literals(['offline', 'active', 'planned', 'failed'])),
  supply: Schema.optionalKey(Schema.Literals(['ac', 'dc'])),
  tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
  type: Schema.optionalKey(Schema.Literals(['primary', 'redundant'])),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
  voltage: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(-32768),
      Schema.isLessThanOrEqualTo(32767),
    ),
  ),
}).annotate({ identifier: 'WritablePowerFeed' })

export type WritablePowerFeed = Schema.Schema.Type<typeof WritablePowerFeedSchema>

export const WritablePowerOutletSchema = Schema.Struct({
  _occupied: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
  cable: Schema.optionalKey(NestedCableSchema),
  cable_end: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ readOnly: true }),
  ),
  connected_endpoints: Schema.optionalKey(
    Schema.Array(Schema.NullOr(Schema.String)).annotate({
      description: '\nReturn the appropriate serializer for the type of connected object.\n',
      readOnly: true,
    }),
  ),
  connected_endpoints_reachable: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
  connected_endpoints_type: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  created: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
  device: Schema.Number.check(Schema.isInt()),
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  feed_leg: Schema.optionalKey(
    Schema.Literals(['A', 'B', 'C']).annotate({ description: 'Phase (for three-phase feeds)' }),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  label: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 64, {
        expected: 'a string of at most 64 characters',
      }),
    ).annotate({ description: 'Physical label' }),
  ),
  last_updated: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ readOnly: true }),
  ),
  link_peers: Schema.optionalKey(
    Schema.Array(Schema.NullOr(Schema.String)).annotate({
      description: '\nReturn the appropriate serializer for the link termination model.\n',
      readOnly: true,
    }),
  ),
  link_peers_type: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  mark_connected: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Treat as if a cable is connected' }),
  ),
  module: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
  power_port: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
  type: Schema.optionalKey(
    Schema.Literals([
      'iec-60320-c5',
      'iec-60320-c7',
      'iec-60320-c13',
      'iec-60320-c15',
      'iec-60320-c19',
      'iec-60320-c21',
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
      'nema-15-15r',
      'nema-15-20r',
      'nema-15-30r',
      'nema-15-50r',
      'nema-15-60r',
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
      'nema-l15-20r',
      'nema-l15-30r',
      'nema-l15-50r',
      'nema-l15-60r',
      'nema-l21-20r',
      'nema-l21-30r',
      'nema-l22-30r',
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
      'ita-multistandard',
      'usb-a',
      'usb-micro-b',
      'usb-c',
      'dc-terminal',
      'hdot-cx',
      'saf-d-grid',
      'neutrik-powercon-20a',
      'neutrik-powercon-32a',
      'neutrik-powercon-true1',
      'neutrik-powercon-true1-top',
      'ubiquiti-smartpower',
      'hardwired',
      'other',
    ]).annotate({ description: 'Physical port type' }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
}).annotate({ identifier: 'WritablePowerOutlet' })

export type WritablePowerOutlet = Schema.Schema.Type<typeof WritablePowerOutletSchema>

export const WritablePowerOutletTemplateSchema = Schema.Struct({
  created: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ readOnly: true }),
  ),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ),
  ),
  device_type: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  feed_leg: Schema.optionalKey(
    Schema.Literals(['A', 'B', 'C']).annotate({ description: 'Phase (for three-phase feeds)' }),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  label: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 64, {
        expected: 'a string of at most 64 characters',
      }),
    ).annotate({ description: 'Physical label' }),
  ),
  last_updated: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ readOnly: true }),
  ),
  module_type: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ).annotate({
    description:
      '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
  }),
  power_port: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  type: Schema.optionalKey(
    Schema.Literals([
      'iec-60320-c5',
      'iec-60320-c7',
      'iec-60320-c13',
      'iec-60320-c15',
      'iec-60320-c19',
      'iec-60320-c21',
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
      'nema-15-15r',
      'nema-15-20r',
      'nema-15-30r',
      'nema-15-50r',
      'nema-15-60r',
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
      'nema-l15-20r',
      'nema-l15-30r',
      'nema-l15-50r',
      'nema-l15-60r',
      'nema-l21-20r',
      'nema-l21-30r',
      'nema-l22-30r',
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
      'ita-multistandard',
      'usb-a',
      'usb-micro-b',
      'usb-c',
      'dc-terminal',
      'hdot-cx',
      'saf-d-grid',
      'neutrik-powercon-20a',
      'neutrik-powercon-32a',
      'neutrik-powercon-true1',
      'neutrik-powercon-true1-top',
      'ubiquiti-smartpower',
      'hardwired',
      'other',
    ]),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
}).annotate({ identifier: 'WritablePowerOutletTemplate' })

export type WritablePowerOutletTemplate = Schema.Schema.Type<
  typeof WritablePowerOutletTemplateSchema
>

export const WritablePowerPanelSchema = Schema.Struct({
  comments: Schema.optionalKey(Schema.String),
  created: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  last_updated: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ readOnly: true }),
  ),
  location: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ),
  powerfeed_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
  site: Schema.Number.check(Schema.isInt()),
  tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
}).annotate({ identifier: 'WritablePowerPanel' })

export type WritablePowerPanel = Schema.Schema.Type<typeof WritablePowerPanelSchema>

export const WritablePowerPortSchema = Schema.Struct({
  _occupied: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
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
  cable_end: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ readOnly: true }),
  ),
  connected_endpoints: Schema.optionalKey(
    Schema.Array(Schema.NullOr(Schema.String)).annotate({
      description: '\nReturn the appropriate serializer for the type of connected object.\n',
      readOnly: true,
    }),
  ),
  connected_endpoints_reachable: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
  connected_endpoints_type: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  created: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
  device: Schema.Number.check(Schema.isInt()),
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  label: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 64, {
        expected: 'a string of at most 64 characters',
      }),
    ).annotate({ description: 'Physical label' }),
  ),
  last_updated: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ readOnly: true }),
  ),
  link_peers: Schema.optionalKey(
    Schema.Array(Schema.NullOr(Schema.String)).annotate({
      description: '\nReturn the appropriate serializer for the link termination model.\n',
      readOnly: true,
    }),
  ),
  link_peers_type: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  mark_connected: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Treat as if a cable is connected' }),
  ),
  maximum_draw: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(32767),
      ),
    ).annotate({ description: 'Maximum power draw (watts)' }),
  ),
  module: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
  tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
  type: Schema.optionalKey(
    Schema.Literals([
      'iec-60320-c6',
      'iec-60320-c8',
      'iec-60320-c14',
      'iec-60320-c16',
      'iec-60320-c20',
      'iec-60320-c22',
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
      'nema-15-15p',
      'nema-15-20p',
      'nema-15-30p',
      'nema-15-50p',
      'nema-15-60p',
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
      'nema-l15-20p',
      'nema-l15-30p',
      'nema-l15-50p',
      'nema-l15-60p',
      'nema-l21-20p',
      'nema-l21-30p',
      'nema-l22-30p',
      'cs6361c',
      'cs6365c',
      'cs8165c',
      'cs8265c',
      'cs8365c',
      'cs8465c',
      'ita-c',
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
      'usb-a',
      'usb-b',
      'usb-c',
      'usb-mini-a',
      'usb-mini-b',
      'usb-micro-a',
      'usb-micro-b',
      'usb-micro-ab',
      'usb-3-b',
      'usb-3-micro-b',
      'dc-terminal',
      'saf-d-grid',
      'neutrik-powercon-20',
      'neutrik-powercon-32',
      'neutrik-powercon-true1',
      'neutrik-powercon-true1-top',
      'ubiquiti-smartpower',
      'hardwired',
      'other',
    ]).annotate({ description: 'Physical port type' }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
}).annotate({ identifier: 'WritablePowerPort' })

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
  created: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ readOnly: true }),
  ),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ),
  ),
  device_type: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  label: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 64, {
        expected: 'a string of at most 64 characters',
      }),
    ).annotate({ description: 'Physical label' }),
  ),
  last_updated: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ readOnly: true }),
  ),
  maximum_draw: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(32767),
      ),
    ).annotate({ description: 'Maximum power draw (watts)' }),
  ),
  module_type: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ).annotate({
    description:
      '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
  }),
  type: Schema.optionalKey(
    Schema.Literals([
      'iec-60320-c6',
      'iec-60320-c8',
      'iec-60320-c14',
      'iec-60320-c16',
      'iec-60320-c20',
      'iec-60320-c22',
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
      'nema-15-15p',
      'nema-15-20p',
      'nema-15-30p',
      'nema-15-50p',
      'nema-15-60p',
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
      'nema-l15-20p',
      'nema-l15-30p',
      'nema-l15-50p',
      'nema-l15-60p',
      'nema-l21-20p',
      'nema-l21-30p',
      'nema-l22-30p',
      'cs6361c',
      'cs6365c',
      'cs8165c',
      'cs8265c',
      'cs8365c',
      'cs8465c',
      'ita-c',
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
      'usb-a',
      'usb-b',
      'usb-c',
      'usb-mini-a',
      'usb-mini-b',
      'usb-micro-a',
      'usb-micro-b',
      'usb-micro-ab',
      'usb-3-b',
      'usb-3-micro-b',
      'dc-terminal',
      'saf-d-grid',
      'neutrik-powercon-20',
      'neutrik-powercon-32',
      'neutrik-powercon-true1',
      'neutrik-powercon-true1-top',
      'ubiquiti-smartpower',
      'hardwired',
      'other',
    ]),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
}).annotate({ identifier: 'WritablePowerPortTemplate' })

export type WritablePowerPortTemplate = Schema.Schema.Type<typeof WritablePowerPortTemplateSchema>

export const WritablePrefixSchema = Schema.Struct({
  _depth: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  children: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  comments: Schema.optionalKey(Schema.String),
  created: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  family: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  is_pool: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'All IP addresses within this prefix are considered usable',
    }),
  ),
  last_updated: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ readOnly: true }),
  ),
  mark_utilized: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Treat as 100% utilized' }),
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
  tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
  tenant: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
  vlan: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  vrf: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
}).annotate({ identifier: 'WritablePrefix' })

export type WritablePrefix = Schema.Schema.Type<typeof WritablePrefixSchema>

export const WritableProviderSchema = Schema.Struct({
  account: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 30, {
        expected: 'a string of at most 30 characters',
      }),
    ),
  ),
  asns: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt())).check(Schema.isUnique()),
  ),
  circuit_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
  comments: Schema.optionalKey(Schema.String),
  created: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  last_updated: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
  slug: Schema.String.check(
    Schema.isPattern(/^[-a-zA-Z0-9_]+$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ),
  tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
}).annotate({ identifier: 'WritableProvider' })

export type WritableProvider = Schema.Schema.Type<typeof WritableProviderSchema>

export const WritableProviderNetworkSchema = Schema.Struct({
  comments: Schema.optionalKey(Schema.String),
  created: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  last_updated: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
  provider: Schema.Number.check(Schema.isInt()),
  service_id: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ),
  ),
  tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
}).annotate({ identifier: 'WritableProviderNetwork' })

export type WritableProviderNetwork = Schema.Schema.Type<typeof WritableProviderNetworkSchema>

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
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ readOnly: true }),
  ),
  custom_fields: Schema.Struct({}).pipe(Schema.withDecodingDefault(Effect.succeed({}))),
  desc_units: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Units are numbered top-to-bottom' }),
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
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  facility_id: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    ),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  last_updated: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ readOnly: true }),
  ),
  location: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  max_weight: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(2147483647),
      ),
    ).annotate({ description: 'Maximum load capacity for the rack' }),
  ),
  mounting_depth: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(32767),
      ),
    ).annotate({
      description:
        'Maximum depth of a mounted device, in millimeters. For four-post racks, this is the distance between the front and rear rails.',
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
  tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
  tenant: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  type: Schema.optionalKey(
    Schema.Literals([
      '2-post-frame',
      '4-post-frame',
      '4-post-cabinet',
      'wall-frame',
      'wall-frame-vertical',
      'wall-cabinet',
      'wall-cabinet-vertical',
    ]),
  ),
  u_height: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(100),
    ).annotate({ description: 'Height in rack units' }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
  weight: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  weight_unit: Schema.optionalKey(Schema.Literals(['kg', 'g', 'lb', 'oz'])),
  width: Schema.optionalKey(
    Schema.Literals([10, 19, 21, 23]).annotate({ description: 'Rail-to-rail width' }),
  ),
}).annotate({ identifier: 'WritableRack' })

export type WritableRack = Schema.Schema.Type<typeof WritableRackSchema>

export const WritableRackReservationSchema = Schema.Struct({
  comments: Schema.optionalKey(Schema.String),
  created: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ readOnly: true }),
  ),
  custom_fields: Schema.Struct({}).pipe(Schema.withDecodingDefault(Effect.succeed({}))),
  description: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ),
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  last_updated: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ readOnly: true }),
  ),
  rack: Schema.Number.check(Schema.isInt()),
  tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
  tenant: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  units: Schema.Array(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(32767),
    ),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
  user: Schema.Number.check(Schema.isInt()),
}).annotate({ identifier: 'WritableRackReservation' })

export type WritableRackReservation = Schema.Schema.Type<typeof WritableRackReservationSchema>

export const WritableRearPortSchema = Schema.Struct({
  _occupied: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
  cable: Schema.optionalKey(NestedCableSchema),
  cable_end: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ readOnly: true }),
  ),
  color: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[0-9a-f]{6}$/),
      Schema.makeFilter((input) => [...input].length <= 6, {
        expected: 'a string of at most 6 characters',
      }),
    ),
  ),
  created: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
  device: Schema.Number.check(Schema.isInt()),
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  label: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 64, {
        expected: 'a string of at most 64 characters',
      }),
    ).annotate({ description: 'Physical label' }),
  ),
  last_updated: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ readOnly: true }),
  ),
  link_peers: Schema.optionalKey(
    Schema.Array(Schema.NullOr(Schema.String)).annotate({
      description: '\nReturn the appropriate serializer for the link termination model.\n',
      readOnly: true,
    }),
  ),
  link_peers_type: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  mark_connected: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Treat as if a cable is connected' }),
  ),
  module: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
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
      Schema.isLessThanOrEqualTo(1024),
    ),
  ),
  tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
  type: Schema.Literals([
    '8p8c',
    '8p6c',
    '8p4c',
    '8p2c',
    '6p6c',
    '6p4c',
    '6p2c',
    '4p4c',
    '4p2c',
    'gg45',
    'tera-4p',
    'tera-2p',
    'tera-1p',
    '110-punch',
    'bnc',
    'f',
    'n',
    'mrj21',
    'fc',
    'lc',
    'lc-pc',
    'lc-upc',
    'lc-apc',
    'lsh',
    'lsh-pc',
    'lsh-upc',
    'lsh-apc',
    'mpo',
    'mtrj',
    'sc',
    'sc-pc',
    'sc-upc',
    'sc-apc',
    'st',
    'cs',
    'sn',
    'sma-905',
    'sma-906',
    'urm-p2',
    'urm-p4',
    'urm-p8',
    'splice',
    'other',
  ]),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
}).annotate({ identifier: 'WritableRearPort' })

export type WritableRearPort = Schema.Schema.Type<typeof WritableRearPortSchema>

export const WritableRearPortTemplateSchema = Schema.Struct({
  color: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[0-9a-f]{6}$/),
      Schema.makeFilter((input) => [...input].length <= 6, {
        expected: 'a string of at most 6 characters',
      }),
    ),
  ),
  created: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ readOnly: true }),
  ),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ),
  ),
  device_type: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  label: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 64, {
        expected: 'a string of at most 64 characters',
      }),
    ).annotate({ description: 'Physical label' }),
  ),
  last_updated: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ readOnly: true }),
  ),
  module_type: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ).annotate({
    description:
      '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
  }),
  positions: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(1024),
    ),
  ),
  type: Schema.Literals([
    '8p8c',
    '8p6c',
    '8p4c',
    '8p2c',
    '6p6c',
    '6p4c',
    '6p2c',
    '4p4c',
    '4p2c',
    'gg45',
    'tera-4p',
    'tera-2p',
    'tera-1p',
    '110-punch',
    'bnc',
    'f',
    'n',
    'mrj21',
    'fc',
    'lc',
    'lc-pc',
    'lc-upc',
    'lc-apc',
    'lsh',
    'lsh-pc',
    'lsh-upc',
    'lsh-apc',
    'mpo',
    'mtrj',
    'sc',
    'sc-pc',
    'sc-upc',
    'sc-apc',
    'st',
    'cs',
    'sn',
    'sma-905',
    'sma-906',
    'urm-p2',
    'urm-p4',
    'urm-p8',
    'splice',
    'other',
  ]),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
}).annotate({ identifier: 'WritableRearPortTemplate' })

export type WritableRearPortTemplate = Schema.Schema.Type<typeof WritableRearPortTemplateSchema>

export const WritableRegionSchema = Schema.Struct({
  _depth: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  created: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  last_updated: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
  parent: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  site_count: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  slug: Schema.String.check(
    Schema.isPattern(/^[-a-zA-Z0-9_]+$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ),
  tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
}).annotate({ identifier: 'WritableRegion' })

export type WritableRegion = Schema.Schema.Type<typeof WritableRegionSchema>

export const WritableRouteTargetSchema = Schema.Struct({
  comments: Schema.optionalKey(Schema.String),
  created: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  last_updated: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ readOnly: true }),
  ),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 21, {
      expected: 'a string of at most 21 characters',
    }),
  ).annotate({ description: 'Route target value (formatted in accordance with RFC 4360)' }),
  tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
  tenant: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
}).annotate({ identifier: 'WritableRouteTarget' })

export type WritableRouteTarget = Schema.Schema.Type<typeof WritableRouteTargetSchema>

export const WritableServiceSchema = Schema.Struct({
  comments: Schema.optionalKey(Schema.String),
  created: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  ipaddresses: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt())).check(Schema.isUnique()),
  ),
  last_updated: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
  ports: Schema.Array(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(65535),
    ),
  ),
  protocol: Schema.Literals(['tcp', 'udp', 'sctp']),
  tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
  virtual_machine: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
}).annotate({ identifier: 'WritableService' })

export type WritableService = Schema.Schema.Type<typeof WritableServiceSchema>

export const WritableServiceTemplateSchema = Schema.Struct({
  comments: Schema.optionalKey(Schema.String),
  created: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  last_updated: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
  ports: Schema.Array(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(65535),
    ),
  ),
  protocol: Schema.Literals(['tcp', 'udp', 'sctp']),
  tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
}).annotate({ identifier: 'WritableServiceTemplate' })

export type WritableServiceTemplate = Schema.Schema.Type<typeof WritableServiceTemplateSchema>

export const WritableSiteSchema = Schema.Struct({
  asns: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt())).check(Schema.isUnique()),
  ),
  circuit_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
  comments: Schema.optionalKey(Schema.String),
  created: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  facility: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ).annotate({ description: 'Local facility ID or description' }),
  ),
  group: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  last_updated: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ readOnly: true }),
  ),
  latitude: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: 'GPS coordinate (latitude)' }),
  ),
  longitude: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: 'GPS coordinate (longitude)' }),
  ),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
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
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['planned', 'staging', 'active', 'decommissioning', 'retired']),
  ),
  tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
  tenant: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  time_zone: Schema.optionalKey(Schema.NullOr(Schema.String)),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
  virtualmachine_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
  vlan_count: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
}).annotate({ identifier: 'WritableSite' })

export type WritableSite = Schema.Schema.Type<typeof WritableSiteSchema>

export const WritableSiteGroupSchema = Schema.Struct({
  _depth: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  created: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  last_updated: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
  parent: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  site_count: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  slug: Schema.String.check(
    Schema.isPattern(/^[-a-zA-Z0-9_]+$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ),
  tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
}).annotate({ identifier: 'WritableSiteGroup' })

export type WritableSiteGroup = Schema.Schema.Type<typeof WritableSiteGroupSchema>

export const WritableTenantSchema = Schema.Struct({
  circuit_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
  cluster_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
  comments: Schema.optionalKey(Schema.String),
  created: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  group: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  ipaddress_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
  last_updated: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ),
  tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
  virtualmachine_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
  vlan_count: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  vrf_count: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
}).annotate({ identifier: 'WritableTenant' })

export type WritableTenant = Schema.Schema.Type<typeof WritableTenantSchema>

export const WritableTenantGroupSchema = Schema.Struct({
  _depth: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  created: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  last_updated: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
  parent: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  slug: Schema.String.check(
    Schema.isPattern(/^[-a-zA-Z0-9_]+$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ),
  tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
  tenant_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
}).annotate({ identifier: 'WritableTenantGroup' })

export type WritableTenantGroup = Schema.Schema.Type<typeof WritableTenantGroupSchema>

export const WritableTokenSchema = Schema.Struct({
  allowed_ips: Schema.Array(IPNetworkSchema).pipe(Schema.withDecodingDefault(Effect.succeed([]))),
  created: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ),
  ),
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  expires: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  key: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 40, {
        expected: 'a string of 40 characters',
      }),
    ),
  ),
  last_used: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
  user: Schema.Number.check(Schema.isInt()),
  write_enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Permit create/update/delete operations using this key',
    }),
  ),
}).annotate({ identifier: 'WritableToken' })

export type WritableToken = Schema.Schema.Type<typeof WritableTokenSchema>

export const WritableUserSchema = Schema.Struct({
  date_joined: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  email: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
      Schema.makeFilter((input) => [...input].length <= 254, {
        expected: 'a string of at most 254 characters',
      }),
    ),
  ),
  first_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 150, {
        expected: 'a string of at most 150 characters',
      }),
    ),
  ),
  groups: Schema.optionalKey(
    Schema.Array(
      Schema.Number.check(Schema.isInt()).annotate({
        description:
          'The groups this user belongs to. A user will get all permissions granted to each of their groups.',
      }),
    )
      .check(Schema.isUnique())
      .annotate({
        description:
          'The groups this user belongs to. A user will get all permissions granted to each of their groups.',
      }),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  is_active: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Designates whether this user should be treated as active. Unselect this instead of deleting accounts.',
    }),
  ),
  is_staff: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Designates whether the user can log into this admin site.',
    }),
  ),
  last_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 150, {
        expected: 'a string of at most 150 characters',
      }),
    ),
  ),
  password: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 128, {
      expected: 'a string of at most 128 characters',
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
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
}).annotate({ identifier: 'WritableUser' })

export type WritableUser = Schema.Schema.Type<typeof WritableUserSchema>

export const WritableVLANSchema = Schema.Struct({
  comments: Schema.optionalKey(Schema.String),
  created: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  group: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  l2vpn_termination: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  last_updated: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
  tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
  tenant: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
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
}).annotate({ identifier: 'WritableVLAN' })

export type WritableVLAN = Schema.Schema.Type<typeof WritableVLANSchema>

export const WritableVMInterfaceSchema = Schema.Struct({
  bridge: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  count_fhrp_groups: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
  count_ipaddresses: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
  created: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  enabled: Schema.optionalKey(Schema.Boolean),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  l2vpn_termination: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  last_updated: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ readOnly: true }),
  ),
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
  parent: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  tagged_vlans: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt())).check(Schema.isUnique()),
  ),
  tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
  untagged_vlan: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
  virtual_machine: Schema.Number.check(Schema.isInt()),
  vrf: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
}).annotate({ identifier: 'WritableVMInterface' })

export type WritableVMInterface = Schema.Schema.Type<typeof WritableVMInterfaceSchema>

export const WritableVRFSchema = Schema.Struct({
  comments: Schema.optionalKey(Schema.String),
  created: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  enforce_unique: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Prevent duplicate prefixes/IP addresses within this VRF',
    }),
  ),
  export_targets: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt())).check(Schema.isUnique()),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  import_targets: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt())).check(Schema.isUnique()),
  ),
  ipaddress_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
  last_updated: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
  tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
  tenant: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
}).annotate({ identifier: 'WritableVRF' })

export type WritableVRF = Schema.Schema.Type<typeof WritableVRFSchema>

export const WritableVirtualChassisSchema = Schema.Struct({
  comments: Schema.optionalKey(Schema.String),
  created: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  domain: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 30, {
        expected: 'a string of at most 30 characters',
      }),
    ),
  ),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  last_updated: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ readOnly: true }),
  ),
  master: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  member_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
  tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
}).annotate({ identifier: 'WritableVirtualChassis' })

export type WritableVirtualChassis = Schema.Schema.Type<typeof WritableVirtualChassisSchema>

export const WritableVirtualDeviceContextSchema = Schema.Struct({
  comments: Schema.optionalKey(Schema.String),
  created: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  identifier: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(32767),
      ),
    ).annotate({ description: 'Numeric identifier unique to the parent device' }),
  ),
  interface_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
  last_updated: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
  primary_ip: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  primary_ip4: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  primary_ip6: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  status: Schema.Literals(['active', 'planned', 'offline']),
  tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
  tenant: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
}).annotate({ identifier: 'WritableVirtualDeviceContext' })

export type WritableVirtualDeviceContext = Schema.Schema.Type<
  typeof WritableVirtualDeviceContextSchema
>

export const WritableVirtualMachineWithConfigContextSchema = Schema.Struct({
  cluster: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  comments: Schema.optionalKey(Schema.String),
  config_context: Schema.optionalKey(Schema.Struct({}).annotate({ readOnly: true })),
  created: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
  disk: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(2147483647),
      ),
    ),
  ),
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  last_updated: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ readOnly: true }),
  ),
  local_context_data: Schema.optionalKey(Schema.NullOr(Schema.Struct({}))),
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
  site: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  status: Schema.optionalKey(
    Schema.Literals(['offline', 'active', 'planned', 'staged', 'failed', 'decommissioning']),
  ),
  tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
  tenant: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
  vcpus: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isGreaterThanOrEqualTo(0.01))),
  ),
}).annotate({ identifier: 'WritableVirtualMachineWithConfigContext' })

export type WritableVirtualMachineWithConfigContext = Schema.Schema.Type<
  typeof WritableVirtualMachineWithConfigContextSchema
>

export const WritableWirelessLANSchema = Schema.Struct({
  auth_cipher: Schema.optionalKey(Schema.Literals(['auto', 'tkip', 'aes'])),
  auth_psk: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 64, {
        expected: 'a string of at most 64 characters',
      }),
    ),
  ),
  auth_type: Schema.optionalKey(Schema.Literals(['open', 'wep', 'wpa-personal', 'wpa-enterprise'])),
  comments: Schema.optionalKey(Schema.String),
  created: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  group: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  last_updated: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ readOnly: true }),
  ),
  ssid: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 32, {
      expected: 'a string of at most 32 characters',
    }),
  ),
  status: Schema.optionalKey(Schema.Literals(['active', 'reserved', 'disabled', 'deprecated'])),
  tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
  tenant: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
  vlan: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
}).annotate({ identifier: 'WritableWirelessLAN' })

export type WritableWirelessLAN = Schema.Schema.Type<typeof WritableWirelessLANSchema>

export const WritableWirelessLANGroupSchema = Schema.Struct({
  _depth: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  created: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  last_updated: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
  parent: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  slug: Schema.String.check(
    Schema.isPattern(/^[-a-zA-Z0-9_]+$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ),
  tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
  wirelesslan_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
}).annotate({ identifier: 'WritableWirelessLANGroup' })

export type WritableWirelessLANGroup = Schema.Schema.Type<typeof WritableWirelessLANGroupSchema>

export const WritableWirelessLinkSchema = Schema.Struct({
  auth_cipher: Schema.optionalKey(Schema.Literals(['auto', 'tkip', 'aes'])),
  auth_psk: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 64, {
        expected: 'a string of at most 64 characters',
      }),
    ),
  ),
  auth_type: Schema.optionalKey(Schema.Literals(['open', 'wep', 'wpa-personal', 'wpa-enterprise'])),
  comments: Schema.optionalKey(Schema.String),
  created: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
  display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  interface_a: Schema.Number.check(Schema.isInt()),
  interface_b: Schema.Number.check(Schema.isInt()),
  last_updated: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ readOnly: true }),
  ),
  ssid: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 32, {
        expected: 'a string of at most 32 characters',
      }),
    ),
  ),
  status: Schema.optionalKey(Schema.Literals(['connected', 'planned', 'decommissioning'])),
  tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
  tenant: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
}).annotate({ identifier: 'WritableWirelessLink' })

export type WritableWirelessLink = Schema.Schema.Type<typeof WritableWirelessLinkSchema>

export const BearerSecurityScheme = { in: 'header', name: 'Authorization', type: 'apiKey' }

export const CableTerminationRequestBody = {
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(CableTerminationSchema)) },
  },
  required: true,
}
export const CircuitTypeRequestBody = {
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(CircuitTypeSchema)) },
  },
  required: true,
}
export const ClusterGroupRequestBody = {
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClusterGroupSchema)) },
  },
  required: true,
}
export const ClusterTypeRequestBody = {
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClusterTypeSchema)) },
  },
  required: true,
}
export const ContactRoleRequestBody = {
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(ContactRoleSchema)) },
  },
  required: true,
}
export const CustomLinkRequestBody = {
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(CustomLinkSchema)) },
  },
  required: true,
}
export const DeviceRoleRequestBody = {
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(DeviceRoleSchema)) },
  },
  required: true,
}
export const ExportTemplateRequestBody = {
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(ExportTemplateSchema)) },
  },
  required: true,
}
export const FHRPGroupRequestBody = {
  content: { 'application/json': { schema: resolver(Schema.toStandardSchemaV1(FHRPGroupSchema)) } },
  required: true,
}
export const GroupRequestBody = {
  content: { 'application/json': { schema: resolver(Schema.toStandardSchemaV1(GroupSchema)) } },
  required: true,
}
export const ImageAttachmentRequestBody = {
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(ImageAttachmentSchema)) },
  },
  required: true,
}
export const InventoryItemRoleRequestBody = {
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(InventoryItemRoleSchema)) },
  },
  required: true,
}
export const ManufacturerRequestBody = {
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(ManufacturerSchema)) },
  },
  required: true,
}
export const RIRRequestBody = {
  content: { 'application/json': { schema: resolver(Schema.toStandardSchemaV1(RIRSchema)) } },
  required: true,
}
export const RackRoleRequestBody = {
  content: { 'application/json': { schema: resolver(Schema.toStandardSchemaV1(RackRoleSchema)) } },
  required: true,
}
export const RoleRequestBody = {
  content: { 'application/json': { schema: resolver(Schema.toStandardSchemaV1(RoleSchema)) } },
  required: true,
}
export const SavedFilterRequestBody = {
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(SavedFilterSchema)) },
  },
  required: true,
}
export const TagRequestBody = {
  content: { 'application/json': { schema: resolver(Schema.toStandardSchemaV1(TagSchema)) } },
  required: true,
}
export const VLANGroupRequestBody = {
  content: { 'application/json': { schema: resolver(Schema.toStandardSchemaV1(VLANGroupSchema)) } },
  required: true,
}
export const WebhookRequestBody = {
  content: { 'application/json': { schema: resolver(Schema.toStandardSchemaV1(WebhookSchema)) } },
  required: true,
}
export const WritableASNRequestBody = {
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(WritableASNSchema)) },
  },
  required: true,
}
export const WritableAggregateRequestBody = {
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(WritableAggregateSchema)) },
  },
  required: true,
}
export const WritableAvailableIPRequestBody = {
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(WritableAvailableIPSchema)) },
  },
  required: true,
}
export const WritableCableRequestBody = {
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(WritableCableSchema)) },
  },
  required: true,
}
export const WritableCircuitRequestBody = {
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(WritableCircuitSchema)) },
  },
  required: true,
}
export const WritableCircuitTerminationRequestBody = {
  content: {
    'application/json': {
      schema: resolver(Schema.toStandardSchemaV1(WritableCircuitTerminationSchema)),
    },
  },
  required: true,
}
export const WritableClusterRequestBody = {
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(WritableClusterSchema)) },
  },
  required: true,
}
export const WritableConfigContextRequestBody = {
  content: {
    'application/json': {
      schema: resolver(Schema.toStandardSchemaV1(WritableConfigContextSchema)),
    },
  },
  required: true,
}
export const WritableConsolePortRequestBody = {
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(WritableConsolePortSchema)) },
  },
  required: true,
}
export const WritableConsolePortTemplateRequestBody = {
  content: {
    'application/json': {
      schema: resolver(Schema.toStandardSchemaV1(WritableConsolePortTemplateSchema)),
    },
  },
  required: true,
}
export const WritableConsoleServerPortRequestBody = {
  content: {
    'application/json': {
      schema: resolver(Schema.toStandardSchemaV1(WritableConsoleServerPortSchema)),
    },
  },
  required: true,
}
export const WritableConsoleServerPortTemplateRequestBody = {
  content: {
    'application/json': {
      schema: resolver(Schema.toStandardSchemaV1(WritableConsoleServerPortTemplateSchema)),
    },
  },
  required: true,
}
export const WritableContactRequestBody = {
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(WritableContactSchema)) },
  },
  required: true,
}
export const WritableContactAssignmentRequestBody = {
  content: {
    'application/json': {
      schema: resolver(Schema.toStandardSchemaV1(WritableContactAssignmentSchema)),
    },
  },
  required: true,
}
export const WritableContactGroupRequestBody = {
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(WritableContactGroupSchema)) },
  },
  required: true,
}
export const WritableCustomFieldRequestBody = {
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(WritableCustomFieldSchema)) },
  },
  required: true,
}
export const WritableDeviceBayRequestBody = {
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(WritableDeviceBaySchema)) },
  },
  required: true,
}
export const WritableDeviceBayTemplateRequestBody = {
  content: {
    'application/json': {
      schema: resolver(Schema.toStandardSchemaV1(WritableDeviceBayTemplateSchema)),
    },
  },
  required: true,
}
export const WritableDeviceTypeRequestBody = {
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(WritableDeviceTypeSchema)) },
  },
  required: true,
}
export const WritableDeviceWithConfigContextRequestBody = {
  content: {
    'application/json': {
      schema: resolver(Schema.toStandardSchemaV1(WritableDeviceWithConfigContextSchema)),
    },
  },
  required: true,
}
export const WritableFHRPGroupAssignmentRequestBody = {
  content: {
    'application/json': {
      schema: resolver(Schema.toStandardSchemaV1(WritableFHRPGroupAssignmentSchema)),
    },
  },
  required: true,
}
export const WritableFrontPortRequestBody = {
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(WritableFrontPortSchema)) },
  },
  required: true,
}
export const WritableFrontPortTemplateRequestBody = {
  content: {
    'application/json': {
      schema: resolver(Schema.toStandardSchemaV1(WritableFrontPortTemplateSchema)),
    },
  },
  required: true,
}
export const WritableIPAddressRequestBody = {
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(WritableIPAddressSchema)) },
  },
  required: true,
}
export const WritableIPRangeRequestBody = {
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(WritableIPRangeSchema)) },
  },
  required: true,
}
export const WritableInterfaceRequestBody = {
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(WritableInterfaceSchema)) },
  },
  required: true,
}
export const WritableInterfaceTemplateRequestBody = {
  content: {
    'application/json': {
      schema: resolver(Schema.toStandardSchemaV1(WritableInterfaceTemplateSchema)),
    },
  },
  required: true,
}
export const WritableInventoryItemRequestBody = {
  content: {
    'application/json': {
      schema: resolver(Schema.toStandardSchemaV1(WritableInventoryItemSchema)),
    },
  },
  required: true,
}
export const WritableInventoryItemTemplateRequestBody = {
  content: {
    'application/json': {
      schema: resolver(Schema.toStandardSchemaV1(WritableInventoryItemTemplateSchema)),
    },
  },
  required: true,
}
export const WritableJournalEntryRequestBody = {
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(WritableJournalEntrySchema)) },
  },
  required: true,
}
export const WritableL2VPNRequestBody = {
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(WritableL2VPNSchema)) },
  },
  required: true,
}
export const WritableL2VPNTerminationRequestBody = {
  content: {
    'application/json': {
      schema: resolver(Schema.toStandardSchemaV1(WritableL2VPNTerminationSchema)),
    },
  },
  required: true,
}
export const WritableLocationRequestBody = {
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(WritableLocationSchema)) },
  },
  required: true,
}
export const WritableModuleRequestBody = {
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(WritableModuleSchema)) },
  },
  required: true,
}
export const WritableModuleBayRequestBody = {
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(WritableModuleBaySchema)) },
  },
  required: true,
}
export const WritableModuleBayTemplateRequestBody = {
  content: {
    'application/json': {
      schema: resolver(Schema.toStandardSchemaV1(WritableModuleBayTemplateSchema)),
    },
  },
  required: true,
}
export const WritableModuleTypeRequestBody = {
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(WritableModuleTypeSchema)) },
  },
  required: true,
}
export const WritableObjectPermissionRequestBody = {
  content: {
    'application/json': {
      schema: resolver(Schema.toStandardSchemaV1(WritableObjectPermissionSchema)),
    },
  },
  required: true,
}
export const WritablePlatformRequestBody = {
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(WritablePlatformSchema)) },
  },
  required: true,
}
export const WritablePowerFeedRequestBody = {
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(WritablePowerFeedSchema)) },
  },
  required: true,
}
export const WritablePowerOutletRequestBody = {
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(WritablePowerOutletSchema)) },
  },
  required: true,
}
export const WritablePowerOutletTemplateRequestBody = {
  content: {
    'application/json': {
      schema: resolver(Schema.toStandardSchemaV1(WritablePowerOutletTemplateSchema)),
    },
  },
  required: true,
}
export const WritablePowerPanelRequestBody = {
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(WritablePowerPanelSchema)) },
  },
  required: true,
}
export const WritablePowerPortRequestBody = {
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(WritablePowerPortSchema)) },
  },
  required: true,
}
export const WritablePowerPortTemplateRequestBody = {
  content: {
    'application/json': {
      schema: resolver(Schema.toStandardSchemaV1(WritablePowerPortTemplateSchema)),
    },
  },
  required: true,
}
export const WritablePrefixRequestBody = {
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(WritablePrefixSchema)) },
  },
  required: true,
}
export const WritableProviderRequestBody = {
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(WritableProviderSchema)) },
  },
  required: true,
}
export const WritableProviderNetworkRequestBody = {
  content: {
    'application/json': {
      schema: resolver(Schema.toStandardSchemaV1(WritableProviderNetworkSchema)),
    },
  },
  required: true,
}
export const WritableRackRequestBody = {
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(WritableRackSchema)) },
  },
  required: true,
}
export const WritableRackReservationRequestBody = {
  content: {
    'application/json': {
      schema: resolver(Schema.toStandardSchemaV1(WritableRackReservationSchema)),
    },
  },
  required: true,
}
export const WritableRearPortRequestBody = {
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(WritableRearPortSchema)) },
  },
  required: true,
}
export const WritableRearPortTemplateRequestBody = {
  content: {
    'application/json': {
      schema: resolver(Schema.toStandardSchemaV1(WritableRearPortTemplateSchema)),
    },
  },
  required: true,
}
export const WritableRegionRequestBody = {
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(WritableRegionSchema)) },
  },
  required: true,
}
export const WritableRouteTargetRequestBody = {
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(WritableRouteTargetSchema)) },
  },
  required: true,
}
export const WritableServiceRequestBody = {
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(WritableServiceSchema)) },
  },
  required: true,
}
export const WritableServiceTemplateRequestBody = {
  content: {
    'application/json': {
      schema: resolver(Schema.toStandardSchemaV1(WritableServiceTemplateSchema)),
    },
  },
  required: true,
}
export const WritableSiteRequestBody = {
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(WritableSiteSchema)) },
  },
  required: true,
}
export const WritableSiteGroupRequestBody = {
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(WritableSiteGroupSchema)) },
  },
  required: true,
}
export const WritableTenantRequestBody = {
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(WritableTenantSchema)) },
  },
  required: true,
}
export const WritableTenantGroupRequestBody = {
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(WritableTenantGroupSchema)) },
  },
  required: true,
}
export const WritableTokenRequestBody = {
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(WritableTokenSchema)) },
  },
  required: true,
}
export const WritableUserRequestBody = {
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(WritableUserSchema)) },
  },
  required: true,
}
export const WritableVLANRequestBody = {
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(WritableVLANSchema)) },
  },
  required: true,
}
export const WritableVMInterfaceRequestBody = {
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(WritableVMInterfaceSchema)) },
  },
  required: true,
}
export const WritableVRFRequestBody = {
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(WritableVRFSchema)) },
  },
  required: true,
}
export const WritableVirtualChassisRequestBody = {
  content: {
    'application/json': {
      schema: resolver(Schema.toStandardSchemaV1(WritableVirtualChassisSchema)),
    },
  },
  required: true,
}
export const WritableVirtualDeviceContextRequestBody = {
  content: {
    'application/json': {
      schema: resolver(Schema.toStandardSchemaV1(WritableVirtualDeviceContextSchema)),
    },
  },
  required: true,
}
export const WritableVirtualMachineWithConfigContextRequestBody = {
  content: {
    'application/json': {
      schema: resolver(Schema.toStandardSchemaV1(WritableVirtualMachineWithConfigContextSchema)),
    },
  },
  required: true,
}
export const WritableWirelessLANRequestBody = {
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(WritableWirelessLANSchema)) },
  },
  required: true,
}
export const WritableWirelessLANGroupRequestBody = {
  content: {
    'application/json': {
      schema: resolver(Schema.toStandardSchemaV1(WritableWirelessLANGroupSchema)),
    },
  },
  required: true,
}
export const WritableWirelessLinkRequestBody = {
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(WritableWirelessLinkSchema)) },
  },
  required: true,
}
