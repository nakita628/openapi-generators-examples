import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const APIKeySchema = z.object({
  client_id: z
    .uuid()
    .meta({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] })
    .exactOptional(),
  comment: z
    .string()
    .meta({ examples: ['API key used for Splunk integration'] })
    .exactOptional(),
  counter: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [1] })
    .exactOptional(),
  created_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [1576300370] })
    .exactOptional(),
  created_by: z
    .email()
    .meta({ examples: ['user@example.com'] })
    .exactOptional(),
  id: z.uuid().meta({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
  inactive: z
    .boolean()
    .meta({ examples: ['tue'] })
    .exactOptional(),
  last_used_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [0] })
    .exactOptional(),
  last_used_ip: z
    .string()
    .meta({ examples: ['127.0.0.1'] })
    .exactOptional(),
  last_used_ua: z
    .string()
    .meta({ examples: ['curl/7.44.1'] })
    .exactOptional(),
  organization_id: z
    .uuid()
    .meta({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] })
    .exactOptional(),
  token: z
    .string()
    .meta({ examples: ['CTXXXXXXXXXXXXX'] })
    .exactOptional(),
  type: z
    .string()
    .meta({ examples: ['org'] })
    .exactOptional(),
  usage_limit: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [10000] })
    .exactOptional(),
  usage_today: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [100] })
    .exactOptional(),
})

export type APIKey = z.infer<typeof APIKeySchema>

export const APIKeyOptionsSchema = z.object({
  comment: z
    .string()
    .meta({ examples: ['Splunk integration key'] })
    .exactOptional(),
  organization_id: z
    .uuid()
    .meta({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] })
    .exactOptional(),
})

export type APIKeyOptions = z.infer<typeof APIKeyOptionsSchema>

export const AWSCredentialFieldsSchema = z.object({
  access_key: z.string().meta({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
  regions: z
    .string()
    .meta({ examples: ['us-west-1, us-east-2'] })
    .exactOptional(),
  role: z
    .string()
    .meta({ examples: ['rumble-role'] })
    .exactOptional(),
  secret_access_key: z.string().meta({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
  use_cross_account_org: z
    .string()
    .meta({ examples: ['true'] })
    .exactOptional(),
})

export type AWSCredentialFields = z.infer<typeof AWSCredentialFieldsSchema>

export const AgentSchema = z.object({
  arch: z
    .string()
    .meta({ examples: ['amd64'] })
    .exactOptional(),
  client_id: z
    .uuid()
    .meta({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] })
    .exactOptional(),
  connected: z
    .boolean()
    .meta({ examples: [true] })
    .exactOptional(),
  created_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [1576300370] })
    .exactOptional(),
  deactivated_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [0] })
    .exactOptional(),
  external_ip: z
    .string()
    .meta({ examples: ['1.1.1.1'] })
    .exactOptional(),
  host_id: z
    .string()
    .meta({ examples: ['6f9e6fe52271da70962e007183c5c9c9'] })
    .exactOptional(),
  hub_id: z
    .uuid()
    .meta({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] })
    .exactOptional(),
  id: z.uuid().meta({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
  inactive: z
    .boolean()
    .meta({ examples: [false] })
    .exactOptional(),
  internal_ip: z
    .string()
    .meta({ examples: ['192.168.0.1'] })
    .exactOptional(),
  last_checkin: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [1576300370] })
    .exactOptional(),
  name: z
    .hostname()
    .meta({ examples: ['RUMBLE-AGENT'] })
    .exactOptional(),
  organization_id: z
    .uuid()
    .meta({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] })
    .exactOptional(),
  os: z
    .string()
    .meta({ examples: ['Windows'] })
    .exactOptional(),
  site_id: z
    .uuid()
    .meta({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] })
    .exactOptional(),
  system_info: z.any().exactOptional(),
  updated_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [1576300370] })
    .exactOptional(),
  version: z
    .string()
    .meta({ examples: ['1.2.3 (build 20191219224016) [fc50c5eefdc3ff5c60533c3c345d14d336396272]'] })
    .exactOptional(),
})

export type Agent = z.infer<typeof AgentSchema>

export const AgentSiteIDSchema = z.object({
  site_id: z.uuid().meta({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
})

export type AgentSiteID = z.infer<typeof AgentSiteIDSchema>

export const AssetSchema = z
  .looseObject({
    addresses: z.array(z.string().meta({ examples: ['192.168.0.1'] })).exactOptional(),
    addresses_extra: z.array(z.string().meta({ examples: ['192.168.100.1'] })).exactOptional(),
    agent_name: z
      .string()
      .meta({ examples: ['LAPTOP-F4P1R6'] })
      .exactOptional(),
    alive: z
      .boolean()
      .meta({ examples: [true] })
      .exactOptional(),
    attributes: z.record(z.string(), z.string()).exactOptional(),
    comments: z
      .string()
      .meta({ examples: ['File Server'] })
      .exactOptional(),
    created_at: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ examples: [1576300370] })
      .exactOptional(),
    credentials: z.record(z.string(), z.string()).exactOptional(),
    detected_by: z
      .string()
      .meta({ examples: ['icmp'] })
      .exactOptional(),
    domains: z.array(z.string().meta({ examples: ['www'] })).exactOptional(),
    first_seen: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ examples: [1576300370] })
      .exactOptional(),
    hw: z
      .string()
      .meta({ examples: ['Dell PowerEdge 2500'] })
      .exactOptional(),
    id: z.uuid().meta({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
    last_agent_id: z
      .uuid()
      .meta({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] })
      .exactOptional(),
    last_seen: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ examples: [1576300370] })
      .exactOptional(),
    last_task_id: z
      .uuid()
      .meta({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] })
      .exactOptional(),
    lowest_rtt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ examples: [1] })
      .exactOptional(),
    lowest_ttl: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ examples: [0] })
      .exactOptional(),
    mac_vendors: z.array(z.string().meta({ examples: ['Dell'] })).exactOptional(),
    macs: z.array(z.mac().meta({ examples: ['11:22:33:44:55:66'] })).exactOptional(),
    names: z.array(z.string().meta({ examples: ['www'] })).exactOptional(),
    newest_mac: z
      .mac()
      .meta({ examples: ['11:22:33:44:55:66'] })
      .exactOptional(),
    newest_mac_age: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ examples: [1304035200000000000] })
      .exactOptional(),
    newest_mac_vendor: z
      .string()
      .meta({ examples: ['Intel Corporate'] })
      .exactOptional(),
    org_name: z
      .string()
      .meta({ examples: ['Test Labs'] })
      .exactOptional(),
    organization_id: z
      .uuid()
      .meta({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] })
      .exactOptional(),
    os: z
      .string()
      .meta({ examples: ['Ubuntu Linux'] })
      .exactOptional(),
    os_version: z
      .string()
      .meta({ examples: [18.04] })
      .exactOptional(),
    rtts: z.any().exactOptional(),
    service_count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ examples: [10] })
      .exactOptional(),
    service_count_arp: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ examples: [1] })
      .exactOptional(),
    service_count_icmp: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ examples: [1] })
      .exactOptional(),
    service_count_tcp: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ examples: [7] })
      .exactOptional(),
    service_count_udp: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ examples: [1] })
      .exactOptional(),
    service_ports_products: z.array(z.string().meta({ examples: ['bind'] })).exactOptional(),
    service_ports_protocols: z.array(z.string().meta({ examples: ['ssh'] })).exactOptional(),
    service_ports_tcp: z.array(z.string().meta({ examples: [22] })).exactOptional(),
    service_ports_udp: z.array(z.string().meta({ examples: [53] })).exactOptional(),
    services: z.record(z.string(), z.record(z.string(), z.string())).exactOptional(),
    site_id: z
      .uuid()
      .meta({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] })
      .exactOptional(),
    site_name: z
      .string()
      .meta({ examples: ['Primary'] })
      .exactOptional(),
    tags: z.record(z.string(), z.string()).exactOptional(),
    type: z
      .string()
      .meta({ examples: ['Server'] })
      .exactOptional(),
    updated_at: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ examples: [1576300370] })
      .exactOptional(),
  })
  .refine((val) => ['version'].every((key) => key in val))

export type Asset = z.infer<typeof AssetSchema>

export const AssetCommentsSchema = z.object({
  comments: z.string().meta({ examples: ['Sales Laptop'] }),
})

export type AssetComments = z.infer<typeof AssetCommentsSchema>

export const AssetServiceNowSchema = z.object({
  addresses_extra: z
    .string()
    .meta({ examples: ['192.168.0.5;192.168.0.3'] })
    .exactOptional(),
  addresses_scope: z
    .string()
    .meta({ examples: ['192.168.100.1;192.168.100.2'] })
    .exactOptional(),
  alive: z
    .boolean()
    .meta({ examples: [true] })
    .exactOptional(),
  asset_id: z.uuid().meta({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
  comments: z
    .string()
    .meta({ examples: ['File Server'] })
    .exactOptional(),
  detected_by: z
    .string()
    .meta({ examples: ['icmp'] })
    .exactOptional(),
  domains: z
    .string()
    .meta({ examples: ['rumble.run;rumble.local.lan'] })
    .exactOptional(),
  first_discovered: z
    .string()
    .meta({ examples: ['2006-01-02 15:04:05'] })
    .exactOptional(),
  hw_product: z
    .string()
    .meta({ examples: ['PowerEdge'] })
    .exactOptional(),
  hw_vendor: z
    .string()
    .meta({ examples: ['Dell'] })
    .exactOptional(),
  hw_version: z
    .string()
    .meta({ examples: [2] })
    .exactOptional(),
  ip_address: z
    .string()
    .meta({ examples: ['192.168.0.1'] })
    .exactOptional(),
  last_discovered: z
    .string()
    .meta({ examples: ['2006-01-02 15:04:05'] })
    .exactOptional(),
  last_updated: z
    .string()
    .meta({ examples: ['2006-01-02 15:04:05'] })
    .exactOptional(),
  lowest_rtt: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [1] })
    .exactOptional(),
  lowest_ttl: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [0] })
    .exactOptional(),
  mac_address: z
    .mac()
    .meta({ examples: ['11:22:33:44:55:66'] })
    .exactOptional(),
  mac_manufacturer: z
    .string()
    .meta({ examples: ['Dell'] })
    .exactOptional(),
  mac_vendors: z
    .string()
    .meta({ examples: ['Dell'] })
    .exactOptional(),
  macs: z
    .mac()
    .meta({ examples: ['11:22:33:44:55:66'] })
    .exactOptional(),
  name: z
    .string()
    .meta({ examples: ['www;server'] })
    .exactOptional(),
  newest_mac_age: z
    .string()
    .meta({ examples: ['2020-01-01'] })
    .exactOptional(),
  organization: z
    .string()
    .meta({ examples: ['Headquarters'] })
    .exactOptional(),
  os_product: z
    .string()
    .meta({ examples: ['Windows 10'] })
    .exactOptional(),
  os_vendor: z
    .string()
    .meta({ examples: ['Microsoft'] })
    .exactOptional(),
  os_version: z
    .string()
    .meta({ examples: [1903] })
    .exactOptional(),
  service_count: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [10] })
    .exactOptional(),
  service_count_arp: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [1] })
    .exactOptional(),
  service_count_icmp: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [1] })
    .exactOptional(),
  service_count_tcp: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [7] })
    .exactOptional(),
  service_count_udp: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [1] })
    .exactOptional(),
  site: z
    .string()
    .meta({ examples: ['Primary'] })
    .exactOptional(),
  sys_class_name: z
    .string()
    .meta({ examples: ['cmdb_ci_iot'] })
    .exactOptional(),
  tags: z
    .string()
    .meta({ examples: ['owner=IT;location=Austin'] })
    .exactOptional(),
  type: z
    .string()
    .meta({ examples: ['Server'] })
    .exactOptional(),
})

export type AssetServiceNow = z.infer<typeof AssetServiceNowSchema>

export const AssetTagsSchema = z.object({
  tags: z.string().meta({ examples: ['ThisTag=Value -OldTag'] }),
})

export type AssetTags = z.infer<typeof AssetTagsSchema>

export const AssetTagsWithSearchSchema = z.object({
  search: z.string().meta({ examples: ['alive:true and os:windows'] }),
  tags: z.string().meta({ examples: ['ThisTag=Value -OldTag'] }),
})

export type AssetTagsWithSearch = z.infer<typeof AssetTagsWithSearchSchema>

export const AssetsWithCheckpointSchema = z.object({
  assets: z.array(AssetSchema),
  since: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [1576300370] }),
})

export type AssetsWithCheckpoint = z.infer<typeof AssetsWithCheckpointSchema>

export const AzureClientSecretCredentialFieldsSchema = z.object({
  client_id: z.string().meta({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
  client_secret: z.string().meta({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
  multi_subscription: z
    .string()
    .meta({ examples: ['true'] })
    .exactOptional(),
  subscription_id: z
    .string()
    .meta({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] })
    .exactOptional(),
  tenant_id: z.string().meta({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
})

export type AzureClientSecretCredentialFields = z.infer<
  typeof AzureClientSecretCredentialFieldsSchema
>

export const AzureUsernamePasswordCredentialFieldsSchema = z.object({
  client_id: z.string().meta({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
  password: z.string().meta({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
  tenant_id: z.string().meta({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
  username: z.string().meta({ examples: ['user@example.com'] }),
})

export type AzureUsernamePasswordCredentialFields = z.infer<
  typeof AzureUsernamePasswordCredentialFieldsSchema
>

export const CensysCredentialFieldsSchema = z.object({
  api_url: z
    .string()
    .meta({ examples: ['https://search.censys.io'] })
    .exactOptional(),
  client_id: z.string().meta({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
  client_secret: z.string().meta({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
})

export type CensysCredentialFields = z.infer<typeof CensysCredentialFieldsSchema>

export const ComponentVersionSchema = z
  .object({
    id: z.string().meta({ examples: ['agent'] }),
    version: z.string().meta({ examples: ['1.0.0'] }),
  })
  .meta({ description: 'A component ID and version' })

export type ComponentVersion = z.infer<typeof ComponentVersionSchema>

export const CredentialSchema = z.object({
  acl: z
    .any()
    .meta({ examples: [{ 'e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8': 'user' }] })
    .exactOptional(),
  cidrs: z
    .array(z.string())
    .meta({ examples: [['10.0.0.47/32', '192.168.1.0/24']] })
    .exactOptional(),
  client_id: z
    .uuid()
    .meta({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] })
    .exactOptional(),
  created_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [1576300370] })
    .exactOptional(),
  created_by_email: z
    .email()
    .meta({ examples: ['user@example.com'] })
    .exactOptional(),
  created_by_id: z
    .uuid()
    .meta({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] })
    .exactOptional(),
  global: z
    .boolean()
    .meta({ examples: [false] })
    .exactOptional(),
  id: z.uuid().meta({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
  last_used_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [1576300370] })
    .exactOptional(),
  last_used_by_id: z
    .uuid()
    .meta({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] })
    .exactOptional(),
  name: z
    .string()
    .meta({ examples: ['credentials_name'] })
    .exactOptional(),
  type: z
    .enum([
      'miradore_api_key_v1',
      'aws_access_secret',
      'crowdstrike_api_key',
      'azure_client_secret',
      'azure_username_password',
      'censys_search_api_key',
      'snmpv2_community',
      'snmpv3_credential',
      'vmware_username_password',
    ])
    .meta({ description: 'The service the credentials are for.' })
    .exactOptional(),
})

export type Credential = z.infer<typeof CredentialSchema>

export const MiradoreCredentialFieldsSchema = z.object({
  api_key: z.string().meta({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
  hostname: z.string().meta({ examples: ['yourcompanyinc.online.miradore.com'] }),
})

export type MiradoreCredentialFields = z.infer<typeof MiradoreCredentialFieldsSchema>

export const CrowdstrikeCredentialFieldsSchema = z.object({
  api_url: z.string().meta({ examples: ['example.crowdstrike.com'] }),
  client_id: z.string().meta({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
  client_secret: z.string().meta({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
})

export type CrowdstrikeCredentialFields = z.infer<typeof CrowdstrikeCredentialFieldsSchema>

export const SNMPv2CommunitiesCredentialFieldsSchema = z.object({
  community: z.string().meta({ examples: ['public,private'] }),
})

export type SNMPv2CommunitiesCredentialFields = z.infer<
  typeof SNMPv2CommunitiesCredentialFieldsSchema
>

export const SNMPv3CredentialFieldsSchema = z.object({
  'auth-passphrase': z
    .string()
    .meta({ examples: ['authpass'] })
    .exactOptional(),
  'auth-protocol': z
    .string()
    .meta({ examples: ['sha'] })
    .exactOptional(),
  context: z
    .string()
    .meta({ examples: ['vlan-32'] })
    .exactOptional(),
  'privacy-passphrase': z
    .string()
    .meta({ examples: ['privpass'] })
    .exactOptional(),
  'privacy-protocol': z
    .string()
    .meta({ examples: ['aes'] })
    .exactOptional(),
  username: z.string().meta({ examples: ['user'] }),
})

export type SNMPv3CredentialFields = z.infer<typeof SNMPv3CredentialFieldsSchema>

export const VMwareCredentialFieldsSchema = z.object({
  insecure: z
    .string()
    .meta({ examples: ['true'] })
    .exactOptional(),
  password: z.string().meta({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
  thumbprints: z
    .string()
    .meta({ examples: ['IP=SHA256:B64HASH'] })
    .exactOptional(),
  username: z.string().meta({ examples: ['user'] }),
})

export type VMwareCredentialFields = z.infer<typeof VMwareCredentialFieldsSchema>

export const CredentialFieldsSchema = z.xor([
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

export type CredentialFields = z.infer<typeof CredentialFieldsSchema>

export const CredentialOptionsSchema = z.object({
  acl: z
    .any()
    .meta({
      examples: [
        {
          'e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8': 'user',
          'e77602e0-3fb8-4734-aef9-fbc6fdcb0fa9': 'none',
        },
      ],
    })
    .exactOptional(),
  cidrs: z
    .string()
    .meta({ examples: ['10.0.0.17/32, 192.168.1.0/24'] })
    .exactOptional(),
  global: z
    .boolean()
    .meta({ examples: [false] })
    .exactOptional(),
  name: z
    .string()
    .meta({ examples: ['credentials_name'] })
    .exactOptional(),
  secret: CredentialFieldsSchema.exactOptional(),
  type: z
    .enum(['miradore_api_key_v1', 'aws_access_secret'])
    .meta({ examples: ['miradore_api_key_v1'] })
    .exactOptional(),
})

export type CredentialOptions = z.infer<typeof CredentialOptionsSchema>

export const EventSchema = z.object({
  action: z
    .string()
    .meta({ examples: ['login'] })
    .exactOptional(),
  client_id: z
    .uuid()
    .meta({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] })
    .exactOptional(),
  created_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [1576300370] })
    .exactOptional(),
  details: z.any().exactOptional(),
  id: z
    .uuid()
    .meta({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] })
    .exactOptional(),
  organization_id: z
    .uuid()
    .meta({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] })
    .exactOptional(),
  processed_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [0] })
    .exactOptional(),
  processor_id: z
    .uuid()
    .meta({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] })
    .exactOptional(),
  site_id: z
    .uuid()
    .meta({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] })
    .exactOptional(),
  source_id: z
    .uuid()
    .meta({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] })
    .exactOptional(),
  source_name: z
    .string()
    .meta({ examples: ['SiteName'] })
    .exactOptional(),
  source_type: z
    .string()
    .meta({ examples: ['api'] })
    .exactOptional(),
  state: z
    .string()
    .meta({ examples: ['SiteName'] })
    .exactOptional(),
  success: z
    .boolean()
    .meta({ examples: [true] })
    .exactOptional(),
  target_id: z
    .uuid()
    .meta({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] })
    .exactOptional(),
  target_name: z
    .string()
    .meta({ examples: ['SiteName'] })
    .exactOptional(),
  target_type: z
    .string()
    .meta({ examples: ['api'] })
    .exactOptional(),
})

export type Event = z.infer<typeof EventSchema>

export const GroupSchema = z.object({
  created_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [1576300370] })
    .exactOptional(),
  created_by_email: z
    .string()
    .meta({ examples: ['jsmith@example.com'] })
    .exactOptional(),
  description: z
    .string()
    .meta({ examples: ['Viewers Group'] })
    .exactOptional(),
  expires_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [1576300370] })
    .exactOptional(),
  id: z.uuid().meta({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
  name: z
    .string()
    .meta({ examples: ['Viewers'] })
    .exactOptional(),
  org_default_role: z
    .string()
    .meta({ examples: ['admin'] })
    .exactOptional(),
  org_roles: z.any().exactOptional(),
  role_summary: z
    .string()
    .meta({ examples: ['all:viewer'] })
    .exactOptional(),
  updated_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [1576300370] })
    .exactOptional(),
  user_count: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [2] })
    .exactOptional(),
})

export type Group = z.infer<typeof GroupSchema>

export const GroupMappingSchema = z.object({
  created_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [1576300370] })
    .exactOptional(),
  created_by_email: z
    .string()
    .meta({ examples: ['jsmith@example.com'] })
    .exactOptional(),
  description: z
    .string()
    .meta({ examples: ['Maps basic-attribute to Viewers Group'] })
    .exactOptional(),
  group_id: z.uuid().meta({ examples: ['2b096711-4d28-4417-8635-64af4f62c1ae'] }),
  group_name: z
    .string()
    .meta({ examples: ['Viewers Group'] })
    .exactOptional(),
  id: z.uuid().meta({ examples: ['f6cfb91a-52ea-4a86-bf9a-5a891a26f52b'] }),
  sso_attribute: z.string().meta({ examples: ['basic-attribute'] }),
  sso_value: z.string().meta({ examples: ['basic-attribute-value'] }),
  updated_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [1576300370] })
    .exactOptional(),
})

export type GroupMapping = z.infer<typeof GroupMappingSchema>

export const GroupPostSchema = z.object({
  description: z
    .string()
    .meta({ examples: ['Viewers Group'] })
    .exactOptional(),
  expires_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [1576300370] })
    .exactOptional(),
  name: z
    .string()
    .meta({ examples: ['Viewers'] })
    .exactOptional(),
  org_default_role: z
    .string()
    .meta({ examples: ['admin'] })
    .exactOptional(),
  org_roles: z
    .any()
    .meta({
      examples: [
        {
          '1a5e612e-4d64-45fe-aa3e-afba5cf3b9bf': 'viewer',
          'fd6d6662-732b-4c4b-8331-051178994384': 'admin',
        },
      ],
    })
    .exactOptional(),
})

export type GroupPost = z.infer<typeof GroupPostSchema>

export const GroupPutSchema = z.object({
  description: z
    .string()
    .meta({ examples: ['Viewers Group'] })
    .exactOptional(),
  expires_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [1576300370] })
    .exactOptional(),
  id: z
    .uuid()
    .meta({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] })
    .exactOptional(),
  name: z
    .string()
    .meta({ examples: ['Viewers'] })
    .exactOptional(),
  org_default_role: z
    .string()
    .meta({ examples: ['admin'] })
    .exactOptional(),
  org_roles: z
    .any()
    .meta({
      examples: [
        {
          '1a5e612e-4d64-45fe-aa3e-afba5cf3b9bf': 'viewer',
          'fd6d6662-732b-4c4b-8331-051178994384': 'admin',
        },
      ],
    })
    .exactOptional(),
})

export type GroupPut = z.infer<typeof GroupPutSchema>

export const LicenseSchema = z.object({
  activated_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [1576300370] })
    .exactOptional(),
  address_city: z
    .string()
    .meta({ examples: ['Austin'] })
    .exactOptional(),
  address_country: z
    .string()
    .meta({ examples: ['US'] })
    .exactOptional(),
  address_postal: z
    .string()
    .meta({ examples: [78700] })
    .exactOptional(),
  address_region: z
    .string()
    .meta({ examples: ['Texas'] })
    .exactOptional(),
  address_street: z
    .string()
    .meta({ examples: ['1111 Main St'] })
    .exactOptional(),
  created_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [1576300370] })
    .exactOptional(),
  id: z
    .uuid()
    .meta({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] })
    .exactOptional(),
  license_expiration: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [1576300370] })
    .exactOptional(),
  license_live_asset_count: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [1000] })
    .exactOptional(),
  license_max_assets: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [1000000] })
    .exactOptional(),
  license_project_asset_count: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [5000] })
    .exactOptional(),
  license_type: z
    .string()
    .meta({ examples: ['platform'] })
    .exactOptional(),
  name: z
    .string()
    .meta({ examples: ['My Company'] })
    .exactOptional(),
  partner: z
    .string()
    .meta({ examples: ['Rumble'] })
    .exactOptional(),
  phone: z
    .string()
    .meta({ examples: ['512-555-5555'] })
    .exactOptional(),
  settings: z.any().exactOptional(),
  sso_default_role: z
    .string()
    .meta({ examples: ['viewer'] })
    .exactOptional(),
  sso_domain: z
    .string()
    .meta({ examples: ['rumble.run'] })
    .exactOptional(),
  sso_login_issuer_url: z
    .string()
    .meta({ examples: ['https://accounts.google.com/o/saml2?idpid=issuer'] })
    .exactOptional(),
  sso_login_login_url: z
    .string()
    .meta({ examples: ['https://accounts.google.com/o/saml2?idpid=login'] })
    .exactOptional(),
  sso_login_logout_url: z
    .string()
    .meta({ examples: ['https://accounts.google.com/o/saml2?idpid=logout'] })
    .exactOptional(),
  sso_login_message: z
    .string()
    .meta({ examples: ['Hello'] })
    .exactOptional(),
  sso_mode: z
    .string()
    .meta({ examples: ['required'] })
    .exactOptional(),
  sso_type: z
    .string()
    .meta({ examples: ['saml20'] })
    .exactOptional(),
  subscription_cancel_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [1576300370] })
    .exactOptional(),
  subscription_canceled_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [1576300370] })
    .exactOptional(),
  subscription_period_end: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [1576300370] })
    .exactOptional(),
  subscription_period_start: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [1576300370] })
    .exactOptional(),
  updated_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [1576300370] })
    .exactOptional(),
  via_reseller: z
    .boolean()
    .meta({ examples: [false] })
    .exactOptional(),
})

export type License = z.infer<typeof LicenseSchema>

export const OrgOptionsSchema = z.object({
  description: z
    .string()
    .meta({ examples: ['Wobbly Widgets, Inc.'] })
    .exactOptional(),
  expiration_assets_offline: z
    .string()
    .meta({ examples: ['365'] })
    .exactOptional(),
  expiration_assets_stale: z
    .string()
    .meta({ examples: ['365'] })
    .exactOptional(),
  expiration_scans: z
    .string()
    .meta({ examples: ['365'] })
    .exactOptional(),
  export_token: z
    .string()
    .meta({ examples: ['ETXXXXXXXXXXXXXXXX'] })
    .exactOptional(),
  name: z
    .string()
    .meta({ examples: ['My Organization'] })
    .exactOptional(),
  parent_id: z
    .uuid()
    .meta({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] })
    .exactOptional(),
  project: z
    .string()
    .meta({ examples: [false] })
    .exactOptional(),
})

export type OrgOptions = z.infer<typeof OrgOptionsSchema>

export const OrganizationSchema = z.object({
  asset_count: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [100] })
    .exactOptional(),
  client_id: z
    .uuid()
    .meta({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] })
    .exactOptional(),
  created_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [1576300370] })
    .exactOptional(),
  deactivated_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [0] })
    .exactOptional(),
  description: z
    .string()
    .meta({ examples: ['All subdivisions of my company'] })
    .exactOptional(),
  download_token: z
    .string()
    .meta({ examples: ['DT11226D9EEEA2B035D42569585900'] })
    .exactOptional(),
  download_token_created_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [1576300370] })
    .exactOptional(),
  expiration_assets_offline: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [365] })
    .exactOptional(),
  expiration_assets_stale: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [365] })
    .exactOptional(),
  expiration_scans: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [365] })
    .exactOptional(),
  export_token: z
    .string()
    .meta({ examples: ['ET11226D9EEEA2B035D42569585900'] })
    .exactOptional(),
  export_token_counter: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [0] })
    .exactOptional(),
  export_token_created_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [1576300370] })
    .exactOptional(),
  export_token_last_used_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [0] })
    .exactOptional(),
  export_token_last_used_by: z
    .string()
    .meta({ examples: ['127.0.0.1'] })
    .exactOptional(),
  id: z.uuid().meta({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
  inactive: z
    .boolean()
    .meta({ examples: [false] })
    .exactOptional(),
  name: z.string().meta({ examples: ['My Company'] }),
  parent_id: z
    .uuid()
    .meta({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] })
    .exactOptional(),
  permanent: z
    .boolean()
    .meta({ examples: [true] })
    .exactOptional(),
  project: z
    .boolean()
    .meta({ examples: [false] })
    .exactOptional(),
  service_count: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [10] })
    .exactOptional(),
  service_count_arp: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [1] })
    .exactOptional(),
  service_count_icmp: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [1] })
    .exactOptional(),
  service_count_tcp: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [7] })
    .exactOptional(),
  service_count_udp: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [1] })
    .exactOptional(),
  updated_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [1576300370] })
    .exactOptional(),
})

export type Organization = z.infer<typeof OrganizationSchema>

export const ScanOptionsSchema = z.object({
  agent: z
    .uuid()
    .meta({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] })
    .exactOptional(),
  excludes: z.string().exactOptional(),
  'host-ping': z
    .string()
    .meta({ examples: ['false'] })
    .exactOptional(),
  'max-attempts': z
    .string()
    .meta({ examples: ['3'] })
    .exactOptional(),
  'max-group-size': z
    .string()
    .meta({ examples: ['4096'] })
    .exactOptional(),
  'max-host-rate': z
    .string()
    .meta({ examples: ['100'] })
    .exactOptional(),
  'max-sockets': z
    .string()
    .meta({ examples: ['500'] })
    .exactOptional(),
  'max-ttl': z
    .string()
    .meta({ examples: ['255'] })
    .exactOptional(),
  nameservers: z
    .string()
    .meta({ examples: ['8.8.8.8'] })
    .exactOptional(),
  passes: z
    .string()
    .meta({ examples: ['3'] })
    .exactOptional(),
  probes: z
    .string()
    .meta({
      description: 'Optional probe list, otherwise all probes are used',
      examples: [
        'arp,bacnet,connect,dns,echo,ike,ipmi,mdns,memcache,mssql,natpmp,netbios,pca,rdns,rpcbind,sip,snmp,ssdp,syn,ubnt,wlan-list,wsd',
      ],
    })
    .exactOptional(),
  rate: z
    .string()
    .meta({ examples: ['10000'] })
    .exactOptional(),
  'scan-description': z
    .string()
    .meta({ examples: ['Scan of Wireless'] })
    .exactOptional(),
  'scan-frequency': z
    .enum(['once', 'hourly', 'daily', 'weekly', 'monthly', 'continuous'])
    .exactOptional(),
  'scan-grace-period': z
    .string()
    .meta({ examples: ['4'] })
    .exactOptional(),
  'scan-name': z
    .string()
    .meta({ examples: ['My Scan'] })
    .exactOptional(),
  'scan-start': z
    .string()
    .meta({ examples: ['0'] })
    .exactOptional(),
  'scan-tags': z
    .string()
    .meta({ examples: ['owner=IT location=Texas'] })
    .exactOptional(),
  screenshots: z
    .string()
    .meta({ examples: ['true'] })
    .exactOptional(),
  'subnet-ping': z
    .string()
    .meta({ examples: ['true'] })
    .exactOptional(),
  'subnet-ping-net-size': z
    .string()
    .meta({ examples: ['256'] })
    .exactOptional(),
  'subnet-ping-sample-rate': z
    .string()
    .meta({ examples: ['3'] })
    .exactOptional(),
  targets: z.string().meta({ examples: ['defaults'] }),
  'tcp-excludes': z
    .string()
    .meta({ examples: ['9500'] })
    .exactOptional(),
  'tcp-ports': z
    .string()
    .meta({ examples: ['1-1000,5000-6000'] })
    .exactOptional(),
})

export type ScanOptions = z.infer<typeof ScanOptionsSchema>

export const ScanTemplateSchema = z.object({
  acl: z.any().meta({ examples: [{ 'e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8': 'user' }] }),
  agent_id: z
    .uuid()
    .meta({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] })
    .exactOptional(),
  client_id: z
    .uuid()
    .meta({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] })
    .exactOptional(),
  created_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [1576300370] })
    .exactOptional(),
  created_by: z
    .email()
    .meta({ examples: ['user@example.com'] })
    .exactOptional(),
  created_by_user_id: z
    .uuid()
    .meta({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] })
    .exactOptional(),
  cruncher_id: z
    .uuid()
    .meta({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] })
    .exactOptional(),
  description: z
    .string()
    .meta({ examples: ['My Scan Template'] })
    .exactOptional(),
  error: z
    .string()
    .meta({ examples: ['agent unavailable'] })
    .exactOptional(),
  global: z.boolean().meta({ examples: [false] }),
  grace_period: z
    .string()
    .meta({ examples: ['4'] })
    .exactOptional(),
  hidden: z
    .boolean()
    .meta({ examples: [false] })
    .exactOptional(),
  hosted_zone_id: z
    .uuid()
    .meta({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] })
    .exactOptional(),
  id: z.uuid().meta({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
  linked_task_count: z
    .int32()
    .meta({ examples: [1] })
    .exactOptional(),
  name: z
    .string()
    .meta({ examples: ['My Scan Template'] })
    .exactOptional(),
  organization_id: z
    .uuid()
    .meta({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] })
    .exactOptional(),
  params: z.record(z.string(), z.string()).exactOptional(),
  parent_id: z
    .uuid()
    .meta({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] })
    .exactOptional(),
  recur: z
    .boolean()
    .meta({ examples: [false] })
    .exactOptional(),
  recur_frequency: z
    .string()
    .meta({ examples: ['hour'] })
    .exactOptional(),
  recur_last: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [1576300370] })
    .exactOptional(),
  recur_last_task_id: z
    .uuid()
    .meta({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] })
    .exactOptional(),
  recur_next: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [1576300370] })
    .exactOptional(),
  site_id: z
    .uuid()
    .meta({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] })
    .exactOptional(),
  size_data: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [0] })
    .exactOptional(),
  size_results: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [0] })
    .exactOptional(),
  size_site: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [0] })
    .exactOptional(),
  source_id: z
    .string()
    .meta({ examples: ['1'] })
    .exactOptional(),
  start_time: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [1576300370] })
    .exactOptional(),
  stats: z.any().exactOptional(),
  status: z
    .string()
    .meta({ examples: ['processed'] })
    .exactOptional(),
  template_id: z
    .uuid()
    .meta({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] })
    .exactOptional(),
  type: z
    .string()
    .meta({ examples: ['scan'] })
    .exactOptional(),
  updated_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [1576300370] })
    .exactOptional(),
})

export type ScanTemplate = z.infer<typeof ScanTemplateSchema>

export const ScanTemplateOptionsSchema = z.object({
  acl: z.any().meta({ examples: [{ 'e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8': 'user' }] }),
  description: z
    .string()
    .meta({ examples: ['My Scan Template'] })
    .exactOptional(),
  global: z.boolean().meta({ examples: [false] }),
  name: z.string().meta({ examples: ['My Scan Template'] }),
  params: z.record(z.string(), z.string()).exactOptional(),
})

export type ScanTemplateOptions = z.infer<typeof ScanTemplateOptionsSchema>

export const SearchSchema = z.object({
  search: z.string().meta({ examples: ['alive:true and os:windows'] }),
})

export type Search = z.infer<typeof SearchSchema>

export const ServiceSchema = z.object({
  addresses: z.array(z.string().meta({ examples: ['192.168.0.1'] })).exactOptional(),
  addresses_extra: z.array(z.string().meta({ examples: ['192.168.100.1'] })).exactOptional(),
  agent_name: z
    .string()
    .meta({ examples: ['LAPTOP-F4P1R6'] })
    .exactOptional(),
  alive: z
    .boolean()
    .meta({ examples: [true] })
    .exactOptional(),
  attributes: z.record(z.string(), z.string()).exactOptional(),
  comments: z
    .string()
    .meta({ examples: ['File Server'] })
    .exactOptional(),
  created_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [1576300370] })
    .exactOptional(),
  credentials: z.record(z.string(), z.string()).exactOptional(),
  detected_by: z
    .string()
    .meta({ examples: ['icmp'] })
    .exactOptional(),
  domains: z.array(z.string().meta({ examples: ['CORPNET'] })).exactOptional(),
  first_seen: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [1576300370] })
    .exactOptional(),
  hw: z
    .string()
    .meta({ examples: ['Dell PowerEdge 2500'] })
    .exactOptional(),
  id: z.uuid().meta({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
  last_agent_id: z
    .uuid()
    .meta({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] })
    .exactOptional(),
  last_seen: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [1576300370] })
    .exactOptional(),
  last_task_id: z
    .uuid()
    .meta({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] })
    .exactOptional(),
  lowest_rtt: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [1] })
    .exactOptional(),
  lowest_ttl: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [0] })
    .exactOptional(),
  mac_vendors: z.array(z.string().meta({ examples: ['Dell'] })).exactOptional(),
  macs: z.array(z.mac().meta({ examples: ['11:22:33:44:55:66'] })).exactOptional(),
  names: z.array(z.string().meta({ examples: ['www'] })).exactOptional(),
  newest_mac: z
    .mac()
    .meta({ examples: ['11:22:33:44:55:66'] })
    .exactOptional(),
  newest_mac_age: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [1304035200000000000] })
    .exactOptional(),
  newest_mac_vendor: z
    .string()
    .meta({ examples: ['Intel Corporate'] })
    .exactOptional(),
  org_name: z
    .string()
    .meta({ examples: ['Test Labs'] })
    .exactOptional(),
  organization_id: z
    .uuid()
    .meta({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] })
    .exactOptional(),
  os: z
    .string()
    .meta({ examples: ['Ubuntu Linux'] })
    .exactOptional(),
  os_version: z
    .string()
    .meta({ examples: [18.04] })
    .exactOptional(),
  rtts: z.any().exactOptional(),
  service_address: z
    .string()
    .meta({ examples: ['192.168.0.1'] })
    .exactOptional(),
  service_asset_id: z
    .uuid()
    .meta({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] })
    .exactOptional(),
  service_count: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [10] })
    .exactOptional(),
  service_count_arp: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [1] })
    .exactOptional(),
  service_count_icmp: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [1] })
    .exactOptional(),
  service_count_tcp: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [7] })
    .exactOptional(),
  service_count_udp: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [1] })
    .exactOptional(),
  service_created_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [1576300370] })
    .exactOptional(),
  service_data: z.record(z.string(), z.string()).exactOptional(),
  service_id: z.uuid().meta({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
  service_link: z
    .string()
    .meta({ examples: ['http://192.168.0.1:80/'] })
    .exactOptional(),
  service_port: z
    .string()
    .meta({ examples: [80] })
    .exactOptional(),
  service_ports_products: z.array(z.string().meta({ examples: ['bind'] })).exactOptional(),
  service_ports_protocols: z.array(z.string().meta({ examples: ['ssh'] })).exactOptional(),
  service_ports_tcp: z.array(z.string().meta({ examples: [22] })).exactOptional(),
  service_ports_udp: z.array(z.string().meta({ examples: [53] })).exactOptional(),
  service_protocol: z
    .string()
    .meta({ examples: ['http tls'] })
    .exactOptional(),
  service_screenshot_link: z.string().exactOptional(),
  service_summary: z
    .string()
    .meta({ examples: ['Login Page'] })
    .exactOptional(),
  service_transport: z
    .string()
    .meta({ examples: ['tcp'] })
    .exactOptional(),
  service_updated_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [1576300370] })
    .exactOptional(),
  service_vhost: z
    .string()
    .meta({ examples: ['www'] })
    .exactOptional(),
  services: z.record(z.string(), z.record(z.string(), z.string())).exactOptional(),
  site_id: z
    .uuid()
    .meta({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] })
    .exactOptional(),
  site_name: z
    .string()
    .meta({ examples: ['Primary'] })
    .exactOptional(),
  tags: z.record(z.string(), z.string()).exactOptional(),
  type: z
    .string()
    .meta({ examples: ['Server'] })
    .exactOptional(),
  updated_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [1576300370] })
    .exactOptional(),
})

export type Service = z.infer<typeof ServiceSchema>

export const SiteSchema = z.object({
  created_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [1576300370] })
    .exactOptional(),
  description: z
    .string()
    .meta({ examples: ['Headquarters'] })
    .exactOptional(),
  excludes: z
    .string()
    .meta({ examples: ['192.168.0.5'] })
    .exactOptional(),
  id: z.uuid().meta({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
  name: z.string().meta({ examples: ['Primary'] }),
  permanent: z
    .boolean()
    .meta({ examples: [true] })
    .exactOptional(),
  scope: z
    .string()
    .meta({ examples: ['192.168.0.0/24'] })
    .exactOptional(),
  subnets: z.any().exactOptional(),
  updated_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [1576300370] })
    .exactOptional(),
})

export type Site = z.infer<typeof SiteSchema>

export const SiteOptionsSchema = z.object({
  description: z
    .string()
    .meta({ examples: ['County Office'] })
    .exactOptional(),
  excludes: z
    .string()
    .meta({ examples: ['192.168.10.1'] })
    .exactOptional(),
  name: z.string().meta({ examples: ['New Site'] }),
  scope: z
    .string()
    .meta({ examples: ['192.168.10.0/24'] })
    .exactOptional(),
})

export type SiteOptions = z.infer<typeof SiteOptionsSchema>

export const StatusMessageSchema = z.object({})

export type StatusMessage = z.infer<typeof StatusMessageSchema>

export const TaskSchema = z.object({
  agent_id: z
    .uuid()
    .meta({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] })
    .exactOptional(),
  client_id: z
    .uuid()
    .meta({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] })
    .exactOptional(),
  created_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [1576300370] })
    .exactOptional(),
  created_by: z
    .email()
    .meta({ examples: ['user@example.com'] })
    .exactOptional(),
  created_by_user_id: z
    .uuid()
    .meta({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] })
    .exactOptional(),
  cruncher_id: z
    .uuid()
    .meta({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] })
    .exactOptional(),
  description: z
    .string()
    .meta({ examples: ['Scan the headquarters hourly'] })
    .exactOptional(),
  error: z
    .string()
    .meta({ examples: ['agent unavailable'] })
    .exactOptional(),
  hidden: z
    .boolean()
    .meta({ examples: [false] })
    .exactOptional(),
  id: z.uuid().meta({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
  name: z
    .string()
    .meta({ examples: ['Hourly Scan'] })
    .exactOptional(),
  organization_id: z
    .uuid()
    .meta({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] })
    .exactOptional(),
  params: z.record(z.string(), z.string()).exactOptional(),
  parent_id: z
    .uuid()
    .meta({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] })
    .exactOptional(),
  recur: z
    .boolean()
    .meta({ examples: [false] })
    .exactOptional(),
  recur_frequency: z
    .string()
    .meta({ examples: ['hour'] })
    .exactOptional(),
  recur_last: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [1576300370] })
    .exactOptional(),
  recur_last_task_id: z
    .uuid()
    .meta({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] })
    .exactOptional(),
  recur_next: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [1576300370] })
    .exactOptional(),
  site_id: z
    .uuid()
    .meta({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] })
    .exactOptional(),
  start_time: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [1576300370] })
    .exactOptional(),
  stats: z.any().exactOptional(),
  status: z
    .string()
    .meta({ examples: ['processed'] })
    .exactOptional(),
  template_id: z
    .uuid()
    .meta({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] })
    .exactOptional(),
  type: z
    .string()
    .meta({ examples: ['scan'] })
    .exactOptional(),
  updated_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [1576300370] })
    .exactOptional(),
})

export type Task = z.infer<typeof TaskSchema>

export const URLSchema = z
  .looseObject({
    id: z
      .url()
      .meta({ examples: ['https://www.rumble.run/docs/'] })
      .exactOptional(),
  })
  .refine((val) => ['url'].every((key) => key in val))
  .meta({ description: 'A URL to a resource' })

export type URL = z.infer<typeof URLSchema>

export const UserSchema = z.object({
  client_admin: z
    .boolean()
    .meta({ examples: [true] })
    .exactOptional(),
  client_id: z
    .uuid()
    .meta({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] })
    .exactOptional(),
  created_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [1576300370] })
    .exactOptional(),
  email: z
    .string()
    .meta({ examples: ['jsmith@example.com'] })
    .exactOptional(),
  first_name: z
    .string()
    .meta({ examples: ['James'] })
    .exactOptional(),
  id: z.uuid().meta({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
  invite_token_expiration: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [1576300370] })
    .exactOptional(),
  last_login_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [1576300370] })
    .exactOptional(),
  last_login_ip: z
    .string()
    .meta({ examples: ['192.168.0.1'] })
    .exactOptional(),
  last_login_ua: z
    .string()
    .meta({ examples: ['curl/1.0'] })
    .exactOptional(),
  last_name: z
    .string()
    .meta({ examples: ['Smith'] })
    .exactOptional(),
  login_failures: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [0] })
    .exactOptional(),
  org_default_role: z
    .string()
    .meta({ examples: ['admin'] })
    .exactOptional(),
  org_roles: z.any().exactOptional(),
  reset_token_expiration: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [1576300370] })
    .exactOptional(),
  sso_only: z
    .boolean()
    .meta({ examples: [false] })
    .exactOptional(),
  updated_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [1576300370] })
    .exactOptional(),
})

export type User = z.infer<typeof UserSchema>

export const UserInviteOptionsSchema = z.object({
  client_admin: z
    .boolean()
    .meta({ examples: [true] })
    .exactOptional(),
  email: z
    .string()
    .meta({ examples: ['jsmith@example.com'] })
    .exactOptional(),
  first_name: z
    .string()
    .meta({ examples: ['James'] })
    .exactOptional(),
  last_name: z
    .string()
    .meta({ examples: ['Smith'] })
    .exactOptional(),
  message: z
    .string()
    .meta({ examples: ['You have been invited to the Rumble Network Discovery platform'] })
    .exactOptional(),
  org_default_role: z
    .string()
    .meta({ examples: ['admin'] })
    .exactOptional(),
  org_roles: z.any().exactOptional(),
  subject: z
    .string()
    .meta({ examples: ['Welcome to Rumble'] })
    .exactOptional(),
})

export type UserInviteOptions = z.infer<typeof UserInviteOptionsSchema>

export const UserOptionsSchema = z.object({
  client_admin: z
    .boolean()
    .meta({ examples: [true] })
    .exactOptional(),
  email: z
    .string()
    .meta({ examples: ['jsmith@example.com'] })
    .exactOptional(),
  first_name: z
    .string()
    .meta({ examples: ['James'] })
    .exactOptional(),
  last_name: z
    .string()
    .meta({ examples: ['Smith'] })
    .exactOptional(),
  org_default_role: z
    .string()
    .meta({ examples: ['admin'] })
    .exactOptional(),
  org_roles: z.any().exactOptional(),
})

export type UserOptions = z.infer<typeof UserOptionsSchema>

export const WirelessSchema = z.object({
  agent_name: z
    .string()
    .meta({ examples: ['LAPTOP-F4P1R6'] })
    .exactOptional(),
  authentication: z
    .string()
    .meta({ examples: ['wpa2-psk'] })
    .exactOptional(),
  bssid: z
    .mac()
    .meta({ examples: ['11:22:33:44:55:66'] })
    .exactOptional(),
  channels: z
    .string()
    .meta({ examples: ['11, 158+1'] })
    .exactOptional(),
  created_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [1576300370] })
    .exactOptional(),
  data: z.record(z.string(), z.string()).exactOptional(),
  encryption: z
    .string()
    .meta({ examples: ['aes'] })
    .exactOptional(),
  essid: z
    .uuid()
    .meta({ examples: ['Free WiFi'] })
    .exactOptional(),
  family: z
    .string()
    .meta({ examples: [223344] })
    .exactOptional(),
  id: z.uuid().meta({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
  interface: z
    .string()
    .meta({ examples: ['wlan0'] })
    .exactOptional(),
  last_agent_id: z
    .uuid()
    .meta({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] })
    .exactOptional(),
  last_seen: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [1576300370] })
    .exactOptional(),
  last_task_id: z
    .uuid()
    .meta({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] })
    .exactOptional(),
  org_name: z
    .string()
    .meta({ examples: ['Test Labs'] })
    .exactOptional(),
  organization_id: z
    .uuid()
    .meta({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] })
    .exactOptional(),
  signal: z
    .int()
    .min(0)
    .max(100)
    .meta({ examples: [99] })
    .exactOptional(),
  site_id: z
    .uuid()
    .meta({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] })
    .exactOptional(),
  site_name: z
    .string()
    .meta({ examples: ['Primary'] })
    .exactOptional(),
  type: z
    .string()
    .meta({ examples: ['infrastructure'] })
    .exactOptional(),
  vendor: z
    .string()
    .meta({ examples: ['Ubiquiti Networks'] })
    .exactOptional(),
})

export type Wireless = z.infer<typeof WirelessSchema>

export const BearerAuthSecurityScheme = { scheme: 'bearer', type: 'http' }

export const LicenseExpiredErrorResponse = { description: 'License has expired' }
export const NotFoundErrorResponse = { description: 'Resource not found' }
export const ProcessingErrorResponse = { description: 'Request could not be processed' }
export const StatusMessageResponse = { description: 'Summary of operation results' }
export const UnauthorizedErrorResponse = { description: 'Access token is missing or invalid' }

export const getAccountAgentsHandler = defineHandler({
  query: z.object({ search: z.string().exactOptional() }),
  response: z.array(AgentSchema),
})

export const getAccountCredentialsHandler = defineHandler({
  query: z.object({ search: z.string().exactOptional() }),
  response: z.array(CredentialSchema),
})

export const putAccountCredentialsHandler = defineHandler({
  json: CredentialOptionsSchema,
  response: CredentialSchema,
})

export const getAccountCredentialsCredentialIdHandler = defineHandler({
  param: z.object({ credential_id: z.uuid() }),
  response: CredentialSchema,
})

export const deleteAccountCredentialsCredentialIdHandler = defineHandler({
  param: z.object({ credential_id: z.uuid() }),
})

export const getAccountEventsJsonHandler = defineHandler({
  query: z.object({ search: z.string().exactOptional(), fields: z.string().exactOptional() }),
  response: z.array(EventSchema),
})

export const getAccountEventsJsonlHandler = defineHandler({
  query: z.object({ search: z.string().exactOptional(), fields: z.string().exactOptional() }),
  response: z.array(EventSchema),
})

export const getAccountGroupsHandler = defineHandler({})

export const putAccountGroupsHandler = defineHandler({ json: GroupPutSchema })

export const postAccountGroupsHandler = defineHandler({ json: GroupPostSchema })

export const getAccountGroupsGroupIdHandler = defineHandler({
  param: z.object({ group_id: z.uuid() }),
})

export const deleteAccountGroupsGroupIdHandler = defineHandler({
  param: z.object({ group_id: z.uuid() }),
})

export const getAccountKeysHandler = defineHandler({ response: z.array(APIKeySchema) })

export const putAccountKeysHandler = defineHandler({
  json: APIKeyOptionsSchema,
  response: APIKeySchema,
})

export const getAccountKeysKeyIdHandler = defineHandler({ param: z.object({ key_id: z.uuid() }) })

export const deleteAccountKeysKeyIdHandler = defineHandler({
  param: z.object({ key_id: z.uuid() }),
})

export const patchAccountKeysKeyIdRotateHandler = defineHandler({
  param: z.object({ key_id: z.uuid() }),
  response: APIKeySchema,
})

export const getAccountLicenseHandler = defineHandler({})

export const getAccountOrgsHandler = defineHandler({
  query: z.object({ search: z.string().exactOptional() }),
  response: z.array(OrganizationSchema),
})

export const putAccountOrgsHandler = defineHandler({
  json: OrgOptionsSchema,
  response: OrganizationSchema,
})

export const getAccountOrgsOrgIdHandler = defineHandler({ param: z.object({ org_id: z.uuid() }) })

export const deleteAccountOrgsOrgIdHandler = defineHandler({
  param: z.object({ org_id: z.uuid() }),
})

export const patchAccountOrgsOrgIdHandler = defineHandler({
  param: z.object({ org_id: z.uuid() }),
  json: OrgOptionsSchema,
  response: OrganizationSchema,
})

export const deleteAccountOrgsOrgIdExportTokenHandler = defineHandler({
  param: z.object({ org_id: z.uuid() }),
})

export const patchAccountOrgsOrgIdExportTokenRotateHandler = defineHandler({
  param: z.object({ org_id: z.uuid() }),
  response: OrganizationSchema,
})

export const getAccountSitesHandler = defineHandler({
  query: z.object({ search: z.string().exactOptional() }),
  response: z.array(SiteSchema),
})

export const getAccountSsoGroupsHandler = defineHandler({})

export const putAccountSsoGroupsHandler = defineHandler({ json: GroupMappingSchema })

export const postAccountSsoGroupsHandler = defineHandler({ json: GroupMappingSchema })

export const getAccountSsoGroupsGroupMappingIdHandler = defineHandler({
  param: z.object({ group_mapping_id: z.uuid() }),
})

export const deleteAccountSsoGroupsGroupMappingIdHandler = defineHandler({
  param: z.object({ group_mapping_id: z.uuid() }),
})

export const getAccountTasksHandler = defineHandler({
  query: z.object({ search: z.string().exactOptional() }),
  response: z.array(TaskSchema),
})

export const getAccountTasksTemplatesHandler = defineHandler({
  query: z.object({ search: z.string().exactOptional() }),
  response: z.array(ScanTemplateSchema),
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
  param: z.object({ scan_template_id: z.uuid() }),
  response: ScanTemplateSchema,
})

export const deleteAccountTasksTemplatesScanTemplateIdHandler = defineHandler({
  param: z.object({ scan_template_id: z.uuid() }),
  response: ScanTemplateSchema,
})

export const getAccountUsersHandler = defineHandler({ response: z.array(UserSchema) })

export const putAccountUsersHandler = defineHandler({
  json: UserOptionsSchema,
  response: UserSchema,
})

export const putAccountUsersInviteHandler = defineHandler({
  json: UserInviteOptionsSchema,
  response: UserSchema,
})

export const getAccountUsersUserIdHandler = defineHandler({
  param: z.object({ user_id: z.uuid() }),
})

export const deleteAccountUsersUserIdHandler = defineHandler({
  param: z.object({ user_id: z.uuid() }),
})

export const patchAccountUsersUserIdHandler = defineHandler({
  param: z.object({ user_id: z.uuid() }),
  json: UserOptionsSchema,
})

export const patchAccountUsersUserIdResetLockoutHandler = defineHandler({
  param: z.object({ user_id: z.uuid() }),
})

export const patchAccountUsersUserIdResetMFAHandler = defineHandler({
  param: z.object({ user_id: z.uuid() }),
})

export const patchAccountUsersUserIdResetPasswordHandler = defineHandler({
  param: z.object({ user_id: z.uuid() }),
})

export const getExportOrgAssetsCiscoCsvHandler = defineHandler({
  query: z.object({ search: z.string().exactOptional() }),
})

export const getExportOrgAssetsCsvHandler = defineHandler({
  query: z.object({ search: z.string().exactOptional() }),
})

export const getExportOrgAssetsJsonHandler = defineHandler({
  query: z.object({ search: z.string().exactOptional(), fields: z.string().exactOptional() }),
  response: z.array(AssetSchema),
})

export const getExportOrgAssetsJsonlHandler = defineHandler({
  query: z.object({ search: z.string().exactOptional(), fields: z.string().exactOptional() }),
  response: z.file(),
})

export const getExportOrgAssetsNmapXmlHandler = defineHandler({
  query: z.object({ search: z.string().exactOptional() }),
})

export const getExportOrgAssetsServicenowCsvHandler = defineHandler({})

export const getExportOrgAssetsServicenowJsonHandler = defineHandler({
  response: z.array(AssetServiceNowSchema),
})

export const getExportOrgAssetsSyncCreatedAssetsJsonHandler = defineHandler({
  query: z.object({
    search: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    since: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ examples: [1576300370] })
      .exactOptional(),
  }),
  response: AssetsWithCheckpointSchema,
})

export const getExportOrgAssetsSyncUpdatedAssetsJsonHandler = defineHandler({
  query: z.object({
    search: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    since: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ examples: [1576300370] })
      .exactOptional(),
  }),
  response: AssetsWithCheckpointSchema,
})

export const getExportOrgServicesCsvHandler = defineHandler({
  query: z.object({ search: z.string().exactOptional() }),
})

export const getExportOrgServicesJsonHandler = defineHandler({
  query: z.object({ search: z.string().exactOptional(), fields: z.string().exactOptional() }),
  response: z.array(ServiceSchema),
})

export const getExportOrgServicesJsonlHandler = defineHandler({
  query: z.object({ search: z.string().exactOptional(), fields: z.string().exactOptional() }),
  response: z.file(),
})

export const getExportOrgServicesServicenowCsvHandler = defineHandler({})

export const getExportOrgSitesCsvHandler = defineHandler({})

export const getExportOrgSitesJsonHandler = defineHandler({
  query: z.object({ search: z.string().exactOptional(), fields: z.string().exactOptional() }),
  response: z.array(SiteSchema),
})

export const getExportOrgSitesJsonlHandler = defineHandler({
  query: z.object({ search: z.string().exactOptional(), fields: z.string().exactOptional() }),
  response: z.file(),
})

export const getExportOrgWirelessCsvHandler = defineHandler({
  query: z.object({ search: z.string().exactOptional() }),
})

export const getExportOrgWirelessJsonHandler = defineHandler({
  query: z.object({ search: z.string().exactOptional(), fields: z.string().exactOptional() }),
  response: z.array(WirelessSchema),
})

export const getExportOrgWirelessJsonlHandler = defineHandler({
  query: z.object({ search: z.string().exactOptional(), fields: z.string().exactOptional() }),
  response: z.file(),
})

export const getOrgHandler = defineHandler({ response: OrganizationSchema })

export const patchOrgHandler = defineHandler({
  json: OrgOptionsSchema,
  response: OrganizationSchema,
})

export const getOrgAgentsHandler = defineHandler({ response: z.array(AgentSchema) })

export const getOrgAgentsAgentIdHandler = defineHandler({
  param: z.object({ agent_id: z.uuid() }),
  response: AgentSchema,
})

export const deleteOrgAgentsAgentIdHandler = defineHandler({
  param: z.object({ agent_id: z.uuid() }),
})

export const patchOrgAgentsAgentIdHandler = defineHandler({
  param: z.object({ agent_id: z.uuid() }),
  json: AgentSiteIDSchema,
  response: AgentSchema,
})

export const postOrgAgentsAgentIdUpdateHandler = defineHandler({
  param: z.object({ agent_id: z.uuid() }),
})

export const getOrgAssetsHandler = defineHandler({
  query: z.object({ search: z.string().exactOptional() }),
  response: z.array(AssetSchema),
})

export const postOrgAssetsBulkClearTagsHandler = defineHandler({
  json: SearchSchema,
  response: z.lazy(() => StatusMessageResponse),
})

export const patchOrgAssetsBulkTagsHandler = defineHandler({
  json: AssetTagsWithSearchSchema,
  response: z.lazy(() => StatusMessageResponse),
})

export const getOrgAssetsTopHwCsvHandler = defineHandler({})

export const getOrgAssetsTopOsCsvHandler = defineHandler({})

export const getOrgAssetsTopTagsCsvHandler = defineHandler({})

export const getOrgAssetsTopTypesCsvHandler = defineHandler({})

export const getOrgAssetsAssetIdHandler = defineHandler({
  param: z.object({ asset_id: z.uuid() }),
  response: AssetSchema,
})

export const deleteOrgAssetsAssetIdHandler = defineHandler({
  param: z.object({ asset_id: z.uuid() }),
})

export const patchOrgAssetsAssetIdCommentsHandler = defineHandler({
  param: z.object({ asset_id: z.uuid() }),
  json: AssetCommentsSchema,
  response: AssetSchema,
})

export const patchOrgAssetsAssetIdTagsHandler = defineHandler({
  param: z.object({ asset_id: z.uuid() }),
  json: AssetTagsSchema,
  response: AssetSchema,
})

export const getOrgKeyHandler = defineHandler({ response: APIKeySchema })

export const deleteOrgKeyHandler = defineHandler({})

export const patchOrgKeyRotateHandler = defineHandler({ response: APIKeySchema })

export const getOrgServicesHandler = defineHandler({
  query: z.object({ search: z.string().exactOptional() }),
  response: z.array(ServiceSchema),
})

export const getOrgServicesSubnetStatsCsvHandler = defineHandler({
  query: z.object({ mask: z.string().exactOptional() }),
})

export const getOrgServicesTopProductsCsvHandler = defineHandler({})

export const getOrgServicesTopProtocolsCsvHandler = defineHandler({})

export const getOrgServicesTopTcpCsvHandler = defineHandler({})

export const getOrgServicesTopUdpCsvHandler = defineHandler({})

export const getOrgServicesServiceIdHandler = defineHandler({
  param: z.object({ service_id: z.uuid() }),
  response: ServiceSchema,
})

export const deleteOrgServicesServiceIdHandler = defineHandler({
  param: z.object({ service_id: z.uuid() }),
})

export const getOrgSitesHandler = defineHandler({ response: z.array(SiteSchema) })

export const putOrgSitesHandler = defineHandler({ json: SiteOptionsSchema, response: SiteSchema })

export const getOrgSitesSiteIdHandler = defineHandler({
  param: z.object({ site_id: z.uuid() }),
  response: SiteSchema,
})

export const deleteOrgSitesSiteIdHandler = defineHandler({ param: z.object({ site_id: z.uuid() }) })

export const patchOrgSitesSiteIdHandler = defineHandler({
  param: z.object({ site_id: z.uuid() }),
  json: SiteOptionsSchema,
  response: SiteSchema,
})

export const putOrgSitesSiteIdImportHandler = defineHandler({
  param: z.object({ site_id: z.uuid() }),
  response: TaskSchema,
})

export const putOrgSitesSiteIdImportNessusHandler = defineHandler({
  param: z.object({ site_id: z.uuid() }),
  response: TaskSchema,
})

export const putOrgSitesSiteIdScanHandler = defineHandler({
  param: z.object({ site_id: z.uuid() }),
  response: TaskSchema,
})

export const getOrgTasksHandler = defineHandler({
  query: z.object({ status: z.string().exactOptional(), search: z.string().exactOptional() }),
  response: z.array(TaskSchema),
})

export const getOrgTasksTaskIdHandler = defineHandler({
  param: z.object({ task_id: z.uuid() }),
  response: TaskSchema,
})

export const patchOrgTasksTaskIdHandler = defineHandler({
  param: z.object({ task_id: z.uuid() }),
  json: TaskSchema,
  response: TaskSchema,
})

export const getOrgTasksTaskIdChangesHandler = defineHandler({
  param: z.object({ task_id: z.uuid() }),
})

export const getOrgTasksTaskIdDataHandler = defineHandler({
  param: z.object({ task_id: z.uuid() }),
})

export const postOrgTasksTaskIdHideHandler = defineHandler({
  param: z.object({ task_id: z.uuid() }),
})

export const getOrgTasksTaskIdLogHandler = defineHandler({ param: z.object({ task_id: z.uuid() }) })

export const postOrgTasksTaskIdStopHandler = defineHandler({
  param: z.object({ task_id: z.uuid() }),
})

export const getOrgWirelessHandler = defineHandler({
  query: z.object({ search: z.string().exactOptional() }),
  response: z.array(WirelessSchema),
})

export const getOrgWirelessWirelessIdHandler = defineHandler({
  param: z.object({ wireless_id: z.uuid() }),
  response: WirelessSchema,
})

export const deleteOrgWirelessWirelessIdHandler = defineHandler({
  param: z.object({ wireless_id: z.uuid() }),
})

export const getReleasesAgentVersionHandler = defineHandler({ response: ComponentVersionSchema })

export const getReleasesPlatformVersionHandler = defineHandler({ response: ComponentVersionSchema })

export const getReleasesScannerVersionHandler = defineHandler({ response: ComponentVersionSchema })
