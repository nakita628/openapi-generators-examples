import { t } from 'elysia'

export const APIKeySchema = t.Object({
  client_id: t.Optional(
    t.String({ format: 'uuid', example: 'e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8' }),
  ),
  comment: t.Optional(t.String({ example: 'API key used for Splunk integration' })),
  counter: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1 })),
  created_at: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1576300370 }),
  ),
  created_by: t.Optional(t.String({ format: 'email', example: 'user@example.com' })),
  id: t.String({ format: 'uuid', example: 'e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8' }),
  inactive: t.Optional(t.Boolean({ example: 'tue' })),
  last_used_at: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, example: 0 })),
  last_used_ip: t.Optional(t.String({ example: '127.0.0.1' })),
  last_used_ua: t.Optional(t.String({ example: 'curl/7.44.1' })),
  organization_id: t.Optional(
    t.String({ format: 'uuid', example: 'e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8' }),
  ),
  token: t.Optional(t.String({ example: 'CTXXXXXXXXXXXXX' })),
  type: t.Optional(t.String({ example: 'org' })),
  usage_limit: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, example: 10000 }),
  ),
  usage_today: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, example: 100 })),
})

export const APIKeyOptionsSchema = t.Object({
  comment: t.Optional(t.String({ example: 'Splunk integration key' })),
  organization_id: t.Optional(
    t.String({ format: 'uuid', example: 'e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8' }),
  ),
})

export const AWSCredentialFieldsSchema = t.Object({
  access_key: t.String({ example: 'e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8' }),
  regions: t.Optional(t.String({ example: 'us-west-1, us-east-2' })),
  role: t.Optional(t.String({ example: 'rumble-role' })),
  secret_access_key: t.String({ example: 'e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8' }),
  use_cross_account_org: t.Optional(t.String({ example: 'true' })),
})

export const AgentSchema = t.Object({
  arch: t.Optional(t.String({ example: 'amd64' })),
  client_id: t.Optional(
    t.String({ format: 'uuid', example: 'e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8' }),
  ),
  connected: t.Optional(t.Boolean({ example: true })),
  created_at: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1576300370 }),
  ),
  deactivated_at: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, example: 0 })),
  external_ip: t.Optional(t.String({ example: '1.1.1.1' })),
  host_id: t.Optional(t.String({ example: '6f9e6fe52271da70962e007183c5c9c9' })),
  hub_id: t.Optional(t.String({ format: 'uuid', example: 'e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8' })),
  id: t.String({ format: 'uuid', example: 'e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8' }),
  inactive: t.Optional(t.Boolean({ example: false })),
  internal_ip: t.Optional(t.String({ example: '192.168.0.1' })),
  last_checkin: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1576300370 }),
  ),
  name: t.Optional(t.String({ format: 'hostname', example: 'RUMBLE-AGENT' })),
  organization_id: t.Optional(
    t.String({ format: 'uuid', example: 'e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8' }),
  ),
  os: t.Optional(t.String({ example: 'Windows' })),
  site_id: t.Optional(
    t.String({ format: 'uuid', example: 'e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8' }),
  ),
  system_info: t.Optional(t.Object({})),
  updated_at: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1576300370 }),
  ),
  version: t.Optional(
    t.String({
      example: '1.2.3 (build 20191219224016) [fc50c5eefdc3ff5c60533c3c345d14d336396272]',
    }),
  ),
})

export const AgentSiteIDSchema = t.Object({
  site_id: t.String({ format: 'uuid', example: 'e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8' }),
})

export const AssetSchema = t.Object({
  addresses: t.Optional(t.Array(t.String({ example: '192.168.0.1' }))),
  addresses_extra: t.Optional(t.Array(t.String({ example: '192.168.100.1' }))),
  agent_name: t.Optional(t.String({ example: 'LAPTOP-F4P1R6' })),
  alive: t.Optional(t.Boolean({ format: 'boolean', example: true })),
  attributes: t.Optional(t.Record(t.String(), t.String())),
  comments: t.Optional(t.String({ example: 'File Server' })),
  created_at: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1576300370 }),
  ),
  credentials: t.Optional(t.Record(t.String(), t.String())),
  detected_by: t.Optional(t.String({ example: 'icmp' })),
  domains: t.Optional(t.Array(t.String({ example: 'www' }))),
  first_seen: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1576300370 }),
  ),
  hw: t.Optional(t.String({ example: 'Dell PowerEdge 2500' })),
  id: t.String({ format: 'uuid', example: 'e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8' }),
  last_agent_id: t.Optional(
    t.String({ format: 'uuid', example: 'e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8' }),
  ),
  last_seen: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1576300370 }),
  ),
  last_task_id: t.Optional(
    t.String({ format: 'uuid', example: 'e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8' }),
  ),
  lowest_rtt: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1 })),
  lowest_ttl: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, example: 0 })),
  mac_vendors: t.Optional(t.Array(t.String({ example: 'Dell' }))),
  macs: t.Optional(
    t.Array(
      t.String({
        pattern: '^(?:[0-9A-F]{2}:){5}[0-9A-F]{2}$|^(?:[0-9a-f]{2}:){5}[0-9a-f]{2}$',
        example: '11:22:33:44:55:66',
      }),
    ),
  ),
  names: t.Optional(t.Array(t.String({ example: 'www' }))),
  newest_mac: t.Optional(
    t.String({
      pattern: '^(?:[0-9A-F]{2}:){5}[0-9A-F]{2}$|^(?:[0-9a-f]{2}:){5}[0-9a-f]{2}$',
      example: '11:22:33:44:55:66',
    }),
  ),
  newest_mac_age: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1304035200000000000 }),
  ),
  newest_mac_vendor: t.Optional(t.String({ example: 'Intel Corporate' })),
  org_name: t.Optional(t.String({ example: 'Test Labs' })),
  organization_id: t.Optional(
    t.String({ format: 'uuid', example: 'e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8' }),
  ),
  os: t.Optional(t.String({ example: 'Ubuntu Linux' })),
  os_version: t.Optional(t.String({ example: 18.04 })),
  rtts: t.Optional(t.Object({})),
  service_count: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, example: 10 })),
  service_count_arp: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1 }),
  ),
  service_count_icmp: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1 }),
  ),
  service_count_tcp: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, example: 7 }),
  ),
  service_count_udp: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1 }),
  ),
  service_ports_products: t.Optional(t.Array(t.String({ example: 'bind' }))),
  service_ports_protocols: t.Optional(t.Array(t.String({ example: 'ssh' }))),
  service_ports_tcp: t.Optional(t.Array(t.String({ example: 22 }))),
  service_ports_udp: t.Optional(t.Array(t.String({ example: 53 }))),
  services: t.Optional(t.Record(t.String(), t.Record(t.String(), t.String()))),
  site_id: t.Optional(
    t.String({ format: 'uuid', example: 'e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8' }),
  ),
  site_name: t.Optional(t.String({ example: 'Primary' })),
  tags: t.Optional(t.Record(t.String(), t.String())),
  type: t.Optional(t.String({ example: 'Server' })),
  updated_at: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1576300370 }),
  ),
})

export const AssetCommentsSchema = t.Object({ comments: t.String({ example: 'Sales Laptop' }) })

export const AssetServiceNowSchema = t.Object({
  addresses_extra: t.Optional(t.String({ example: '192.168.0.5;192.168.0.3' })),
  addresses_scope: t.Optional(t.String({ example: '192.168.100.1;192.168.100.2' })),
  alive: t.Optional(t.Boolean({ format: 'boolean', example: true })),
  asset_id: t.String({ format: 'uuid', example: 'e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8' }),
  comments: t.Optional(t.String({ example: 'File Server' })),
  detected_by: t.Optional(t.String({ example: 'icmp' })),
  domains: t.Optional(t.String({ example: 'rumble.run;rumble.local.lan' })),
  first_discovered: t.Optional(t.String({ example: '2006-01-02 15:04:05' })),
  hw_product: t.Optional(t.String({ example: 'PowerEdge' })),
  hw_vendor: t.Optional(t.String({ example: 'Dell' })),
  hw_version: t.Optional(t.String({ example: 2 })),
  ip_address: t.Optional(t.String({ example: '192.168.0.1' })),
  last_discovered: t.Optional(t.String({ example: '2006-01-02 15:04:05' })),
  last_updated: t.Optional(t.String({ example: '2006-01-02 15:04:05' })),
  lowest_rtt: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1 })),
  lowest_ttl: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, example: 0 })),
  mac_address: t.Optional(
    t.String({
      pattern: '^(?:[0-9A-F]{2}:){5}[0-9A-F]{2}$|^(?:[0-9a-f]{2}:){5}[0-9a-f]{2}$',
      example: '11:22:33:44:55:66',
    }),
  ),
  mac_manufacturer: t.Optional(t.String({ example: 'Dell' })),
  mac_vendors: t.Optional(t.String({ example: 'Dell' })),
  macs: t.Optional(
    t.String({
      pattern: '^(?:[0-9A-F]{2}:){5}[0-9A-F]{2}$|^(?:[0-9a-f]{2}:){5}[0-9a-f]{2}$',
      example: '11:22:33:44:55:66',
    }),
  ),
  name: t.Optional(t.String({ example: 'www;server' })),
  newest_mac_age: t.Optional(t.String({ example: '2020-01-01' })),
  organization: t.Optional(t.String({ example: 'Headquarters' })),
  os_product: t.Optional(t.String({ example: 'Windows 10' })),
  os_vendor: t.Optional(t.String({ example: 'Microsoft' })),
  os_version: t.Optional(t.String({ example: 1903 })),
  service_count: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, example: 10 })),
  service_count_arp: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1 }),
  ),
  service_count_icmp: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1 }),
  ),
  service_count_tcp: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, example: 7 }),
  ),
  service_count_udp: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1 }),
  ),
  site: t.Optional(t.String({ example: 'Primary' })),
  sys_class_name: t.Optional(t.String({ example: 'cmdb_ci_iot' })),
  tags: t.Optional(t.String({ example: 'owner=IT;location=Austin' })),
  type: t.Optional(t.String({ example: 'Server' })),
})

export const AssetTagsSchema = t.Object({ tags: t.String({ example: 'ThisTag=Value -OldTag' }) })

export const AssetTagsWithSearchSchema = t.Object({
  search: t.String({ example: 'alive:true and os:windows' }),
  tags: t.String({ example: 'ThisTag=Value -OldTag' }),
})

export const AssetsWithCheckpointSchema = t.Object({
  assets: t.Array(AssetSchema),
  since: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1576300370 }),
})

export const AzureClientSecretCredentialFieldsSchema = t.Object({
  client_id: t.String({ example: 'e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8' }),
  client_secret: t.String({ example: 'e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8' }),
  multi_subscription: t.Optional(t.String({ example: 'true' })),
  subscription_id: t.Optional(t.String({ example: 'e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8' })),
  tenant_id: t.String({ example: 'e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8' }),
})

export const AzureUsernamePasswordCredentialFieldsSchema = t.Object({
  client_id: t.String({ example: 'e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8' }),
  password: t.String({ example: 'e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8' }),
  tenant_id: t.String({ example: 'e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8' }),
  username: t.String({ example: 'user@example.com' }),
})

export const CensysCredentialFieldsSchema = t.Object({
  api_url: t.Optional(t.String({ example: 'https://search.censys.io' })),
  client_id: t.String({ example: 'e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8' }),
  client_secret: t.String({ example: 'e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8' }),
})

export const ComponentVersionSchema = t.Object(
  { id: t.String({ example: 'agent' }), version: t.String({ example: '1.0.0' }) },
  { description: 'A component ID and version' },
)

export const CredentialSchema = t.Object({
  acl: t.Optional(t.Object({}, { example: { 'e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8': 'user' } })),
  cidrs: t.Optional(t.Array(t.String(), { example: ['10.0.0.47/32', '192.168.1.0/24'] })),
  client_id: t.Optional(
    t.String({ format: 'uuid', example: 'e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8' }),
  ),
  created_at: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1576300370 }),
  ),
  created_by_email: t.Optional(t.String({ format: 'email', example: 'user@example.com' })),
  created_by_id: t.Optional(
    t.String({ format: 'uuid', example: 'e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8' }),
  ),
  global: t.Optional(t.Boolean({ example: false })),
  id: t.String({ format: 'uuid', example: 'e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8' }),
  last_used_at: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1576300370 }),
  ),
  last_used_by_id: t.Optional(
    t.String({ format: 'uuid', example: 'e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8' }),
  ),
  name: t.Optional(t.String({ example: 'credentials_name' })),
  type: t.Optional(
    t.UnionEnum(
      [
        'miradore_api_key_v1',
        'aws_access_secret',
        'crowdstrike_api_key',
        'azure_client_secret',
        'azure_username_password',
        'censys_search_api_key',
        'snmpv2_community',
        'snmpv3_credential',
        'vmware_username_password',
      ],
      { description: 'The service the credentials are for.', default: undefined },
    ),
  ),
})

export const MiradoreCredentialFieldsSchema = t.Object({
  api_key: t.String({ example: 'e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8' }),
  hostname: t.String({ example: 'yourcompanyinc.online.miradore.com' }),
})

export const CrowdstrikeCredentialFieldsSchema = t.Object({
  api_url: t.String({ example: 'example.crowdstrike.com' }),
  client_id: t.String({ example: 'e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8' }),
  client_secret: t.String({ example: 'e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8' }),
})

export const SNMPv2CommunitiesCredentialFieldsSchema = t.Object({
  community: t.String({ example: 'public,private' }),
})

export const SNMPv3CredentialFieldsSchema = t.Object({
  'auth-passphrase': t.Optional(t.String({ example: 'authpass' })),
  'auth-protocol': t.Optional(t.String({ example: 'sha' })),
  context: t.Optional(t.String({ example: 'vlan-32' })),
  'privacy-passphrase': t.Optional(t.String({ example: 'privpass' })),
  'privacy-protocol': t.Optional(t.String({ example: 'aes' })),
  username: t.String({ example: 'user' }),
})

export const VMwareCredentialFieldsSchema = t.Object({
  insecure: t.Optional(t.String({ example: 'true' })),
  password: t.String({ example: 'e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8' }),
  thumbprints: t.Optional(t.String({ example: 'IP=SHA256:B64HASH' })),
  username: t.String({ example: 'user' }),
})

export const CredentialFieldsSchema = t.Union([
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

export const CredentialOptionsSchema = t.Object({
  acl: t.Optional(
    t.Object(
      {},
      {
        example: {
          'e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8': 'user',
          'e77602e0-3fb8-4734-aef9-fbc6fdcb0fa9': 'none',
        },
      },
    ),
  ),
  cidrs: t.Optional(t.String({ example: '10.0.0.17/32, 192.168.1.0/24' })),
  global: t.Optional(t.Boolean({ example: false })),
  name: t.Optional(t.String({ example: 'credentials_name' })),
  secret: t.Optional(CredentialFieldsSchema),
  type: t.Optional(
    t.UnionEnum(['miradore_api_key_v1', 'aws_access_secret'], {
      example: 'miradore_api_key_v1',
      default: undefined,
    }),
  ),
})

export const EventSchema = t.Object({
  action: t.Optional(t.String({ example: 'login' })),
  client_id: t.Optional(
    t.String({ format: 'uuid', example: 'e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8' }),
  ),
  created_at: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1576300370 }),
  ),
  details: t.Optional(t.Object({})),
  id: t.Optional(t.String({ format: 'uuid', example: 'e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8' })),
  organization_id: t.Optional(
    t.String({ format: 'uuid', example: 'e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8' }),
  ),
  processed_at: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, example: 0 })),
  processor_id: t.Optional(
    t.String({ format: 'uuid', example: 'e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8' }),
  ),
  site_id: t.Optional(
    t.String({ format: 'uuid', example: 'e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8' }),
  ),
  source_id: t.Optional(
    t.String({ format: 'uuid', example: 'e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8' }),
  ),
  source_name: t.Optional(t.String({ example: 'SiteName' })),
  source_type: t.Optional(t.String({ example: 'api' })),
  state: t.Optional(t.String({ example: 'SiteName' })),
  success: t.Optional(t.Boolean({ example: true })),
  target_id: t.Optional(
    t.String({ format: 'uuid', example: 'e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8' }),
  ),
  target_name: t.Optional(t.String({ example: 'SiteName' })),
  target_type: t.Optional(t.String({ example: 'api' })),
})

export const GroupSchema = t.Object({
  created_at: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1576300370 }),
  ),
  created_by_email: t.Optional(t.String({ example: 'jsmith@example.com' })),
  description: t.Optional(t.String({ example: 'Viewers Group' })),
  expires_at: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1576300370 }),
  ),
  id: t.String({ format: 'uuid', example: 'e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8' }),
  name: t.Optional(t.String({ example: 'Viewers' })),
  org_default_role: t.Optional(t.String({ example: 'admin' })),
  org_roles: t.Optional(t.Object({})),
  role_summary: t.Optional(t.String({ example: 'all:viewer' })),
  updated_at: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1576300370 }),
  ),
  user_count: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, example: 2 })),
})

export const GroupMappingSchema = t.Object({
  created_at: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1576300370 }),
  ),
  created_by_email: t.Optional(t.String({ example: 'jsmith@example.com' })),
  description: t.Optional(t.String({ example: 'Maps basic-attribute to Viewers Group' })),
  group_id: t.String({ format: 'uuid', example: '2b096711-4d28-4417-8635-64af4f62c1ae' }),
  group_name: t.Optional(t.String({ example: 'Viewers Group' })),
  id: t.String({ format: 'uuid', example: 'f6cfb91a-52ea-4a86-bf9a-5a891a26f52b' }),
  sso_attribute: t.String({ example: 'basic-attribute' }),
  sso_value: t.String({ example: 'basic-attribute-value' }),
  updated_at: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1576300370 }),
  ),
})

export const GroupPostSchema = t.Object({
  description: t.Optional(t.String({ example: 'Viewers Group' })),
  expires_at: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1576300370 }),
  ),
  name: t.Optional(t.String({ example: 'Viewers' })),
  org_default_role: t.Optional(t.String({ example: 'admin' })),
  org_roles: t.Optional(
    t.Object(
      {},
      {
        example: {
          '1a5e612e-4d64-45fe-aa3e-afba5cf3b9bf': 'viewer',
          'fd6d6662-732b-4c4b-8331-051178994384': 'admin',
        },
      },
    ),
  ),
})

export const GroupPutSchema = t.Object({
  description: t.Optional(t.String({ example: 'Viewers Group' })),
  expires_at: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1576300370 }),
  ),
  id: t.Optional(t.String({ format: 'uuid', example: 'e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8' })),
  name: t.Optional(t.String({ example: 'Viewers' })),
  org_default_role: t.Optional(t.String({ example: 'admin' })),
  org_roles: t.Optional(
    t.Object(
      {},
      {
        example: {
          '1a5e612e-4d64-45fe-aa3e-afba5cf3b9bf': 'viewer',
          'fd6d6662-732b-4c4b-8331-051178994384': 'admin',
        },
      },
    ),
  ),
})

export const LicenseSchema = t.Object({
  activated_at: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1576300370 }),
  ),
  address_city: t.Optional(t.String({ example: 'Austin' })),
  address_country: t.Optional(t.String({ example: 'US' })),
  address_postal: t.Optional(t.String({ example: 78700 })),
  address_region: t.Optional(t.String({ example: 'Texas' })),
  address_street: t.Optional(t.String({ example: '1111 Main St' })),
  created_at: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1576300370 }),
  ),
  id: t.Optional(t.String({ format: 'uuid', example: 'e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8' })),
  license_expiration: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1576300370 }),
  ),
  license_live_asset_count: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1000 }),
  ),
  license_max_assets: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1000000 }),
  ),
  license_project_asset_count: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
  ),
  license_type: t.Optional(t.String({ example: 'platform' })),
  name: t.Optional(t.String({ example: 'My Company' })),
  partner: t.Optional(t.String({ example: 'Rumble' })),
  phone: t.Optional(t.String({ example: '512-555-5555' })),
  settings: t.Optional(t.Object({})),
  sso_default_role: t.Optional(t.String({ example: 'viewer' })),
  sso_domain: t.Optional(t.String({ example: 'rumble.run' })),
  sso_login_issuer_url: t.Optional(
    t.String({ example: 'https://accounts.google.com/o/saml2?idpid=issuer' }),
  ),
  sso_login_login_url: t.Optional(
    t.String({ example: 'https://accounts.google.com/o/saml2?idpid=login' }),
  ),
  sso_login_logout_url: t.Optional(
    t.String({ example: 'https://accounts.google.com/o/saml2?idpid=logout' }),
  ),
  sso_login_message: t.Optional(t.String({ example: 'Hello' })),
  sso_mode: t.Optional(t.String({ example: 'required' })),
  sso_type: t.Optional(t.String({ example: 'saml20' })),
  subscription_cancel_at: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1576300370 }),
  ),
  subscription_canceled_at: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1576300370 }),
  ),
  subscription_period_end: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1576300370 }),
  ),
  subscription_period_start: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1576300370 }),
  ),
  updated_at: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1576300370 }),
  ),
  via_reseller: t.Optional(t.Boolean({ example: false })),
})

export const OrgOptionsSchema = t.Object({
  description: t.Optional(t.String({ example: 'Wobbly Widgets, Inc.' })),
  expiration_assets_offline: t.Optional(t.String({ example: '365' })),
  expiration_assets_stale: t.Optional(t.String({ example: '365' })),
  expiration_scans: t.Optional(t.String({ example: '365' })),
  export_token: t.Optional(t.String({ example: 'ETXXXXXXXXXXXXXXXX' })),
  name: t.Optional(t.String({ example: 'My Organization' })),
  parent_id: t.Optional(
    t.String({ format: 'uuid', example: 'e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8' }),
  ),
  project: t.Optional(t.String({ example: false })),
})

export const OrganizationSchema = t.Object({
  asset_count: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, example: 100 })),
  client_id: t.Optional(
    t.String({ format: 'uuid', example: 'e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8' }),
  ),
  created_at: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1576300370 }),
  ),
  deactivated_at: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, example: 0 })),
  description: t.Optional(t.String({ example: 'All subdivisions of my company' })),
  download_token: t.Optional(t.String({ example: 'DT11226D9EEEA2B035D42569585900' })),
  download_token_created_at: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1576300370 }),
  ),
  expiration_assets_offline: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, example: 365 }),
  ),
  expiration_assets_stale: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, example: 365 }),
  ),
  expiration_scans: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, example: 365 }),
  ),
  export_token: t.Optional(t.String({ example: 'ET11226D9EEEA2B035D42569585900' })),
  export_token_counter: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, example: 0 }),
  ),
  export_token_created_at: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1576300370 }),
  ),
  export_token_last_used_at: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, example: 0 }),
  ),
  export_token_last_used_by: t.Optional(t.String({ example: '127.0.0.1' })),
  id: t.String({ format: 'uuid', example: 'e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8' }),
  inactive: t.Optional(t.Boolean({ example: false })),
  name: t.String({ example: 'My Company' }),
  parent_id: t.Optional(
    t.String({ format: 'uuid', example: 'e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8' }),
  ),
  permanent: t.Optional(t.Boolean({ example: true })),
  project: t.Optional(t.Boolean({ example: false })),
  service_count: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, example: 10 })),
  service_count_arp: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1 }),
  ),
  service_count_icmp: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1 }),
  ),
  service_count_tcp: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, example: 7 }),
  ),
  service_count_udp: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1 }),
  ),
  updated_at: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1576300370 }),
  ),
})

export const ScanOptionsSchema = t.Object({
  agent: t.Optional(t.String({ format: 'uuid', example: 'e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8' })),
  excludes: t.Optional(t.String()),
  'host-ping': t.Optional(t.String({ example: 'false' })),
  'max-attempts': t.Optional(t.String({ example: '3' })),
  'max-group-size': t.Optional(t.String({ example: '4096' })),
  'max-host-rate': t.Optional(t.String({ example: '100' })),
  'max-sockets': t.Optional(t.String({ example: '500' })),
  'max-ttl': t.Optional(t.String({ example: '255' })),
  nameservers: t.Optional(t.String({ example: '8.8.8.8' })),
  passes: t.Optional(t.String({ example: '3' })),
  probes: t.Optional(
    t.String({
      example:
        'arp,bacnet,connect,dns,echo,ike,ipmi,mdns,memcache,mssql,natpmp,netbios,pca,rdns,rpcbind,sip,snmp,ssdp,syn,ubnt,wlan-list,wsd',
      description: 'Optional probe list, otherwise all probes are used',
    }),
  ),
  rate: t.Optional(t.String({ example: '10000' })),
  'scan-description': t.Optional(t.String({ example: 'Scan of Wireless' })),
  'scan-frequency': t.Optional(
    t.UnionEnum(['once', 'hourly', 'daily', 'weekly', 'monthly', 'continuous'], {
      default: undefined,
    }),
  ),
  'scan-grace-period': t.Optional(t.String({ example: '4' })),
  'scan-name': t.Optional(t.String({ example: 'My Scan' })),
  'scan-start': t.Optional(t.String({ example: '0' })),
  'scan-tags': t.Optional(t.String({ example: 'owner=IT location=Texas' })),
  screenshots: t.Optional(t.String({ example: 'true' })),
  'subnet-ping': t.Optional(t.String({ example: 'true' })),
  'subnet-ping-net-size': t.Optional(t.String({ example: '256' })),
  'subnet-ping-sample-rate': t.Optional(t.String({ example: '3' })),
  targets: t.String({ example: 'defaults' }),
  'tcp-excludes': t.Optional(t.String({ example: '9500' })),
  'tcp-ports': t.Optional(t.String({ example: '1-1000,5000-6000' })),
})

export const ScanTemplateSchema = t.Object({
  acl: t.Object({}, { example: { 'e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8': 'user' } }),
  agent_id: t.Optional(
    t.String({ format: 'uuid', example: 'e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8' }),
  ),
  client_id: t.Optional(
    t.String({ format: 'uuid', example: 'e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8' }),
  ),
  created_at: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1576300370 }),
  ),
  created_by: t.Optional(t.String({ format: 'email', example: 'user@example.com' })),
  created_by_user_id: t.Optional(
    t.String({ format: 'uuid', example: 'e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8' }),
  ),
  cruncher_id: t.Optional(
    t.String({ format: 'uuid', example: 'e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8' }),
  ),
  description: t.Optional(t.String({ example: 'My Scan Template' })),
  error: t.Optional(t.String({ example: 'agent unavailable' })),
  global: t.Boolean({ example: false }),
  grace_period: t.Optional(t.String({ example: '4' })),
  hidden: t.Optional(t.Boolean({ example: false })),
  hosted_zone_id: t.Optional(
    t.String({ format: 'uuid', example: 'e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8' }),
  ),
  id: t.String({ format: 'uuid', example: 'e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8' }),
  linked_task_count: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 1 }),
  ),
  name: t.Optional(t.String({ example: 'My Scan Template' })),
  organization_id: t.Optional(
    t.String({ format: 'uuid', example: 'e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8' }),
  ),
  params: t.Optional(t.Record(t.String(), t.String())),
  parent_id: t.Optional(
    t.String({ format: 'uuid', example: 'e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8' }),
  ),
  recur: t.Optional(t.Boolean({ example: false })),
  recur_frequency: t.Optional(t.String({ example: 'hour' })),
  recur_last: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1576300370 }),
  ),
  recur_last_task_id: t.Optional(
    t.String({ format: 'uuid', example: 'e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8' }),
  ),
  recur_next: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1576300370 }),
  ),
  site_id: t.Optional(
    t.String({ format: 'uuid', example: 'e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8' }),
  ),
  size_data: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, example: 0 })),
  size_results: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, example: 0 })),
  size_site: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, example: 0 })),
  source_id: t.Optional(t.String({ example: '1' })),
  start_time: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1576300370 }),
  ),
  stats: t.Optional(t.Object({})),
  status: t.Optional(t.String({ example: 'processed' })),
  template_id: t.Optional(
    t.String({ format: 'uuid', example: 'e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8' }),
  ),
  type: t.Optional(t.String({ example: 'scan' })),
  updated_at: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1576300370 }),
  ),
})

export const ScanTemplateOptionsSchema = t.Object({
  acl: t.Object({}, { example: { 'e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8': 'user' } }),
  description: t.Optional(t.String({ example: 'My Scan Template' })),
  global: t.Boolean({ example: false }),
  name: t.String({ example: 'My Scan Template' }),
  params: t.Optional(t.Record(t.String(), t.String())),
})

export const SearchSchema = t.Object({ search: t.String({ example: 'alive:true and os:windows' }) })

export const ServiceSchema = t.Object({
  addresses: t.Optional(t.Array(t.String({ example: '192.168.0.1' }))),
  addresses_extra: t.Optional(t.Array(t.String({ example: '192.168.100.1' }))),
  agent_name: t.Optional(t.String({ example: 'LAPTOP-F4P1R6' })),
  alive: t.Optional(t.Boolean({ format: 'boolean', example: true })),
  attributes: t.Optional(t.Record(t.String(), t.String())),
  comments: t.Optional(t.String({ example: 'File Server' })),
  created_at: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1576300370 }),
  ),
  credentials: t.Optional(t.Record(t.String(), t.String())),
  detected_by: t.Optional(t.String({ example: 'icmp' })),
  domains: t.Optional(t.Array(t.String({ example: 'CORPNET' }))),
  first_seen: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1576300370 }),
  ),
  hw: t.Optional(t.String({ example: 'Dell PowerEdge 2500' })),
  id: t.String({ format: 'uuid', example: 'e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8' }),
  last_agent_id: t.Optional(
    t.String({ format: 'uuid', example: 'e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8' }),
  ),
  last_seen: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1576300370 }),
  ),
  last_task_id: t.Optional(
    t.String({ format: 'uuid', example: 'e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8' }),
  ),
  lowest_rtt: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1 })),
  lowest_ttl: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, example: 0 })),
  mac_vendors: t.Optional(t.Array(t.String({ example: 'Dell' }))),
  macs: t.Optional(
    t.Array(
      t.String({
        pattern: '^(?:[0-9A-F]{2}:){5}[0-9A-F]{2}$|^(?:[0-9a-f]{2}:){5}[0-9a-f]{2}$',
        example: '11:22:33:44:55:66',
      }),
    ),
  ),
  names: t.Optional(t.Array(t.String({ example: 'www' }))),
  newest_mac: t.Optional(
    t.String({
      pattern: '^(?:[0-9A-F]{2}:){5}[0-9A-F]{2}$|^(?:[0-9a-f]{2}:){5}[0-9a-f]{2}$',
      example: '11:22:33:44:55:66',
    }),
  ),
  newest_mac_age: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1304035200000000000 }),
  ),
  newest_mac_vendor: t.Optional(t.String({ example: 'Intel Corporate' })),
  org_name: t.Optional(t.String({ example: 'Test Labs' })),
  organization_id: t.Optional(
    t.String({ format: 'uuid', example: 'e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8' }),
  ),
  os: t.Optional(t.String({ example: 'Ubuntu Linux' })),
  os_version: t.Optional(t.String({ example: 18.04 })),
  rtts: t.Optional(t.Object({})),
  service_address: t.Optional(t.String({ example: '192.168.0.1' })),
  service_asset_id: t.Optional(
    t.String({ format: 'uuid', example: 'e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8' }),
  ),
  service_count: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, example: 10 })),
  service_count_arp: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1 }),
  ),
  service_count_icmp: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1 }),
  ),
  service_count_tcp: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, example: 7 }),
  ),
  service_count_udp: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1 }),
  ),
  service_created_at: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1576300370 }),
  ),
  service_data: t.Optional(t.Record(t.String(), t.String())),
  service_id: t.String({ format: 'uuid', example: 'e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8' }),
  service_link: t.Optional(t.String({ example: 'http://192.168.0.1:80/' })),
  service_port: t.Optional(t.String({ example: 80 })),
  service_ports_products: t.Optional(t.Array(t.String({ example: 'bind' }))),
  service_ports_protocols: t.Optional(t.Array(t.String({ example: 'ssh' }))),
  service_ports_tcp: t.Optional(t.Array(t.String({ example: 22 }))),
  service_ports_udp: t.Optional(t.Array(t.String({ example: 53 }))),
  service_protocol: t.Optional(t.String({ example: 'http tls' })),
  service_screenshot_link: t.Optional(t.String()),
  service_summary: t.Optional(t.String({ example: 'Login Page' })),
  service_transport: t.Optional(t.String({ example: 'tcp' })),
  service_updated_at: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1576300370 }),
  ),
  service_vhost: t.Optional(t.String({ example: 'www' })),
  services: t.Optional(t.Record(t.String(), t.Record(t.String(), t.String()))),
  site_id: t.Optional(
    t.String({ format: 'uuid', example: 'e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8' }),
  ),
  site_name: t.Optional(t.String({ example: 'Primary' })),
  tags: t.Optional(t.Record(t.String(), t.String())),
  type: t.Optional(t.String({ example: 'Server' })),
  updated_at: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1576300370 }),
  ),
})

export const SiteSchema = t.Object({
  created_at: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1576300370 }),
  ),
  description: t.Optional(t.String({ example: 'Headquarters' })),
  excludes: t.Optional(t.String({ example: '192.168.0.5' })),
  id: t.String({ format: 'uuid', example: 'e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8' }),
  name: t.String({ example: 'Primary' }),
  permanent: t.Optional(t.Boolean({ example: true })),
  scope: t.Optional(t.String({ example: '192.168.0.0/24' })),
  subnets: t.Optional(t.Object({})),
  updated_at: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1576300370 }),
  ),
})

export const SiteOptionsSchema = t.Object({
  description: t.Optional(t.String({ example: 'County Office' })),
  excludes: t.Optional(t.String({ example: '192.168.10.1' })),
  name: t.String({ example: 'New Site' }),
  scope: t.Optional(t.String({ example: '192.168.10.0/24' })),
})

export const StatusMessageSchema = t.Object({})

export const TaskSchema = t.Object({
  agent_id: t.Optional(
    t.String({ format: 'uuid', example: 'e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8' }),
  ),
  client_id: t.Optional(
    t.String({ format: 'uuid', example: 'e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8' }),
  ),
  created_at: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1576300370 }),
  ),
  created_by: t.Optional(t.String({ format: 'email', example: 'user@example.com' })),
  created_by_user_id: t.Optional(
    t.String({ format: 'uuid', example: 'e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8' }),
  ),
  cruncher_id: t.Optional(
    t.String({ format: 'uuid', example: 'e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8' }),
  ),
  description: t.Optional(t.String({ example: 'Scan the headquarters hourly' })),
  error: t.Optional(t.String({ example: 'agent unavailable' })),
  hidden: t.Optional(t.Boolean({ example: false })),
  id: t.String({ format: 'uuid', example: 'e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8' }),
  name: t.Optional(t.String({ example: 'Hourly Scan' })),
  organization_id: t.Optional(
    t.String({ format: 'uuid', example: 'e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8' }),
  ),
  params: t.Optional(t.Record(t.String(), t.String())),
  parent_id: t.Optional(
    t.String({ format: 'uuid', example: 'e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8' }),
  ),
  recur: t.Optional(t.Boolean({ example: false })),
  recur_frequency: t.Optional(t.String({ example: 'hour' })),
  recur_last: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1576300370 }),
  ),
  recur_last_task_id: t.Optional(
    t.String({ format: 'uuid', example: 'e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8' }),
  ),
  recur_next: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1576300370 }),
  ),
  site_id: t.Optional(
    t.String({ format: 'uuid', example: 'e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8' }),
  ),
  start_time: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1576300370 }),
  ),
  stats: t.Optional(t.Object({})),
  status: t.Optional(t.String({ example: 'processed' })),
  template_id: t.Optional(
    t.String({ format: 'uuid', example: 'e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8' }),
  ),
  type: t.Optional(t.String({ example: 'scan' })),
  updated_at: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1576300370 }),
  ),
})

export const URLSchema = t.Object(
  { id: t.Optional(t.String({ format: 'url', example: 'https://www.rumble.run/docs/' })) },
  { description: 'A URL to a resource' },
)

export const UserSchema = t.Object({
  client_admin: t.Optional(t.Boolean({ example: true })),
  client_id: t.Optional(
    t.String({ format: 'uuid', example: 'e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8' }),
  ),
  created_at: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1576300370 }),
  ),
  email: t.Optional(t.String({ example: 'jsmith@example.com' })),
  first_name: t.Optional(t.String({ example: 'James' })),
  id: t.String({ format: 'uuid', example: 'e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8' }),
  invite_token_expiration: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1576300370 }),
  ),
  last_login_at: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1576300370 }),
  ),
  last_login_ip: t.Optional(t.String({ example: '192.168.0.1' })),
  last_login_ua: t.Optional(t.String({ example: 'curl/1.0' })),
  last_name: t.Optional(t.String({ example: 'Smith' })),
  login_failures: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, example: 0 })),
  org_default_role: t.Optional(t.String({ example: 'admin' })),
  org_roles: t.Optional(t.Object({})),
  reset_token_expiration: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1576300370 }),
  ),
  sso_only: t.Optional(t.Boolean({ example: false })),
  updated_at: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1576300370 }),
  ),
})

export const UserInviteOptionsSchema = t.Object({
  client_admin: t.Optional(t.Boolean({ example: true })),
  email: t.Optional(t.String({ example: 'jsmith@example.com' })),
  first_name: t.Optional(t.String({ example: 'James' })),
  last_name: t.Optional(t.String({ example: 'Smith' })),
  message: t.Optional(
    t.String({ example: 'You have been invited to the Rumble Network Discovery platform' }),
  ),
  org_default_role: t.Optional(t.String({ example: 'admin' })),
  org_roles: t.Optional(t.Object({})),
  subject: t.Optional(t.String({ example: 'Welcome to Rumble' })),
})

export const UserOptionsSchema = t.Object({
  client_admin: t.Optional(t.Boolean({ example: true })),
  email: t.Optional(t.String({ example: 'jsmith@example.com' })),
  first_name: t.Optional(t.String({ example: 'James' })),
  last_name: t.Optional(t.String({ example: 'Smith' })),
  org_default_role: t.Optional(t.String({ example: 'admin' })),
  org_roles: t.Optional(t.Object({})),
})

export const WirelessSchema = t.Object({
  agent_name: t.Optional(t.String({ example: 'LAPTOP-F4P1R6' })),
  authentication: t.Optional(t.String({ example: 'wpa2-psk' })),
  bssid: t.Optional(
    t.String({
      pattern: '^(?:[0-9A-F]{2}:){5}[0-9A-F]{2}$|^(?:[0-9a-f]{2}:){5}[0-9a-f]{2}$',
      example: '11:22:33:44:55:66',
    }),
  ),
  channels: t.Optional(t.String({ example: '11, 158+1' })),
  created_at: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1576300370 }),
  ),
  data: t.Optional(t.Record(t.String(), t.String())),
  encryption: t.Optional(t.String({ example: 'aes' })),
  essid: t.Optional(t.String({ format: 'uuid', example: 'Free WiFi' })),
  family: t.Optional(t.String({ example: 223344 })),
  id: t.String({ format: 'uuid', example: 'e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8' }),
  interface: t.Optional(t.String({ example: 'wlan0' })),
  last_agent_id: t.Optional(
    t.String({ format: 'uuid', example: 'e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8' }),
  ),
  last_seen: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1576300370 }),
  ),
  last_task_id: t.Optional(
    t.String({ format: 'uuid', example: 'e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8' }),
  ),
  org_name: t.Optional(t.String({ example: 'Test Labs' })),
  organization_id: t.Optional(
    t.String({ format: 'uuid', example: 'e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8' }),
  ),
  signal: t.Optional(t.Integer({ minimum: 0, maximum: 100, example: 99 })),
  site_id: t.Optional(
    t.String({ format: 'uuid', example: 'e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8' }),
  ),
  site_name: t.Optional(t.String({ example: 'Primary' })),
  type: t.Optional(t.String({ example: 'infrastructure' })),
  vendor: t.Optional(t.String({ example: 'Ubiquiti Networks' })),
})
