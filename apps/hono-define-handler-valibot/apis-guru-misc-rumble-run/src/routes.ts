import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const APIKeySchema = v.object({
  client_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
    ),
  ),
  comment: v.optional(
    v.pipe(v.string(), v.metadata({ examples: ['API key used for Splunk integration'] })),
  ),
  counter: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [1] }),
    ),
  ),
  created_at: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [1576300370] }),
    ),
  ),
  created_by: v.optional(
    v.pipe(v.pipe(v.string(), v.email()), v.metadata({ examples: ['user@example.com'] })),
  ),
  id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.metadata({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
  ),
  inactive: v.optional(v.pipe(v.boolean(), v.metadata({ examples: ['tue'] }))),
  last_used_at: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [0] }),
    ),
  ),
  last_used_ip: v.optional(v.pipe(v.string(), v.metadata({ examples: ['127.0.0.1'] }))),
  last_used_ua: v.optional(v.pipe(v.string(), v.metadata({ examples: ['curl/7.44.1'] }))),
  organization_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
    ),
  ),
  token: v.optional(v.pipe(v.string(), v.metadata({ examples: ['CTXXXXXXXXXXXXX'] }))),
  type: v.optional(v.pipe(v.string(), v.metadata({ examples: ['org'] }))),
  usage_limit: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [10000] }),
    ),
  ),
  usage_today: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [100] }),
    ),
  ),
})

export type APIKey = v.InferOutput<typeof APIKeySchema>

export const APIKeyOptionsSchema = v.partial(
  v.object({
    comment: v.pipe(v.string(), v.metadata({ examples: ['Splunk integration key'] })),
    organization_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
    ),
  }),
)

export type APIKeyOptions = v.InferOutput<typeof APIKeyOptionsSchema>

export const AWSCredentialFieldsSchema = v.object({
  access_key: v.pipe(
    v.string(),
    v.metadata({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
  ),
  regions: v.optional(v.pipe(v.string(), v.metadata({ examples: ['us-west-1, us-east-2'] }))),
  role: v.optional(v.pipe(v.string(), v.metadata({ examples: ['rumble-role'] }))),
  secret_access_key: v.pipe(
    v.string(),
    v.metadata({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
  ),
  use_cross_account_org: v.optional(v.pipe(v.string(), v.metadata({ examples: ['true'] }))),
})

export type AWSCredentialFields = v.InferOutput<typeof AWSCredentialFieldsSchema>

export const AgentSchema = v.object({
  arch: v.optional(v.pipe(v.string(), v.metadata({ examples: ['amd64'] }))),
  client_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
    ),
  ),
  connected: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [true] }))),
  created_at: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [1576300370] }),
    ),
  ),
  deactivated_at: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [0] }),
    ),
  ),
  external_ip: v.optional(v.pipe(v.string(), v.metadata({ examples: ['1.1.1.1'] }))),
  host_id: v.optional(
    v.pipe(v.string(), v.metadata({ examples: ['6f9e6fe52271da70962e007183c5c9c9'] })),
  ),
  hub_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
    ),
  ),
  id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.metadata({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
  ),
  inactive: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
  internal_ip: v.optional(v.pipe(v.string(), v.metadata({ examples: ['192.168.0.1'] }))),
  last_checkin: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [1576300370] }),
    ),
  ),
  name: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
        ),
      ),
      v.metadata({ examples: ['RUMBLE-AGENT'] }),
    ),
  ),
  organization_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
    ),
  ),
  os: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Windows'] }))),
  site_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
    ),
  ),
  system_info: v.optional(v.any()),
  updated_at: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [1576300370] }),
    ),
  ),
  version: v.optional(
    v.pipe(
      v.string(),
      v.metadata({
        examples: ['1.2.3 (build 20191219224016) [fc50c5eefdc3ff5c60533c3c345d14d336396272]'],
      }),
    ),
  ),
})

export type Agent = v.InferOutput<typeof AgentSchema>

export const AgentSiteIDSchema = v.object({
  site_id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.metadata({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
  ),
})

export type AgentSiteID = v.InferOutput<typeof AgentSiteIDSchema>

export const AssetSchema = v.pipe(
  v.looseObject({
    addresses: v.optional(v.array(v.pipe(v.string(), v.metadata({ examples: ['192.168.0.1'] })))),
    addresses_extra: v.optional(
      v.array(v.pipe(v.string(), v.metadata({ examples: ['192.168.100.1'] }))),
    ),
    agent_name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['LAPTOP-F4P1R6'] }))),
    alive: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [true] }))),
    attributes: v.optional(v.record(v.string(), v.string())),
    comments: v.optional(v.pipe(v.string(), v.metadata({ examples: ['File Server'] }))),
    created_at: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.metadata({ examples: [1576300370] }),
      ),
    ),
    credentials: v.optional(v.record(v.string(), v.string())),
    detected_by: v.optional(v.pipe(v.string(), v.metadata({ examples: ['icmp'] }))),
    domains: v.optional(v.array(v.pipe(v.string(), v.metadata({ examples: ['www'] })))),
    first_seen: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.metadata({ examples: [1576300370] }),
      ),
    ),
    hw: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Dell PowerEdge 2500'] }))),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
    ),
    last_agent_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
      ),
    ),
    last_seen: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.metadata({ examples: [1576300370] }),
      ),
    ),
    last_task_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
      ),
    ),
    lowest_rtt: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.metadata({ examples: [1] }),
      ),
    ),
    lowest_ttl: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.metadata({ examples: [0] }),
      ),
    ),
    mac_vendors: v.optional(v.array(v.pipe(v.string(), v.metadata({ examples: ['Dell'] })))),
    macs: v.optional(
      v.array(v.pipe(v.pipe(v.string(), v.mac()), v.metadata({ examples: ['11:22:33:44:55:66'] }))),
    ),
    names: v.optional(v.array(v.pipe(v.string(), v.metadata({ examples: ['www'] })))),
    newest_mac: v.optional(
      v.pipe(v.pipe(v.string(), v.mac()), v.metadata({ examples: ['11:22:33:44:55:66'] })),
    ),
    newest_mac_age: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.metadata({ examples: [1304035200000000000] }),
      ),
    ),
    newest_mac_vendor: v.optional(
      v.pipe(v.string(), v.metadata({ examples: ['Intel Corporate'] })),
    ),
    org_name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Test Labs'] }))),
    organization_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
      ),
    ),
    os: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Ubuntu Linux'] }))),
    os_version: v.optional(v.pipe(v.string(), v.metadata({ examples: [18.04] }))),
    rtts: v.optional(v.any()),
    service_count: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.metadata({ examples: [10] }),
      ),
    ),
    service_count_arp: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.metadata({ examples: [1] }),
      ),
    ),
    service_count_icmp: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.metadata({ examples: [1] }),
      ),
    ),
    service_count_tcp: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.metadata({ examples: [7] }),
      ),
    ),
    service_count_udp: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.metadata({ examples: [1] }),
      ),
    ),
    service_ports_products: v.optional(
      v.array(v.pipe(v.string(), v.metadata({ examples: ['bind'] }))),
    ),
    service_ports_protocols: v.optional(
      v.array(v.pipe(v.string(), v.metadata({ examples: ['ssh'] }))),
    ),
    service_ports_tcp: v.optional(v.array(v.pipe(v.string(), v.metadata({ examples: [22] })))),
    service_ports_udp: v.optional(v.array(v.pipe(v.string(), v.metadata({ examples: [53] })))),
    services: v.optional(v.record(v.string(), v.record(v.string(), v.string()))),
    site_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
      ),
    ),
    site_name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Primary'] }))),
    tags: v.optional(v.record(v.string(), v.string())),
    type: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Server'] }))),
    updated_at: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.metadata({ examples: [1576300370] }),
      ),
    ),
  }),
  v.check((input) => ['version'].every((key) => key in input)),
)

export type Asset = v.InferOutput<typeof AssetSchema>

export const AssetCommentsSchema = v.object({
  comments: v.pipe(v.string(), v.metadata({ examples: ['Sales Laptop'] })),
})

export type AssetComments = v.InferOutput<typeof AssetCommentsSchema>

export const AssetServiceNowSchema = v.object({
  addresses_extra: v.optional(
    v.pipe(v.string(), v.metadata({ examples: ['192.168.0.5;192.168.0.3'] })),
  ),
  addresses_scope: v.optional(
    v.pipe(v.string(), v.metadata({ examples: ['192.168.100.1;192.168.100.2'] })),
  ),
  alive: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [true] }))),
  asset_id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.metadata({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
  ),
  comments: v.optional(v.pipe(v.string(), v.metadata({ examples: ['File Server'] }))),
  detected_by: v.optional(v.pipe(v.string(), v.metadata({ examples: ['icmp'] }))),
  domains: v.optional(
    v.pipe(v.string(), v.metadata({ examples: ['rumble.run;rumble.local.lan'] })),
  ),
  first_discovered: v.optional(
    v.pipe(v.string(), v.metadata({ examples: ['2006-01-02 15:04:05'] })),
  ),
  hw_product: v.optional(v.pipe(v.string(), v.metadata({ examples: ['PowerEdge'] }))),
  hw_vendor: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Dell'] }))),
  hw_version: v.optional(v.pipe(v.string(), v.metadata({ examples: [2] }))),
  ip_address: v.optional(v.pipe(v.string(), v.metadata({ examples: ['192.168.0.1'] }))),
  last_discovered: v.optional(
    v.pipe(v.string(), v.metadata({ examples: ['2006-01-02 15:04:05'] })),
  ),
  last_updated: v.optional(v.pipe(v.string(), v.metadata({ examples: ['2006-01-02 15:04:05'] }))),
  lowest_rtt: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [1] }),
    ),
  ),
  lowest_ttl: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [0] }),
    ),
  ),
  mac_address: v.optional(
    v.pipe(v.pipe(v.string(), v.mac()), v.metadata({ examples: ['11:22:33:44:55:66'] })),
  ),
  mac_manufacturer: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Dell'] }))),
  mac_vendors: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Dell'] }))),
  macs: v.optional(
    v.pipe(v.pipe(v.string(), v.mac()), v.metadata({ examples: ['11:22:33:44:55:66'] })),
  ),
  name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['www;server'] }))),
  newest_mac_age: v.optional(v.pipe(v.string(), v.metadata({ examples: ['2020-01-01'] }))),
  organization: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Headquarters'] }))),
  os_product: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Windows 10'] }))),
  os_vendor: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Microsoft'] }))),
  os_version: v.optional(v.pipe(v.string(), v.metadata({ examples: [1903] }))),
  service_count: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [10] }),
    ),
  ),
  service_count_arp: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [1] }),
    ),
  ),
  service_count_icmp: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [1] }),
    ),
  ),
  service_count_tcp: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [7] }),
    ),
  ),
  service_count_udp: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [1] }),
    ),
  ),
  site: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Primary'] }))),
  sys_class_name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['cmdb_ci_iot'] }))),
  tags: v.optional(v.pipe(v.string(), v.metadata({ examples: ['owner=IT;location=Austin'] }))),
  type: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Server'] }))),
})

export type AssetServiceNow = v.InferOutput<typeof AssetServiceNowSchema>

export const AssetTagsSchema = v.object({
  tags: v.pipe(v.string(), v.metadata({ examples: ['ThisTag=Value -OldTag'] })),
})

export type AssetTags = v.InferOutput<typeof AssetTagsSchema>

export const AssetTagsWithSearchSchema = v.object({
  search: v.pipe(v.string(), v.metadata({ examples: ['alive:true and os:windows'] })),
  tags: v.pipe(v.string(), v.metadata({ examples: ['ThisTag=Value -OldTag'] })),
})

export type AssetTagsWithSearch = v.InferOutput<typeof AssetTagsWithSearchSchema>

export const AssetsWithCheckpointSchema = v.object({
  assets: v.array(AssetSchema),
  since: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.metadata({ examples: [1576300370] }),
  ),
})

export type AssetsWithCheckpoint = v.InferOutput<typeof AssetsWithCheckpointSchema>

export const AzureClientSecretCredentialFieldsSchema = v.object({
  client_id: v.pipe(v.string(), v.metadata({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] })),
  client_secret: v.pipe(
    v.string(),
    v.metadata({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
  ),
  multi_subscription: v.optional(v.pipe(v.string(), v.metadata({ examples: ['true'] }))),
  subscription_id: v.optional(
    v.pipe(v.string(), v.metadata({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] })),
  ),
  tenant_id: v.pipe(v.string(), v.metadata({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] })),
})

export type AzureClientSecretCredentialFields = v.InferOutput<
  typeof AzureClientSecretCredentialFieldsSchema
>

export const AzureUsernamePasswordCredentialFieldsSchema = v.object({
  client_id: v.pipe(v.string(), v.metadata({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] })),
  password: v.pipe(v.string(), v.metadata({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] })),
  tenant_id: v.pipe(v.string(), v.metadata({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] })),
  username: v.pipe(v.string(), v.metadata({ examples: ['user@example.com'] })),
})

export type AzureUsernamePasswordCredentialFields = v.InferOutput<
  typeof AzureUsernamePasswordCredentialFieldsSchema
>

export const CensysCredentialFieldsSchema = v.object({
  api_url: v.optional(v.pipe(v.string(), v.metadata({ examples: ['https://search.censys.io'] }))),
  client_id: v.pipe(v.string(), v.metadata({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] })),
  client_secret: v.pipe(
    v.string(),
    v.metadata({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
  ),
})

export type CensysCredentialFields = v.InferOutput<typeof CensysCredentialFieldsSchema>

export const ComponentVersionSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['agent'] })),
    version: v.pipe(v.string(), v.metadata({ examples: ['1.0.0'] })),
  }),
  v.description('A component ID and version'),
)

export type ComponentVersion = v.InferOutput<typeof ComponentVersionSchema>

export const CredentialSchema = v.object({
  acl: v.optional(
    v.pipe(v.any(), v.metadata({ examples: [{ 'e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8': 'user' }] })),
  ),
  cidrs: v.optional(
    v.pipe(v.array(v.string()), v.metadata({ examples: [['10.0.0.47/32', '192.168.1.0/24']] })),
  ),
  client_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
    ),
  ),
  created_at: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [1576300370] }),
    ),
  ),
  created_by_email: v.optional(
    v.pipe(v.pipe(v.string(), v.email()), v.metadata({ examples: ['user@example.com'] })),
  ),
  created_by_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
    ),
  ),
  global: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
  id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.metadata({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
  ),
  last_used_at: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [1576300370] }),
    ),
  ),
  last_used_by_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
    ),
  ),
  name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['credentials_name'] }))),
  type: v.optional(
    v.pipe(
      v.picklist([
        'miradore_api_key_v1',
        'aws_access_secret',
        'crowdstrike_api_key',
        'azure_client_secret',
        'azure_username_password',
        'censys_search_api_key',
        'snmpv2_community',
        'snmpv3_credential',
        'vmware_username_password',
      ]),
      v.description('The service the credentials are for.'),
    ),
  ),
})

export type Credential = v.InferOutput<typeof CredentialSchema>

export const MiradoreCredentialFieldsSchema = v.object({
  api_key: v.pipe(v.string(), v.metadata({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] })),
  hostname: v.pipe(v.string(), v.metadata({ examples: ['yourcompanyinc.online.miradore.com'] })),
})

export type MiradoreCredentialFields = v.InferOutput<typeof MiradoreCredentialFieldsSchema>

export const CrowdstrikeCredentialFieldsSchema = v.object({
  api_url: v.pipe(v.string(), v.metadata({ examples: ['example.crowdstrike.com'] })),
  client_id: v.pipe(v.string(), v.metadata({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] })),
  client_secret: v.pipe(
    v.string(),
    v.metadata({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
  ),
})

export type CrowdstrikeCredentialFields = v.InferOutput<typeof CrowdstrikeCredentialFieldsSchema>

export const SNMPv2CommunitiesCredentialFieldsSchema = v.object({
  community: v.pipe(v.string(), v.metadata({ examples: ['public,private'] })),
})

export type SNMPv2CommunitiesCredentialFields = v.InferOutput<
  typeof SNMPv2CommunitiesCredentialFieldsSchema
>

export const SNMPv3CredentialFieldsSchema = v.object({
  'auth-passphrase': v.optional(v.pipe(v.string(), v.metadata({ examples: ['authpass'] }))),
  'auth-protocol': v.optional(v.pipe(v.string(), v.metadata({ examples: ['sha'] }))),
  context: v.optional(v.pipe(v.string(), v.metadata({ examples: ['vlan-32'] }))),
  'privacy-passphrase': v.optional(v.pipe(v.string(), v.metadata({ examples: ['privpass'] }))),
  'privacy-protocol': v.optional(v.pipe(v.string(), v.metadata({ examples: ['aes'] }))),
  username: v.pipe(v.string(), v.metadata({ examples: ['user'] })),
})

export type SNMPv3CredentialFields = v.InferOutput<typeof SNMPv3CredentialFieldsSchema>

export const VMwareCredentialFieldsSchema = v.object({
  insecure: v.optional(v.pipe(v.string(), v.metadata({ examples: ['true'] }))),
  password: v.pipe(v.string(), v.metadata({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] })),
  thumbprints: v.optional(v.pipe(v.string(), v.metadata({ examples: ['IP=SHA256:B64HASH'] }))),
  username: v.pipe(v.string(), v.metadata({ examples: ['user'] })),
})

export type VMwareCredentialFields = v.InferOutput<typeof VMwareCredentialFieldsSchema>

export const CredentialFieldsSchema = v.union([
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

export type CredentialFields = v.InferOutput<typeof CredentialFieldsSchema>

export const CredentialOptionsSchema = v.partial(
  v.object({
    acl: v.pipe(
      v.any(),
      v.metadata({
        examples: [
          {
            'e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8': 'user',
            'e77602e0-3fb8-4734-aef9-fbc6fdcb0fa9': 'none',
          },
        ],
      }),
    ),
    cidrs: v.pipe(v.string(), v.metadata({ examples: ['10.0.0.17/32, 192.168.1.0/24'] })),
    global: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
    name: v.pipe(v.string(), v.metadata({ examples: ['credentials_name'] })),
    secret: CredentialFieldsSchema,
    type: v.pipe(
      v.picklist(['miradore_api_key_v1', 'aws_access_secret']),
      v.metadata({ examples: ['miradore_api_key_v1'] }),
    ),
  }),
)

export type CredentialOptions = v.InferOutput<typeof CredentialOptionsSchema>

export const EventSchema = v.partial(
  v.object({
    action: v.pipe(v.string(), v.metadata({ examples: ['login'] })),
    client_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
    ),
    created_at: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [1576300370] }),
    ),
    details: v.any(),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
    ),
    organization_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
    ),
    processed_at: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [0] }),
    ),
    processor_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
    ),
    site_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
    ),
    source_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
    ),
    source_name: v.pipe(v.string(), v.metadata({ examples: ['SiteName'] })),
    source_type: v.pipe(v.string(), v.metadata({ examples: ['api'] })),
    state: v.pipe(v.string(), v.metadata({ examples: ['SiteName'] })),
    success: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
    target_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
    ),
    target_name: v.pipe(v.string(), v.metadata({ examples: ['SiteName'] })),
    target_type: v.pipe(v.string(), v.metadata({ examples: ['api'] })),
  }),
)

export type Event = v.InferOutput<typeof EventSchema>

export const GroupSchema = v.object({
  created_at: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [1576300370] }),
    ),
  ),
  created_by_email: v.optional(
    v.pipe(v.string(), v.metadata({ examples: ['jsmith@example.com'] })),
  ),
  description: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Viewers Group'] }))),
  expires_at: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [1576300370] }),
    ),
  ),
  id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.metadata({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
  ),
  name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Viewers'] }))),
  org_default_role: v.optional(v.pipe(v.string(), v.metadata({ examples: ['admin'] }))),
  org_roles: v.optional(v.any()),
  role_summary: v.optional(v.pipe(v.string(), v.metadata({ examples: ['all:viewer'] }))),
  updated_at: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [1576300370] }),
    ),
  ),
  user_count: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [2] }),
    ),
  ),
})

export type Group = v.InferOutput<typeof GroupSchema>

export const GroupMappingSchema = v.object({
  created_at: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [1576300370] }),
    ),
  ),
  created_by_email: v.optional(
    v.pipe(v.string(), v.metadata({ examples: ['jsmith@example.com'] })),
  ),
  description: v.optional(
    v.pipe(v.string(), v.metadata({ examples: ['Maps basic-attribute to Viewers Group'] })),
  ),
  group_id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.metadata({ examples: ['2b096711-4d28-4417-8635-64af4f62c1ae'] }),
  ),
  group_name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Viewers Group'] }))),
  id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.metadata({ examples: ['f6cfb91a-52ea-4a86-bf9a-5a891a26f52b'] }),
  ),
  sso_attribute: v.pipe(v.string(), v.metadata({ examples: ['basic-attribute'] })),
  sso_value: v.pipe(v.string(), v.metadata({ examples: ['basic-attribute-value'] })),
  updated_at: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [1576300370] }),
    ),
  ),
})

export type GroupMapping = v.InferOutput<typeof GroupMappingSchema>

export const GroupPostSchema = v.partial(
  v.object({
    description: v.pipe(v.string(), v.metadata({ examples: ['Viewers Group'] })),
    expires_at: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [1576300370] }),
    ),
    name: v.pipe(v.string(), v.metadata({ examples: ['Viewers'] })),
    org_default_role: v.pipe(v.string(), v.metadata({ examples: ['admin'] })),
    org_roles: v.pipe(
      v.any(),
      v.metadata({
        examples: [
          {
            '1a5e612e-4d64-45fe-aa3e-afba5cf3b9bf': 'viewer',
            'fd6d6662-732b-4c4b-8331-051178994384': 'admin',
          },
        ],
      }),
    ),
  }),
)

export type GroupPost = v.InferOutput<typeof GroupPostSchema>

export const GroupPutSchema = v.partial(
  v.object({
    description: v.pipe(v.string(), v.metadata({ examples: ['Viewers Group'] })),
    expires_at: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [1576300370] }),
    ),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
    ),
    name: v.pipe(v.string(), v.metadata({ examples: ['Viewers'] })),
    org_default_role: v.pipe(v.string(), v.metadata({ examples: ['admin'] })),
    org_roles: v.pipe(
      v.any(),
      v.metadata({
        examples: [
          {
            '1a5e612e-4d64-45fe-aa3e-afba5cf3b9bf': 'viewer',
            'fd6d6662-732b-4c4b-8331-051178994384': 'admin',
          },
        ],
      }),
    ),
  }),
)

export type GroupPut = v.InferOutput<typeof GroupPutSchema>

export const LicenseSchema = v.partial(
  v.object({
    activated_at: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [1576300370] }),
    ),
    address_city: v.pipe(v.string(), v.metadata({ examples: ['Austin'] })),
    address_country: v.pipe(v.string(), v.metadata({ examples: ['US'] })),
    address_postal: v.pipe(v.string(), v.metadata({ examples: [78700] })),
    address_region: v.pipe(v.string(), v.metadata({ examples: ['Texas'] })),
    address_street: v.pipe(v.string(), v.metadata({ examples: ['1111 Main St'] })),
    created_at: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [1576300370] }),
    ),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
    ),
    license_expiration: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [1576300370] }),
    ),
    license_live_asset_count: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [1000] }),
    ),
    license_max_assets: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [1000000] }),
    ),
    license_project_asset_count: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [5000] }),
    ),
    license_type: v.pipe(v.string(), v.metadata({ examples: ['platform'] })),
    name: v.pipe(v.string(), v.metadata({ examples: ['My Company'] })),
    partner: v.pipe(v.string(), v.metadata({ examples: ['Rumble'] })),
    phone: v.pipe(v.string(), v.metadata({ examples: ['512-555-5555'] })),
    settings: v.any(),
    sso_default_role: v.pipe(v.string(), v.metadata({ examples: ['viewer'] })),
    sso_domain: v.pipe(v.string(), v.metadata({ examples: ['rumble.run'] })),
    sso_login_issuer_url: v.pipe(
      v.string(),
      v.metadata({ examples: ['https://accounts.google.com/o/saml2?idpid=issuer'] }),
    ),
    sso_login_login_url: v.pipe(
      v.string(),
      v.metadata({ examples: ['https://accounts.google.com/o/saml2?idpid=login'] }),
    ),
    sso_login_logout_url: v.pipe(
      v.string(),
      v.metadata({ examples: ['https://accounts.google.com/o/saml2?idpid=logout'] }),
    ),
    sso_login_message: v.pipe(v.string(), v.metadata({ examples: ['Hello'] })),
    sso_mode: v.pipe(v.string(), v.metadata({ examples: ['required'] })),
    sso_type: v.pipe(v.string(), v.metadata({ examples: ['saml20'] })),
    subscription_cancel_at: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [1576300370] }),
    ),
    subscription_canceled_at: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [1576300370] }),
    ),
    subscription_period_end: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [1576300370] }),
    ),
    subscription_period_start: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [1576300370] }),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [1576300370] }),
    ),
    via_reseller: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
  }),
)

export type License = v.InferOutput<typeof LicenseSchema>

export const OrgOptionsSchema = v.partial(
  v.object({
    description: v.pipe(v.string(), v.metadata({ examples: ['Wobbly Widgets, Inc.'] })),
    expiration_assets_offline: v.pipe(v.string(), v.metadata({ examples: ['365'] })),
    expiration_assets_stale: v.pipe(v.string(), v.metadata({ examples: ['365'] })),
    expiration_scans: v.pipe(v.string(), v.metadata({ examples: ['365'] })),
    export_token: v.pipe(v.string(), v.metadata({ examples: ['ETXXXXXXXXXXXXXXXX'] })),
    name: v.pipe(v.string(), v.metadata({ examples: ['My Organization'] })),
    parent_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
    ),
    project: v.pipe(v.string(), v.metadata({ examples: [false] })),
  }),
)

export type OrgOptions = v.InferOutput<typeof OrgOptionsSchema>

export const OrganizationSchema = v.object({
  asset_count: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [100] }),
    ),
  ),
  client_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
    ),
  ),
  created_at: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [1576300370] }),
    ),
  ),
  deactivated_at: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [0] }),
    ),
  ),
  description: v.optional(
    v.pipe(v.string(), v.metadata({ examples: ['All subdivisions of my company'] })),
  ),
  download_token: v.optional(
    v.pipe(v.string(), v.metadata({ examples: ['DT11226D9EEEA2B035D42569585900'] })),
  ),
  download_token_created_at: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [1576300370] }),
    ),
  ),
  expiration_assets_offline: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [365] }),
    ),
  ),
  expiration_assets_stale: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [365] }),
    ),
  ),
  expiration_scans: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [365] }),
    ),
  ),
  export_token: v.optional(
    v.pipe(v.string(), v.metadata({ examples: ['ET11226D9EEEA2B035D42569585900'] })),
  ),
  export_token_counter: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [0] }),
    ),
  ),
  export_token_created_at: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [1576300370] }),
    ),
  ),
  export_token_last_used_at: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [0] }),
    ),
  ),
  export_token_last_used_by: v.optional(
    v.pipe(v.string(), v.metadata({ examples: ['127.0.0.1'] })),
  ),
  id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.metadata({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
  ),
  inactive: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
  name: v.pipe(v.string(), v.metadata({ examples: ['My Company'] })),
  parent_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
    ),
  ),
  permanent: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [true] }))),
  project: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
  service_count: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [10] }),
    ),
  ),
  service_count_arp: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [1] }),
    ),
  ),
  service_count_icmp: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [1] }),
    ),
  ),
  service_count_tcp: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [7] }),
    ),
  ),
  service_count_udp: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [1] }),
    ),
  ),
  updated_at: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [1576300370] }),
    ),
  ),
})

export type Organization = v.InferOutput<typeof OrganizationSchema>

export const ScanOptionsSchema = v.object({
  agent: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
    ),
  ),
  excludes: v.optional(v.string()),
  'host-ping': v.optional(v.pipe(v.string(), v.metadata({ examples: ['false'] }))),
  'max-attempts': v.optional(v.pipe(v.string(), v.metadata({ examples: ['3'] }))),
  'max-group-size': v.optional(v.pipe(v.string(), v.metadata({ examples: ['4096'] }))),
  'max-host-rate': v.optional(v.pipe(v.string(), v.metadata({ examples: ['100'] }))),
  'max-sockets': v.optional(v.pipe(v.string(), v.metadata({ examples: ['500'] }))),
  'max-ttl': v.optional(v.pipe(v.string(), v.metadata({ examples: ['255'] }))),
  nameservers: v.optional(v.pipe(v.string(), v.metadata({ examples: ['8.8.8.8'] }))),
  passes: v.optional(v.pipe(v.string(), v.metadata({ examples: ['3'] }))),
  probes: v.optional(
    v.pipe(
      v.string(),
      v.description('Optional probe list, otherwise all probes are used'),
      v.metadata({
        examples: [
          'arp,bacnet,connect,dns,echo,ike,ipmi,mdns,memcache,mssql,natpmp,netbios,pca,rdns,rpcbind,sip,snmp,ssdp,syn,ubnt,wlan-list,wsd',
        ],
      }),
    ),
  ),
  rate: v.optional(v.pipe(v.string(), v.metadata({ examples: ['10000'] }))),
  'scan-description': v.optional(
    v.pipe(v.string(), v.metadata({ examples: ['Scan of Wireless'] })),
  ),
  'scan-frequency': v.optional(
    v.picklist(['once', 'hourly', 'daily', 'weekly', 'monthly', 'continuous']),
  ),
  'scan-grace-period': v.optional(v.pipe(v.string(), v.metadata({ examples: ['4'] }))),
  'scan-name': v.optional(v.pipe(v.string(), v.metadata({ examples: ['My Scan'] }))),
  'scan-start': v.optional(v.pipe(v.string(), v.metadata({ examples: ['0'] }))),
  'scan-tags': v.optional(
    v.pipe(v.string(), v.metadata({ examples: ['owner=IT location=Texas'] })),
  ),
  screenshots: v.optional(v.pipe(v.string(), v.metadata({ examples: ['true'] }))),
  'subnet-ping': v.optional(v.pipe(v.string(), v.metadata({ examples: ['true'] }))),
  'subnet-ping-net-size': v.optional(v.pipe(v.string(), v.metadata({ examples: ['256'] }))),
  'subnet-ping-sample-rate': v.optional(v.pipe(v.string(), v.metadata({ examples: ['3'] }))),
  targets: v.pipe(v.string(), v.metadata({ examples: ['defaults'] })),
  'tcp-excludes': v.optional(v.pipe(v.string(), v.metadata({ examples: ['9500'] }))),
  'tcp-ports': v.optional(v.pipe(v.string(), v.metadata({ examples: ['1-1000,5000-6000'] }))),
})

export type ScanOptions = v.InferOutput<typeof ScanOptionsSchema>

export const ScanTemplateSchema = v.object({
  acl: v.pipe(
    v.any(),
    v.metadata({ examples: [{ 'e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8': 'user' }] }),
  ),
  agent_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
    ),
  ),
  client_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
    ),
  ),
  created_at: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [1576300370] }),
    ),
  ),
  created_by: v.optional(
    v.pipe(v.pipe(v.string(), v.email()), v.metadata({ examples: ['user@example.com'] })),
  ),
  created_by_user_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
    ),
  ),
  cruncher_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
    ),
  ),
  description: v.optional(v.pipe(v.string(), v.metadata({ examples: ['My Scan Template'] }))),
  error: v.optional(v.pipe(v.string(), v.metadata({ examples: ['agent unavailable'] }))),
  global: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
  grace_period: v.optional(v.pipe(v.string(), v.metadata({ examples: ['4'] }))),
  hidden: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
  hosted_zone_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
    ),
  ),
  id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.metadata({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
  ),
  linked_task_count: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.metadata({ examples: [1] }),
    ),
  ),
  name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['My Scan Template'] }))),
  organization_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
    ),
  ),
  params: v.optional(v.record(v.string(), v.string())),
  parent_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
    ),
  ),
  recur: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
  recur_frequency: v.optional(v.pipe(v.string(), v.metadata({ examples: ['hour'] }))),
  recur_last: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [1576300370] }),
    ),
  ),
  recur_last_task_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
    ),
  ),
  recur_next: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [1576300370] }),
    ),
  ),
  site_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
    ),
  ),
  size_data: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [0] }),
    ),
  ),
  size_results: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [0] }),
    ),
  ),
  size_site: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [0] }),
    ),
  ),
  source_id: v.optional(v.pipe(v.string(), v.metadata({ examples: ['1'] }))),
  start_time: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [1576300370] }),
    ),
  ),
  stats: v.optional(v.any()),
  status: v.optional(v.pipe(v.string(), v.metadata({ examples: ['processed'] }))),
  template_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
    ),
  ),
  type: v.optional(v.pipe(v.string(), v.metadata({ examples: ['scan'] }))),
  updated_at: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [1576300370] }),
    ),
  ),
})

export type ScanTemplate = v.InferOutput<typeof ScanTemplateSchema>

export const ScanTemplateOptionsSchema = v.object({
  acl: v.pipe(
    v.any(),
    v.metadata({ examples: [{ 'e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8': 'user' }] }),
  ),
  description: v.optional(v.pipe(v.string(), v.metadata({ examples: ['My Scan Template'] }))),
  global: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
  name: v.pipe(v.string(), v.metadata({ examples: ['My Scan Template'] })),
  params: v.optional(v.record(v.string(), v.string())),
})

export type ScanTemplateOptions = v.InferOutput<typeof ScanTemplateOptionsSchema>

export const SearchSchema = v.object({
  search: v.pipe(v.string(), v.metadata({ examples: ['alive:true and os:windows'] })),
})

export type Search = v.InferOutput<typeof SearchSchema>

export const ServiceSchema = v.object({
  addresses: v.optional(v.array(v.pipe(v.string(), v.metadata({ examples: ['192.168.0.1'] })))),
  addresses_extra: v.optional(
    v.array(v.pipe(v.string(), v.metadata({ examples: ['192.168.100.1'] }))),
  ),
  agent_name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['LAPTOP-F4P1R6'] }))),
  alive: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [true] }))),
  attributes: v.optional(v.record(v.string(), v.string())),
  comments: v.optional(v.pipe(v.string(), v.metadata({ examples: ['File Server'] }))),
  created_at: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [1576300370] }),
    ),
  ),
  credentials: v.optional(v.record(v.string(), v.string())),
  detected_by: v.optional(v.pipe(v.string(), v.metadata({ examples: ['icmp'] }))),
  domains: v.optional(v.array(v.pipe(v.string(), v.metadata({ examples: ['CORPNET'] })))),
  first_seen: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [1576300370] }),
    ),
  ),
  hw: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Dell PowerEdge 2500'] }))),
  id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.metadata({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
  ),
  last_agent_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
    ),
  ),
  last_seen: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [1576300370] }),
    ),
  ),
  last_task_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
    ),
  ),
  lowest_rtt: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [1] }),
    ),
  ),
  lowest_ttl: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [0] }),
    ),
  ),
  mac_vendors: v.optional(v.array(v.pipe(v.string(), v.metadata({ examples: ['Dell'] })))),
  macs: v.optional(
    v.array(v.pipe(v.pipe(v.string(), v.mac()), v.metadata({ examples: ['11:22:33:44:55:66'] }))),
  ),
  names: v.optional(v.array(v.pipe(v.string(), v.metadata({ examples: ['www'] })))),
  newest_mac: v.optional(
    v.pipe(v.pipe(v.string(), v.mac()), v.metadata({ examples: ['11:22:33:44:55:66'] })),
  ),
  newest_mac_age: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [1304035200000000000] }),
    ),
  ),
  newest_mac_vendor: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Intel Corporate'] }))),
  org_name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Test Labs'] }))),
  organization_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
    ),
  ),
  os: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Ubuntu Linux'] }))),
  os_version: v.optional(v.pipe(v.string(), v.metadata({ examples: [18.04] }))),
  rtts: v.optional(v.any()),
  service_address: v.optional(v.pipe(v.string(), v.metadata({ examples: ['192.168.0.1'] }))),
  service_asset_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
    ),
  ),
  service_count: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [10] }),
    ),
  ),
  service_count_arp: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [1] }),
    ),
  ),
  service_count_icmp: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [1] }),
    ),
  ),
  service_count_tcp: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [7] }),
    ),
  ),
  service_count_udp: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [1] }),
    ),
  ),
  service_created_at: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [1576300370] }),
    ),
  ),
  service_data: v.optional(v.record(v.string(), v.string())),
  service_id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.metadata({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
  ),
  service_link: v.optional(
    v.pipe(v.string(), v.metadata({ examples: ['http://192.168.0.1:80/'] })),
  ),
  service_port: v.optional(v.pipe(v.string(), v.metadata({ examples: [80] }))),
  service_ports_products: v.optional(
    v.array(v.pipe(v.string(), v.metadata({ examples: ['bind'] }))),
  ),
  service_ports_protocols: v.optional(
    v.array(v.pipe(v.string(), v.metadata({ examples: ['ssh'] }))),
  ),
  service_ports_tcp: v.optional(v.array(v.pipe(v.string(), v.metadata({ examples: [22] })))),
  service_ports_udp: v.optional(v.array(v.pipe(v.string(), v.metadata({ examples: [53] })))),
  service_protocol: v.optional(v.pipe(v.string(), v.metadata({ examples: ['http tls'] }))),
  service_screenshot_link: v.optional(v.string()),
  service_summary: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Login Page'] }))),
  service_transport: v.optional(v.pipe(v.string(), v.metadata({ examples: ['tcp'] }))),
  service_updated_at: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [1576300370] }),
    ),
  ),
  service_vhost: v.optional(v.pipe(v.string(), v.metadata({ examples: ['www'] }))),
  services: v.optional(v.record(v.string(), v.record(v.string(), v.string()))),
  site_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
    ),
  ),
  site_name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Primary'] }))),
  tags: v.optional(v.record(v.string(), v.string())),
  type: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Server'] }))),
  updated_at: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [1576300370] }),
    ),
  ),
})

export type Service = v.InferOutput<typeof ServiceSchema>

export const SiteSchema = v.object({
  created_at: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [1576300370] }),
    ),
  ),
  description: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Headquarters'] }))),
  excludes: v.optional(v.pipe(v.string(), v.metadata({ examples: ['192.168.0.5'] }))),
  id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.metadata({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
  ),
  name: v.pipe(v.string(), v.metadata({ examples: ['Primary'] })),
  permanent: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [true] }))),
  scope: v.optional(v.pipe(v.string(), v.metadata({ examples: ['192.168.0.0/24'] }))),
  subnets: v.optional(v.any()),
  updated_at: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [1576300370] }),
    ),
  ),
})

export type Site = v.InferOutput<typeof SiteSchema>

export const SiteOptionsSchema = v.object({
  description: v.optional(v.pipe(v.string(), v.metadata({ examples: ['County Office'] }))),
  excludes: v.optional(v.pipe(v.string(), v.metadata({ examples: ['192.168.10.1'] }))),
  name: v.pipe(v.string(), v.metadata({ examples: ['New Site'] })),
  scope: v.optional(v.pipe(v.string(), v.metadata({ examples: ['192.168.10.0/24'] }))),
})

export type SiteOptions = v.InferOutput<typeof SiteOptionsSchema>

export const StatusMessageSchema = v.object({})

export type StatusMessage = v.InferOutput<typeof StatusMessageSchema>

export const TaskSchema = v.object({
  agent_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
    ),
  ),
  client_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
    ),
  ),
  created_at: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [1576300370] }),
    ),
  ),
  created_by: v.optional(
    v.pipe(v.pipe(v.string(), v.email()), v.metadata({ examples: ['user@example.com'] })),
  ),
  created_by_user_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
    ),
  ),
  cruncher_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
    ),
  ),
  description: v.optional(
    v.pipe(v.string(), v.metadata({ examples: ['Scan the headquarters hourly'] })),
  ),
  error: v.optional(v.pipe(v.string(), v.metadata({ examples: ['agent unavailable'] }))),
  hidden: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
  id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.metadata({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
  ),
  name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Hourly Scan'] }))),
  organization_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
    ),
  ),
  params: v.optional(v.record(v.string(), v.string())),
  parent_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
    ),
  ),
  recur: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
  recur_frequency: v.optional(v.pipe(v.string(), v.metadata({ examples: ['hour'] }))),
  recur_last: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [1576300370] }),
    ),
  ),
  recur_last_task_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
    ),
  ),
  recur_next: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [1576300370] }),
    ),
  ),
  site_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
    ),
  ),
  start_time: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [1576300370] }),
    ),
  ),
  stats: v.optional(v.any()),
  status: v.optional(v.pipe(v.string(), v.metadata({ examples: ['processed'] }))),
  template_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
    ),
  ),
  type: v.optional(v.pipe(v.string(), v.metadata({ examples: ['scan'] }))),
  updated_at: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [1576300370] }),
    ),
  ),
})

export type Task = v.InferOutput<typeof TaskSchema>

export const URLSchema = v.pipe(
  v.pipe(
    v.looseObject({
      id: v.optional(
        v.pipe(
          v.pipe(v.string(), v.url()),
          v.metadata({ examples: ['https://www.rumble.run/docs/'] }),
        ),
      ),
    }),
    v.check((input) => ['url'].every((key) => key in input)),
  ),
  v.description('A URL to a resource'),
)

export type URL = v.InferOutput<typeof URLSchema>

export const UserSchema = v.object({
  client_admin: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [true] }))),
  client_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
    ),
  ),
  created_at: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [1576300370] }),
    ),
  ),
  email: v.optional(v.pipe(v.string(), v.metadata({ examples: ['jsmith@example.com'] }))),
  first_name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['James'] }))),
  id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.metadata({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
  ),
  invite_token_expiration: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [1576300370] }),
    ),
  ),
  last_login_at: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [1576300370] }),
    ),
  ),
  last_login_ip: v.optional(v.pipe(v.string(), v.metadata({ examples: ['192.168.0.1'] }))),
  last_login_ua: v.optional(v.pipe(v.string(), v.metadata({ examples: ['curl/1.0'] }))),
  last_name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Smith'] }))),
  login_failures: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [0] }),
    ),
  ),
  org_default_role: v.optional(v.pipe(v.string(), v.metadata({ examples: ['admin'] }))),
  org_roles: v.optional(v.any()),
  reset_token_expiration: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [1576300370] }),
    ),
  ),
  sso_only: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
  updated_at: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [1576300370] }),
    ),
  ),
})

export type User = v.InferOutput<typeof UserSchema>

export const UserInviteOptionsSchema = v.partial(
  v.object({
    client_admin: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
    email: v.pipe(v.string(), v.metadata({ examples: ['jsmith@example.com'] })),
    first_name: v.pipe(v.string(), v.metadata({ examples: ['James'] })),
    last_name: v.pipe(v.string(), v.metadata({ examples: ['Smith'] })),
    message: v.pipe(
      v.string(),
      v.metadata({ examples: ['You have been invited to the Rumble Network Discovery platform'] }),
    ),
    org_default_role: v.pipe(v.string(), v.metadata({ examples: ['admin'] })),
    org_roles: v.any(),
    subject: v.pipe(v.string(), v.metadata({ examples: ['Welcome to Rumble'] })),
  }),
)

export type UserInviteOptions = v.InferOutput<typeof UserInviteOptionsSchema>

export const UserOptionsSchema = v.partial(
  v.object({
    client_admin: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
    email: v.pipe(v.string(), v.metadata({ examples: ['jsmith@example.com'] })),
    first_name: v.pipe(v.string(), v.metadata({ examples: ['James'] })),
    last_name: v.pipe(v.string(), v.metadata({ examples: ['Smith'] })),
    org_default_role: v.pipe(v.string(), v.metadata({ examples: ['admin'] })),
    org_roles: v.any(),
  }),
)

export type UserOptions = v.InferOutput<typeof UserOptionsSchema>

export const WirelessSchema = v.object({
  agent_name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['LAPTOP-F4P1R6'] }))),
  authentication: v.optional(v.pipe(v.string(), v.metadata({ examples: ['wpa2-psk'] }))),
  bssid: v.optional(
    v.pipe(v.pipe(v.string(), v.mac()), v.metadata({ examples: ['11:22:33:44:55:66'] })),
  ),
  channels: v.optional(v.pipe(v.string(), v.metadata({ examples: ['11, 158+1'] }))),
  created_at: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [1576300370] }),
    ),
  ),
  data: v.optional(v.record(v.string(), v.string())),
  encryption: v.optional(v.pipe(v.string(), v.metadata({ examples: ['aes'] }))),
  essid: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['Free WiFi'] }),
    ),
  ),
  family: v.optional(v.pipe(v.string(), v.metadata({ examples: [223344] }))),
  id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.metadata({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
  ),
  interface: v.optional(v.pipe(v.string(), v.metadata({ examples: ['wlan0'] }))),
  last_agent_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
    ),
  ),
  last_seen: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [1576300370] }),
    ),
  ),
  last_task_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
    ),
  ),
  org_name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Test Labs'] }))),
  organization_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
    ),
  ),
  signal: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)),
      v.metadata({ examples: [99] }),
    ),
  ),
  site_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
    ),
  ),
  site_name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Primary'] }))),
  type: v.optional(v.pipe(v.string(), v.metadata({ examples: ['infrastructure'] }))),
  vendor: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Ubiquiti Networks'] }))),
})

export type Wireless = v.InferOutput<typeof WirelessSchema>

export const BearerAuthSecurityScheme = { scheme: 'bearer', type: 'http' }

export const LicenseExpiredErrorResponse = { description: 'License has expired' }
export const NotFoundErrorResponse = { description: 'Resource not found' }
export const ProcessingErrorResponse = { description: 'Request could not be processed' }
export const StatusMessageResponse = { description: 'Summary of operation results' }
export const UnauthorizedErrorResponse = { description: 'Access token is missing or invalid' }

export const getAccountAgentsHandler = defineHandler({
  query: v.partial(v.object({ search: v.string() })),
  response: v.array(AgentSchema),
})

export const getAccountCredentialsHandler = defineHandler({
  query: v.partial(v.object({ search: v.string() })),
  response: v.array(CredentialSchema),
})

export const putAccountCredentialsHandler = defineHandler({
  json: CredentialOptionsSchema,
  response: CredentialSchema,
})

export const getAccountCredentialsCredentialIdHandler = defineHandler({
  param: v.object({
    credential_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: CredentialSchema,
})

export const deleteAccountCredentialsCredentialIdHandler = defineHandler({
  param: v.object({
    credential_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
})

export const getAccountEventsJsonHandler = defineHandler({
  query: v.partial(v.object({ search: v.string(), fields: v.string() })),
  response: v.array(EventSchema),
})

export const getAccountEventsJsonlHandler = defineHandler({
  query: v.partial(v.object({ search: v.string(), fields: v.string() })),
  response: v.array(EventSchema),
})

export const getAccountGroupsHandler = defineHandler({})

export const putAccountGroupsHandler = defineHandler({ json: GroupPutSchema })

export const postAccountGroupsHandler = defineHandler({ json: GroupPostSchema })

export const getAccountGroupsGroupIdHandler = defineHandler({
  param: v.object({
    group_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
})

export const deleteAccountGroupsGroupIdHandler = defineHandler({
  param: v.object({
    group_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
})

export const getAccountKeysHandler = defineHandler({ response: v.array(APIKeySchema) })

export const putAccountKeysHandler = defineHandler({
  json: APIKeyOptionsSchema,
  response: APIKeySchema,
})

export const getAccountKeysKeyIdHandler = defineHandler({
  param: v.object({
    key_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
})

export const deleteAccountKeysKeyIdHandler = defineHandler({
  param: v.object({
    key_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
})

export const patchAccountKeysKeyIdRotateHandler = defineHandler({
  param: v.object({
    key_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: APIKeySchema,
})

export const getAccountLicenseHandler = defineHandler({})

export const getAccountOrgsHandler = defineHandler({
  query: v.partial(v.object({ search: v.string() })),
  response: v.array(OrganizationSchema),
})

export const putAccountOrgsHandler = defineHandler({
  json: OrgOptionsSchema,
  response: OrganizationSchema,
})

export const getAccountOrgsOrgIdHandler = defineHandler({
  param: v.object({
    org_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
})

export const deleteAccountOrgsOrgIdHandler = defineHandler({
  param: v.object({
    org_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
})

export const patchAccountOrgsOrgIdHandler = defineHandler({
  param: v.object({
    org_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: OrgOptionsSchema,
  response: OrganizationSchema,
})

export const deleteAccountOrgsOrgIdExportTokenHandler = defineHandler({
  param: v.object({
    org_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
})

export const patchAccountOrgsOrgIdExportTokenRotateHandler = defineHandler({
  param: v.object({
    org_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: OrganizationSchema,
})

export const getAccountSitesHandler = defineHandler({
  query: v.partial(v.object({ search: v.string() })),
  response: v.array(SiteSchema),
})

export const getAccountSsoGroupsHandler = defineHandler({})

export const putAccountSsoGroupsHandler = defineHandler({ json: GroupMappingSchema })

export const postAccountSsoGroupsHandler = defineHandler({ json: GroupMappingSchema })

export const getAccountSsoGroupsGroupMappingIdHandler = defineHandler({
  param: v.object({
    group_mapping_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
})

export const deleteAccountSsoGroupsGroupMappingIdHandler = defineHandler({
  param: v.object({
    group_mapping_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
})

export const getAccountTasksHandler = defineHandler({
  query: v.partial(v.object({ search: v.string() })),
  response: v.array(TaskSchema),
})

export const getAccountTasksTemplatesHandler = defineHandler({
  query: v.partial(v.object({ search: v.string() })),
  response: v.array(ScanTemplateSchema),
})

export const putAccountTasksTemplatesHandler = defineHandler({
  json: ScanTemplateSchema,
  response: ScanTemplateSchema,
})

export const postAccountTasksTemplatesHandler = defineHandler({
  json: ScanTemplateOptionsSchema,
  response: ScanTemplateSchema,
})

export const getAccountTasksTemplatesScanTemplateIdHandler = defineHandler({
  param: v.object({
    scan_template_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: ScanTemplateSchema,
})

export const deleteAccountTasksTemplatesScanTemplateIdHandler = defineHandler({
  param: v.object({
    scan_template_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: ScanTemplateSchema,
})

export const getAccountUsersHandler = defineHandler({ response: v.array(UserSchema) })

export const putAccountUsersHandler = defineHandler({
  json: UserOptionsSchema,
  response: UserSchema,
})

export const putAccountUsersInviteHandler = defineHandler({
  json: UserInviteOptionsSchema,
  response: UserSchema,
})

export const getAccountUsersUserIdHandler = defineHandler({
  param: v.object({
    user_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
})

export const deleteAccountUsersUserIdHandler = defineHandler({
  param: v.object({
    user_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
})

export const patchAccountUsersUserIdHandler = defineHandler({
  param: v.object({
    user_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: UserOptionsSchema,
})

export const patchAccountUsersUserIdResetLockoutHandler = defineHandler({
  param: v.object({
    user_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
})

export const patchAccountUsersUserIdResetMFAHandler = defineHandler({
  param: v.object({
    user_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
})

export const patchAccountUsersUserIdResetPasswordHandler = defineHandler({
  param: v.object({
    user_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
})

export const getExportOrgAssetsCiscoCsvHandler = defineHandler({
  query: v.partial(v.object({ search: v.string() })),
})

export const getExportOrgAssetsCsvHandler = defineHandler({
  query: v.partial(v.object({ search: v.string() })),
})

export const getExportOrgAssetsJsonHandler = defineHandler({
  query: v.partial(v.object({ search: v.string(), fields: v.string() })),
  response: v.array(AssetSchema),
})

export const getExportOrgAssetsJsonlHandler = defineHandler({
  query: v.partial(v.object({ search: v.string(), fields: v.string() })),
  response: v.file(),
})

export const getExportOrgAssetsNmapXmlHandler = defineHandler({
  query: v.partial(v.object({ search: v.string() })),
})

export const getExportOrgAssetsServicenowCsvHandler = defineHandler({})

export const getExportOrgAssetsServicenowJsonHandler = defineHandler({
  response: v.array(AssetServiceNowSchema),
})

export const getExportOrgAssetsSyncCreatedAssetsJsonHandler = defineHandler({
  query: v.partial(
    v.object({
      search: v.string(),
      fields: v.string(),
      since: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.metadata({ examples: [1576300370] }),
      ),
    }),
  ),
  response: AssetsWithCheckpointSchema,
})

export const getExportOrgAssetsSyncUpdatedAssetsJsonHandler = defineHandler({
  query: v.partial(
    v.object({
      search: v.string(),
      fields: v.string(),
      since: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.metadata({ examples: [1576300370] }),
      ),
    }),
  ),
  response: AssetsWithCheckpointSchema,
})

export const getExportOrgServicesCsvHandler = defineHandler({
  query: v.partial(v.object({ search: v.string() })),
})

export const getExportOrgServicesJsonHandler = defineHandler({
  query: v.partial(v.object({ search: v.string(), fields: v.string() })),
  response: v.array(ServiceSchema),
})

export const getExportOrgServicesJsonlHandler = defineHandler({
  query: v.partial(v.object({ search: v.string(), fields: v.string() })),
  response: v.file(),
})

export const getExportOrgServicesServicenowCsvHandler = defineHandler({})

export const getExportOrgSitesCsvHandler = defineHandler({})

export const getExportOrgSitesJsonHandler = defineHandler({
  query: v.partial(v.object({ search: v.string(), fields: v.string() })),
  response: v.array(SiteSchema),
})

export const getExportOrgSitesJsonlHandler = defineHandler({
  query: v.partial(v.object({ search: v.string(), fields: v.string() })),
  response: v.file(),
})

export const getExportOrgWirelessCsvHandler = defineHandler({
  query: v.partial(v.object({ search: v.string() })),
})

export const getExportOrgWirelessJsonHandler = defineHandler({
  query: v.partial(v.object({ search: v.string(), fields: v.string() })),
  response: v.array(WirelessSchema),
})

export const getExportOrgWirelessJsonlHandler = defineHandler({
  query: v.partial(v.object({ search: v.string(), fields: v.string() })),
  response: v.file(),
})

export const getOrgHandler = defineHandler({ response: OrganizationSchema })

export const patchOrgHandler = defineHandler({
  json: OrgOptionsSchema,
  response: OrganizationSchema,
})

export const getOrgAgentsHandler = defineHandler({ response: v.array(AgentSchema) })

export const getOrgAgentsAgentIdHandler = defineHandler({
  param: v.object({
    agent_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: AgentSchema,
})

export const deleteOrgAgentsAgentIdHandler = defineHandler({
  param: v.object({
    agent_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
})

export const patchOrgAgentsAgentIdHandler = defineHandler({
  param: v.object({
    agent_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: AgentSiteIDSchema,
  response: AgentSchema,
})

export const postOrgAgentsAgentIdUpdateHandler = defineHandler({
  param: v.object({
    agent_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
})

export const getOrgAssetsHandler = defineHandler({
  query: v.partial(v.object({ search: v.string() })),
  response: v.array(AssetSchema),
})

export const postOrgAssetsBulkClearTagsHandler = defineHandler({
  json: SearchSchema,
  response: v.lazy(() => StatusMessageResponse),
})

export const patchOrgAssetsBulkTagsHandler = defineHandler({
  json: AssetTagsWithSearchSchema,
  response: v.lazy(() => StatusMessageResponse),
})

export const getOrgAssetsTopHwCsvHandler = defineHandler({})

export const getOrgAssetsTopOsCsvHandler = defineHandler({})

export const getOrgAssetsTopTagsCsvHandler = defineHandler({})

export const getOrgAssetsTopTypesCsvHandler = defineHandler({})

export const getOrgAssetsAssetIdHandler = defineHandler({
  param: v.object({
    asset_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: AssetSchema,
})

export const deleteOrgAssetsAssetIdHandler = defineHandler({
  param: v.object({
    asset_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
})

export const patchOrgAssetsAssetIdCommentsHandler = defineHandler({
  param: v.object({
    asset_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: AssetCommentsSchema,
  response: AssetSchema,
})

export const patchOrgAssetsAssetIdTagsHandler = defineHandler({
  param: v.object({
    asset_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: AssetTagsSchema,
  response: AssetSchema,
})

export const getOrgKeyHandler = defineHandler({ response: APIKeySchema })

export const deleteOrgKeyHandler = defineHandler({})

export const patchOrgKeyRotateHandler = defineHandler({ response: APIKeySchema })

export const getOrgServicesHandler = defineHandler({
  query: v.partial(v.object({ search: v.string() })),
  response: v.array(ServiceSchema),
})

export const getOrgServicesSubnetStatsCsvHandler = defineHandler({
  query: v.partial(v.object({ mask: v.string() })),
})

export const getOrgServicesTopProductsCsvHandler = defineHandler({})

export const getOrgServicesTopProtocolsCsvHandler = defineHandler({})

export const getOrgServicesTopTcpCsvHandler = defineHandler({})

export const getOrgServicesTopUdpCsvHandler = defineHandler({})

export const getOrgServicesServiceIdHandler = defineHandler({
  param: v.object({
    service_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: ServiceSchema,
})

export const deleteOrgServicesServiceIdHandler = defineHandler({
  param: v.object({
    service_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
})

export const getOrgSitesHandler = defineHandler({ response: v.array(SiteSchema) })

export const putOrgSitesHandler = defineHandler({ json: SiteOptionsSchema, response: SiteSchema })

export const getOrgSitesSiteIdHandler = defineHandler({
  param: v.object({
    site_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: SiteSchema,
})

export const deleteOrgSitesSiteIdHandler = defineHandler({
  param: v.object({
    site_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
})

export const patchOrgSitesSiteIdHandler = defineHandler({
  param: v.object({
    site_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: SiteOptionsSchema,
  response: SiteSchema,
})

export const putOrgSitesSiteIdImportHandler = defineHandler({
  param: v.object({
    site_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: TaskSchema,
})

export const putOrgSitesSiteIdImportNessusHandler = defineHandler({
  param: v.object({
    site_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: TaskSchema,
})

export const putOrgSitesSiteIdScanHandler = defineHandler({
  param: v.object({
    site_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: TaskSchema,
})

export const getOrgTasksHandler = defineHandler({
  query: v.partial(v.object({ status: v.string(), search: v.string() })),
  response: v.array(TaskSchema),
})

export const getOrgTasksTaskIdHandler = defineHandler({
  param: v.object({
    task_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: TaskSchema,
})

export const patchOrgTasksTaskIdHandler = defineHandler({
  param: v.object({
    task_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: TaskSchema,
  response: TaskSchema,
})

export const getOrgTasksTaskIdChangesHandler = defineHandler({
  param: v.object({
    task_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
})

export const getOrgTasksTaskIdDataHandler = defineHandler({
  param: v.object({
    task_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
})

export const postOrgTasksTaskIdHideHandler = defineHandler({
  param: v.object({
    task_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
})

export const getOrgTasksTaskIdLogHandler = defineHandler({
  param: v.object({
    task_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
})

export const postOrgTasksTaskIdStopHandler = defineHandler({
  param: v.object({
    task_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
})

export const getOrgWirelessHandler = defineHandler({
  query: v.partial(v.object({ search: v.string() })),
  response: v.array(WirelessSchema),
})

export const getOrgWirelessWirelessIdHandler = defineHandler({
  param: v.object({
    wireless_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: WirelessSchema,
})

export const deleteOrgWirelessWirelessIdHandler = defineHandler({
  param: v.object({
    wireless_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
})

export const getReleasesAgentVersionHandler = defineHandler({ response: ComponentVersionSchema })

export const getReleasesPlatformVersionHandler = defineHandler({ response: ComponentVersionSchema })

export const getReleasesScannerVersionHandler = defineHandler({ response: ComponentVersionSchema })
