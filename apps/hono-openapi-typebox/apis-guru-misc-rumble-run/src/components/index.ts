import { Type, type Static } from 'typebox'

export const APIKeySchema = Type.Object(
  {
    client_id: Type.Optional(
      Type.String({ format: 'uuid', examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
    ),
    comment: Type.Optional(Type.String({ examples: ['API key used for Splunk integration'] })),
    counter: Type.Optional(Type.Integer({ examples: [1] })),
    created_at: Type.Optional(Type.Integer({ examples: [1576300370] })),
    created_by: Type.Optional(Type.String({ format: 'email', examples: ['user@example.com'] })),
    id: Type.String({ format: 'uuid', examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
    inactive: Type.Optional(Type.Boolean({ examples: ['tue'] })),
    last_used_at: Type.Optional(Type.Integer({ examples: [0] })),
    last_used_ip: Type.Optional(Type.String({ examples: ['127.0.0.1'] })),
    last_used_ua: Type.Optional(Type.String({ examples: ['curl/7.44.1'] })),
    organization_id: Type.Optional(
      Type.String({ format: 'uuid', examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
    ),
    token: Type.Optional(Type.String({ examples: ['CTXXXXXXXXXXXXX'] })),
    type: Type.Optional(Type.String({ examples: ['org'] })),
    usage_limit: Type.Optional(Type.Integer({ examples: [10000] })),
    usage_today: Type.Optional(Type.Integer({ examples: [100] })),
  },
  { ref: 'APIKey' },
)

export type APIKey = Static<typeof APIKeySchema>

export const APIKeyOptionsSchema = Type.Object(
  {
    comment: Type.Optional(Type.String({ examples: ['Splunk integration key'] })),
    organization_id: Type.Optional(
      Type.String({ format: 'uuid', examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
    ),
  },
  { ref: 'APIKeyOptions' },
)

export type APIKeyOptions = Static<typeof APIKeyOptionsSchema>

export const AWSCredentialFieldsSchema = Type.Object(
  {
    access_key: Type.String({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
    regions: Type.Optional(Type.String({ examples: ['us-west-1, us-east-2'] })),
    role: Type.Optional(Type.String({ examples: ['rumble-role'] })),
    secret_access_key: Type.String({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
    use_cross_account_org: Type.Optional(Type.String({ examples: ['true'] })),
  },
  { ref: 'AWSCredentialFields' },
)

export type AWSCredentialFields = Static<typeof AWSCredentialFieldsSchema>

export const AgentSchema = Type.Object(
  {
    arch: Type.Optional(Type.String({ examples: ['amd64'] })),
    client_id: Type.Optional(
      Type.String({ format: 'uuid', examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
    ),
    connected: Type.Optional(Type.Boolean({ examples: [true] })),
    created_at: Type.Optional(Type.Integer({ examples: [1576300370] })),
    deactivated_at: Type.Optional(Type.Integer({ examples: [0] })),
    external_ip: Type.Optional(Type.String({ examples: ['1.1.1.1'] })),
    host_id: Type.Optional(Type.String({ examples: ['6f9e6fe52271da70962e007183c5c9c9'] })),
    hub_id: Type.Optional(
      Type.String({ format: 'uuid', examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
    ),
    id: Type.String({ format: 'uuid', examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
    inactive: Type.Optional(Type.Boolean({ examples: [false] })),
    internal_ip: Type.Optional(Type.String({ examples: ['192.168.0.1'] })),
    last_checkin: Type.Optional(Type.Integer({ examples: [1576300370] })),
    name: Type.Optional(Type.String({ examples: ['RUMBLE-AGENT'] })),
    organization_id: Type.Optional(
      Type.String({ format: 'uuid', examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
    ),
    os: Type.Optional(Type.String({ examples: ['Windows'] })),
    site_id: Type.Optional(
      Type.String({ format: 'uuid', examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
    ),
    system_info: Type.Optional(Type.Any()),
    updated_at: Type.Optional(Type.Integer({ examples: [1576300370] })),
    version: Type.Optional(
      Type.String({
        examples: ['1.2.3 (build 20191219224016) [fc50c5eefdc3ff5c60533c3c345d14d336396272]'],
      }),
    ),
  },
  { ref: 'Agent' },
)

export type Agent = Static<typeof AgentSchema>

export const AgentSiteIDSchema = Type.Object(
  { site_id: Type.String({ format: 'uuid', examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }) },
  { ref: 'AgentSiteID' },
)

export type AgentSiteID = Static<typeof AgentSiteIDSchema>

export const AssetSchema = Type.Object(
  {
    addresses: Type.Optional(Type.Array(Type.String({ examples: ['192.168.0.1'] }))),
    addresses_extra: Type.Optional(Type.Array(Type.String({ examples: ['192.168.100.1'] }))),
    agent_name: Type.Optional(Type.String({ examples: ['LAPTOP-F4P1R6'] })),
    alive: Type.Optional(Type.Boolean({ examples: [true] })),
    attributes: Type.Optional(Type.Record(Type.String(), Type.String())),
    comments: Type.Optional(Type.String({ examples: ['File Server'] })),
    created_at: Type.Optional(Type.Integer({ examples: [1576300370] })),
    credentials: Type.Optional(Type.Record(Type.String(), Type.String())),
    detected_by: Type.Optional(Type.String({ examples: ['icmp'] })),
    domains: Type.Optional(Type.Array(Type.String({ examples: ['www'] }))),
    first_seen: Type.Optional(Type.Integer({ examples: [1576300370] })),
    hw: Type.Optional(Type.String({ examples: ['Dell PowerEdge 2500'] })),
    id: Type.String({ format: 'uuid', examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
    last_agent_id: Type.Optional(
      Type.String({ format: 'uuid', examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
    ),
    last_seen: Type.Optional(Type.Integer({ examples: [1576300370] })),
    last_task_id: Type.Optional(
      Type.String({ format: 'uuid', examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
    ),
    lowest_rtt: Type.Optional(Type.Integer({ examples: [1] })),
    lowest_ttl: Type.Optional(Type.Integer({ examples: [0] })),
    mac_vendors: Type.Optional(Type.Array(Type.String({ examples: ['Dell'] }))),
    macs: Type.Optional(Type.Array(Type.String({ examples: ['11:22:33:44:55:66'] }))),
    names: Type.Optional(Type.Array(Type.String({ examples: ['www'] }))),
    newest_mac: Type.Optional(Type.String({ examples: ['11:22:33:44:55:66'] })),
    newest_mac_age: Type.Optional(Type.Integer({ examples: [1304035200000000000] })),
    newest_mac_vendor: Type.Optional(Type.String({ examples: ['Intel Corporate'] })),
    org_name: Type.Optional(Type.String({ examples: ['Test Labs'] })),
    organization_id: Type.Optional(
      Type.String({ format: 'uuid', examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
    ),
    os: Type.Optional(Type.String({ examples: ['Ubuntu Linux'] })),
    os_version: Type.Optional(Type.String({ examples: [18.04] })),
    rtts: Type.Optional(Type.Any()),
    service_count: Type.Optional(Type.Integer({ examples: [10] })),
    service_count_arp: Type.Optional(Type.Integer({ examples: [1] })),
    service_count_icmp: Type.Optional(Type.Integer({ examples: [1] })),
    service_count_tcp: Type.Optional(Type.Integer({ examples: [7] })),
    service_count_udp: Type.Optional(Type.Integer({ examples: [1] })),
    service_ports_products: Type.Optional(Type.Array(Type.String({ examples: ['bind'] }))),
    service_ports_protocols: Type.Optional(Type.Array(Type.String({ examples: ['ssh'] }))),
    service_ports_tcp: Type.Optional(Type.Array(Type.String({ examples: [22] }))),
    service_ports_udp: Type.Optional(Type.Array(Type.String({ examples: [53] }))),
    services: Type.Optional(Type.Record(Type.String(), Type.Record(Type.String(), Type.String()))),
    site_id: Type.Optional(
      Type.String({ format: 'uuid', examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
    ),
    site_name: Type.Optional(Type.String({ examples: ['Primary'] })),
    tags: Type.Optional(Type.Record(Type.String(), Type.String())),
    type: Type.Optional(Type.String({ examples: ['Server'] })),
    updated_at: Type.Optional(Type.Integer({ examples: [1576300370] })),
    version: Type.Unknown(),
  },
  { ref: 'Asset' },
)

export type Asset = Static<typeof AssetSchema>

export const AssetCommentsSchema = Type.Object(
  { comments: Type.String({ examples: ['Sales Laptop'] }) },
  { ref: 'AssetComments' },
)

export type AssetComments = Static<typeof AssetCommentsSchema>

export const AssetServiceNowSchema = Type.Object(
  {
    addresses_extra: Type.Optional(Type.String({ examples: ['192.168.0.5;192.168.0.3'] })),
    addresses_scope: Type.Optional(Type.String({ examples: ['192.168.100.1;192.168.100.2'] })),
    alive: Type.Optional(Type.Boolean({ examples: [true] })),
    asset_id: Type.String({ format: 'uuid', examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
    comments: Type.Optional(Type.String({ examples: ['File Server'] })),
    detected_by: Type.Optional(Type.String({ examples: ['icmp'] })),
    domains: Type.Optional(Type.String({ examples: ['rumble.run;rumble.local.lan'] })),
    first_discovered: Type.Optional(Type.String({ examples: ['2006-01-02 15:04:05'] })),
    hw_product: Type.Optional(Type.String({ examples: ['PowerEdge'] })),
    hw_vendor: Type.Optional(Type.String({ examples: ['Dell'] })),
    hw_version: Type.Optional(Type.String({ examples: [2] })),
    ip_address: Type.Optional(Type.String({ examples: ['192.168.0.1'] })),
    last_discovered: Type.Optional(Type.String({ examples: ['2006-01-02 15:04:05'] })),
    last_updated: Type.Optional(Type.String({ examples: ['2006-01-02 15:04:05'] })),
    lowest_rtt: Type.Optional(Type.Integer({ examples: [1] })),
    lowest_ttl: Type.Optional(Type.Integer({ examples: [0] })),
    mac_address: Type.Optional(Type.String({ examples: ['11:22:33:44:55:66'] })),
    mac_manufacturer: Type.Optional(Type.String({ examples: ['Dell'] })),
    mac_vendors: Type.Optional(Type.String({ examples: ['Dell'] })),
    macs: Type.Optional(Type.String({ examples: ['11:22:33:44:55:66'] })),
    name: Type.Optional(Type.String({ examples: ['www;server'] })),
    newest_mac_age: Type.Optional(Type.String({ examples: ['2020-01-01'] })),
    organization: Type.Optional(Type.String({ examples: ['Headquarters'] })),
    os_product: Type.Optional(Type.String({ examples: ['Windows 10'] })),
    os_vendor: Type.Optional(Type.String({ examples: ['Microsoft'] })),
    os_version: Type.Optional(Type.String({ examples: [1903] })),
    service_count: Type.Optional(Type.Integer({ examples: [10] })),
    service_count_arp: Type.Optional(Type.Integer({ examples: [1] })),
    service_count_icmp: Type.Optional(Type.Integer({ examples: [1] })),
    service_count_tcp: Type.Optional(Type.Integer({ examples: [7] })),
    service_count_udp: Type.Optional(Type.Integer({ examples: [1] })),
    site: Type.Optional(Type.String({ examples: ['Primary'] })),
    sys_class_name: Type.Optional(Type.String({ examples: ['cmdb_ci_iot'] })),
    tags: Type.Optional(Type.String({ examples: ['owner=IT;location=Austin'] })),
    type: Type.Optional(Type.String({ examples: ['Server'] })),
  },
  { ref: 'AssetServiceNow' },
)

export type AssetServiceNow = Static<typeof AssetServiceNowSchema>

export const AssetTagsSchema = Type.Object(
  { tags: Type.String({ examples: ['ThisTag=Value -OldTag'] }) },
  { ref: 'AssetTags' },
)

export type AssetTags = Static<typeof AssetTagsSchema>

export const AssetTagsWithSearchSchema = Type.Object(
  {
    search: Type.String({ examples: ['alive:true and os:windows'] }),
    tags: Type.String({ examples: ['ThisTag=Value -OldTag'] }),
  },
  { ref: 'AssetTagsWithSearch' },
)

export type AssetTagsWithSearch = Static<typeof AssetTagsWithSearchSchema>

export const AssetsWithCheckpointSchema = Type.Object(
  { assets: Type.Array(AssetSchema), since: Type.Integer({ examples: [1576300370] }) },
  { ref: 'AssetsWithCheckpoint' },
)

export type AssetsWithCheckpoint = Static<typeof AssetsWithCheckpointSchema>

export const AzureClientSecretCredentialFieldsSchema = Type.Object(
  {
    client_id: Type.String({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
    client_secret: Type.String({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
    multi_subscription: Type.Optional(Type.String({ examples: ['true'] })),
    subscription_id: Type.Optional(
      Type.String({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
    ),
    tenant_id: Type.String({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
  },
  { ref: 'AzureClientSecretCredentialFields' },
)

export type AzureClientSecretCredentialFields = Static<
  typeof AzureClientSecretCredentialFieldsSchema
>

export const AzureUsernamePasswordCredentialFieldsSchema = Type.Object(
  {
    client_id: Type.String({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
    password: Type.String({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
    tenant_id: Type.String({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
    username: Type.String({ examples: ['user@example.com'] }),
  },
  { ref: 'AzureUsernamePasswordCredentialFields' },
)

export type AzureUsernamePasswordCredentialFields = Static<
  typeof AzureUsernamePasswordCredentialFieldsSchema
>

export const CensysCredentialFieldsSchema = Type.Object(
  {
    api_url: Type.Optional(Type.String({ examples: ['https://search.censys.io'] })),
    client_id: Type.String({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
    client_secret: Type.String({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
  },
  { ref: 'CensysCredentialFields' },
)

export type CensysCredentialFields = Static<typeof CensysCredentialFieldsSchema>

export const ComponentVersionSchema = Type.Object(
  { id: Type.String({ examples: ['agent'] }), version: Type.String({ examples: ['1.0.0'] }) },
  { ref: 'ComponentVersion', description: 'A component ID and version' },
)

export type ComponentVersion = Static<typeof ComponentVersionSchema>

export const CredentialSchema = Type.Object(
  {
    acl: Type.Optional(
      Type.Any({ examples: [{ 'e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8': 'user' }] }),
    ),
    cidrs: Type.Optional(
      Type.Array(Type.String(), { examples: [['10.0.0.47/32', '192.168.1.0/24']] }),
    ),
    client_id: Type.Optional(
      Type.String({ format: 'uuid', examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
    ),
    created_at: Type.Optional(Type.Integer({ examples: [1576300370] })),
    created_by_email: Type.Optional(
      Type.String({ format: 'email', examples: ['user@example.com'] }),
    ),
    created_by_id: Type.Optional(
      Type.String({ format: 'uuid', examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
    ),
    global: Type.Optional(Type.Boolean({ examples: [false] })),
    id: Type.String({ format: 'uuid', examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
    last_used_at: Type.Optional(Type.Integer({ examples: [1576300370] })),
    last_used_by_id: Type.Optional(
      Type.String({ format: 'uuid', examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
    ),
    name: Type.Optional(Type.String({ examples: ['credentials_name'] })),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('miradore_api_key_v1'),
          Type.Literal('aws_access_secret'),
          Type.Literal('crowdstrike_api_key'),
          Type.Literal('azure_client_secret'),
          Type.Literal('azure_username_password'),
          Type.Literal('censys_search_api_key'),
          Type.Literal('snmpv2_community'),
          Type.Literal('snmpv3_credential'),
          Type.Literal('vmware_username_password'),
        ],
        { description: 'The service the credentials are for.' },
      ),
    ),
  },
  { ref: 'Credential' },
)

export type Credential = Static<typeof CredentialSchema>

export const MiradoreCredentialFieldsSchema = Type.Object(
  {
    api_key: Type.String({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
    hostname: Type.String({ examples: ['yourcompanyinc.online.miradore.com'] }),
  },
  { ref: 'MiradoreCredentialFields' },
)

export type MiradoreCredentialFields = Static<typeof MiradoreCredentialFieldsSchema>

export const CrowdstrikeCredentialFieldsSchema = Type.Object(
  {
    api_url: Type.String({ examples: ['example.crowdstrike.com'] }),
    client_id: Type.String({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
    client_secret: Type.String({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
  },
  { ref: 'CrowdstrikeCredentialFields' },
)

export type CrowdstrikeCredentialFields = Static<typeof CrowdstrikeCredentialFieldsSchema>

export const SNMPv2CommunitiesCredentialFieldsSchema = Type.Object(
  { community: Type.String({ examples: ['public,private'] }) },
  { ref: 'SNMPv2CommunitiesCredentialFields' },
)

export type SNMPv2CommunitiesCredentialFields = Static<
  typeof SNMPv2CommunitiesCredentialFieldsSchema
>

export const SNMPv3CredentialFieldsSchema = Type.Object(
  {
    'auth-passphrase': Type.Optional(Type.String({ examples: ['authpass'] })),
    'auth-protocol': Type.Optional(Type.String({ examples: ['sha'] })),
    context: Type.Optional(Type.String({ examples: ['vlan-32'] })),
    'privacy-passphrase': Type.Optional(Type.String({ examples: ['privpass'] })),
    'privacy-protocol': Type.Optional(Type.String({ examples: ['aes'] })),
    username: Type.String({ examples: ['user'] }),
  },
  { ref: 'SNMPv3CredentialFields' },
)

export type SNMPv3CredentialFields = Static<typeof SNMPv3CredentialFieldsSchema>

export const VMwareCredentialFieldsSchema = Type.Object(
  {
    insecure: Type.Optional(Type.String({ examples: ['true'] })),
    password: Type.String({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
    thumbprints: Type.Optional(Type.String({ examples: ['IP=SHA256:B64HASH'] })),
    username: Type.String({ examples: ['user'] }),
  },
  { ref: 'VMwareCredentialFields' },
)

export type VMwareCredentialFields = Static<typeof VMwareCredentialFieldsSchema>

export const CredentialFieldsSchema = Type.Union(
  [
    MiradoreCredentialFieldsSchema,
    AWSCredentialFieldsSchema,
    AzureClientSecretCredentialFieldsSchema,
    AzureUsernamePasswordCredentialFieldsSchema,
    CrowdstrikeCredentialFieldsSchema,
    CensysCredentialFieldsSchema,
    SNMPv2CommunitiesCredentialFieldsSchema,
    SNMPv3CredentialFieldsSchema,
    VMwareCredentialFieldsSchema,
  ],
  { ref: 'CredentialFields' },
)

export type CredentialFields = Static<typeof CredentialFieldsSchema>

export const CredentialOptionsSchema = Type.Object(
  {
    acl: Type.Optional(
      Type.Any({
        examples: [
          {
            'e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8': 'user',
            'e77602e0-3fb8-4734-aef9-fbc6fdcb0fa9': 'none',
          },
        ],
      }),
    ),
    cidrs: Type.Optional(Type.String({ examples: ['10.0.0.17/32, 192.168.1.0/24'] })),
    global: Type.Optional(Type.Boolean({ examples: [false] })),
    name: Type.Optional(Type.String({ examples: ['credentials_name'] })),
    secret: Type.Optional(CredentialFieldsSchema),
    type: Type.Optional(
      Type.Union([Type.Literal('miradore_api_key_v1'), Type.Literal('aws_access_secret')], {
        examples: ['miradore_api_key_v1'],
      }),
    ),
  },
  { ref: 'CredentialOptions' },
)

export type CredentialOptions = Static<typeof CredentialOptionsSchema>

export const EventSchema = Type.Object(
  {
    action: Type.Optional(Type.String({ examples: ['login'] })),
    client_id: Type.Optional(
      Type.String({ format: 'uuid', examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
    ),
    created_at: Type.Optional(Type.Integer({ examples: [1576300370] })),
    details: Type.Optional(Type.Any()),
    id: Type.Optional(
      Type.String({ format: 'uuid', examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
    ),
    organization_id: Type.Optional(
      Type.String({ format: 'uuid', examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
    ),
    processed_at: Type.Optional(Type.Integer({ examples: [0] })),
    processor_id: Type.Optional(
      Type.String({ format: 'uuid', examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
    ),
    site_id: Type.Optional(
      Type.String({ format: 'uuid', examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
    ),
    source_id: Type.Optional(
      Type.String({ format: 'uuid', examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
    ),
    source_name: Type.Optional(Type.String({ examples: ['SiteName'] })),
    source_type: Type.Optional(Type.String({ examples: ['api'] })),
    state: Type.Optional(Type.String({ examples: ['SiteName'] })),
    success: Type.Optional(Type.Boolean({ examples: [true] })),
    target_id: Type.Optional(
      Type.String({ format: 'uuid', examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
    ),
    target_name: Type.Optional(Type.String({ examples: ['SiteName'] })),
    target_type: Type.Optional(Type.String({ examples: ['api'] })),
  },
  { ref: 'Event' },
)

export type Event = Static<typeof EventSchema>

export const GroupSchema = Type.Object(
  {
    created_at: Type.Optional(Type.Integer({ examples: [1576300370] })),
    created_by_email: Type.Optional(Type.String({ examples: ['jsmith@example.com'] })),
    description: Type.Optional(Type.String({ examples: ['Viewers Group'] })),
    expires_at: Type.Optional(Type.Integer({ examples: [1576300370] })),
    id: Type.String({ format: 'uuid', examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
    name: Type.Optional(Type.String({ examples: ['Viewers'] })),
    org_default_role: Type.Optional(Type.String({ examples: ['admin'] })),
    org_roles: Type.Optional(Type.Any()),
    role_summary: Type.Optional(Type.String({ examples: ['all:viewer'] })),
    updated_at: Type.Optional(Type.Integer({ examples: [1576300370] })),
    user_count: Type.Optional(Type.Integer({ examples: [2] })),
  },
  { ref: 'Group' },
)

export type Group = Static<typeof GroupSchema>

export const GroupMappingSchema = Type.Object(
  {
    created_at: Type.Optional(Type.Integer({ examples: [1576300370] })),
    created_by_email: Type.Optional(Type.String({ examples: ['jsmith@example.com'] })),
    description: Type.Optional(
      Type.String({ examples: ['Maps basic-attribute to Viewers Group'] }),
    ),
    group_id: Type.String({ format: 'uuid', examples: ['2b096711-4d28-4417-8635-64af4f62c1ae'] }),
    group_name: Type.Optional(Type.String({ examples: ['Viewers Group'] })),
    id: Type.String({ format: 'uuid', examples: ['f6cfb91a-52ea-4a86-bf9a-5a891a26f52b'] }),
    sso_attribute: Type.String({ examples: ['basic-attribute'] }),
    sso_value: Type.String({ examples: ['basic-attribute-value'] }),
    updated_at: Type.Optional(Type.Integer({ examples: [1576300370] })),
  },
  { ref: 'GroupMapping' },
)

export type GroupMapping = Static<typeof GroupMappingSchema>

export const GroupPostSchema = Type.Object(
  {
    description: Type.Optional(Type.String({ examples: ['Viewers Group'] })),
    expires_at: Type.Optional(Type.Integer({ examples: [1576300370] })),
    name: Type.Optional(Type.String({ examples: ['Viewers'] })),
    org_default_role: Type.Optional(Type.String({ examples: ['admin'] })),
    org_roles: Type.Optional(
      Type.Any({
        examples: [
          {
            '1a5e612e-4d64-45fe-aa3e-afba5cf3b9bf': 'viewer',
            'fd6d6662-732b-4c4b-8331-051178994384': 'admin',
          },
        ],
      }),
    ),
  },
  { ref: 'GroupPost' },
)

export type GroupPost = Static<typeof GroupPostSchema>

export const GroupPutSchema = Type.Object(
  {
    description: Type.Optional(Type.String({ examples: ['Viewers Group'] })),
    expires_at: Type.Optional(Type.Integer({ examples: [1576300370] })),
    id: Type.Optional(
      Type.String({ format: 'uuid', examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
    ),
    name: Type.Optional(Type.String({ examples: ['Viewers'] })),
    org_default_role: Type.Optional(Type.String({ examples: ['admin'] })),
    org_roles: Type.Optional(
      Type.Any({
        examples: [
          {
            '1a5e612e-4d64-45fe-aa3e-afba5cf3b9bf': 'viewer',
            'fd6d6662-732b-4c4b-8331-051178994384': 'admin',
          },
        ],
      }),
    ),
  },
  { ref: 'GroupPut' },
)

export type GroupPut = Static<typeof GroupPutSchema>

export const LicenseSchema = Type.Object(
  {
    activated_at: Type.Optional(Type.Integer({ examples: [1576300370] })),
    address_city: Type.Optional(Type.String({ examples: ['Austin'] })),
    address_country: Type.Optional(Type.String({ examples: ['US'] })),
    address_postal: Type.Optional(Type.String({ examples: [78700] })),
    address_region: Type.Optional(Type.String({ examples: ['Texas'] })),
    address_street: Type.Optional(Type.String({ examples: ['1111 Main St'] })),
    created_at: Type.Optional(Type.Integer({ examples: [1576300370] })),
    id: Type.Optional(
      Type.String({ format: 'uuid', examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
    ),
    license_expiration: Type.Optional(Type.Integer({ examples: [1576300370] })),
    license_live_asset_count: Type.Optional(Type.Integer({ examples: [1000] })),
    license_max_assets: Type.Optional(Type.Integer({ examples: [1000000] })),
    license_project_asset_count: Type.Optional(Type.Integer({ examples: [5000] })),
    license_type: Type.Optional(Type.String({ examples: ['platform'] })),
    name: Type.Optional(Type.String({ examples: ['My Company'] })),
    partner: Type.Optional(Type.String({ examples: ['Rumble'] })),
    phone: Type.Optional(Type.String({ examples: ['512-555-5555'] })),
    settings: Type.Optional(Type.Any()),
    sso_default_role: Type.Optional(Type.String({ examples: ['viewer'] })),
    sso_domain: Type.Optional(Type.String({ examples: ['rumble.run'] })),
    sso_login_issuer_url: Type.Optional(
      Type.String({ examples: ['https://accounts.google.com/o/saml2?idpid=issuer'] }),
    ),
    sso_login_login_url: Type.Optional(
      Type.String({ examples: ['https://accounts.google.com/o/saml2?idpid=login'] }),
    ),
    sso_login_logout_url: Type.Optional(
      Type.String({ examples: ['https://accounts.google.com/o/saml2?idpid=logout'] }),
    ),
    sso_login_message: Type.Optional(Type.String({ examples: ['Hello'] })),
    sso_mode: Type.Optional(Type.String({ examples: ['required'] })),
    sso_type: Type.Optional(Type.String({ examples: ['saml20'] })),
    subscription_cancel_at: Type.Optional(Type.Integer({ examples: [1576300370] })),
    subscription_canceled_at: Type.Optional(Type.Integer({ examples: [1576300370] })),
    subscription_period_end: Type.Optional(Type.Integer({ examples: [1576300370] })),
    subscription_period_start: Type.Optional(Type.Integer({ examples: [1576300370] })),
    updated_at: Type.Optional(Type.Integer({ examples: [1576300370] })),
    via_reseller: Type.Optional(Type.Boolean({ examples: [false] })),
  },
  { ref: 'License' },
)

export type License = Static<typeof LicenseSchema>

export const OrgOptionsSchema = Type.Object(
  {
    description: Type.Optional(Type.String({ examples: ['Wobbly Widgets, Inc.'] })),
    expiration_assets_offline: Type.Optional(Type.String({ examples: ['365'] })),
    expiration_assets_stale: Type.Optional(Type.String({ examples: ['365'] })),
    expiration_scans: Type.Optional(Type.String({ examples: ['365'] })),
    export_token: Type.Optional(Type.String({ examples: ['ETXXXXXXXXXXXXXXXX'] })),
    name: Type.Optional(Type.String({ examples: ['My Organization'] })),
    parent_id: Type.Optional(
      Type.String({ format: 'uuid', examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
    ),
    project: Type.Optional(Type.String({ examples: [false] })),
  },
  { ref: 'OrgOptions' },
)

export type OrgOptions = Static<typeof OrgOptionsSchema>

export const OrganizationSchema = Type.Object(
  {
    asset_count: Type.Optional(Type.Integer({ examples: [100] })),
    client_id: Type.Optional(
      Type.String({ format: 'uuid', examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
    ),
    created_at: Type.Optional(Type.Integer({ examples: [1576300370] })),
    deactivated_at: Type.Optional(Type.Integer({ examples: [0] })),
    description: Type.Optional(Type.String({ examples: ['All subdivisions of my company'] })),
    download_token: Type.Optional(Type.String({ examples: ['DT11226D9EEEA2B035D42569585900'] })),
    download_token_created_at: Type.Optional(Type.Integer({ examples: [1576300370] })),
    expiration_assets_offline: Type.Optional(Type.Integer({ examples: [365] })),
    expiration_assets_stale: Type.Optional(Type.Integer({ examples: [365] })),
    expiration_scans: Type.Optional(Type.Integer({ examples: [365] })),
    export_token: Type.Optional(Type.String({ examples: ['ET11226D9EEEA2B035D42569585900'] })),
    export_token_counter: Type.Optional(Type.Integer({ examples: [0] })),
    export_token_created_at: Type.Optional(Type.Integer({ examples: [1576300370] })),
    export_token_last_used_at: Type.Optional(Type.Integer({ examples: [0] })),
    export_token_last_used_by: Type.Optional(Type.String({ examples: ['127.0.0.1'] })),
    id: Type.String({ format: 'uuid', examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
    inactive: Type.Optional(Type.Boolean({ examples: [false] })),
    name: Type.String({ examples: ['My Company'] }),
    parent_id: Type.Optional(
      Type.String({ format: 'uuid', examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
    ),
    permanent: Type.Optional(Type.Boolean({ examples: [true] })),
    project: Type.Optional(Type.Boolean({ examples: [false] })),
    service_count: Type.Optional(Type.Integer({ examples: [10] })),
    service_count_arp: Type.Optional(Type.Integer({ examples: [1] })),
    service_count_icmp: Type.Optional(Type.Integer({ examples: [1] })),
    service_count_tcp: Type.Optional(Type.Integer({ examples: [7] })),
    service_count_udp: Type.Optional(Type.Integer({ examples: [1] })),
    updated_at: Type.Optional(Type.Integer({ examples: [1576300370] })),
  },
  { ref: 'Organization' },
)

export type Organization = Static<typeof OrganizationSchema>

export const ScanOptionsSchema = Type.Object(
  {
    agent: Type.Optional(
      Type.String({ format: 'uuid', examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
    ),
    excludes: Type.Optional(Type.String()),
    'host-ping': Type.Optional(Type.String({ examples: ['false'] })),
    'max-attempts': Type.Optional(Type.String({ examples: ['3'] })),
    'max-group-size': Type.Optional(Type.String({ examples: ['4096'] })),
    'max-host-rate': Type.Optional(Type.String({ examples: ['100'] })),
    'max-sockets': Type.Optional(Type.String({ examples: ['500'] })),
    'max-ttl': Type.Optional(Type.String({ examples: ['255'] })),
    nameservers: Type.Optional(Type.String({ examples: ['8.8.8.8'] })),
    passes: Type.Optional(Type.String({ examples: ['3'] })),
    probes: Type.Optional(
      Type.String({
        description: 'Optional probe list, otherwise all probes are used',
        examples: [
          'arp,bacnet,connect,dns,echo,ike,ipmi,mdns,memcache,mssql,natpmp,netbios,pca,rdns,rpcbind,sip,snmp,ssdp,syn,ubnt,wlan-list,wsd',
        ],
      }),
    ),
    rate: Type.Optional(Type.String({ examples: ['10000'] })),
    'scan-description': Type.Optional(Type.String({ examples: ['Scan of Wireless'] })),
    'scan-frequency': Type.Optional(
      Type.Union([
        Type.Literal('once'),
        Type.Literal('hourly'),
        Type.Literal('daily'),
        Type.Literal('weekly'),
        Type.Literal('monthly'),
        Type.Literal('continuous'),
      ]),
    ),
    'scan-grace-period': Type.Optional(Type.String({ examples: ['4'] })),
    'scan-name': Type.Optional(Type.String({ examples: ['My Scan'] })),
    'scan-start': Type.Optional(Type.String({ examples: ['0'] })),
    'scan-tags': Type.Optional(Type.String({ examples: ['owner=IT location=Texas'] })),
    screenshots: Type.Optional(Type.String({ examples: ['true'] })),
    'subnet-ping': Type.Optional(Type.String({ examples: ['true'] })),
    'subnet-ping-net-size': Type.Optional(Type.String({ examples: ['256'] })),
    'subnet-ping-sample-rate': Type.Optional(Type.String({ examples: ['3'] })),
    targets: Type.String({ examples: ['defaults'] }),
    'tcp-excludes': Type.Optional(Type.String({ examples: ['9500'] })),
    'tcp-ports': Type.Optional(Type.String({ examples: ['1-1000,5000-6000'] })),
  },
  { ref: 'ScanOptions' },
)

export type ScanOptions = Static<typeof ScanOptionsSchema>

export const ScanTemplateSchema = Type.Object(
  {
    acl: Type.Any({ examples: [{ 'e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8': 'user' }] }),
    agent_id: Type.Optional(
      Type.String({ format: 'uuid', examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
    ),
    client_id: Type.Optional(
      Type.String({ format: 'uuid', examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
    ),
    created_at: Type.Optional(Type.Integer({ examples: [1576300370] })),
    created_by: Type.Optional(Type.String({ format: 'email', examples: ['user@example.com'] })),
    created_by_user_id: Type.Optional(
      Type.String({ format: 'uuid', examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
    ),
    cruncher_id: Type.Optional(
      Type.String({ format: 'uuid', examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
    ),
    description: Type.Optional(Type.String({ examples: ['My Scan Template'] })),
    error: Type.Optional(Type.String({ examples: ['agent unavailable'] })),
    global: Type.Boolean({ examples: [false] }),
    grace_period: Type.Optional(Type.String({ examples: ['4'] })),
    hidden: Type.Optional(Type.Boolean({ examples: [false] })),
    hosted_zone_id: Type.Optional(
      Type.String({ format: 'uuid', examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
    ),
    id: Type.String({ format: 'uuid', examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
    linked_task_count: Type.Optional(Type.Integer({ examples: [1] })),
    name: Type.Optional(Type.String({ examples: ['My Scan Template'] })),
    organization_id: Type.Optional(
      Type.String({ format: 'uuid', examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
    ),
    params: Type.Optional(Type.Record(Type.String(), Type.String())),
    parent_id: Type.Optional(
      Type.String({ format: 'uuid', examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
    ),
    recur: Type.Optional(Type.Boolean({ examples: [false] })),
    recur_frequency: Type.Optional(Type.String({ examples: ['hour'] })),
    recur_last: Type.Optional(Type.Integer({ examples: [1576300370] })),
    recur_last_task_id: Type.Optional(
      Type.String({ format: 'uuid', examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
    ),
    recur_next: Type.Optional(Type.Integer({ examples: [1576300370] })),
    site_id: Type.Optional(
      Type.String({ format: 'uuid', examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
    ),
    size_data: Type.Optional(Type.Integer({ examples: [0] })),
    size_results: Type.Optional(Type.Integer({ examples: [0] })),
    size_site: Type.Optional(Type.Integer({ examples: [0] })),
    source_id: Type.Optional(Type.String({ examples: ['1'] })),
    start_time: Type.Optional(Type.Integer({ examples: [1576300370] })),
    stats: Type.Optional(Type.Any()),
    status: Type.Optional(Type.String({ examples: ['processed'] })),
    template_id: Type.Optional(
      Type.String({ format: 'uuid', examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
    ),
    type: Type.Optional(Type.String({ examples: ['scan'] })),
    updated_at: Type.Optional(Type.Integer({ examples: [1576300370] })),
  },
  { ref: 'ScanTemplate' },
)

export type ScanTemplate = Static<typeof ScanTemplateSchema>

export const ScanTemplateOptionsSchema = Type.Object(
  {
    acl: Type.Any({ examples: [{ 'e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8': 'user' }] }),
    description: Type.Optional(Type.String({ examples: ['My Scan Template'] })),
    global: Type.Boolean({ examples: [false] }),
    name: Type.String({ examples: ['My Scan Template'] }),
    params: Type.Optional(Type.Record(Type.String(), Type.String())),
  },
  { ref: 'ScanTemplateOptions' },
)

export type ScanTemplateOptions = Static<typeof ScanTemplateOptionsSchema>

export const SearchSchema = Type.Object(
  { search: Type.String({ examples: ['alive:true and os:windows'] }) },
  { ref: 'Search' },
)

export type Search = Static<typeof SearchSchema>

export const ServiceSchema = Type.Object(
  {
    addresses: Type.Optional(Type.Array(Type.String({ examples: ['192.168.0.1'] }))),
    addresses_extra: Type.Optional(Type.Array(Type.String({ examples: ['192.168.100.1'] }))),
    agent_name: Type.Optional(Type.String({ examples: ['LAPTOP-F4P1R6'] })),
    alive: Type.Optional(Type.Boolean({ examples: [true] })),
    attributes: Type.Optional(Type.Record(Type.String(), Type.String())),
    comments: Type.Optional(Type.String({ examples: ['File Server'] })),
    created_at: Type.Optional(Type.Integer({ examples: [1576300370] })),
    credentials: Type.Optional(Type.Record(Type.String(), Type.String())),
    detected_by: Type.Optional(Type.String({ examples: ['icmp'] })),
    domains: Type.Optional(Type.Array(Type.String({ examples: ['CORPNET'] }))),
    first_seen: Type.Optional(Type.Integer({ examples: [1576300370] })),
    hw: Type.Optional(Type.String({ examples: ['Dell PowerEdge 2500'] })),
    id: Type.String({ format: 'uuid', examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
    last_agent_id: Type.Optional(
      Type.String({ format: 'uuid', examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
    ),
    last_seen: Type.Optional(Type.Integer({ examples: [1576300370] })),
    last_task_id: Type.Optional(
      Type.String({ format: 'uuid', examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
    ),
    lowest_rtt: Type.Optional(Type.Integer({ examples: [1] })),
    lowest_ttl: Type.Optional(Type.Integer({ examples: [0] })),
    mac_vendors: Type.Optional(Type.Array(Type.String({ examples: ['Dell'] }))),
    macs: Type.Optional(Type.Array(Type.String({ examples: ['11:22:33:44:55:66'] }))),
    names: Type.Optional(Type.Array(Type.String({ examples: ['www'] }))),
    newest_mac: Type.Optional(Type.String({ examples: ['11:22:33:44:55:66'] })),
    newest_mac_age: Type.Optional(Type.Integer({ examples: [1304035200000000000] })),
    newest_mac_vendor: Type.Optional(Type.String({ examples: ['Intel Corporate'] })),
    org_name: Type.Optional(Type.String({ examples: ['Test Labs'] })),
    organization_id: Type.Optional(
      Type.String({ format: 'uuid', examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
    ),
    os: Type.Optional(Type.String({ examples: ['Ubuntu Linux'] })),
    os_version: Type.Optional(Type.String({ examples: [18.04] })),
    rtts: Type.Optional(Type.Any()),
    service_address: Type.Optional(Type.String({ examples: ['192.168.0.1'] })),
    service_asset_id: Type.Optional(
      Type.String({ format: 'uuid', examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
    ),
    service_count: Type.Optional(Type.Integer({ examples: [10] })),
    service_count_arp: Type.Optional(Type.Integer({ examples: [1] })),
    service_count_icmp: Type.Optional(Type.Integer({ examples: [1] })),
    service_count_tcp: Type.Optional(Type.Integer({ examples: [7] })),
    service_count_udp: Type.Optional(Type.Integer({ examples: [1] })),
    service_created_at: Type.Optional(Type.Integer({ examples: [1576300370] })),
    service_data: Type.Optional(Type.Record(Type.String(), Type.String())),
    service_id: Type.String({ format: 'uuid', examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
    service_link: Type.Optional(Type.String({ examples: ['http://192.168.0.1:80/'] })),
    service_port: Type.Optional(Type.String({ examples: [80] })),
    service_ports_products: Type.Optional(Type.Array(Type.String({ examples: ['bind'] }))),
    service_ports_protocols: Type.Optional(Type.Array(Type.String({ examples: ['ssh'] }))),
    service_ports_tcp: Type.Optional(Type.Array(Type.String({ examples: [22] }))),
    service_ports_udp: Type.Optional(Type.Array(Type.String({ examples: [53] }))),
    service_protocol: Type.Optional(Type.String({ examples: ['http tls'] })),
    service_screenshot_link: Type.Optional(Type.String()),
    service_summary: Type.Optional(Type.String({ examples: ['Login Page'] })),
    service_transport: Type.Optional(Type.String({ examples: ['tcp'] })),
    service_updated_at: Type.Optional(Type.Integer({ examples: [1576300370] })),
    service_vhost: Type.Optional(Type.String({ examples: ['www'] })),
    services: Type.Optional(Type.Record(Type.String(), Type.Record(Type.String(), Type.String()))),
    site_id: Type.Optional(
      Type.String({ format: 'uuid', examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
    ),
    site_name: Type.Optional(Type.String({ examples: ['Primary'] })),
    tags: Type.Optional(Type.Record(Type.String(), Type.String())),
    type: Type.Optional(Type.String({ examples: ['Server'] })),
    updated_at: Type.Optional(Type.Integer({ examples: [1576300370] })),
  },
  { ref: 'Service' },
)

export type Service = Static<typeof ServiceSchema>

export const SiteSchema = Type.Object(
  {
    created_at: Type.Optional(Type.Integer({ examples: [1576300370] })),
    description: Type.Optional(Type.String({ examples: ['Headquarters'] })),
    excludes: Type.Optional(Type.String({ examples: ['192.168.0.5'] })),
    id: Type.String({ format: 'uuid', examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
    name: Type.String({ examples: ['Primary'] }),
    permanent: Type.Optional(Type.Boolean({ examples: [true] })),
    scope: Type.Optional(Type.String({ examples: ['192.168.0.0/24'] })),
    subnets: Type.Optional(Type.Any()),
    updated_at: Type.Optional(Type.Integer({ examples: [1576300370] })),
  },
  { ref: 'Site' },
)

export type Site = Static<typeof SiteSchema>

export const SiteOptionsSchema = Type.Object(
  {
    description: Type.Optional(Type.String({ examples: ['County Office'] })),
    excludes: Type.Optional(Type.String({ examples: ['192.168.10.1'] })),
    name: Type.String({ examples: ['New Site'] }),
    scope: Type.Optional(Type.String({ examples: ['192.168.10.0/24'] })),
  },
  { ref: 'SiteOptions' },
)

export type SiteOptions = Static<typeof SiteOptionsSchema>

export const StatusMessageSchema = Type.Object({}, { ref: 'StatusMessage' })

export type StatusMessage = Static<typeof StatusMessageSchema>

export const TaskSchema = Type.Object(
  {
    agent_id: Type.Optional(
      Type.String({ format: 'uuid', examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
    ),
    client_id: Type.Optional(
      Type.String({ format: 'uuid', examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
    ),
    created_at: Type.Optional(Type.Integer({ examples: [1576300370] })),
    created_by: Type.Optional(Type.String({ format: 'email', examples: ['user@example.com'] })),
    created_by_user_id: Type.Optional(
      Type.String({ format: 'uuid', examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
    ),
    cruncher_id: Type.Optional(
      Type.String({ format: 'uuid', examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
    ),
    description: Type.Optional(Type.String({ examples: ['Scan the headquarters hourly'] })),
    error: Type.Optional(Type.String({ examples: ['agent unavailable'] })),
    hidden: Type.Optional(Type.Boolean({ examples: [false] })),
    id: Type.String({ format: 'uuid', examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
    name: Type.Optional(Type.String({ examples: ['Hourly Scan'] })),
    organization_id: Type.Optional(
      Type.String({ format: 'uuid', examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
    ),
    params: Type.Optional(Type.Record(Type.String(), Type.String())),
    parent_id: Type.Optional(
      Type.String({ format: 'uuid', examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
    ),
    recur: Type.Optional(Type.Boolean({ examples: [false] })),
    recur_frequency: Type.Optional(Type.String({ examples: ['hour'] })),
    recur_last: Type.Optional(Type.Integer({ examples: [1576300370] })),
    recur_last_task_id: Type.Optional(
      Type.String({ format: 'uuid', examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
    ),
    recur_next: Type.Optional(Type.Integer({ examples: [1576300370] })),
    site_id: Type.Optional(
      Type.String({ format: 'uuid', examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
    ),
    start_time: Type.Optional(Type.Integer({ examples: [1576300370] })),
    stats: Type.Optional(Type.Any()),
    status: Type.Optional(Type.String({ examples: ['processed'] })),
    template_id: Type.Optional(
      Type.String({ format: 'uuid', examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
    ),
    type: Type.Optional(Type.String({ examples: ['scan'] })),
    updated_at: Type.Optional(Type.Integer({ examples: [1576300370] })),
  },
  { ref: 'Task' },
)

export type Task = Static<typeof TaskSchema>

export const URLSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ examples: ['https://www.rumble.run/docs/'] })),
    url: Type.Unknown(),
  },
  { ref: 'URL', description: 'A URL to a resource' },
)

export type URL = Static<typeof URLSchema>

export const UserSchema = Type.Object(
  {
    client_admin: Type.Optional(Type.Boolean({ examples: [true] })),
    client_id: Type.Optional(
      Type.String({ format: 'uuid', examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
    ),
    created_at: Type.Optional(Type.Integer({ examples: [1576300370] })),
    email: Type.Optional(Type.String({ examples: ['jsmith@example.com'] })),
    first_name: Type.Optional(Type.String({ examples: ['James'] })),
    id: Type.String({ format: 'uuid', examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
    invite_token_expiration: Type.Optional(Type.Integer({ examples: [1576300370] })),
    last_login_at: Type.Optional(Type.Integer({ examples: [1576300370] })),
    last_login_ip: Type.Optional(Type.String({ examples: ['192.168.0.1'] })),
    last_login_ua: Type.Optional(Type.String({ examples: ['curl/1.0'] })),
    last_name: Type.Optional(Type.String({ examples: ['Smith'] })),
    login_failures: Type.Optional(Type.Integer({ examples: [0] })),
    org_default_role: Type.Optional(Type.String({ examples: ['admin'] })),
    org_roles: Type.Optional(Type.Any()),
    reset_token_expiration: Type.Optional(Type.Integer({ examples: [1576300370] })),
    sso_only: Type.Optional(Type.Boolean({ examples: [false] })),
    updated_at: Type.Optional(Type.Integer({ examples: [1576300370] })),
  },
  { ref: 'User' },
)

export type User = Static<typeof UserSchema>

export const UserInviteOptionsSchema = Type.Object(
  {
    client_admin: Type.Optional(Type.Boolean({ examples: [true] })),
    email: Type.Optional(Type.String({ examples: ['jsmith@example.com'] })),
    first_name: Type.Optional(Type.String({ examples: ['James'] })),
    last_name: Type.Optional(Type.String({ examples: ['Smith'] })),
    message: Type.Optional(
      Type.String({ examples: ['You have been invited to the Rumble Network Discovery platform'] }),
    ),
    org_default_role: Type.Optional(Type.String({ examples: ['admin'] })),
    org_roles: Type.Optional(Type.Any()),
    subject: Type.Optional(Type.String({ examples: ['Welcome to Rumble'] })),
  },
  { ref: 'UserInviteOptions' },
)

export type UserInviteOptions = Static<typeof UserInviteOptionsSchema>

export const UserOptionsSchema = Type.Object(
  {
    client_admin: Type.Optional(Type.Boolean({ examples: [true] })),
    email: Type.Optional(Type.String({ examples: ['jsmith@example.com'] })),
    first_name: Type.Optional(Type.String({ examples: ['James'] })),
    last_name: Type.Optional(Type.String({ examples: ['Smith'] })),
    org_default_role: Type.Optional(Type.String({ examples: ['admin'] })),
    org_roles: Type.Optional(Type.Any()),
  },
  { ref: 'UserOptions' },
)

export type UserOptions = Static<typeof UserOptionsSchema>

export const WirelessSchema = Type.Object(
  {
    agent_name: Type.Optional(Type.String({ examples: ['LAPTOP-F4P1R6'] })),
    authentication: Type.Optional(Type.String({ examples: ['wpa2-psk'] })),
    bssid: Type.Optional(Type.String({ examples: ['11:22:33:44:55:66'] })),
    channels: Type.Optional(Type.String({ examples: ['11, 158+1'] })),
    created_at: Type.Optional(Type.Integer({ examples: [1576300370] })),
    data: Type.Optional(Type.Record(Type.String(), Type.String())),
    encryption: Type.Optional(Type.String({ examples: ['aes'] })),
    essid: Type.Optional(Type.String({ format: 'uuid', examples: ['Free WiFi'] })),
    family: Type.Optional(Type.String({ examples: [223344] })),
    id: Type.String({ format: 'uuid', examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
    interface: Type.Optional(Type.String({ examples: ['wlan0'] })),
    last_agent_id: Type.Optional(
      Type.String({ format: 'uuid', examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
    ),
    last_seen: Type.Optional(Type.Integer({ examples: [1576300370] })),
    last_task_id: Type.Optional(
      Type.String({ format: 'uuid', examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
    ),
    org_name: Type.Optional(Type.String({ examples: ['Test Labs'] })),
    organization_id: Type.Optional(
      Type.String({ format: 'uuid', examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
    ),
    signal: Type.Optional(Type.Integer({ minimum: 0, maximum: 100, examples: [99] })),
    site_id: Type.Optional(
      Type.String({ format: 'uuid', examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
    ),
    site_name: Type.Optional(Type.String({ examples: ['Primary'] })),
    type: Type.Optional(Type.String({ examples: ['infrastructure'] })),
    vendor: Type.Optional(Type.String({ examples: ['Ubiquiti Networks'] })),
  },
  { ref: 'Wireless' },
)

export type Wireless = Static<typeof WirelessSchema>

export const BearerAuthSecurityScheme = { scheme: 'bearer', type: 'http' }

export const LicenseExpiredErrorResponse = { description: 'License has expired' }
export const NotFoundErrorResponse = { description: 'Resource not found' }
export const ProcessingErrorResponse = { description: 'Request could not be processed' }
export const StatusMessageResponse = { description: 'Summary of operation results' }
export const UnauthorizedErrorResponse = { description: 'Access token is missing or invalid' }
