import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const APIKeySchema = Schema.Struct({
  client_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      jsonSchemaExamples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'],
    }),
  ),
  comment: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['API key used for Splunk integration'] }),
  ),
  counter: Schema.optionalKey(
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
      .annotate({ jsonSchemaExamples: [1] }),
  ),
  created_at: Schema.optionalKey(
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
      .annotate({ jsonSchemaExamples: [1576300370] }),
  ),
  created_by: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
    ).annotate({ jsonSchemaExamples: ['user@example.com'] }),
  ),
  id: Schema.String.check(Schema.isUUID()).annotate({
    jsonSchemaExamples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'],
  }),
  inactive: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: ['tue'] })),
  last_used_at: Schema.optionalKey(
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
      .annotate({ jsonSchemaExamples: [0] }),
  ),
  last_used_ip: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['127.0.0.1'] })),
  last_used_ua: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['curl/7.44.1'] })),
  organization_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      jsonSchemaExamples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'],
    }),
  ),
  token: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['CTXXXXXXXXXXXXX'] })),
  type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['org'] })),
  usage_limit: Schema.optionalKey(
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
      .annotate({ jsonSchemaExamples: [10000] }),
  ),
  usage_today: Schema.optionalKey(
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
      .annotate({ jsonSchemaExamples: [100] }),
  ),
})

export type APIKey = Schema.Schema.Type<typeof APIKeySchema>

export const APIKeyOptionsSchema = Schema.Struct({
  comment: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['Splunk integration key'] }),
  ),
  organization_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      jsonSchemaExamples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'],
    }),
  ),
})

export type APIKeyOptions = Schema.Schema.Type<typeof APIKeyOptionsSchema>

export const AWSCredentialFieldsSchema = Schema.Struct({
  access_key: Schema.String.annotate({
    jsonSchemaExamples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'],
  }),
  regions: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['us-west-1, us-east-2'] }),
  ),
  role: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['rumble-role'] })),
  secret_access_key: Schema.String.annotate({
    jsonSchemaExamples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'],
  }),
  use_cross_account_org: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['true'] }),
  ),
})

export type AWSCredentialFields = Schema.Schema.Type<typeof AWSCredentialFieldsSchema>

export const AgentSchema = Schema.Struct({
  arch: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['amd64'] })),
  client_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      jsonSchemaExamples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'],
    }),
  ),
  connected: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
  created_at: Schema.optionalKey(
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
      .annotate({ jsonSchemaExamples: [1576300370] }),
  ),
  deactivated_at: Schema.optionalKey(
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
      .annotate({ jsonSchemaExamples: [0] }),
  ),
  external_ip: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1.1.1.1'] })),
  host_id: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['6f9e6fe52271da70962e007183c5c9c9'] }),
  ),
  hub_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      jsonSchemaExamples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'],
    }),
  ),
  id: Schema.String.check(Schema.isUUID()).annotate({
    jsonSchemaExamples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'],
  }),
  inactive: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
  internal_ip: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['192.168.0.1'] })),
  last_checkin: Schema.optionalKey(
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
      .annotate({ jsonSchemaExamples: [1576300370] }),
  ),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
      ),
    ).annotate({ jsonSchemaExamples: ['RUMBLE-AGENT'] }),
  ),
  organization_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      jsonSchemaExamples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'],
    }),
  ),
  os: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Windows'] })),
  site_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      jsonSchemaExamples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'],
    }),
  ),
  system_info: Schema.optionalKey(Schema.Unknown),
  updated_at: Schema.optionalKey(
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
      .annotate({ jsonSchemaExamples: [1576300370] }),
  ),
  version: Schema.optionalKey(
    Schema.String.annotate({
      jsonSchemaExamples: [
        '1.2.3 (build 20191219224016) [fc50c5eefdc3ff5c60533c3c345d14d336396272]',
      ],
    }),
  ),
})

export type Agent = Schema.Schema.Type<typeof AgentSchema>

export const AgentSiteIDSchema = Schema.Struct({
  site_id: Schema.String.check(Schema.isUUID()).annotate({
    jsonSchemaExamples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'],
  }),
})

export type AgentSiteID = Schema.Schema.Type<typeof AgentSiteIDSchema>

export const AssetSchema = Schema.StructWithRest(
  Schema.Struct({
    addresses: Schema.optionalKey(
      Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['192.168.0.1'] })),
    ),
    addresses_extra: Schema.optionalKey(
      Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['192.168.100.1'] })),
    ),
    agent_name: Schema.optionalKey(
      Schema.String.annotate({ jsonSchemaExamples: ['LAPTOP-F4P1R6'] }),
    ),
    alive: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
    attributes: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
    comments: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['File Server'] })),
    created_at: Schema.optionalKey(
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
        .annotate({ jsonSchemaExamples: [1576300370] }),
    ),
    credentials: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
    detected_by: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['icmp'] })),
    domains: Schema.optionalKey(
      Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['www'] })),
    ),
    first_seen: Schema.optionalKey(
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
        .annotate({ jsonSchemaExamples: [1576300370] }),
    ),
    hw: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Dell PowerEdge 2500'] })),
    id: Schema.String.check(Schema.isUUID()).annotate({
      jsonSchemaExamples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'],
    }),
    last_agent_id: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({
        jsonSchemaExamples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'],
      }),
    ),
    last_seen: Schema.optionalKey(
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
        .annotate({ jsonSchemaExamples: [1576300370] }),
    ),
    last_task_id: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({
        jsonSchemaExamples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'],
      }),
    ),
    lowest_rtt: Schema.optionalKey(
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
        .annotate({ jsonSchemaExamples: [1] }),
    ),
    lowest_ttl: Schema.optionalKey(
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
        .annotate({ jsonSchemaExamples: [0] }),
    ),
    mac_vendors: Schema.optionalKey(
      Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['Dell'] })),
    ),
    macs: Schema.optionalKey(
      Schema.Array(
        Schema.String.check(
          Schema.isPattern(/^(?:[0-9A-F]{2}:){5}[0-9A-F]{2}$|^(?:[0-9a-f]{2}:){5}[0-9a-f]{2}$/),
        ).annotate({ jsonSchemaExamples: ['11:22:33:44:55:66'] }),
      ),
    ),
    names: Schema.optionalKey(
      Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['www'] })),
    ),
    newest_mac: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(/^(?:[0-9A-F]{2}:){5}[0-9A-F]{2}$|^(?:[0-9a-f]{2}:){5}[0-9a-f]{2}$/),
      ).annotate({ jsonSchemaExamples: ['11:22:33:44:55:66'] }),
    ),
    newest_mac_age: Schema.optionalKey(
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
        .annotate({ jsonSchemaExamples: [1304035200000000000] }),
    ),
    newest_mac_vendor: Schema.optionalKey(
      Schema.String.annotate({ jsonSchemaExamples: ['Intel Corporate'] }),
    ),
    org_name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Test Labs'] })),
    organization_id: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({
        jsonSchemaExamples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'],
      }),
    ),
    os: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Ubuntu Linux'] })),
    os_version: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [18.04] })),
    rtts: Schema.optionalKey(Schema.Unknown),
    service_count: Schema.optionalKey(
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
        .annotate({ jsonSchemaExamples: [10] }),
    ),
    service_count_arp: Schema.optionalKey(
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
        .annotate({ jsonSchemaExamples: [1] }),
    ),
    service_count_icmp: Schema.optionalKey(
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
        .annotate({ jsonSchemaExamples: [1] }),
    ),
    service_count_tcp: Schema.optionalKey(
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
        .annotate({ jsonSchemaExamples: [7] }),
    ),
    service_count_udp: Schema.optionalKey(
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
        .annotate({ jsonSchemaExamples: [1] }),
    ),
    service_ports_products: Schema.optionalKey(
      Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['bind'] })),
    ),
    service_ports_protocols: Schema.optionalKey(
      Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['ssh'] })),
    ),
    service_ports_tcp: Schema.optionalKey(
      Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [22] })),
    ),
    service_ports_udp: Schema.optionalKey(
      Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [53] })),
    ),
    services: Schema.optionalKey(
      Schema.Record(Schema.String, Schema.Record(Schema.String, Schema.String)),
    ),
    site_id: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({
        jsonSchemaExamples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'],
      }),
    ),
    site_name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Primary'] })),
    tags: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
    type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Server'] })),
    updated_at: Schema.optionalKey(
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
        .annotate({ jsonSchemaExamples: [1576300370] }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => ['version'].every((key) => key in input)))

export type Asset = Schema.Schema.Type<typeof AssetSchema>

export const AssetCommentsSchema = Schema.Struct({
  comments: Schema.String.annotate({ jsonSchemaExamples: ['Sales Laptop'] }),
})

export type AssetComments = Schema.Schema.Type<typeof AssetCommentsSchema>

export const AssetServiceNowSchema = Schema.Struct({
  addresses_extra: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['192.168.0.5;192.168.0.3'] }),
  ),
  addresses_scope: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['192.168.100.1;192.168.100.2'] }),
  ),
  alive: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
  asset_id: Schema.String.check(Schema.isUUID()).annotate({
    jsonSchemaExamples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'],
  }),
  comments: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['File Server'] })),
  detected_by: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['icmp'] })),
  domains: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['rumble.run;rumble.local.lan'] }),
  ),
  first_discovered: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['2006-01-02 15:04:05'] }),
  ),
  hw_product: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['PowerEdge'] })),
  hw_vendor: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Dell'] })),
  hw_version: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [2] })),
  ip_address: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['192.168.0.1'] })),
  last_discovered: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['2006-01-02 15:04:05'] }),
  ),
  last_updated: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['2006-01-02 15:04:05'] }),
  ),
  lowest_rtt: Schema.optionalKey(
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
      .annotate({ jsonSchemaExamples: [1] }),
  ),
  lowest_ttl: Schema.optionalKey(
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
      .annotate({ jsonSchemaExamples: [0] }),
  ),
  mac_address: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^(?:[0-9A-F]{2}:){5}[0-9A-F]{2}$|^(?:[0-9a-f]{2}:){5}[0-9a-f]{2}$/),
    ).annotate({ jsonSchemaExamples: ['11:22:33:44:55:66'] }),
  ),
  mac_manufacturer: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Dell'] })),
  mac_vendors: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Dell'] })),
  macs: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^(?:[0-9A-F]{2}:){5}[0-9A-F]{2}$|^(?:[0-9a-f]{2}:){5}[0-9a-f]{2}$/),
    ).annotate({ jsonSchemaExamples: ['11:22:33:44:55:66'] }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['www;server'] })),
  newest_mac_age: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['2020-01-01'] }),
  ),
  organization: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['Headquarters'] }),
  ),
  os_product: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Windows 10'] })),
  os_vendor: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Microsoft'] })),
  os_version: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [1903] })),
  service_count: Schema.optionalKey(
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
      .annotate({ jsonSchemaExamples: [10] }),
  ),
  service_count_arp: Schema.optionalKey(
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
      .annotate({ jsonSchemaExamples: [1] }),
  ),
  service_count_icmp: Schema.optionalKey(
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
      .annotate({ jsonSchemaExamples: [1] }),
  ),
  service_count_tcp: Schema.optionalKey(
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
      .annotate({ jsonSchemaExamples: [7] }),
  ),
  service_count_udp: Schema.optionalKey(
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
      .annotate({ jsonSchemaExamples: [1] }),
  ),
  site: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Primary'] })),
  sys_class_name: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['cmdb_ci_iot'] }),
  ),
  tags: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['owner=IT;location=Austin'] }),
  ),
  type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Server'] })),
})

export type AssetServiceNow = Schema.Schema.Type<typeof AssetServiceNowSchema>

export const AssetTagsSchema = Schema.Struct({
  tags: Schema.String.annotate({ jsonSchemaExamples: ['ThisTag=Value -OldTag'] }),
})

export type AssetTags = Schema.Schema.Type<typeof AssetTagsSchema>

export const AssetTagsWithSearchSchema = Schema.Struct({
  search: Schema.String.annotate({ jsonSchemaExamples: ['alive:true and os:windows'] }),
  tags: Schema.String.annotate({ jsonSchemaExamples: ['ThisTag=Value -OldTag'] }),
})

export type AssetTagsWithSearch = Schema.Schema.Type<typeof AssetTagsWithSearchSchema>

export const AssetsWithCheckpointSchema = Schema.Struct({
  assets: Schema.Array(AssetSchema),
  since: Schema.Union([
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
    .annotate({ jsonSchemaExamples: [1576300370] }),
})

export type AssetsWithCheckpoint = Schema.Schema.Type<typeof AssetsWithCheckpointSchema>

export const AzureClientSecretCredentialFieldsSchema = Schema.Struct({
  client_id: Schema.String.annotate({
    jsonSchemaExamples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'],
  }),
  client_secret: Schema.String.annotate({
    jsonSchemaExamples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'],
  }),
  multi_subscription: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['true'] })),
  subscription_id: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
  ),
  tenant_id: Schema.String.annotate({
    jsonSchemaExamples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'],
  }),
})

export type AzureClientSecretCredentialFields = Schema.Schema.Type<
  typeof AzureClientSecretCredentialFieldsSchema
>

export const AzureUsernamePasswordCredentialFieldsSchema = Schema.Struct({
  client_id: Schema.String.annotate({
    jsonSchemaExamples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'],
  }),
  password: Schema.String.annotate({
    jsonSchemaExamples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'],
  }),
  tenant_id: Schema.String.annotate({
    jsonSchemaExamples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'],
  }),
  username: Schema.String.annotate({ jsonSchemaExamples: ['user@example.com'] }),
})

export type AzureUsernamePasswordCredentialFields = Schema.Schema.Type<
  typeof AzureUsernamePasswordCredentialFieldsSchema
>

export const CensysCredentialFieldsSchema = Schema.Struct({
  api_url: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['https://search.censys.io'] }),
  ),
  client_id: Schema.String.annotate({
    jsonSchemaExamples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'],
  }),
  client_secret: Schema.String.annotate({
    jsonSchemaExamples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'],
  }),
})

export type CensysCredentialFields = Schema.Schema.Type<typeof CensysCredentialFieldsSchema>

export const ComponentVersionSchema = Schema.Struct({
  id: Schema.String.annotate({ jsonSchemaExamples: ['agent'] }),
  version: Schema.String.annotate({ jsonSchemaExamples: ['1.0.0'] }),
}).annotate({ description: 'A component ID and version' })

export type ComponentVersion = Schema.Schema.Type<typeof ComponentVersionSchema>

export const CredentialSchema = Schema.Struct({
  acl: Schema.optionalKey(
    Schema.Unknown.annotate({
      jsonSchemaExamples: [{ 'e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8': 'user' }],
    }),
  ),
  cidrs: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      jsonSchemaExamples: [['10.0.0.47/32', '192.168.1.0/24']],
    }),
  ),
  client_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      jsonSchemaExamples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'],
    }),
  ),
  created_at: Schema.optionalKey(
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
      .annotate({ jsonSchemaExamples: [1576300370] }),
  ),
  created_by_email: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
    ).annotate({ jsonSchemaExamples: ['user@example.com'] }),
  ),
  created_by_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      jsonSchemaExamples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'],
    }),
  ),
  global: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
  id: Schema.String.check(Schema.isUUID()).annotate({
    jsonSchemaExamples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'],
  }),
  last_used_at: Schema.optionalKey(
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
      .annotate({ jsonSchemaExamples: [1576300370] }),
  ),
  last_used_by_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      jsonSchemaExamples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'],
    }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['credentials_name'] })),
  type: Schema.optionalKey(
    Schema.Literals([
      'miradore_api_key_v1',
      'aws_access_secret',
      'crowdstrike_api_key',
      'azure_client_secret',
      'azure_username_password',
      'censys_search_api_key',
      'snmpv2_community',
      'snmpv3_credential',
      'vmware_username_password',
    ]).annotate({ description: 'The service the credentials are for.' }),
  ),
})

export type Credential = Schema.Schema.Type<typeof CredentialSchema>

export const MiradoreCredentialFieldsSchema = Schema.Struct({
  api_key: Schema.String.annotate({ jsonSchemaExamples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
  hostname: Schema.String.annotate({ jsonSchemaExamples: ['yourcompanyinc.online.miradore.com'] }),
})

export type MiradoreCredentialFields = Schema.Schema.Type<typeof MiradoreCredentialFieldsSchema>

export const CrowdstrikeCredentialFieldsSchema = Schema.Struct({
  api_url: Schema.String.annotate({ jsonSchemaExamples: ['example.crowdstrike.com'] }),
  client_id: Schema.String.annotate({
    jsonSchemaExamples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'],
  }),
  client_secret: Schema.String.annotate({
    jsonSchemaExamples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'],
  }),
})

export type CrowdstrikeCredentialFields = Schema.Schema.Type<
  typeof CrowdstrikeCredentialFieldsSchema
>

export const SNMPv2CommunitiesCredentialFieldsSchema = Schema.Struct({
  community: Schema.String.annotate({ jsonSchemaExamples: ['public,private'] }),
})

export type SNMPv2CommunitiesCredentialFields = Schema.Schema.Type<
  typeof SNMPv2CommunitiesCredentialFieldsSchema
>

export const SNMPv3CredentialFieldsSchema = Schema.Struct({
  'auth-passphrase': Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['authpass'] }),
  ),
  'auth-protocol': Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['sha'] })),
  context: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['vlan-32'] })),
  'privacy-passphrase': Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['privpass'] }),
  ),
  'privacy-protocol': Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['aes'] })),
  username: Schema.String.annotate({ jsonSchemaExamples: ['user'] }),
})

export type SNMPv3CredentialFields = Schema.Schema.Type<typeof SNMPv3CredentialFieldsSchema>

export const VMwareCredentialFieldsSchema = Schema.Struct({
  insecure: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['true'] })),
  password: Schema.String.annotate({
    jsonSchemaExamples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'],
  }),
  thumbprints: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['IP=SHA256:B64HASH'] }),
  ),
  username: Schema.String.annotate({ jsonSchemaExamples: ['user'] }),
})

export type VMwareCredentialFields = Schema.Schema.Type<typeof VMwareCredentialFieldsSchema>

export const CredentialFieldsSchema = Schema.Union([
  MiradoreCredentialFieldsSchema,
  AWSCredentialFieldsSchema,
  AzureClientSecretCredentialFieldsSchema,
  AzureUsernamePasswordCredentialFieldsSchema,
  CrowdstrikeCredentialFieldsSchema,
  CensysCredentialFieldsSchema,
  SNMPv2CommunitiesCredentialFieldsSchema,
  SNMPv3CredentialFieldsSchema,
  VMwareCredentialFieldsSchema,
])

export type CredentialFields = Schema.Schema.Type<typeof CredentialFieldsSchema>

export const CredentialOptionsSchema = Schema.Struct({
  acl: Schema.optionalKey(
    Schema.Unknown.annotate({
      jsonSchemaExamples: [
        {
          'e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8': 'user',
          'e77602e0-3fb8-4734-aef9-fbc6fdcb0fa9': 'none',
        },
      ],
    }),
  ),
  cidrs: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['10.0.0.17/32, 192.168.1.0/24'] }),
  ),
  global: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
  name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['credentials_name'] })),
  secret: Schema.optionalKey(CredentialFieldsSchema),
  type: Schema.optionalKey(
    Schema.Literals(['miradore_api_key_v1', 'aws_access_secret']).annotate({
      jsonSchemaExamples: ['miradore_api_key_v1'],
    }),
  ),
})

export type CredentialOptions = Schema.Schema.Type<typeof CredentialOptionsSchema>

export const EventSchema = Schema.Struct({
  action: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['login'] })),
  client_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      jsonSchemaExamples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'],
    }),
  ),
  created_at: Schema.optionalKey(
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
      .annotate({ jsonSchemaExamples: [1576300370] }),
  ),
  details: Schema.optionalKey(Schema.Unknown),
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      jsonSchemaExamples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'],
    }),
  ),
  organization_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      jsonSchemaExamples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'],
    }),
  ),
  processed_at: Schema.optionalKey(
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
      .annotate({ jsonSchemaExamples: [0] }),
  ),
  processor_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      jsonSchemaExamples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'],
    }),
  ),
  site_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      jsonSchemaExamples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'],
    }),
  ),
  source_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      jsonSchemaExamples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'],
    }),
  ),
  source_name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['SiteName'] })),
  source_type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['api'] })),
  state: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['SiteName'] })),
  success: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
  target_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      jsonSchemaExamples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'],
    }),
  ),
  target_name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['SiteName'] })),
  target_type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['api'] })),
})

export type Event = Schema.Schema.Type<typeof EventSchema>

export const GroupSchema = Schema.Struct({
  created_at: Schema.optionalKey(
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
      .annotate({ jsonSchemaExamples: [1576300370] }),
  ),
  created_by_email: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['jsmith@example.com'] }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['Viewers Group'] }),
  ),
  expires_at: Schema.optionalKey(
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
      .annotate({ jsonSchemaExamples: [1576300370] }),
  ),
  id: Schema.String.check(Schema.isUUID()).annotate({
    jsonSchemaExamples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'],
  }),
  name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Viewers'] })),
  org_default_role: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['admin'] })),
  org_roles: Schema.optionalKey(Schema.Unknown),
  role_summary: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['all:viewer'] })),
  updated_at: Schema.optionalKey(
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
      .annotate({ jsonSchemaExamples: [1576300370] }),
  ),
  user_count: Schema.optionalKey(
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
      .annotate({ jsonSchemaExamples: [2] }),
  ),
})

export type Group = Schema.Schema.Type<typeof GroupSchema>

export const GroupMappingSchema = Schema.Struct({
  created_at: Schema.optionalKey(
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
      .annotate({ jsonSchemaExamples: [1576300370] }),
  ),
  created_by_email: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['jsmith@example.com'] }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['Maps basic-attribute to Viewers Group'] }),
  ),
  group_id: Schema.String.check(Schema.isUUID()).annotate({
    jsonSchemaExamples: ['2b096711-4d28-4417-8635-64af4f62c1ae'],
  }),
  group_name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Viewers Group'] })),
  id: Schema.String.check(Schema.isUUID()).annotate({
    jsonSchemaExamples: ['f6cfb91a-52ea-4a86-bf9a-5a891a26f52b'],
  }),
  sso_attribute: Schema.String.annotate({ jsonSchemaExamples: ['basic-attribute'] }),
  sso_value: Schema.String.annotate({ jsonSchemaExamples: ['basic-attribute-value'] }),
  updated_at: Schema.optionalKey(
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
      .annotate({ jsonSchemaExamples: [1576300370] }),
  ),
})

export type GroupMapping = Schema.Schema.Type<typeof GroupMappingSchema>

export const GroupPostSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['Viewers Group'] }),
  ),
  expires_at: Schema.optionalKey(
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
      .annotate({ jsonSchemaExamples: [1576300370] }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Viewers'] })),
  org_default_role: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['admin'] })),
  org_roles: Schema.optionalKey(
    Schema.Unknown.annotate({
      jsonSchemaExamples: [
        {
          '1a5e612e-4d64-45fe-aa3e-afba5cf3b9bf': 'viewer',
          'fd6d6662-732b-4c4b-8331-051178994384': 'admin',
        },
      ],
    }),
  ),
})

export type GroupPost = Schema.Schema.Type<typeof GroupPostSchema>

export const GroupPutSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['Viewers Group'] }),
  ),
  expires_at: Schema.optionalKey(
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
      .annotate({ jsonSchemaExamples: [1576300370] }),
  ),
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      jsonSchemaExamples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'],
    }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Viewers'] })),
  org_default_role: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['admin'] })),
  org_roles: Schema.optionalKey(
    Schema.Unknown.annotate({
      jsonSchemaExamples: [
        {
          '1a5e612e-4d64-45fe-aa3e-afba5cf3b9bf': 'viewer',
          'fd6d6662-732b-4c4b-8331-051178994384': 'admin',
        },
      ],
    }),
  ),
})

export type GroupPut = Schema.Schema.Type<typeof GroupPutSchema>

export const LicenseSchema = Schema.Struct({
  activated_at: Schema.optionalKey(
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
      .annotate({ jsonSchemaExamples: [1576300370] }),
  ),
  address_city: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Austin'] })),
  address_country: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['US'] })),
  address_postal: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [78700] })),
  address_region: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Texas'] })),
  address_street: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['1111 Main St'] }),
  ),
  created_at: Schema.optionalKey(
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
      .annotate({ jsonSchemaExamples: [1576300370] }),
  ),
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      jsonSchemaExamples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'],
    }),
  ),
  license_expiration: Schema.optionalKey(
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
      .annotate({ jsonSchemaExamples: [1576300370] }),
  ),
  license_live_asset_count: Schema.optionalKey(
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
      .annotate({ jsonSchemaExamples: [1000] }),
  ),
  license_max_assets: Schema.optionalKey(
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
      .annotate({ jsonSchemaExamples: [1000000] }),
  ),
  license_project_asset_count: Schema.optionalKey(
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
      .annotate({ jsonSchemaExamples: [5000] }),
  ),
  license_type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['platform'] })),
  name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['My Company'] })),
  partner: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Rumble'] })),
  phone: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['512-555-5555'] })),
  settings: Schema.optionalKey(Schema.Unknown),
  sso_default_role: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['viewer'] })),
  sso_domain: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['rumble.run'] })),
  sso_login_issuer_url: Schema.optionalKey(
    Schema.String.annotate({
      jsonSchemaExamples: ['https://accounts.google.com/o/saml2?idpid=issuer'],
    }),
  ),
  sso_login_login_url: Schema.optionalKey(
    Schema.String.annotate({
      jsonSchemaExamples: ['https://accounts.google.com/o/saml2?idpid=login'],
    }),
  ),
  sso_login_logout_url: Schema.optionalKey(
    Schema.String.annotate({
      jsonSchemaExamples: ['https://accounts.google.com/o/saml2?idpid=logout'],
    }),
  ),
  sso_login_message: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Hello'] })),
  sso_mode: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['required'] })),
  sso_type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['saml20'] })),
  subscription_cancel_at: Schema.optionalKey(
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
      .annotate({ jsonSchemaExamples: [1576300370] }),
  ),
  subscription_canceled_at: Schema.optionalKey(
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
      .annotate({ jsonSchemaExamples: [1576300370] }),
  ),
  subscription_period_end: Schema.optionalKey(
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
      .annotate({ jsonSchemaExamples: [1576300370] }),
  ),
  subscription_period_start: Schema.optionalKey(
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
      .annotate({ jsonSchemaExamples: [1576300370] }),
  ),
  updated_at: Schema.optionalKey(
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
      .annotate({ jsonSchemaExamples: [1576300370] }),
  ),
  via_reseller: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
})

export type License = Schema.Schema.Type<typeof LicenseSchema>

export const OrgOptionsSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['Wobbly Widgets, Inc.'] }),
  ),
  expiration_assets_offline: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['365'] }),
  ),
  expiration_assets_stale: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['365'] }),
  ),
  expiration_scans: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['365'] })),
  export_token: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['ETXXXXXXXXXXXXXXXX'] }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['My Organization'] })),
  parent_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      jsonSchemaExamples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'],
    }),
  ),
  project: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [false] })),
})

export type OrgOptions = Schema.Schema.Type<typeof OrgOptionsSchema>

export const OrganizationSchema = Schema.Struct({
  asset_count: Schema.optionalKey(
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
      .annotate({ jsonSchemaExamples: [100] }),
  ),
  client_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      jsonSchemaExamples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'],
    }),
  ),
  created_at: Schema.optionalKey(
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
      .annotate({ jsonSchemaExamples: [1576300370] }),
  ),
  deactivated_at: Schema.optionalKey(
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
      .annotate({ jsonSchemaExamples: [0] }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['All subdivisions of my company'] }),
  ),
  download_token: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['DT11226D9EEEA2B035D42569585900'] }),
  ),
  download_token_created_at: Schema.optionalKey(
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
      .annotate({ jsonSchemaExamples: [1576300370] }),
  ),
  expiration_assets_offline: Schema.optionalKey(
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
      .annotate({ jsonSchemaExamples: [365] }),
  ),
  expiration_assets_stale: Schema.optionalKey(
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
      .annotate({ jsonSchemaExamples: [365] }),
  ),
  expiration_scans: Schema.optionalKey(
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
      .annotate({ jsonSchemaExamples: [365] }),
  ),
  export_token: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['ET11226D9EEEA2B035D42569585900'] }),
  ),
  export_token_counter: Schema.optionalKey(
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
      .annotate({ jsonSchemaExamples: [0] }),
  ),
  export_token_created_at: Schema.optionalKey(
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
      .annotate({ jsonSchemaExamples: [1576300370] }),
  ),
  export_token_last_used_at: Schema.optionalKey(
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
      .annotate({ jsonSchemaExamples: [0] }),
  ),
  export_token_last_used_by: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['127.0.0.1'] }),
  ),
  id: Schema.String.check(Schema.isUUID()).annotate({
    jsonSchemaExamples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'],
  }),
  inactive: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
  name: Schema.String.annotate({ jsonSchemaExamples: ['My Company'] }),
  parent_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      jsonSchemaExamples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'],
    }),
  ),
  permanent: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
  project: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
  service_count: Schema.optionalKey(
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
      .annotate({ jsonSchemaExamples: [10] }),
  ),
  service_count_arp: Schema.optionalKey(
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
      .annotate({ jsonSchemaExamples: [1] }),
  ),
  service_count_icmp: Schema.optionalKey(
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
      .annotate({ jsonSchemaExamples: [1] }),
  ),
  service_count_tcp: Schema.optionalKey(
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
      .annotate({ jsonSchemaExamples: [7] }),
  ),
  service_count_udp: Schema.optionalKey(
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
      .annotate({ jsonSchemaExamples: [1] }),
  ),
  updated_at: Schema.optionalKey(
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
      .annotate({ jsonSchemaExamples: [1576300370] }),
  ),
})

export type Organization = Schema.Schema.Type<typeof OrganizationSchema>

export const ScanOptionsSchema = Schema.Struct({
  agent: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      jsonSchemaExamples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'],
    }),
  ),
  excludes: Schema.optionalKey(Schema.String),
  'host-ping': Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['false'] })),
  'max-attempts': Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['3'] })),
  'max-group-size': Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['4096'] })),
  'max-host-rate': Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['100'] })),
  'max-sockets': Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['500'] })),
  'max-ttl': Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['255'] })),
  nameservers: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['8.8.8.8'] })),
  passes: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['3'] })),
  probes: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional probe list, otherwise all probes are used',
      jsonSchemaExamples: [
        'arp,bacnet,connect,dns,echo,ike,ipmi,mdns,memcache,mssql,natpmp,netbios,pca,rdns,rpcbind,sip,snmp,ssdp,syn,ubnt,wlan-list,wsd',
      ],
    }),
  ),
  rate: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['10000'] })),
  'scan-description': Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['Scan of Wireless'] }),
  ),
  'scan-frequency': Schema.optionalKey(
    Schema.Literals(['once', 'hourly', 'daily', 'weekly', 'monthly', 'continuous']),
  ),
  'scan-grace-period': Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['4'] })),
  'scan-name': Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['My Scan'] })),
  'scan-start': Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['0'] })),
  'scan-tags': Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['owner=IT location=Texas'] }),
  ),
  screenshots: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['true'] })),
  'subnet-ping': Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['true'] })),
  'subnet-ping-net-size': Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['256'] }),
  ),
  'subnet-ping-sample-rate': Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['3'] }),
  ),
  targets: Schema.String.annotate({ jsonSchemaExamples: ['defaults'] }),
  'tcp-excludes': Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['9500'] })),
  'tcp-ports': Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['1-1000,5000-6000'] }),
  ),
})

export type ScanOptions = Schema.Schema.Type<typeof ScanOptionsSchema>

export const ScanTemplateSchema = Schema.Struct({
  acl: Schema.Unknown.annotate({
    jsonSchemaExamples: [{ 'e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8': 'user' }],
  }),
  agent_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      jsonSchemaExamples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'],
    }),
  ),
  client_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      jsonSchemaExamples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'],
    }),
  ),
  created_at: Schema.optionalKey(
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
      .annotate({ jsonSchemaExamples: [1576300370] }),
  ),
  created_by: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
    ).annotate({ jsonSchemaExamples: ['user@example.com'] }),
  ),
  created_by_user_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      jsonSchemaExamples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'],
    }),
  ),
  cruncher_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      jsonSchemaExamples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'],
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['My Scan Template'] }),
  ),
  error: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['agent unavailable'] })),
  global: Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
  grace_period: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['4'] })),
  hidden: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
  hosted_zone_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      jsonSchemaExamples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'],
    }),
  ),
  id: Schema.String.check(Schema.isUUID()).annotate({
    jsonSchemaExamples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'],
  }),
  linked_task_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [1] }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['My Scan Template'] })),
  organization_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      jsonSchemaExamples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'],
    }),
  ),
  params: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  parent_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      jsonSchemaExamples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'],
    }),
  ),
  recur: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
  recur_frequency: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['hour'] })),
  recur_last: Schema.optionalKey(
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
      .annotate({ jsonSchemaExamples: [1576300370] }),
  ),
  recur_last_task_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      jsonSchemaExamples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'],
    }),
  ),
  recur_next: Schema.optionalKey(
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
      .annotate({ jsonSchemaExamples: [1576300370] }),
  ),
  site_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      jsonSchemaExamples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'],
    }),
  ),
  size_data: Schema.optionalKey(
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
      .annotate({ jsonSchemaExamples: [0] }),
  ),
  size_results: Schema.optionalKey(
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
      .annotate({ jsonSchemaExamples: [0] }),
  ),
  size_site: Schema.optionalKey(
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
      .annotate({ jsonSchemaExamples: [0] }),
  ),
  source_id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1'] })),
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
      .annotate({ jsonSchemaExamples: [1576300370] }),
  ),
  stats: Schema.optionalKey(Schema.Unknown),
  status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['processed'] })),
  template_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      jsonSchemaExamples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'],
    }),
  ),
  type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['scan'] })),
  updated_at: Schema.optionalKey(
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
      .annotate({ jsonSchemaExamples: [1576300370] }),
  ),
})

export type ScanTemplate = Schema.Schema.Type<typeof ScanTemplateSchema>

export const ScanTemplateOptionsSchema = Schema.Struct({
  acl: Schema.Unknown.annotate({
    jsonSchemaExamples: [{ 'e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8': 'user' }],
  }),
  description: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['My Scan Template'] }),
  ),
  global: Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
  name: Schema.String.annotate({ jsonSchemaExamples: ['My Scan Template'] }),
  params: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
})

export type ScanTemplateOptions = Schema.Schema.Type<typeof ScanTemplateOptionsSchema>

export const SearchSchema = Schema.Struct({
  search: Schema.String.annotate({ jsonSchemaExamples: ['alive:true and os:windows'] }),
})

export type Search = Schema.Schema.Type<typeof SearchSchema>

export const ServiceSchema = Schema.Struct({
  addresses: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['192.168.0.1'] })),
  ),
  addresses_extra: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['192.168.100.1'] })),
  ),
  agent_name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['LAPTOP-F4P1R6'] })),
  alive: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
  attributes: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  comments: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['File Server'] })),
  created_at: Schema.optionalKey(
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
      .annotate({ jsonSchemaExamples: [1576300370] }),
  ),
  credentials: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  detected_by: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['icmp'] })),
  domains: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['CORPNET'] })),
  ),
  first_seen: Schema.optionalKey(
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
      .annotate({ jsonSchemaExamples: [1576300370] }),
  ),
  hw: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Dell PowerEdge 2500'] })),
  id: Schema.String.check(Schema.isUUID()).annotate({
    jsonSchemaExamples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'],
  }),
  last_agent_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      jsonSchemaExamples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'],
    }),
  ),
  last_seen: Schema.optionalKey(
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
      .annotate({ jsonSchemaExamples: [1576300370] }),
  ),
  last_task_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      jsonSchemaExamples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'],
    }),
  ),
  lowest_rtt: Schema.optionalKey(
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
      .annotate({ jsonSchemaExamples: [1] }),
  ),
  lowest_ttl: Schema.optionalKey(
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
      .annotate({ jsonSchemaExamples: [0] }),
  ),
  mac_vendors: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['Dell'] })),
  ),
  macs: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isPattern(/^(?:[0-9A-F]{2}:){5}[0-9A-F]{2}$|^(?:[0-9a-f]{2}:){5}[0-9a-f]{2}$/),
      ).annotate({ jsonSchemaExamples: ['11:22:33:44:55:66'] }),
    ),
  ),
  names: Schema.optionalKey(Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['www'] }))),
  newest_mac: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^(?:[0-9A-F]{2}:){5}[0-9A-F]{2}$|^(?:[0-9a-f]{2}:){5}[0-9a-f]{2}$/),
    ).annotate({ jsonSchemaExamples: ['11:22:33:44:55:66'] }),
  ),
  newest_mac_age: Schema.optionalKey(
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
      .annotate({ jsonSchemaExamples: [1304035200000000000] }),
  ),
  newest_mac_vendor: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['Intel Corporate'] }),
  ),
  org_name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Test Labs'] })),
  organization_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      jsonSchemaExamples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'],
    }),
  ),
  os: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Ubuntu Linux'] })),
  os_version: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [18.04] })),
  rtts: Schema.optionalKey(Schema.Unknown),
  service_address: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['192.168.0.1'] }),
  ),
  service_asset_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      jsonSchemaExamples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'],
    }),
  ),
  service_count: Schema.optionalKey(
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
      .annotate({ jsonSchemaExamples: [10] }),
  ),
  service_count_arp: Schema.optionalKey(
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
      .annotate({ jsonSchemaExamples: [1] }),
  ),
  service_count_icmp: Schema.optionalKey(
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
      .annotate({ jsonSchemaExamples: [1] }),
  ),
  service_count_tcp: Schema.optionalKey(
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
      .annotate({ jsonSchemaExamples: [7] }),
  ),
  service_count_udp: Schema.optionalKey(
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
      .annotate({ jsonSchemaExamples: [1] }),
  ),
  service_created_at: Schema.optionalKey(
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
      .annotate({ jsonSchemaExamples: [1576300370] }),
  ),
  service_data: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  service_id: Schema.String.check(Schema.isUUID()).annotate({
    jsonSchemaExamples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'],
  }),
  service_link: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['http://192.168.0.1:80/'] }),
  ),
  service_port: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [80] })),
  service_ports_products: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['bind'] })),
  ),
  service_ports_protocols: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['ssh'] })),
  ),
  service_ports_tcp: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [22] })),
  ),
  service_ports_udp: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [53] })),
  ),
  service_protocol: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['http tls'] }),
  ),
  service_screenshot_link: Schema.optionalKey(Schema.String),
  service_summary: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['Login Page'] }),
  ),
  service_transport: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['tcp'] })),
  service_updated_at: Schema.optionalKey(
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
      .annotate({ jsonSchemaExamples: [1576300370] }),
  ),
  service_vhost: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['www'] })),
  services: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Record(Schema.String, Schema.String)),
  ),
  site_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      jsonSchemaExamples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'],
    }),
  ),
  site_name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Primary'] })),
  tags: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Server'] })),
  updated_at: Schema.optionalKey(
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
      .annotate({ jsonSchemaExamples: [1576300370] }),
  ),
})

export type Service = Schema.Schema.Type<typeof ServiceSchema>

export const SiteSchema = Schema.Struct({
  created_at: Schema.optionalKey(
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
      .annotate({ jsonSchemaExamples: [1576300370] }),
  ),
  description: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Headquarters'] })),
  excludes: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['192.168.0.5'] })),
  id: Schema.String.check(Schema.isUUID()).annotate({
    jsonSchemaExamples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'],
  }),
  name: Schema.String.annotate({ jsonSchemaExamples: ['Primary'] }),
  permanent: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
  scope: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['192.168.0.0/24'] })),
  subnets: Schema.optionalKey(Schema.Unknown),
  updated_at: Schema.optionalKey(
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
      .annotate({ jsonSchemaExamples: [1576300370] }),
  ),
})

export type Site = Schema.Schema.Type<typeof SiteSchema>

export const SiteOptionsSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['County Office'] }),
  ),
  excludes: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['192.168.10.1'] })),
  name: Schema.String.annotate({ jsonSchemaExamples: ['New Site'] }),
  scope: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['192.168.10.0/24'] })),
})

export type SiteOptions = Schema.Schema.Type<typeof SiteOptionsSchema>

export const StatusMessageSchema = Schema.Struct({})

export type StatusMessage = Schema.Schema.Type<typeof StatusMessageSchema>

export const TaskSchema = Schema.Struct({
  agent_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      jsonSchemaExamples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'],
    }),
  ),
  client_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      jsonSchemaExamples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'],
    }),
  ),
  created_at: Schema.optionalKey(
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
      .annotate({ jsonSchemaExamples: [1576300370] }),
  ),
  created_by: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
    ).annotate({ jsonSchemaExamples: ['user@example.com'] }),
  ),
  created_by_user_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      jsonSchemaExamples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'],
    }),
  ),
  cruncher_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      jsonSchemaExamples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'],
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['Scan the headquarters hourly'] }),
  ),
  error: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['agent unavailable'] })),
  hidden: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
  id: Schema.String.check(Schema.isUUID()).annotate({
    jsonSchemaExamples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'],
  }),
  name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Hourly Scan'] })),
  organization_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      jsonSchemaExamples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'],
    }),
  ),
  params: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  parent_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      jsonSchemaExamples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'],
    }),
  ),
  recur: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
  recur_frequency: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['hour'] })),
  recur_last: Schema.optionalKey(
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
      .annotate({ jsonSchemaExamples: [1576300370] }),
  ),
  recur_last_task_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      jsonSchemaExamples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'],
    }),
  ),
  recur_next: Schema.optionalKey(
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
      .annotate({ jsonSchemaExamples: [1576300370] }),
  ),
  site_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      jsonSchemaExamples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'],
    }),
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
      )
      .annotate({ jsonSchemaExamples: [1576300370] }),
  ),
  stats: Schema.optionalKey(Schema.Unknown),
  status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['processed'] })),
  template_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      jsonSchemaExamples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'],
    }),
  ),
  type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['scan'] })),
  updated_at: Schema.optionalKey(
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
      .annotate({ jsonSchemaExamples: [1576300370] }),
  ),
})

export type Task = Schema.Schema.Type<typeof TaskSchema>

export const URLSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        jsonSchemaExamples: ['https://www.rumble.run/docs/'],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => ['url'].every((key) => key in input)))
  .annotate({ description: 'A URL to a resource' })

export type URL = Schema.Schema.Type<typeof URLSchema>

export const UserSchema = Schema.Struct({
  client_admin: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
  client_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      jsonSchemaExamples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'],
    }),
  ),
  created_at: Schema.optionalKey(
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
      .annotate({ jsonSchemaExamples: [1576300370] }),
  ),
  email: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['jsmith@example.com'] })),
  first_name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['James'] })),
  id: Schema.String.check(Schema.isUUID()).annotate({
    jsonSchemaExamples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'],
  }),
  invite_token_expiration: Schema.optionalKey(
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
      .annotate({ jsonSchemaExamples: [1576300370] }),
  ),
  last_login_at: Schema.optionalKey(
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
      .annotate({ jsonSchemaExamples: [1576300370] }),
  ),
  last_login_ip: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['192.168.0.1'] }),
  ),
  last_login_ua: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['curl/1.0'] })),
  last_name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Smith'] })),
  login_failures: Schema.optionalKey(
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
      .annotate({ jsonSchemaExamples: [0] }),
  ),
  org_default_role: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['admin'] })),
  org_roles: Schema.optionalKey(Schema.Unknown),
  reset_token_expiration: Schema.optionalKey(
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
      .annotate({ jsonSchemaExamples: [1576300370] }),
  ),
  sso_only: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
  updated_at: Schema.optionalKey(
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
      .annotate({ jsonSchemaExamples: [1576300370] }),
  ),
})

export type User = Schema.Schema.Type<typeof UserSchema>

export const UserInviteOptionsSchema = Schema.Struct({
  client_admin: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
  email: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['jsmith@example.com'] })),
  first_name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['James'] })),
  last_name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Smith'] })),
  message: Schema.optionalKey(
    Schema.String.annotate({
      jsonSchemaExamples: ['You have been invited to the Rumble Network Discovery platform'],
    }),
  ),
  org_default_role: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['admin'] })),
  org_roles: Schema.optionalKey(Schema.Unknown),
  subject: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['Welcome to Rumble'] }),
  ),
})

export type UserInviteOptions = Schema.Schema.Type<typeof UserInviteOptionsSchema>

export const UserOptionsSchema = Schema.Struct({
  client_admin: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
  email: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['jsmith@example.com'] })),
  first_name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['James'] })),
  last_name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Smith'] })),
  org_default_role: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['admin'] })),
  org_roles: Schema.optionalKey(Schema.Unknown),
})

export type UserOptions = Schema.Schema.Type<typeof UserOptionsSchema>

export const WirelessSchema = Schema.Struct({
  agent_name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['LAPTOP-F4P1R6'] })),
  authentication: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['wpa2-psk'] })),
  bssid: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^(?:[0-9A-F]{2}:){5}[0-9A-F]{2}$|^(?:[0-9a-f]{2}:){5}[0-9a-f]{2}$/),
    ).annotate({ jsonSchemaExamples: ['11:22:33:44:55:66'] }),
  ),
  channels: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['11, 158+1'] })),
  created_at: Schema.optionalKey(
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
      .annotate({ jsonSchemaExamples: [1576300370] }),
  ),
  data: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  encryption: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['aes'] })),
  essid: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({ jsonSchemaExamples: ['Free WiFi'] }),
  ),
  family: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [223344] })),
  id: Schema.String.check(Schema.isUUID()).annotate({
    jsonSchemaExamples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'],
  }),
  interface: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['wlan0'] })),
  last_agent_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      jsonSchemaExamples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'],
    }),
  ),
  last_seen: Schema.optionalKey(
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
      .annotate({ jsonSchemaExamples: [1576300370] }),
  ),
  last_task_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      jsonSchemaExamples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'],
    }),
  ),
  org_name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Test Labs'] })),
  organization_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      jsonSchemaExamples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'],
    }),
  ),
  signal: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(100),
    ).annotate({ jsonSchemaExamples: [99] }),
  ),
  site_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      jsonSchemaExamples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'],
    }),
  ),
  site_name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Primary'] })),
  type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['infrastructure'] })),
  vendor: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Ubiquiti Networks'] })),
})

export type Wireless = Schema.Schema.Type<typeof WirelessSchema>

export const BearerAuthSecurityScheme = { scheme: 'bearer', type: 'http' }

export const LicenseExpiredErrorResponse = { description: 'License has expired' }
export const NotFoundErrorResponse = { description: 'Resource not found' }
export const ProcessingErrorResponse = { description: 'Request could not be processed' }
export const StatusMessageResponse = { description: 'Summary of operation results' }
export const UnauthorizedErrorResponse = { description: 'Access token is missing or invalid' }

export const getAccountAgentsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ search: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(Schema.Array(AgentSchema)),
})

export const getAccountCredentialsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ search: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(Schema.Array(CredentialSchema)),
})

export const putAccountCredentialsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CredentialOptionsSchema),
  response: Schema.toStandardSchemaV1(CredentialSchema),
})

export const getAccountCredentialsCredentialIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ credential_id: Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(CredentialSchema),
})

export const deleteAccountCredentialsCredentialIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ credential_id: Schema.String.check(Schema.isUUID()) }),
  ),
})

export const getAccountEventsJsonHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      search: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(EventSchema)),
})

export const getAccountEventsJsonlHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      search: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(EventSchema)),
})

export const getAccountGroupsHandler = defineHandler({})

export const putAccountGroupsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(GroupPutSchema),
})

export const postAccountGroupsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(GroupPostSchema),
})

export const getAccountGroupsGroupIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ group_id: Schema.String.check(Schema.isUUID()) }),
  ),
})

export const deleteAccountGroupsGroupIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ group_id: Schema.String.check(Schema.isUUID()) }),
  ),
})

export const getAccountKeysHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(APIKeySchema)),
})

export const putAccountKeysHandler = defineHandler({
  json: Schema.toStandardSchemaV1(APIKeyOptionsSchema),
  response: Schema.toStandardSchemaV1(APIKeySchema),
})

export const getAccountKeysKeyIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ key_id: Schema.String.check(Schema.isUUID()) })),
})

export const deleteAccountKeysKeyIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ key_id: Schema.String.check(Schema.isUUID()) })),
})

export const patchAccountKeysKeyIdRotateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ key_id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(APIKeySchema),
})

export const getAccountLicenseHandler = defineHandler({})

export const getAccountOrgsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ search: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(Schema.Array(OrganizationSchema)),
})

export const putAccountOrgsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(OrgOptionsSchema),
  response: Schema.toStandardSchemaV1(OrganizationSchema),
})

export const getAccountOrgsOrgIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ org_id: Schema.String.check(Schema.isUUID()) })),
})

export const deleteAccountOrgsOrgIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ org_id: Schema.String.check(Schema.isUUID()) })),
})

export const patchAccountOrgsOrgIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ org_id: Schema.String.check(Schema.isUUID()) })),
  json: Schema.toStandardSchemaV1(OrgOptionsSchema),
  response: Schema.toStandardSchemaV1(OrganizationSchema),
})

export const deleteAccountOrgsOrgIdExportTokenHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ org_id: Schema.String.check(Schema.isUUID()) })),
})

export const patchAccountOrgsOrgIdExportTokenRotateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ org_id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(OrganizationSchema),
})

export const getAccountSitesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ search: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(Schema.Array(SiteSchema)),
})

export const getAccountSsoGroupsHandler = defineHandler({})

export const putAccountSsoGroupsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(GroupMappingSchema),
})

export const postAccountSsoGroupsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(GroupMappingSchema),
})

export const getAccountSsoGroupsGroupMappingIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ group_mapping_id: Schema.String.check(Schema.isUUID()) }),
  ),
})

export const deleteAccountSsoGroupsGroupMappingIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ group_mapping_id: Schema.String.check(Schema.isUUID()) }),
  ),
})

export const getAccountTasksHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ search: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(Schema.Array(TaskSchema)),
})

export const getAccountTasksTemplatesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ search: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(Schema.Array(ScanTemplateSchema)),
})

export const putAccountTasksTemplatesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ScanTemplateSchema),
  response: Schema.toStandardSchemaV1(ScanTemplateSchema),
})

export const postAccountTasksTemplatesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ScanTemplateOptionsSchema),
  response: Schema.toStandardSchemaV1(ScanTemplateSchema),
})

export const getAccountTasksTemplatesScanTemplateIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ scan_template_id: Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(ScanTemplateSchema),
})

export const deleteAccountTasksTemplatesScanTemplateIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ scan_template_id: Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(ScanTemplateSchema),
})

export const getAccountUsersHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(UserSchema)),
})

export const putAccountUsersHandler = defineHandler({
  json: Schema.toStandardSchemaV1(UserOptionsSchema),
  response: Schema.toStandardSchemaV1(UserSchema),
})

export const putAccountUsersInviteHandler = defineHandler({
  json: Schema.toStandardSchemaV1(UserInviteOptionsSchema),
  response: Schema.toStandardSchemaV1(UserSchema),
})

export const getAccountUsersUserIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ user_id: Schema.String.check(Schema.isUUID()) }),
  ),
})

export const deleteAccountUsersUserIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ user_id: Schema.String.check(Schema.isUUID()) }),
  ),
})

export const patchAccountUsersUserIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ user_id: Schema.String.check(Schema.isUUID()) }),
  ),
  json: Schema.toStandardSchemaV1(UserOptionsSchema),
})

export const patchAccountUsersUserIdResetLockoutHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ user_id: Schema.String.check(Schema.isUUID()) }),
  ),
})

export const patchAccountUsersUserIdResetMFAHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ user_id: Schema.String.check(Schema.isUUID()) }),
  ),
})

export const patchAccountUsersUserIdResetPasswordHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ user_id: Schema.String.check(Schema.isUUID()) }),
  ),
})

export const getExportOrgAssetsCiscoCsvHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ search: Schema.optionalKey(Schema.String) })),
})

export const getExportOrgAssetsCsvHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ search: Schema.optionalKey(Schema.String) })),
})

export const getExportOrgAssetsJsonHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      search: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(AssetSchema)),
})

export const getExportOrgAssetsJsonlHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      search: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.instanceOf(File)),
})

export const getExportOrgAssetsNmapXmlHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ search: Schema.optionalKey(Schema.String) })),
})

export const getExportOrgAssetsServicenowCsvHandler = defineHandler({})

export const getExportOrgAssetsServicenowJsonHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(AssetServiceNowSchema)),
})

export const getExportOrgAssetsSyncCreatedAssetsJsonHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      search: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      since: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ).annotate({ jsonSchemaExamples: [1576300370] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AssetsWithCheckpointSchema),
})

export const getExportOrgAssetsSyncUpdatedAssetsJsonHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      search: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      since: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ).annotate({ jsonSchemaExamples: [1576300370] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AssetsWithCheckpointSchema),
})

export const getExportOrgServicesCsvHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ search: Schema.optionalKey(Schema.String) })),
})

export const getExportOrgServicesJsonHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      search: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ServiceSchema)),
})

export const getExportOrgServicesJsonlHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      search: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.instanceOf(File)),
})

export const getExportOrgServicesServicenowCsvHandler = defineHandler({})

export const getExportOrgSitesCsvHandler = defineHandler({})

export const getExportOrgSitesJsonHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      search: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(SiteSchema)),
})

export const getExportOrgSitesJsonlHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      search: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.instanceOf(File)),
})

export const getExportOrgWirelessCsvHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ search: Schema.optionalKey(Schema.String) })),
})

export const getExportOrgWirelessJsonHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      search: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(WirelessSchema)),
})

export const getExportOrgWirelessJsonlHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      search: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.instanceOf(File)),
})

export const getOrgHandler = defineHandler({
  response: Schema.toStandardSchemaV1(OrganizationSchema),
})

export const patchOrgHandler = defineHandler({
  json: Schema.toStandardSchemaV1(OrgOptionsSchema),
  response: Schema.toStandardSchemaV1(OrganizationSchema),
})

export const getOrgAgentsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(AgentSchema)),
})

export const getOrgAgentsAgentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ agent_id: Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(AgentSchema),
})

export const deleteOrgAgentsAgentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ agent_id: Schema.String.check(Schema.isUUID()) }),
  ),
})

export const patchOrgAgentsAgentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ agent_id: Schema.String.check(Schema.isUUID()) }),
  ),
  json: Schema.toStandardSchemaV1(AgentSiteIDSchema),
  response: Schema.toStandardSchemaV1(AgentSchema),
})

export const postOrgAgentsAgentIdUpdateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ agent_id: Schema.String.check(Schema.isUUID()) }),
  ),
})

export const getOrgAssetsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ search: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(Schema.Array(AssetSchema)),
})

export const postOrgAssetsBulkClearTagsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(SearchSchema),
  response: Schema.toStandardSchemaV1(Schema.suspend(() => StatusMessageResponse)),
})

export const patchOrgAssetsBulkTagsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(AssetTagsWithSearchSchema),
  response: Schema.toStandardSchemaV1(Schema.suspend(() => StatusMessageResponse)),
})

export const getOrgAssetsTopHwCsvHandler = defineHandler({})

export const getOrgAssetsTopOsCsvHandler = defineHandler({})

export const getOrgAssetsTopTagsCsvHandler = defineHandler({})

export const getOrgAssetsTopTypesCsvHandler = defineHandler({})

export const getOrgAssetsAssetIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ asset_id: Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(AssetSchema),
})

export const deleteOrgAssetsAssetIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ asset_id: Schema.String.check(Schema.isUUID()) }),
  ),
})

export const patchOrgAssetsAssetIdCommentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ asset_id: Schema.String.check(Schema.isUUID()) }),
  ),
  json: Schema.toStandardSchemaV1(AssetCommentsSchema),
  response: Schema.toStandardSchemaV1(AssetSchema),
})

export const patchOrgAssetsAssetIdTagsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ asset_id: Schema.String.check(Schema.isUUID()) }),
  ),
  json: Schema.toStandardSchemaV1(AssetTagsSchema),
  response: Schema.toStandardSchemaV1(AssetSchema),
})

export const getOrgKeyHandler = defineHandler({ response: Schema.toStandardSchemaV1(APIKeySchema) })

export const deleteOrgKeyHandler = defineHandler({})

export const patchOrgKeyRotateHandler = defineHandler({
  response: Schema.toStandardSchemaV1(APIKeySchema),
})

export const getOrgServicesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ search: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(Schema.Array(ServiceSchema)),
})

export const getOrgServicesSubnetStatsCsvHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ mask: Schema.optionalKey(Schema.String) })),
})

export const getOrgServicesTopProductsCsvHandler = defineHandler({})

export const getOrgServicesTopProtocolsCsvHandler = defineHandler({})

export const getOrgServicesTopTcpCsvHandler = defineHandler({})

export const getOrgServicesTopUdpCsvHandler = defineHandler({})

export const getOrgServicesServiceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ service_id: Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(ServiceSchema),
})

export const deleteOrgServicesServiceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ service_id: Schema.String.check(Schema.isUUID()) }),
  ),
})

export const getOrgSitesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(SiteSchema)),
})

export const putOrgSitesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(SiteOptionsSchema),
  response: Schema.toStandardSchemaV1(SiteSchema),
})

export const getOrgSitesSiteIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ site_id: Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(SiteSchema),
})

export const deleteOrgSitesSiteIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ site_id: Schema.String.check(Schema.isUUID()) }),
  ),
})

export const patchOrgSitesSiteIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ site_id: Schema.String.check(Schema.isUUID()) }),
  ),
  json: Schema.toStandardSchemaV1(SiteOptionsSchema),
  response: Schema.toStandardSchemaV1(SiteSchema),
})

export const putOrgSitesSiteIdImportHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ site_id: Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(TaskSchema),
})

export const putOrgSitesSiteIdImportNessusHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ site_id: Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(TaskSchema),
})

export const putOrgSitesSiteIdScanHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ site_id: Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(TaskSchema),
})

export const getOrgTasksHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(Schema.String),
      search: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(TaskSchema)),
})

export const getOrgTasksTaskIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ task_id: Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(TaskSchema),
})

export const patchOrgTasksTaskIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ task_id: Schema.String.check(Schema.isUUID()) }),
  ),
  json: Schema.toStandardSchemaV1(TaskSchema),
  response: Schema.toStandardSchemaV1(TaskSchema),
})

export const getOrgTasksTaskIdChangesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ task_id: Schema.String.check(Schema.isUUID()) }),
  ),
})

export const getOrgTasksTaskIdDataHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ task_id: Schema.String.check(Schema.isUUID()) }),
  ),
})

export const postOrgTasksTaskIdHideHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ task_id: Schema.String.check(Schema.isUUID()) }),
  ),
})

export const getOrgTasksTaskIdLogHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ task_id: Schema.String.check(Schema.isUUID()) }),
  ),
})

export const postOrgTasksTaskIdStopHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ task_id: Schema.String.check(Schema.isUUID()) }),
  ),
})

export const getOrgWirelessHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ search: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(Schema.Array(WirelessSchema)),
})

export const getOrgWirelessWirelessIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ wireless_id: Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(WirelessSchema),
})

export const deleteOrgWirelessWirelessIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ wireless_id: Schema.String.check(Schema.isUUID()) }),
  ),
})

export const getReleasesAgentVersionHandler = defineHandler({
  response: Schema.toStandardSchemaV1(ComponentVersionSchema),
})

export const getReleasesPlatformVersionHandler = defineHandler({
  response: Schema.toStandardSchemaV1(ComponentVersionSchema),
})

export const getReleasesScannerVersionHandler = defineHandler({
  response: Schema.toStandardSchemaV1(ComponentVersionSchema),
})
