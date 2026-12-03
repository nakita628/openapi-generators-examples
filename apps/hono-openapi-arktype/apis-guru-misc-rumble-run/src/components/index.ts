import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const APIKeySchema = type({
  'client_id?': 'string.uuid',
  'comment?': 'string',
  'counter?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'created_at?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'created_by?': 'string.email',
  id: 'string.uuid',
  'inactive?': 'boolean',
  'last_used_at?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'last_used_ip?': 'string',
  'last_used_ua?': 'string',
  'organization_id?': 'string.uuid',
  'token?': 'string',
  'type?': 'string',
  'usage_limit?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'usage_today?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
}).configure({ ref: 'APIKey' })

export type APIKey = typeof APIKeySchema.infer

export const APIKeyOptionsSchema = type({
  'comment?': 'string',
  'organization_id?': 'string.uuid',
}).configure({ ref: 'APIKeyOptions' })

export type APIKeyOptions = typeof APIKeyOptionsSchema.infer

export const AWSCredentialFieldsSchema = type({
  access_key: 'string',
  'regions?': 'string',
  'role?': 'string',
  secret_access_key: 'string',
  'use_cross_account_org?': 'string',
}).configure({ ref: 'AWSCredentialFields' })

export type AWSCredentialFields = typeof AWSCredentialFieldsSchema.infer

export const AgentSchema = type({
  'arch?': 'string',
  'client_id?': 'string.uuid',
  'connected?': 'boolean',
  'created_at?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'deactivated_at?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'external_ip?': 'string',
  'host_id?': 'string',
  'hub_id?': 'string.uuid',
  id: 'string.uuid',
  'inactive?': 'boolean',
  'internal_ip?': 'string',
  'last_checkin?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'name?': type(
    /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
  ),
  'organization_id?': 'string.uuid',
  'os?': 'string',
  'site_id?': 'string.uuid',
  'system_info?': 'unknown',
  'updated_at?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'version?': 'string',
}).configure({ ref: 'Agent' })

export type Agent = typeof AgentSchema.infer

export const AgentSiteIDSchema = type({ site_id: 'string.uuid' }).configure({ ref: 'AgentSiteID' })

export type AgentSiteID = typeof AgentSiteIDSchema.infer

export const AssetSchema = type({
  'addresses?': 'string[]',
  'addresses_extra?': 'string[]',
  'agent_name?': 'string',
  'alive?': 'boolean',
  'attributes?': type({ '[string]': 'string' }),
  'comments?': 'string',
  'created_at?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'credentials?': type({ '[string]': 'string' }),
  'detected_by?': 'string',
  'domains?': 'string[]',
  'first_seen?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'hw?': 'string',
  id: 'string.uuid',
  'last_agent_id?': 'string.uuid',
  'last_seen?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'last_task_id?': 'string.uuid',
  'lowest_rtt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'lowest_ttl?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'mac_vendors?': 'string[]',
  'macs?': type(type(/^(?:[0-9A-F]{2}:){5}[0-9A-F]{2}$|^(?:[0-9a-f]{2}:){5}[0-9a-f]{2}$/)).array(),
  'names?': 'string[]',
  'newest_mac?': type(/^(?:[0-9A-F]{2}:){5}[0-9A-F]{2}$|^(?:[0-9a-f]{2}:){5}[0-9a-f]{2}$/),
  'newest_mac_age?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'newest_mac_vendor?': 'string',
  'org_name?': 'string',
  'organization_id?': 'string.uuid',
  'os?': 'string',
  'os_version?': 'string',
  'rtts?': 'unknown',
  'service_count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'service_count_arp?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'service_count_icmp?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'service_count_tcp?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'service_count_udp?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'service_ports_products?': 'string[]',
  'service_ports_protocols?': 'string[]',
  'service_ports_tcp?': 'string[]',
  'service_ports_udp?': 'string[]',
  'services?': type({ '[string]': type({ '[string]': 'string' }) }),
  'site_id?': 'string.uuid',
  'site_name?': 'string',
  'tags?': type({ '[string]': 'string' }),
  'type?': 'string',
  'updated_at?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  version: 'unknown',
}).configure({ ref: 'Asset' })

export type Asset = typeof AssetSchema.infer

export const AssetCommentsSchema = type({ comments: 'string' }).configure({ ref: 'AssetComments' })

export type AssetComments = typeof AssetCommentsSchema.infer

export const AssetServiceNowSchema = type({
  'addresses_extra?': 'string',
  'addresses_scope?': 'string',
  'alive?': 'boolean',
  asset_id: 'string.uuid',
  'comments?': 'string',
  'detected_by?': 'string',
  'domains?': 'string',
  'first_discovered?': 'string',
  'hw_product?': 'string',
  'hw_vendor?': 'string',
  'hw_version?': 'string',
  'ip_address?': 'string',
  'last_discovered?': 'string',
  'last_updated?': 'string',
  'lowest_rtt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'lowest_ttl?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'mac_address?': type(/^(?:[0-9A-F]{2}:){5}[0-9A-F]{2}$|^(?:[0-9a-f]{2}:){5}[0-9a-f]{2}$/),
  'mac_manufacturer?': 'string',
  'mac_vendors?': 'string',
  'macs?': type(/^(?:[0-9A-F]{2}:){5}[0-9A-F]{2}$|^(?:[0-9a-f]{2}:){5}[0-9a-f]{2}$/),
  'name?': 'string',
  'newest_mac_age?': 'string',
  'organization?': 'string',
  'os_product?': 'string',
  'os_vendor?': 'string',
  'os_version?': 'string',
  'service_count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'service_count_arp?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'service_count_icmp?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'service_count_tcp?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'service_count_udp?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'site?': 'string',
  'sys_class_name?': 'string',
  'tags?': 'string',
  'type?': 'string',
}).configure({ ref: 'AssetServiceNow' })

export type AssetServiceNow = typeof AssetServiceNowSchema.infer

export const AssetTagsSchema = type({ tags: 'string' }).configure({ ref: 'AssetTags' })

export type AssetTags = typeof AssetTagsSchema.infer

export const AssetTagsWithSearchSchema = type({ search: 'string', tags: 'string' }).configure({
  ref: 'AssetTagsWithSearch',
})

export type AssetTagsWithSearch = typeof AssetTagsWithSearchSchema.infer

export const AssetsWithCheckpointSchema = type({
  assets: type(AssetSchema).array(),
  since: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
}).configure({ ref: 'AssetsWithCheckpoint' })

export type AssetsWithCheckpoint = typeof AssetsWithCheckpointSchema.infer

export const AzureClientSecretCredentialFieldsSchema = type({
  client_id: 'string',
  client_secret: 'string',
  'multi_subscription?': 'string',
  'subscription_id?': 'string',
  tenant_id: 'string',
}).configure({ ref: 'AzureClientSecretCredentialFields' })

export type AzureClientSecretCredentialFields = typeof AzureClientSecretCredentialFieldsSchema.infer

export const AzureUsernamePasswordCredentialFieldsSchema = type({
  client_id: 'string',
  password: 'string',
  tenant_id: 'string',
  username: 'string',
}).configure({ ref: 'AzureUsernamePasswordCredentialFields' })

export type AzureUsernamePasswordCredentialFields =
  typeof AzureUsernamePasswordCredentialFieldsSchema.infer

export const CensysCredentialFieldsSchema = type({
  'api_url?': 'string',
  client_id: 'string',
  client_secret: 'string',
}).configure({ ref: 'CensysCredentialFields' })

export type CensysCredentialFields = typeof CensysCredentialFieldsSchema.infer

export const ComponentVersionSchema = type({ id: 'string', version: 'string' })
  .describe('A component ID and version')
  .configure({ ref: 'ComponentVersion' })

export type ComponentVersion = typeof ComponentVersionSchema.infer

export const CredentialSchema = type({
  'acl?': 'unknown',
  'cidrs?': 'string[]',
  'client_id?': 'string.uuid',
  'created_at?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'created_by_email?': 'string.email',
  'created_by_id?': 'string.uuid',
  'global?': 'boolean',
  id: 'string.uuid',
  'last_used_at?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'last_used_by_id?': 'string.uuid',
  'name?': 'string',
  'type?': type(
    "'miradore_api_key_v1' | 'aws_access_secret' | 'crowdstrike_api_key' | 'azure_client_secret' | 'azure_username_password' | 'censys_search_api_key' | 'snmpv2_community' | 'snmpv3_credential' | 'vmware_username_password'",
  ).describe('The service the credentials are for.'),
}).configure({ ref: 'Credential' })

export type Credential = typeof CredentialSchema.infer

export const MiradoreCredentialFieldsSchema = type({
  api_key: 'string',
  hostname: 'string',
}).configure({ ref: 'MiradoreCredentialFields' })

export type MiradoreCredentialFields = typeof MiradoreCredentialFieldsSchema.infer

export const CrowdstrikeCredentialFieldsSchema = type({
  api_url: 'string',
  client_id: 'string',
  client_secret: 'string',
}).configure({ ref: 'CrowdstrikeCredentialFields' })

export type CrowdstrikeCredentialFields = typeof CrowdstrikeCredentialFieldsSchema.infer

export const SNMPv2CommunitiesCredentialFieldsSchema = type({ community: 'string' }).configure({
  ref: 'SNMPv2CommunitiesCredentialFields',
})

export type SNMPv2CommunitiesCredentialFields = typeof SNMPv2CommunitiesCredentialFieldsSchema.infer

export const SNMPv3CredentialFieldsSchema = type({
  'auth-passphrase?': 'string',
  'auth-protocol?': 'string',
  'context?': 'string',
  'privacy-passphrase?': 'string',
  'privacy-protocol?': 'string',
  username: 'string',
}).configure({ ref: 'SNMPv3CredentialFields' })

export type SNMPv3CredentialFields = typeof SNMPv3CredentialFieldsSchema.infer

export const VMwareCredentialFieldsSchema = type({
  'insecure?': 'string',
  password: 'string',
  'thumbprints?': 'string',
  username: 'string',
}).configure({ ref: 'VMwareCredentialFields' })

export type VMwareCredentialFields = typeof VMwareCredentialFieldsSchema.infer

export const CredentialFieldsSchema = type(
  type(
    type(
      type(
        type(
          type(
            type(type(MiradoreCredentialFieldsSchema).or(AWSCredentialFieldsSchema)).or(
              AzureClientSecretCredentialFieldsSchema,
            ),
          ).or(AzureUsernamePasswordCredentialFieldsSchema),
        ).or(CrowdstrikeCredentialFieldsSchema),
      ).or(CensysCredentialFieldsSchema),
    ).or(SNMPv2CommunitiesCredentialFieldsSchema),
  ).or(SNMPv3CredentialFieldsSchema),
)
  .or(VMwareCredentialFieldsSchema)
  .configure({ ref: 'CredentialFields' })

export type CredentialFields = typeof CredentialFieldsSchema.infer

export const CredentialOptionsSchema = type({
  'acl?': 'unknown',
  'cidrs?': 'string',
  'global?': 'boolean',
  'name?': 'string',
  'secret?': CredentialFieldsSchema,
  'type?': "'miradore_api_key_v1' | 'aws_access_secret'",
}).configure({ ref: 'CredentialOptions' })

export type CredentialOptions = typeof CredentialOptionsSchema.infer

export const EventSchema = type({
  'action?': 'string',
  'client_id?': 'string.uuid',
  'created_at?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'details?': 'unknown',
  'id?': 'string.uuid',
  'organization_id?': 'string.uuid',
  'processed_at?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'processor_id?': 'string.uuid',
  'site_id?': 'string.uuid',
  'source_id?': 'string.uuid',
  'source_name?': 'string',
  'source_type?': 'string',
  'state?': 'string',
  'success?': 'boolean',
  'target_id?': 'string.uuid',
  'target_name?': 'string',
  'target_type?': 'string',
}).configure({ ref: 'Event' })

export type Event = typeof EventSchema.infer

export const GroupSchema = type({
  'created_at?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'created_by_email?': 'string',
  'description?': 'string',
  'expires_at?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  id: 'string.uuid',
  'name?': 'string',
  'org_default_role?': 'string',
  'org_roles?': 'unknown',
  'role_summary?': 'string',
  'updated_at?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'user_count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
}).configure({ ref: 'Group' })

export type Group = typeof GroupSchema.infer

export const GroupMappingSchema = type({
  'created_at?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'created_by_email?': 'string',
  'description?': 'string',
  group_id: 'string.uuid',
  'group_name?': 'string',
  id: 'string.uuid',
  sso_attribute: 'string',
  sso_value: 'string',
  'updated_at?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
}).configure({ ref: 'GroupMapping' })

export type GroupMapping = typeof GroupMappingSchema.infer

export const GroupPostSchema = type({
  'description?': 'string',
  'expires_at?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'name?': 'string',
  'org_default_role?': 'string',
  'org_roles?': 'unknown',
}).configure({ ref: 'GroupPost' })

export type GroupPost = typeof GroupPostSchema.infer

export const GroupPutSchema = type({
  'description?': 'string',
  'expires_at?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'id?': 'string.uuid',
  'name?': 'string',
  'org_default_role?': 'string',
  'org_roles?': 'unknown',
}).configure({ ref: 'GroupPut' })

export type GroupPut = typeof GroupPutSchema.infer

export const LicenseSchema = type({
  'activated_at?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'address_city?': 'string',
  'address_country?': 'string',
  'address_postal?': 'string',
  'address_region?': 'string',
  'address_street?': 'string',
  'created_at?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'id?': 'string.uuid',
  'license_expiration?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'license_live_asset_count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'license_max_assets?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'license_project_asset_count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'license_type?': 'string',
  'name?': 'string',
  'partner?': 'string',
  'phone?': 'string',
  'settings?': 'unknown',
  'sso_default_role?': 'string',
  'sso_domain?': 'string',
  'sso_login_issuer_url?': 'string',
  'sso_login_login_url?': 'string',
  'sso_login_logout_url?': 'string',
  'sso_login_message?': 'string',
  'sso_mode?': 'string',
  'sso_type?': 'string',
  'subscription_cancel_at?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'subscription_canceled_at?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'subscription_period_end?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'subscription_period_start?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'updated_at?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'via_reseller?': 'boolean',
}).configure({ ref: 'License' })

export type License = typeof LicenseSchema.infer

export const OrgOptionsSchema = type({
  'description?': 'string',
  'expiration_assets_offline?': 'string',
  'expiration_assets_stale?': 'string',
  'expiration_scans?': 'string',
  'export_token?': 'string',
  'name?': 'string',
  'parent_id?': 'string.uuid',
  'project?': 'string',
}).configure({ ref: 'OrgOptions' })

export type OrgOptions = typeof OrgOptionsSchema.infer

export const OrganizationSchema = type({
  'asset_count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'client_id?': 'string.uuid',
  'created_at?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'deactivated_at?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'description?': 'string',
  'download_token?': 'string',
  'download_token_created_at?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'expiration_assets_offline?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'expiration_assets_stale?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'expiration_scans?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'export_token?': 'string',
  'export_token_counter?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'export_token_created_at?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'export_token_last_used_at?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'export_token_last_used_by?': 'string',
  id: 'string.uuid',
  'inactive?': 'boolean',
  name: 'string',
  'parent_id?': 'string.uuid',
  'permanent?': 'boolean',
  'project?': 'boolean',
  'service_count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'service_count_arp?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'service_count_icmp?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'service_count_tcp?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'service_count_udp?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'updated_at?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
}).configure({ ref: 'Organization' })

export type Organization = typeof OrganizationSchema.infer

export const ScanOptionsSchema = type({
  'agent?': 'string.uuid',
  'excludes?': 'string',
  'host-ping?': 'string',
  'max-attempts?': 'string',
  'max-group-size?': 'string',
  'max-host-rate?': 'string',
  'max-sockets?': 'string',
  'max-ttl?': 'string',
  'nameservers?': 'string',
  'passes?': 'string',
  'probes?': type('string').describe('Optional probe list, otherwise all probes are used'),
  'rate?': 'string',
  'scan-description?': 'string',
  'scan-frequency?': "'once' | 'hourly' | 'daily' | 'weekly' | 'monthly' | 'continuous'",
  'scan-grace-period?': 'string',
  'scan-name?': 'string',
  'scan-start?': 'string',
  'scan-tags?': 'string',
  'screenshots?': 'string',
  'subnet-ping?': 'string',
  'subnet-ping-net-size?': 'string',
  'subnet-ping-sample-rate?': 'string',
  targets: 'string',
  'tcp-excludes?': 'string',
  'tcp-ports?': 'string',
}).configure({ ref: 'ScanOptions' })

export type ScanOptions = typeof ScanOptionsSchema.infer

export const ScanTemplateSchema = type({
  acl: 'unknown',
  'agent_id?': 'string.uuid',
  'client_id?': 'string.uuid',
  'created_at?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'created_by?': 'string.email',
  'created_by_user_id?': 'string.uuid',
  'cruncher_id?': 'string.uuid',
  'description?': 'string',
  'error?': 'string',
  global: 'boolean',
  'grace_period?': 'string',
  'hidden?': 'boolean',
  'hosted_zone_id?': 'string.uuid',
  id: 'string.uuid',
  'linked_task_count?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string',
  'organization_id?': 'string.uuid',
  'params?': type({ '[string]': 'string' }),
  'parent_id?': 'string.uuid',
  'recur?': 'boolean',
  'recur_frequency?': 'string',
  'recur_last?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'recur_last_task_id?': 'string.uuid',
  'recur_next?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'site_id?': 'string.uuid',
  'size_data?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'size_results?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'size_site?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'source_id?': 'string',
  'start_time?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'stats?': 'unknown',
  'status?': 'string',
  'template_id?': 'string.uuid',
  'type?': 'string',
  'updated_at?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
}).configure({ ref: 'ScanTemplate' })

export type ScanTemplate = typeof ScanTemplateSchema.infer

export const ScanTemplateOptionsSchema = type({
  acl: 'unknown',
  'description?': 'string',
  global: 'boolean',
  name: 'string',
  'params?': type({ '[string]': 'string' }),
}).configure({ ref: 'ScanTemplateOptions' })

export type ScanTemplateOptions = typeof ScanTemplateOptionsSchema.infer

export const SearchSchema = type({ search: 'string' }).configure({ ref: 'Search' })

export type Search = typeof SearchSchema.infer

export const ServiceSchema = type({
  'addresses?': 'string[]',
  'addresses_extra?': 'string[]',
  'agent_name?': 'string',
  'alive?': 'boolean',
  'attributes?': type({ '[string]': 'string' }),
  'comments?': 'string',
  'created_at?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'credentials?': type({ '[string]': 'string' }),
  'detected_by?': 'string',
  'domains?': 'string[]',
  'first_seen?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'hw?': 'string',
  id: 'string.uuid',
  'last_agent_id?': 'string.uuid',
  'last_seen?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'last_task_id?': 'string.uuid',
  'lowest_rtt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'lowest_ttl?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'mac_vendors?': 'string[]',
  'macs?': type(type(/^(?:[0-9A-F]{2}:){5}[0-9A-F]{2}$|^(?:[0-9a-f]{2}:){5}[0-9a-f]{2}$/)).array(),
  'names?': 'string[]',
  'newest_mac?': type(/^(?:[0-9A-F]{2}:){5}[0-9A-F]{2}$|^(?:[0-9a-f]{2}:){5}[0-9a-f]{2}$/),
  'newest_mac_age?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'newest_mac_vendor?': 'string',
  'org_name?': 'string',
  'organization_id?': 'string.uuid',
  'os?': 'string',
  'os_version?': 'string',
  'rtts?': 'unknown',
  'service_address?': 'string',
  'service_asset_id?': 'string.uuid',
  'service_count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'service_count_arp?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'service_count_icmp?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'service_count_tcp?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'service_count_udp?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'service_created_at?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'service_data?': type({ '[string]': 'string' }),
  service_id: 'string.uuid',
  'service_link?': 'string',
  'service_port?': 'string',
  'service_ports_products?': 'string[]',
  'service_ports_protocols?': 'string[]',
  'service_ports_tcp?': 'string[]',
  'service_ports_udp?': 'string[]',
  'service_protocol?': 'string',
  'service_screenshot_link?': 'string',
  'service_summary?': 'string',
  'service_transport?': 'string',
  'service_updated_at?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'service_vhost?': 'string',
  'services?': type({ '[string]': type({ '[string]': 'string' }) }),
  'site_id?': 'string.uuid',
  'site_name?': 'string',
  'tags?': type({ '[string]': 'string' }),
  'type?': 'string',
  'updated_at?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
}).configure({ ref: 'Service' })

export type Service = typeof ServiceSchema.infer

export const SiteSchema = type({
  'created_at?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'description?': 'string',
  'excludes?': 'string',
  id: 'string.uuid',
  name: 'string',
  'permanent?': 'boolean',
  'scope?': 'string',
  'subnets?': 'unknown',
  'updated_at?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
}).configure({ ref: 'Site' })

export type Site = typeof SiteSchema.infer

export const SiteOptionsSchema = type({
  'description?': 'string',
  'excludes?': 'string',
  name: 'string',
  'scope?': 'string',
}).configure({ ref: 'SiteOptions' })

export type SiteOptions = typeof SiteOptionsSchema.infer

export const StatusMessageSchema = type({}).configure({ ref: 'StatusMessage' })

export type StatusMessage = typeof StatusMessageSchema.infer

export const TaskSchema = type({
  'agent_id?': 'string.uuid',
  'client_id?': 'string.uuid',
  'created_at?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'created_by?': 'string.email',
  'created_by_user_id?': 'string.uuid',
  'cruncher_id?': 'string.uuid',
  'description?': 'string',
  'error?': 'string',
  'hidden?': 'boolean',
  id: 'string.uuid',
  'name?': 'string',
  'organization_id?': 'string.uuid',
  'params?': type({ '[string]': 'string' }),
  'parent_id?': 'string.uuid',
  'recur?': 'boolean',
  'recur_frequency?': 'string',
  'recur_last?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'recur_last_task_id?': 'string.uuid',
  'recur_next?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'site_id?': 'string.uuid',
  'start_time?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'stats?': 'unknown',
  'status?': 'string',
  'template_id?': 'string.uuid',
  'type?': 'string',
  'updated_at?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
}).configure({ ref: 'Task' })

export type Task = typeof TaskSchema.infer

export const URLSchema = type({ 'id?': 'string.url', url: 'unknown' })
  .describe('A URL to a resource')
  .configure({ ref: 'URL' })

export type URL = typeof URLSchema.infer

export const UserSchema = type({
  'client_admin?': 'boolean',
  'client_id?': 'string.uuid',
  'created_at?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'email?': 'string',
  'first_name?': 'string',
  id: 'string.uuid',
  'invite_token_expiration?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'last_login_at?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'last_login_ip?': 'string',
  'last_login_ua?': 'string',
  'last_name?': 'string',
  'login_failures?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'org_default_role?': 'string',
  'org_roles?': 'unknown',
  'reset_token_expiration?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'sso_only?': 'boolean',
  'updated_at?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
}).configure({ ref: 'User' })

export type User = typeof UserSchema.infer

export const UserInviteOptionsSchema = type({
  'client_admin?': 'boolean',
  'email?': 'string',
  'first_name?': 'string',
  'last_name?': 'string',
  'message?': 'string',
  'org_default_role?': 'string',
  'org_roles?': 'unknown',
  'subject?': 'string',
}).configure({ ref: 'UserInviteOptions' })

export type UserInviteOptions = typeof UserInviteOptionsSchema.infer

export const UserOptionsSchema = type({
  'client_admin?': 'boolean',
  'email?': 'string',
  'first_name?': 'string',
  'last_name?': 'string',
  'org_default_role?': 'string',
  'org_roles?': 'unknown',
}).configure({ ref: 'UserOptions' })

export type UserOptions = typeof UserOptionsSchema.infer

export const WirelessSchema = type({
  'agent_name?': 'string',
  'authentication?': 'string',
  'bssid?': type(/^(?:[0-9A-F]{2}:){5}[0-9A-F]{2}$|^(?:[0-9a-f]{2}:){5}[0-9a-f]{2}$/),
  'channels?': 'string',
  'created_at?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'data?': type({ '[string]': 'string' }),
  'encryption?': 'string',
  'essid?': 'string.uuid',
  'family?': 'string',
  id: 'string.uuid',
  'interface?': 'string',
  'last_agent_id?': 'string.uuid',
  'last_seen?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'last_task_id?': 'string.uuid',
  'org_name?': 'string',
  'organization_id?': 'string.uuid',
  'signal?': 'number.integer >= 0 & number.integer <= 100',
  'site_id?': 'string.uuid',
  'site_name?': 'string',
  'type?': 'string',
  'vendor?': 'string',
}).configure({ ref: 'Wireless' })

export type Wireless = typeof WirelessSchema.infer

export const BearerAuthSecurityScheme = { scheme: 'bearer', type: 'http' }

export const LicenseExpiredErrorResponse = { description: 'License has expired' }
export const NotFoundErrorResponse = { description: 'Resource not found' }
export const ProcessingErrorResponse = { description: 'Request could not be processed' }
export const StatusMessageResponse = { description: 'Summary of operation results' }
export const UnauthorizedErrorResponse = { description: 'Access token is missing or invalid' }
