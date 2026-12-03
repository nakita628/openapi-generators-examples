import { defineHandler } from 'hono/factory'
import { type, scope } from 'arktype'

export const EntraDirectorySchema = type({
  account_id: type('string.uuid').describe('Account ID'),
  disabled_reason: type('string | null').describe('Reason for disabling'),
  email_field: type("'mail' | 'userPrincipalName'").describe(
    'Graph API user field to use as email',
  ),
  error_message: type('string | null').describe('Last error message'),
  errored_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Last error timestamp'),
  id: type('string.uuid').describe('Directory ID'),
  inserted_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Creation timestamp'),
  is_disabled: type('boolean').describe('Whether directory is disabled'),
  name: type('string').describe('Directory name'),
  sync_all_groups: type('boolean').describe('Sync all groups'),
  synced_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Last sync timestamp'),
  tenant_id: type('string').describe('Microsoft Entra tenant ID'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Update timestamp'),
}).describe('Entra Directory')

export type EntraDirectory = typeof EntraDirectorySchema.infer

export const EntraDirectoryResponseSchema = type({ 'data?': EntraDirectorySchema }).describe(
  'Response schema for single Entra Directory',
)

export type EntraDirectoryResponse = typeof EntraDirectoryResponseSchema.infer

export const IruDeviceSchema = type({
  host_name: 'string | null',
  gatekeeper_trusted_developers: 'boolean | null',
  secure_boot_level: 'string | null',
  os_name: 'string | null',
  filevault_key_rotation_scheduled_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  firewall_enabled: 'boolean | null',
  model_name: 'string | null',
  firewall_logging_option: 'string | null',
  shared_ipad: 'boolean | null',
  local_hostname: 'string | null',
  activation_lock_allowed_while_supervised: 'boolean | null',
  updated_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  device_activation_lock_enabled: 'boolean | null',
  gatekeeper_version: 'string | null',
  bootstrap_token_escrowed: 'boolean | null',
  iru_id: 'string',
  synced_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  asset_tag: 'string | null',
  blueprint_name: 'string | null',
  inserted_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  data_roaming: 'boolean | null',
  is_removed: 'boolean | null',
  ssv_enabled: 'boolean | null',
  filevault_key_type: 'string | null',
  device_capacity_gb: type(
    type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  ).or('null'),
  tags: 'string[] | null',
  filevault_key_escrowed: 'boolean | null',
  apple_silicon: 'boolean | null',
  serial_number: 'string | null',
  cellular_technology: 'string | null',
  blueprint_id: 'string | null',
  user_manages_kext: 'boolean | null',
  hotspot: 'boolean | null',
  account_id: 'string.uuid',
  mdm_enabled: 'boolean | null',
  user_email: 'string | null',
  gatekeeper_opaque_version: 'string | null',
  external_boot_level: 'string | null',
  firewall_collected_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  software_update_requires_bootstrap_token: 'boolean | null',
  xprotect_version: 'string | null',
  agent_installed: 'boolean | null',
  mdm_manages_kext: 'boolean | null',
  display_os_version: 'string | null',
  filevault_regeneration_needed: 'boolean | null',
  is_missing: 'boolean | null',
  last_enrolled_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  gatekeeper_enabled: 'boolean | null',
  firewall_version: 'string | null',
  first_enrolled_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  firewall_logging: 'boolean | null',
  model_identifier: 'string | null',
  os_build: 'string | null',
  user_activation_lock_enabled: 'boolean | null',
  activation_lock_collected_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  lost_mode_status: 'string | null',
  startup_settings_collected_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  platform: 'string | null',
  filevault_enabled: 'boolean | null',
  user_is_archived: 'boolean | null',
  activation_lock_supported: 'boolean | null',
  supplemental_build_version: 'string | null',
  sip_enabled: 'boolean | null',
  firewall_allow_signed_applications: 'boolean | null',
  model: 'string | null',
  supplemental_os_version_extra: 'string | null',
  user_id: 'string | null',
  bootstrap_token_auth: 'boolean | null',
  firewall_block_all_incoming: 'boolean | null',
  last_check_in_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  firewall_stealth_mode: 'boolean | null',
  kext_requires_bootstrap_token: 'boolean | null',
  agent_version: 'string | null',
  activation_lock_bypass_code_failed: 'boolean | null',
  inventory_collected_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  any_signed_os: 'boolean | null',
  filevault_collected_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  gatekeeper_collected_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  firewall_unloading: 'boolean | null',
  os_version: 'string | null',
  malware_removal_tool_version: 'string | null',
  device_family: 'string | null',
  user_name: 'string | null',
  device_name: 'string | null',
  posture_provider_id: 'string.uuid',
}).describe('Device synced from Iru (formerly Kandji)')

export type IruDevice = typeof IruDeviceSchema.infer

export const PaginationMetadataSchema = type({
  count: type('number.integer').describe('Total number of matching records'),
  limit: type('number.integer').describe('Page size'),
  next_page: type('string | null').describe('Cursor to fetch the next page'),
  prev_page: type('string | null').describe('Cursor to fetch the previous page'),
}).describe('Pagination metadata for paginated responses.')

export type PaginationMetadata = typeof PaginationMetadataSchema.infer

export const IruDeviceListResponseSchema = type({
  'data?': type(IruDeviceSchema).array(),
  'metadata?': PaginationMetadataSchema,
})

export type IruDeviceListResponse = typeof IruDeviceListResponseSchema.infer

export const ActorSchema = type({
  allow_email_otp_sign_in: type('boolean').describe('Allow Email OTP Sign In'),
  created_by_directory_id: type('string.uuid | null').describe(
    'Directory ID that created this actor',
  ),
  disabled_by_directory_id: type('string.uuid | null').describe(
    'Directory ID that disabled this actor because its user is inactive at the identity provider. The directory re-enables the actor when the user is active again. Null when the actor is enabled or was disabled by an admin.',
  ),
  email: type('string | null').describe('Actor Email'),
  id: type('string.uuid').describe('Actor ID'),
  inserted_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the actor was created'),
  is_disabled: type('boolean').describe('Whether the actor is disabled'),
  last_seen_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'Latest time the Actor was active: a Client of theirs connected, they signed in to the admin portal, or one of their API or OAuth tokens was used. Null when none of these was recorded, and always null in a delete response.',
    ),
  name: type('string').describe('Actor Name'),
  type: type("'account_admin_user' | 'account_user' | 'api_client' | 'service_account'").describe(
    'Actor Type',
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the actor was last updated'),
}).describe('Actor')

export type Actor = typeof ActorSchema.infer

export const ActorResponseSchema = type({ 'data?': ActorSchema }).describe(
  'Response schema for single Actor',
)

export type ActorResponse = typeof ActorResponseSchema.infer

export const GoogleAuthProviderSchema = type({
  account_id: type('string.uuid').describe('Account ID'),
  client_session_lifetime_secs: type('number.integer | null').describe(
    'Client session lifetime in seconds. Null when the account default applies.',
  ),
  context: type("'clients_and_portal' | 'clients_only' | 'portal_only'").describe('Context'),
  id: type('string.uuid').describe('Provider ID'),
  inserted_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Creation timestamp'),
  is_default: type('boolean').describe('Whether provider is default'),
  is_disabled: type('boolean').describe('Whether provider is disabled'),
  issuer: type('string').describe('Issuer'),
  name: type('string').describe('Provider name'),
  portal_session_lifetime_secs: type('number.integer | null').describe(
    'Portal session lifetime in seconds. Null when the account default applies.',
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Update timestamp'),
  workspace_domains: type('string[]')
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe(
      'Verified Google Workspace domains allowed to sign in. Empty for personal-only providers and existing unrestricted providers.',
    ),
}).describe('Google Auth Provider')

export type GoogleAuthProvider = typeof GoogleAuthProviderSchema.infer

export const GoogleAuthProviderListResponseSchema = type({
  'data?': type(GoogleAuthProviderSchema).array().describe('Google Auth Provider details'),
  'metadata?': PaginationMetadataSchema,
}).describe('Response schema for multiple Google Auth Providers')

export type GoogleAuthProviderListResponse = typeof GoogleAuthProviderListResponseSchema.infer

export const GroupSchema = type({
  directory_id: type('string.uuid | null').describe('Directory ID this group belongs to'),
  email: type('string | null').describe('Group email address for synced groups'),
  entity_type: type("'group' | 'org_unit'").describe('Entity type'),
  id: type('string.uuid').describe('Group ID'),
  idp_id: type('string | null').describe('Identity provider ID for synced groups'),
  inserted_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Creation timestamp'),
  name: type('string').describe('Group Name'),
  synced_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Last sync timestamp for synced groups'),
  type: type("'managed' | 'static'").describe(
    '`managed` for the built-in Everyone Group, which includes every user and admin Actor implicitly, has no explicit memberships, and cannot be updated or deleted. `static` for every other Group.',
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Last update timestamp'),
}).describe('Group')

export type Group = typeof GroupSchema.infer

export const GroupResponseSchema = type({ 'data?': GroupSchema }).describe(
  'Response schema for single Group',
)

export type GroupResponse = typeof GroupResponseSchema.infer

export const GoogleDirectorySchema = type({
  account_id: type('string.uuid').describe('Account ID'),
  disabled_reason: type('string | null').describe('Reason for disabling'),
  domain: type('string').describe('Google Workspace domain'),
  error_message: type('string | null').describe('Last error message'),
  errored_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Last error timestamp'),
  group_sync_mode: type("'all' | 'filtered' | 'disabled'").describe('Group sync mode'),
  id: type('string.uuid').describe('Directory ID'),
  impersonation_email: type('string').describe('Impersonation email'),
  inserted_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Creation timestamp'),
  is_disabled: type('boolean').describe('Whether directory is disabled'),
  name: type('string').describe('Directory name'),
  orgunit_sync_enabled: type('boolean').describe('Whether org unit sync is enabled'),
  synced_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Last sync timestamp'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Update timestamp'),
}).describe('Google Directory')

export type GoogleDirectory = typeof GoogleDirectorySchema.infer

export const GoogleDirectoryResponseSchema = type({ 'data?': GoogleDirectorySchema }).describe(
  'Response schema for single Google Directory',
)

export type GoogleDirectoryResponse = typeof GoogleDirectoryResponseSchema.infer

export const MembershipPutRequestSchema = type({
  memberships: type(type({ 'actor_id?': type('string.uuid').describe('Actor ID') })).array(),
}).describe('PUT body for updating Memberships')

export type MembershipPutRequest = typeof MembershipPutRequestSchema.infer

export const Ipv6NoValueDeviceComparisonSchema = type({
  field: type("'firezone.ipv6'").describe(
    'ipv6 field; see PolicyPostureNode for platform applicability',
  ),
  op: "'exists' | 'does_not_exist'",
  'value?': type('null | null').describe('Omit value or use null for this operator'),
  '+': 'reject',
})

export type Ipv6NoValueDeviceComparison = typeof Ipv6NoValueDeviceComparisonSchema.infer

export const IruPostureProviderSchema = type({
  account_id: 'string.uuid',
  disabled_reason: 'string | null',
  error_message: 'string | null',
  errored_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  id: 'string.uuid',
  inserted_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  is_disabled: 'boolean',
  is_verified: 'boolean',
  name: 'string',
  region: "'us' | 'eu'",
  subdomain: 'string',
  synced_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  type: "'iru'",
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
}).describe('Iru (formerly Kandji) posture provider')

export type IruPostureProvider = typeof IruPostureProviderSchema.infer

export const Ipv4NoValueDeviceComparisonSchema = type({
  field: type("'firezone.ipv4'").describe(
    'ipv4 field; see PolicyPostureNode for platform applicability',
  ),
  op: "'exists' | 'does_not_exist'",
  'value?': type('null | null').describe('Omit value or use null for this operator'),
  '+': 'reject',
})

export type Ipv4NoValueDeviceComparison = typeof Ipv4NoValueDeviceComparisonSchema.infer

export const IpListProviderComparisonSchema = type({
  field: type(
    "'defender.last_external_ip_address' | 'defender.last_ip_address' | 'santa.last_preflight_ip' | 'sentinelone.external_ip' | 'sentinelone.last_ip_to_management'",
  ).describe('ip field; see PolicyPostureNode for platform applicability'),
  op: "'is_in_cidr' | 'is_not_in_cidr'",
  'rows?': type("'any' | 'all'").describe(
    'Match any or every provider row; applies to this leaf independently',
  ),
  value: type(
    type(
      type('string').narrow(
        (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
      ),
    ).array(),
  ).and(type('1 <= unknown[] <= 100')),
  '+': 'reject',
})

export type IpListProviderComparison = typeof IpListProviderComparisonSchema.infer

export const SentinelOneDeviceSchema = type({
  last_logged_in_user_name: 'string | null',
  sentinelone_id: 'string | null',
  user_actions_needed: 'string[] | null',
  operational_state: 'string | null',
  os_name: 'string | null',
  os_arch: 'string | null',
  remote_profiling_state: 'string | null',
  has_containerized_workload: 'boolean | null',
  firewall_enabled: 'boolean | null',
  proxy_console: 'boolean | null',
  model_name: 'string | null',
  infected: 'boolean | null',
  proxy_deep_visibility: 'boolean | null',
  console_migration_status: 'string | null',
  is_hyper_automate: 'boolean | null',
  network_quarantine_enabled: 'boolean | null',
  scan_finished_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  is_active: 'boolean | null',
  external_id: 'string | null',
  last_successful_scan_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  updated_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  os_username: 'string | null',
  active_protection: 'string[] | null',
  threat_reboot_required: 'boolean | null',
  synced_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  inserted_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  location_enabled: 'boolean | null',
  group_id: 'string | null',
  site_id: 'string | null',
  storage_name: 'string | null',
  machine_sid: 'string | null',
  remote_profiling_state_expires_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  group_name: 'string | null',
  allow_remote_shell: 'boolean | null',
  tags: type(type(type({})).array()).or('null'),
  protected_pods_count: 'number.integer | null',
  os_type: 'string | null',
  proxy_pac_file_usage: 'boolean | null',
  serial_number: 'string | null',
  ad_computer_member_of: 'string[] | null',
  locations: type(type(type({})).array()).or('null'),
  installer_type: 'string | null',
  last_active_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  is_ad_connector: 'boolean | null',
  ad_user_principal_name: 'string | null',
  core_count: 'number.integer | null',
  detection_state: 'string | null',
  active_threats: 'number.integer | null',
  is_decommissioned: 'boolean | null',
  account_id: 'string.uuid',
  cpu_count: 'number.integer | null',
  group_ip: 'string | null',
  protected_tasks_count: 'number.integer | null',
  storage_type: 'string | null',
  account_name: 'string | null',
  ranger_status: 'string | null',
  scan_status: 'string | null',
  total_memory: 'number.integer | null',
  encrypted_applications: 'boolean | null',
  ad_last_user_distinguished_name: 'string | null',
  missing_permissions: 'string[] | null',
  is_uninstalled: 'boolean | null',
  computer_name: 'string | null',
  scan_aborted_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  in_remote_shell_session: 'boolean | null',
  first_full_mode_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  ad_last_user_member_of: 'string[] | null',
  ad_mail: 'string | null',
  external_ip: 'string | null',
  is_pending_uninstall: 'boolean | null',
  sentinelone_account_id: 'string | null',
  last_ip_to_management: 'string | null',
  proxy_method: 'string | null',
  network_status: 'string | null',
  os_revision: 'string | null',
  agent_version: 'string | null',
  registered_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  is_up_to_date: 'boolean | null',
  site_name: 'string | null',
  apps_vulnerability_status: 'string | null',
  domain: 'string | null',
  ad_computer_distinguished_name: 'string | null',
  os_start_time: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  mitigation_mode_suspicious: 'string | null',
  machine_type: 'string | null',
  uuid: 'string',
  ranger_version: 'string | null',
  mitigation_mode: 'string | null',
  operational_state_expires_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  network_interfaces: type(type(type({})).array()).or('null'),
  full_disk_scan_updated_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  cloud_providers: 'unknown | null',
  posture_provider_id: 'string.uuid',
  scan_started_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  protected_containers_count: 'number.integer | null',
  cpu_id: 'string | null',
  location_type: 'string | null',
}).describe('Endpoint agent synced from SentinelOne')

export type SentinelOneDevice = typeof SentinelOneDeviceSchema.infer

export const SentinelOneDeviceResponseSchema = type({ 'data?': SentinelOneDeviceSchema })

export type SentinelOneDeviceResponse = typeof SentinelOneDeviceResponseSchema.infer

export const BooleanNoValueProviderComparisonSchema = type({
  field: type
    .enumerated(
      'defender.enrolled',
      'defender.entra_joined',
      'defender.is_excluded',
      'defender.is_potential_duplication',
      'defender.os_up_to_date',
      'intune.attestation_bit_locker_enabled',
      'intune.attestation_boot_debugging',
      'intune.attestation_code_integrity',
      'intune.attestation_data_execution_policy_enabled',
      'intune.attestation_early_launch_anti_malware_driver_protection',
      'intune.attestation_operating_system_kernel_debugging',
      'intune.attestation_safe_mode',
      'intune.attestation_secure_boot',
      'intune.attestation_supported',
      'intune.attestation_test_signing',
      'intune.attestation_virtual_secure_mode',
      'intune.attestation_windows_pe',
      'intune.config_manager_compliance_policy',
      'intune.config_manager_device_configuration',
      'intune.config_manager_inventory',
      'intune.config_manager_modern_apps',
      'intune.config_manager_resource_access',
      'intune.config_manager_windows_update_for_business',
      'intune.eas_activated',
      'intune.enrolled',
      'intune.entra_registered',
      'intune.is_encrypted',
      'intune.is_supervised',
      'intune.jail_broken',
      'intune.os_up_to_date',
      'intune.require_user_enrollment_approval',
      'iru.activation_lock_allowed_while_supervised',
      'iru.activation_lock_bypass_code_failed',
      'iru.activation_lock_supported',
      'iru.agent_installed',
      'iru.any_signed_os',
      'iru.apple_silicon',
      'iru.bootstrap_token_auth',
      'iru.bootstrap_token_escrowed',
      'iru.data_roaming',
      'iru.device_activation_lock_enabled',
      'iru.enrolled',
      'iru.filevault_enabled',
      'iru.filevault_key_escrowed',
      'iru.filevault_regeneration_needed',
      'iru.firewall_allow_signed_applications',
      'iru.firewall_block_all_incoming',
      'iru.firewall_enabled',
      'iru.firewall_logging',
      'iru.firewall_stealth_mode',
      'iru.firewall_unloading',
      'iru.gatekeeper_enabled',
      'iru.gatekeeper_trusted_developers',
      'iru.hotspot',
      'iru.is_missing',
      'iru.is_removed',
      'iru.kext_requires_bootstrap_token',
      'iru.mdm_enabled',
      'iru.mdm_manages_kext',
      'iru.os_up_to_date',
      'iru.shared_ipad',
      'iru.sip_enabled',
      'iru.software_update_requires_bootstrap_token',
      'iru.ssv_enabled',
      'iru.user_activation_lock_enabled',
      'iru.user_is_archived',
      'iru.user_manages_kext',
      'santa.enrolled',
      'santa.os_up_to_date',
      'sentinelone.allow_remote_shell',
      'sentinelone.encrypted_applications',
      'sentinelone.enrolled',
      'sentinelone.firewall_enabled',
      'sentinelone.has_containerized_workload',
      'sentinelone.in_remote_shell_session',
      'sentinelone.infected',
      'sentinelone.is_active',
      'sentinelone.is_ad_connector',
      'sentinelone.is_decommissioned',
      'sentinelone.is_hyper_automate',
      'sentinelone.is_pending_uninstall',
      'sentinelone.is_uninstalled',
      'sentinelone.is_up_to_date',
      'sentinelone.location_enabled',
      'sentinelone.network_quarantine_enabled',
      'sentinelone.os_up_to_date',
      'sentinelone.proxy_console',
      'sentinelone.proxy_deep_visibility',
      'sentinelone.proxy_pac_file_usage',
      'sentinelone.threat_reboot_required',
      'sophos.cloned',
      'sophos.enrolled',
      'sophos.isolation_admin_isolated',
      'sophos.isolation_self_isolated',
      'sophos.online',
      'sophos.os_is_server',
      'sophos.os_up_to_date',
      'sophos.tamper_protection_enabled',
      'sophos.tamper_protection_supported',
    )
    .describe('boolean field; see PolicyPostureNode for platform applicability'),
  op: "'exists' | 'does_not_exist'",
  'rows?': type("'any' | 'all'").describe(
    'Match any or every provider row; applies to this leaf independently',
  ),
  'value?': type('null | null').describe('Omit value or use null for this operator'),
  '+': 'reject',
})

export type BooleanNoValueProviderComparison = typeof BooleanNoValueProviderComparisonSchema.infer

export const DeviceMembershipAllDevicesSchema = type({
  device: type({
    field: "'account_id'",
    op: "'eq'",
    value: type({ subject: "'account_id'", '+': 'reject' }),
    '+': 'reject',
  }),
  '+': 'reject',
}).describe('Every Client in the Account')

export type DeviceMembershipAllDevices = typeof DeviceMembershipAllDevicesSchema.infer

export const IntuneDeviceSchema = type({
  device_registration_state: 'string | null',
  attestation_operating_system_rev_list_info: 'string | null',
  entra_registered: 'boolean | null',
  attestation_boot_app_security_version: 'string | null',
  operating_system: 'string | null',
  is_supervised: 'boolean | null',
  notes: 'string | null',
  free_storage_space_bytes: 'number.integer | null',
  attestation_issued_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  config_manager_compliance_policy: 'boolean | null',
  user_display_name: 'string | null',
  config_manager_device_configuration: 'boolean | null',
  config_manager_inventory: 'boolean | null',
  updated_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  enrolled_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  total_storage_space_bytes: 'number.integer | null',
  attestation_operating_system_kernel_debugging: 'boolean | null',
  attestation_data_execution_policy_enabled: 'boolean | null',
  ethernet_mac_address: 'string | null',
  synced_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  inserted_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  attestation_health_status_mismatch_info: 'string | null',
  intune_id: 'string',
  management_certificate_expires_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  compliance_state: 'string | null',
  require_user_enrollment_approval: 'boolean | null',
  attestation_code_integrity_check_version: 'string | null',
  attestation_pcr0: 'string | null',
  attestation_boot_revision_list_info: 'string | null',
  attestation_reset_count: 'number.integer | null',
  attestation_safe_mode: 'boolean | null',
  managed_device_owner_type: 'string | null',
  serial_number: 'string | null',
  attestation_secure_boot: 'boolean | null',
  device_category_display_name: 'string | null',
  attestation_code_integrity_policy: 'string | null',
  attestation_virtual_secure_mode: 'boolean | null',
  last_sync_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  is_encrypted: 'boolean | null',
  eas_activated: 'boolean | null',
  manufacturer: 'string | null',
  eas_activated_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  account_id: 'string.uuid',
  attestation_early_launch_anti_malware_driver_protection: 'boolean | null',
  management_agent: 'string | null',
  attestation_tpm_version: 'string | null',
  management_state: 'string | null',
  wifi_mac_address: 'string | null',
  attestation_code_integrity: 'boolean | null',
  user_principal_name: 'string | null',
  entra_device_id: 'string | null',
  android_security_patch_level: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).or('null'),
  attestation_pcr_hash_algorithm: 'string | null',
  device_enrollment_type: 'string | null',
  subscriber_carrier: 'string | null',
  enrollment_profile_name: 'string | null',
  model: 'string | null',
  attestation_boot_manager_version: 'string | null',
  partner_reported_threat_state: 'string | null',
  config_manager_modern_apps: 'boolean | null',
  user_id: 'string | null',
  jail_broken: 'boolean | null',
  eas_device_id: 'string | null',
  exchange_last_successful_sync_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  attestation_bit_locker_enabled: 'boolean | null',
  attestation_content_version: 'string | null',
  exchange_access_state: 'string | null',
  managed_device_name: 'string | null',
  udid: 'string | null',
  attestation_secure_boot_config_policy_fingerprint: 'string | null',
  attestation_identity_key: 'string | null',
  attestation_boot_manager_security_version: 'string | null',
  compliance_grace_period_expiration_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  exchange_access_state_reason: 'string | null',
  attestation_windows_pe: 'boolean | null',
  attestation_status: 'string | null',
  iccid: 'string | null',
  meid: 'string | null',
  attestation_supported: 'boolean | null',
  attestation_test_signing: 'boolean | null',
  attestation_boot_debugging: 'boolean | null',
  phone_number: 'string | null',
  attestation_restart_count: 'number.integer | null',
  imei: 'string | null',
  os_version: 'string | null',
  physical_memory_bytes: 'number.integer | null',
  config_manager_windows_update_for_business: 'boolean | null',
  email_address: 'string | null',
  device_name: 'string | null',
  posture_provider_id: 'string.uuid',
  config_manager_resource_access: 'boolean | null',
}).describe('Device synced from Microsoft Intune')

export type IntuneDevice = typeof IntuneDeviceSchema.infer

export const IntuneDeviceListResponseSchema = type({
  'data?': type(IntuneDeviceSchema).array(),
  'metadata?': PaginationMetadataSchema,
})

export type IntuneDeviceListResponse = typeof IntuneDeviceListResponseSchema.infer

export const DeviceMembershipActorGroupSchema = type({
  actor_group: type({
    field: "'id'",
    op: "'eq'",
    value: type('string.uuid').describe('Group ID'),
    '+': 'reject',
  }),
  '+': 'reject',
}).describe('The Clients of every Actor in one Group')

export type DeviceMembershipActorGroup = typeof DeviceMembershipActorGroupSchema.infer

export const PolicyConditionSchema = type({
  operator: type(
    "'is_in' | 'is_not_in' | 'is_in_cidr' | 'is_not_in_cidr' | 'is_in_day_of_week_time_ranges' | 'is'",
  ).describe('How the values are compared against the property'),
  property: type(
    "'remote_ip_location_region' | 'remote_ip' | 'auth_provider_id' | 'current_utc_datetime' | 'client_verified'",
  ).describe('The attribute of the connection being matched against'),
  values: type('string[]').describe('The values to compare against, interpreted per the property'),
}).describe(
  'A condition that must be satisfied for the Policy to grant access.\n\nAll conditions on a Policy must evaluate to true for access to be\ngranted. A condition is made up of a `property`, an `operator`, and a\nlist of `values`. The valid operators and the meaning of `values`\ndepend on the `property`:\n\n* `remote_ip_location_region` with `is_in` / `is_not_in`: `values` are\n  ISO 3166-1 alpha-2 country codes, e.g. `["US", "CA"]`.\n* `remote_ip` with `is_in_cidr` / `is_not_in_cidr`: `values` are CIDR\n  ranges (IPv4 or IPv6), e.g. `["10.0.0.0/8", "2607:f8b0::/32"]`.\n* `auth_provider_id` with `is_in` / `is_not_in`: `values` are\n  authentication provider IDs (UUIDs).\n* `current_utc_datetime` with `is_in_day_of_week_time_ranges`: each\n  value is a `DAY/TIME_RANGES/TIMEZONE` string where `DAY` is one of\n  `M T W R F S U` (Monday through Sunday), `TIME_RANGES` is a\n  comma-separated list of `HH:MM-HH:MM` ranges, and `TIMEZONE` is an\n  IANA timezone name, e.g. `"M/09:00-17:00/America/New_York"`.\n* `client_verified` with `is`: `values` must be `["true"]`.\n',
)

export type PolicyCondition = typeof PolicyConditionSchema.infer

export const PolicyPostureLeafSchema = type(
  type(
    type(
      type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(
                          type(
                            type(
                              type(
                                type(
                                  type(
                                    type(
                                      type(
                                        type(
                                          type(
                                            type(
                                              type(
                                                type(
                                                  type(
                                                    type(
                                                      type(
                                                        type(
                                                          type(
                                                            type(
                                                              type(
                                                                type(
                                                                  type(
                                                                    type(
                                                                      type(
                                                                        type(
                                                                          type({
                                                                            field: type
                                                                              .enumerated(
                                                                                'defender.enrolled',
                                                                                'defender.entra_joined',
                                                                                'defender.is_excluded',
                                                                                'defender.is_potential_duplication',
                                                                                'defender.os_up_to_date',
                                                                                'intune.attestation_bit_locker_enabled',
                                                                                'intune.attestation_boot_debugging',
                                                                                'intune.attestation_code_integrity',
                                                                                'intune.attestation_data_execution_policy_enabled',
                                                                                'intune.attestation_early_launch_anti_malware_driver_protection',
                                                                                'intune.attestation_operating_system_kernel_debugging',
                                                                                'intune.attestation_safe_mode',
                                                                                'intune.attestation_secure_boot',
                                                                                'intune.attestation_supported',
                                                                                'intune.attestation_test_signing',
                                                                                'intune.attestation_virtual_secure_mode',
                                                                                'intune.attestation_windows_pe',
                                                                                'intune.config_manager_compliance_policy',
                                                                                'intune.config_manager_device_configuration',
                                                                                'intune.config_manager_inventory',
                                                                                'intune.config_manager_modern_apps',
                                                                                'intune.config_manager_resource_access',
                                                                                'intune.config_manager_windows_update_for_business',
                                                                                'intune.eas_activated',
                                                                                'intune.enrolled',
                                                                                'intune.entra_registered',
                                                                                'intune.is_encrypted',
                                                                                'intune.is_supervised',
                                                                                'intune.jail_broken',
                                                                                'intune.os_up_to_date',
                                                                                'intune.require_user_enrollment_approval',
                                                                                'iru.activation_lock_allowed_while_supervised',
                                                                                'iru.activation_lock_bypass_code_failed',
                                                                                'iru.activation_lock_supported',
                                                                                'iru.agent_installed',
                                                                                'iru.any_signed_os',
                                                                                'iru.apple_silicon',
                                                                                'iru.bootstrap_token_auth',
                                                                                'iru.bootstrap_token_escrowed',
                                                                                'iru.data_roaming',
                                                                                'iru.device_activation_lock_enabled',
                                                                                'iru.enrolled',
                                                                                'iru.filevault_enabled',
                                                                                'iru.filevault_key_escrowed',
                                                                                'iru.filevault_regeneration_needed',
                                                                                'iru.firewall_allow_signed_applications',
                                                                                'iru.firewall_block_all_incoming',
                                                                                'iru.firewall_enabled',
                                                                                'iru.firewall_logging',
                                                                                'iru.firewall_stealth_mode',
                                                                                'iru.firewall_unloading',
                                                                                'iru.gatekeeper_enabled',
                                                                                'iru.gatekeeper_trusted_developers',
                                                                                'iru.hotspot',
                                                                                'iru.is_missing',
                                                                                'iru.is_removed',
                                                                                'iru.kext_requires_bootstrap_token',
                                                                                'iru.mdm_enabled',
                                                                                'iru.mdm_manages_kext',
                                                                                'iru.os_up_to_date',
                                                                                'iru.shared_ipad',
                                                                                'iru.sip_enabled',
                                                                                'iru.software_update_requires_bootstrap_token',
                                                                                'iru.ssv_enabled',
                                                                                'iru.user_activation_lock_enabled',
                                                                                'iru.user_is_archived',
                                                                                'iru.user_manages_kext',
                                                                                'santa.enrolled',
                                                                                'santa.os_up_to_date',
                                                                                'sentinelone.allow_remote_shell',
                                                                                'sentinelone.encrypted_applications',
                                                                                'sentinelone.enrolled',
                                                                                'sentinelone.firewall_enabled',
                                                                                'sentinelone.has_containerized_workload',
                                                                                'sentinelone.in_remote_shell_session',
                                                                                'sentinelone.infected',
                                                                                'sentinelone.is_active',
                                                                                'sentinelone.is_ad_connector',
                                                                                'sentinelone.is_decommissioned',
                                                                                'sentinelone.is_hyper_automate',
                                                                                'sentinelone.is_pending_uninstall',
                                                                                'sentinelone.is_uninstalled',
                                                                                'sentinelone.is_up_to_date',
                                                                                'sentinelone.location_enabled',
                                                                                'sentinelone.network_quarantine_enabled',
                                                                                'sentinelone.os_up_to_date',
                                                                                'sentinelone.proxy_console',
                                                                                'sentinelone.proxy_deep_visibility',
                                                                                'sentinelone.proxy_pac_file_usage',
                                                                                'sentinelone.threat_reboot_required',
                                                                                'sophos.cloned',
                                                                                'sophos.enrolled',
                                                                                'sophos.isolation_admin_isolated',
                                                                                'sophos.isolation_self_isolated',
                                                                                'sophos.online',
                                                                                'sophos.os_is_server',
                                                                                'sophos.os_up_to_date',
                                                                                'sophos.tamper_protection_enabled',
                                                                                'sophos.tamper_protection_supported',
                                                                              )
                                                                              .describe(
                                                                                'boolean field; see PolicyPostureNode for platform applicability',
                                                                              ),
                                                                            op: "'exists' | 'does_not_exist'",
                                                                            'rows?': type(
                                                                              "'any' | 'all'",
                                                                            ).describe(
                                                                              'Match any or every provider row; applies to this leaf independently',
                                                                            ),
                                                                            'value?': type(
                                                                              'null | null',
                                                                            ).describe(
                                                                              'Omit value or use null for this operator',
                                                                            ),
                                                                            '+': 'reject',
                                                                          }),
                                                                        ).or(
                                                                          type({
                                                                            field: type
                                                                              .enumerated(
                                                                                'defender.enrolled',
                                                                                'defender.entra_joined',
                                                                                'defender.is_excluded',
                                                                                'defender.is_potential_duplication',
                                                                                'defender.os_up_to_date',
                                                                                'intune.attestation_bit_locker_enabled',
                                                                                'intune.attestation_boot_debugging',
                                                                                'intune.attestation_code_integrity',
                                                                                'intune.attestation_data_execution_policy_enabled',
                                                                                'intune.attestation_early_launch_anti_malware_driver_protection',
                                                                                'intune.attestation_operating_system_kernel_debugging',
                                                                                'intune.attestation_safe_mode',
                                                                                'intune.attestation_secure_boot',
                                                                                'intune.attestation_supported',
                                                                                'intune.attestation_test_signing',
                                                                                'intune.attestation_virtual_secure_mode',
                                                                                'intune.attestation_windows_pe',
                                                                                'intune.config_manager_compliance_policy',
                                                                                'intune.config_manager_device_configuration',
                                                                                'intune.config_manager_inventory',
                                                                                'intune.config_manager_modern_apps',
                                                                                'intune.config_manager_resource_access',
                                                                                'intune.config_manager_windows_update_for_business',
                                                                                'intune.eas_activated',
                                                                                'intune.enrolled',
                                                                                'intune.entra_registered',
                                                                                'intune.is_encrypted',
                                                                                'intune.is_supervised',
                                                                                'intune.jail_broken',
                                                                                'intune.os_up_to_date',
                                                                                'intune.require_user_enrollment_approval',
                                                                                'iru.activation_lock_allowed_while_supervised',
                                                                                'iru.activation_lock_bypass_code_failed',
                                                                                'iru.activation_lock_supported',
                                                                                'iru.agent_installed',
                                                                                'iru.any_signed_os',
                                                                                'iru.apple_silicon',
                                                                                'iru.bootstrap_token_auth',
                                                                                'iru.bootstrap_token_escrowed',
                                                                                'iru.data_roaming',
                                                                                'iru.device_activation_lock_enabled',
                                                                                'iru.enrolled',
                                                                                'iru.filevault_enabled',
                                                                                'iru.filevault_key_escrowed',
                                                                                'iru.filevault_regeneration_needed',
                                                                                'iru.firewall_allow_signed_applications',
                                                                                'iru.firewall_block_all_incoming',
                                                                                'iru.firewall_enabled',
                                                                                'iru.firewall_logging',
                                                                                'iru.firewall_stealth_mode',
                                                                                'iru.firewall_unloading',
                                                                                'iru.gatekeeper_enabled',
                                                                                'iru.gatekeeper_trusted_developers',
                                                                                'iru.hotspot',
                                                                                'iru.is_missing',
                                                                                'iru.is_removed',
                                                                                'iru.kext_requires_bootstrap_token',
                                                                                'iru.mdm_enabled',
                                                                                'iru.mdm_manages_kext',
                                                                                'iru.os_up_to_date',
                                                                                'iru.shared_ipad',
                                                                                'iru.sip_enabled',
                                                                                'iru.software_update_requires_bootstrap_token',
                                                                                'iru.ssv_enabled',
                                                                                'iru.user_activation_lock_enabled',
                                                                                'iru.user_is_archived',
                                                                                'iru.user_manages_kext',
                                                                                'santa.enrolled',
                                                                                'santa.os_up_to_date',
                                                                                'sentinelone.allow_remote_shell',
                                                                                'sentinelone.encrypted_applications',
                                                                                'sentinelone.enrolled',
                                                                                'sentinelone.firewall_enabled',
                                                                                'sentinelone.has_containerized_workload',
                                                                                'sentinelone.in_remote_shell_session',
                                                                                'sentinelone.infected',
                                                                                'sentinelone.is_active',
                                                                                'sentinelone.is_ad_connector',
                                                                                'sentinelone.is_decommissioned',
                                                                                'sentinelone.is_hyper_automate',
                                                                                'sentinelone.is_pending_uninstall',
                                                                                'sentinelone.is_uninstalled',
                                                                                'sentinelone.is_up_to_date',
                                                                                'sentinelone.location_enabled',
                                                                                'sentinelone.network_quarantine_enabled',
                                                                                'sentinelone.os_up_to_date',
                                                                                'sentinelone.proxy_console',
                                                                                'sentinelone.proxy_deep_visibility',
                                                                                'sentinelone.proxy_pac_file_usage',
                                                                                'sentinelone.threat_reboot_required',
                                                                                'sophos.cloned',
                                                                                'sophos.enrolled',
                                                                                'sophos.isolation_admin_isolated',
                                                                                'sophos.isolation_self_isolated',
                                                                                'sophos.online',
                                                                                'sophos.os_is_server',
                                                                                'sophos.os_up_to_date',
                                                                                'sophos.tamper_protection_enabled',
                                                                                'sophos.tamper_protection_supported',
                                                                              )
                                                                              .describe(
                                                                                'boolean field; see PolicyPostureNode for platform applicability',
                                                                              ),
                                                                            op: "'is'",
                                                                            'rows?': type(
                                                                              "'any' | 'all'",
                                                                            ).describe(
                                                                              'Match any or every provider row; applies to this leaf independently',
                                                                            ),
                                                                            value: 'boolean',
                                                                            '+': 'reject',
                                                                          }),
                                                                        ),
                                                                      ).or(
                                                                        type({
                                                                          field: type
                                                                            .enumerated(
                                                                              'defender.first_seen_at',
                                                                              'defender.last_seen_at',
                                                                              'intune.android_security_patch_level',
                                                                              'intune.attestation_issued_at',
                                                                              'intune.compliance_grace_period_expiration_at',
                                                                              'intune.eas_activated_at',
                                                                              'intune.enrolled_at',
                                                                              'intune.exchange_last_successful_sync_at',
                                                                              'intune.last_sync_at',
                                                                              'intune.management_certificate_expires_at',
                                                                              'iru.activation_lock_collected_at',
                                                                              'iru.filevault_collected_at',
                                                                              'iru.filevault_key_rotation_scheduled_at',
                                                                              'iru.firewall_collected_at',
                                                                              'iru.first_enrolled_at',
                                                                              'iru.gatekeeper_collected_at',
                                                                              'iru.inventory_collected_at',
                                                                              'iru.last_check_in_at',
                                                                              'iru.last_enrolled_at',
                                                                              'iru.startup_settings_collected_at',
                                                                              'santa.first_seen_at',
                                                                              'santa.last_preflight_at',
                                                                              'santa.last_sync_at',
                                                                              'santa.rule_sync_at',
                                                                              'santa.temporary_admin_mode_ends_at',
                                                                              'santa.temporary_monitor_mode_ends_at',
                                                                              'sentinelone.first_full_mode_at',
                                                                              'sentinelone.full_disk_scan_updated_at',
                                                                              'sentinelone.last_active_at',
                                                                              'sentinelone.last_successful_scan_at',
                                                                              'sentinelone.operational_state_expires_at',
                                                                              'sentinelone.os_start_time',
                                                                              'sentinelone.registered_at',
                                                                              'sentinelone.remote_profiling_state_expires_at',
                                                                              'sentinelone.scan_aborted_at',
                                                                              'sentinelone.scan_finished_at',
                                                                              'sentinelone.scan_started_at',
                                                                              'sophos.last_agent_update_at',
                                                                              'sophos.last_os_update_at',
                                                                              'sophos.last_seen_at',
                                                                            )
                                                                            .describe(
                                                                              'datetime field; see PolicyPostureNode for platform applicability',
                                                                            ),
                                                                          op: "'within_last' | 'not_within_last'",
                                                                          'rows?': type(
                                                                            "'any' | 'all'",
                                                                          ).describe(
                                                                            'Match any or every provider row; applies to this leaf independently',
                                                                          ),
                                                                          value: type('string')
                                                                            .narrow(
                                                                              (data, ctx) =>
                                                                                [...data].length <=
                                                                                  1024 ||
                                                                                ctx.mustBe(
                                                                                  'at most 1024 characters',
                                                                                ),
                                                                            )
                                                                            .describe(
                                                                              'Positive ISO 8601 duration, such as PT24H or P30D',
                                                                            ),
                                                                          '+': 'reject',
                                                                        }),
                                                                      ),
                                                                    ).or(
                                                                      type({
                                                                        field: type
                                                                          .enumerated(
                                                                            'defender.first_seen_at',
                                                                            'defender.last_seen_at',
                                                                            'intune.android_security_patch_level',
                                                                            'intune.attestation_issued_at',
                                                                            'intune.compliance_grace_period_expiration_at',
                                                                            'intune.eas_activated_at',
                                                                            'intune.enrolled_at',
                                                                            'intune.exchange_last_successful_sync_at',
                                                                            'intune.last_sync_at',
                                                                            'intune.management_certificate_expires_at',
                                                                            'iru.activation_lock_collected_at',
                                                                            'iru.filevault_collected_at',
                                                                            'iru.filevault_key_rotation_scheduled_at',
                                                                            'iru.firewall_collected_at',
                                                                            'iru.first_enrolled_at',
                                                                            'iru.gatekeeper_collected_at',
                                                                            'iru.inventory_collected_at',
                                                                            'iru.last_check_in_at',
                                                                            'iru.last_enrolled_at',
                                                                            'iru.startup_settings_collected_at',
                                                                            'santa.first_seen_at',
                                                                            'santa.last_preflight_at',
                                                                            'santa.last_sync_at',
                                                                            'santa.rule_sync_at',
                                                                            'santa.temporary_admin_mode_ends_at',
                                                                            'santa.temporary_monitor_mode_ends_at',
                                                                            'sentinelone.first_full_mode_at',
                                                                            'sentinelone.full_disk_scan_updated_at',
                                                                            'sentinelone.last_active_at',
                                                                            'sentinelone.last_successful_scan_at',
                                                                            'sentinelone.operational_state_expires_at',
                                                                            'sentinelone.os_start_time',
                                                                            'sentinelone.registered_at',
                                                                            'sentinelone.remote_profiling_state_expires_at',
                                                                            'sentinelone.scan_aborted_at',
                                                                            'sentinelone.scan_finished_at',
                                                                            'sentinelone.scan_started_at',
                                                                            'sophos.last_agent_update_at',
                                                                            'sophos.last_os_update_at',
                                                                            'sophos.last_seen_at',
                                                                          )
                                                                          .describe(
                                                                            'datetime field; see PolicyPostureNode for platform applicability',
                                                                          ),
                                                                        op: "'exists' | 'does_not_exist'",
                                                                        'rows?': type(
                                                                          "'any' | 'all'",
                                                                        ).describe(
                                                                          'Match any or every provider row; applies to this leaf independently',
                                                                        ),
                                                                        'value?': type(
                                                                          'null | null',
                                                                        ).describe(
                                                                          'Omit value or use null for this operator',
                                                                        ),
                                                                        '+': 'reject',
                                                                      }),
                                                                    ),
                                                                  ).or(
                                                                    type({
                                                                      field: type
                                                                        .enumerated(
                                                                          'defender.first_seen_at',
                                                                          'defender.last_seen_at',
                                                                          'intune.android_security_patch_level',
                                                                          'intune.attestation_issued_at',
                                                                          'intune.compliance_grace_period_expiration_at',
                                                                          'intune.eas_activated_at',
                                                                          'intune.enrolled_at',
                                                                          'intune.exchange_last_successful_sync_at',
                                                                          'intune.last_sync_at',
                                                                          'intune.management_certificate_expires_at',
                                                                          'iru.activation_lock_collected_at',
                                                                          'iru.filevault_collected_at',
                                                                          'iru.filevault_key_rotation_scheduled_at',
                                                                          'iru.firewall_collected_at',
                                                                          'iru.first_enrolled_at',
                                                                          'iru.gatekeeper_collected_at',
                                                                          'iru.inventory_collected_at',
                                                                          'iru.last_check_in_at',
                                                                          'iru.last_enrolled_at',
                                                                          'iru.startup_settings_collected_at',
                                                                          'santa.first_seen_at',
                                                                          'santa.last_preflight_at',
                                                                          'santa.last_sync_at',
                                                                          'santa.rule_sync_at',
                                                                          'santa.temporary_admin_mode_ends_at',
                                                                          'santa.temporary_monitor_mode_ends_at',
                                                                          'sentinelone.first_full_mode_at',
                                                                          'sentinelone.full_disk_scan_updated_at',
                                                                          'sentinelone.last_active_at',
                                                                          'sentinelone.last_successful_scan_at',
                                                                          'sentinelone.operational_state_expires_at',
                                                                          'sentinelone.os_start_time',
                                                                          'sentinelone.registered_at',
                                                                          'sentinelone.remote_profiling_state_expires_at',
                                                                          'sentinelone.scan_aborted_at',
                                                                          'sentinelone.scan_finished_at',
                                                                          'sentinelone.scan_started_at',
                                                                          'sophos.last_agent_update_at',
                                                                          'sophos.last_os_update_at',
                                                                          'sophos.last_seen_at',
                                                                        )
                                                                        .describe(
                                                                          'datetime field; see PolicyPostureNode for platform applicability',
                                                                        ),
                                                                      op: "'before' | 'after'",
                                                                      'rows?': type(
                                                                        "'any' | 'all'",
                                                                      ).describe(
                                                                        'Match any or every provider row; applies to this leaf independently',
                                                                      ),
                                                                      value: type(
                                                                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                                                      ).narrow(
                                                                        (data, ctx) =>
                                                                          [...data].length <=
                                                                            1024 ||
                                                                          ctx.mustBe(
                                                                            'at most 1024 characters',
                                                                          ),
                                                                      ),
                                                                      '+': 'reject',
                                                                    }),
                                                                  ),
                                                                ).or(
                                                                  type({
                                                                    field: type(
                                                                      "'firezone.last_attested_at'",
                                                                    ).describe(
                                                                      'datetime field; see PolicyPostureNode for platform applicability',
                                                                    ),
                                                                    op: "'within_last' | 'not_within_last'",
                                                                    value: type('string')
                                                                      .narrow(
                                                                        (data, ctx) =>
                                                                          [...data].length <=
                                                                            1024 ||
                                                                          ctx.mustBe(
                                                                            'at most 1024 characters',
                                                                          ),
                                                                      )
                                                                      .describe(
                                                                        'Positive ISO 8601 duration, such as PT24H or P30D',
                                                                      ),
                                                                    '+': 'reject',
                                                                  }),
                                                                ),
                                                              ).or(
                                                                type({
                                                                  field: type(
                                                                    "'firezone.last_attested_at'",
                                                                  ).describe(
                                                                    'datetime field; see PolicyPostureNode for platform applicability',
                                                                  ),
                                                                  op: "'exists' | 'does_not_exist'",
                                                                  'value?': type(
                                                                    'null | null',
                                                                  ).describe(
                                                                    'Omit value or use null for this operator',
                                                                  ),
                                                                  '+': 'reject',
                                                                }),
                                                              ),
                                                            ).or(
                                                              type({
                                                                field: type(
                                                                  "'firezone.last_attested_at'",
                                                                ).describe(
                                                                  'datetime field; see PolicyPostureNode for platform applicability',
                                                                ),
                                                                op: "'before' | 'after'",
                                                                value: type(
                                                                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                                                ).narrow(
                                                                  (data, ctx) =>
                                                                    [...data].length <= 1024 ||
                                                                    ctx.mustBe(
                                                                      'at most 1024 characters',
                                                                    ),
                                                                ),
                                                                '+': 'reject',
                                                              }),
                                                            ),
                                                          ).or(
                                                            type({
                                                              field: type
                                                                .enumerated(
                                                                  'defender.device_value',
                                                                  'defender.exclusion_reason',
                                                                  'defender.exposure_level',
                                                                  'defender.health_status',
                                                                  'defender.managed_by',
                                                                  'defender.managed_by_status',
                                                                  'defender.onboarding_status',
                                                                  'defender.os_architecture',
                                                                  'defender.os_platform',
                                                                  'defender.risk_score',
                                                                  'intune.attestation_status',
                                                                  'intune.compliance_state',
                                                                  'intune.device_enrollment_type',
                                                                  'intune.device_registration_state',
                                                                  'intune.exchange_access_state',
                                                                  'intune.exchange_access_state_reason',
                                                                  'intune.managed_device_owner_type',
                                                                  'intune.management_agent',
                                                                  'intune.management_state',
                                                                  'intune.partner_reported_threat_state',
                                                                  'iru.cellular_technology',
                                                                  'iru.device_family',
                                                                  'iru.external_boot_level',
                                                                  'iru.filevault_key_type',
                                                                  'iru.firewall_logging_option',
                                                                  'iru.lost_mode_status',
                                                                  'iru.platform',
                                                                  'iru.secure_boot_level',
                                                                  'santa.configured_client_mode',
                                                                  'santa.last_seen_client_mode',
                                                                  'santa.os_type',
                                                                  'sentinelone.apps_vulnerability_status',
                                                                  'sentinelone.console_migration_status',
                                                                  'sentinelone.detection_state',
                                                                  'sentinelone.installer_type',
                                                                  'sentinelone.location_type',
                                                                  'sentinelone.machine_type',
                                                                  'sentinelone.mitigation_mode',
                                                                  'sentinelone.mitigation_mode_suspicious',
                                                                  'sentinelone.network_status',
                                                                  'sentinelone.operational_state',
                                                                  'sentinelone.os_arch',
                                                                  'sentinelone.os_type',
                                                                  'sentinelone.proxy_method',
                                                                  'sentinelone.ranger_status',
                                                                  'sentinelone.remote_profiling_state',
                                                                  'sentinelone.scan_status',
                                                                  'sophos.cloud_provider',
                                                                  'sophos.encryption_overall_status',
                                                                  'sophos.health_overall',
                                                                  'sophos.health_services_status',
                                                                  'sophos.health_threats_status',
                                                                  'sophos.isolation_status',
                                                                  'sophos.lockdown_status',
                                                                  'sophos.os_platform',
                                                                  'sophos.type',
                                                                )
                                                                .describe(
                                                                  'enum_string field; see PolicyPostureNode for platform applicability',
                                                                ),
                                                              op: "'is_in' | 'is_not_in'",
                                                              'rows?': type(
                                                                "'any' | 'all'",
                                                              ).describe(
                                                                'Match any or every provider row; applies to this leaf independently',
                                                              ),
                                                              value: type(
                                                                type(
                                                                  type('string').narrow(
                                                                    (data, ctx) =>
                                                                      [...data].length <= 1024 ||
                                                                      ctx.mustBe(
                                                                        'at most 1024 characters',
                                                                      ),
                                                                  ),
                                                                ).array(),
                                                              ).and(type('1 <= unknown[] <= 100')),
                                                              '+': 'reject',
                                                            }),
                                                          ),
                                                        ).or(
                                                          type({
                                                            field: type
                                                              .enumerated(
                                                                'defender.device_value',
                                                                'defender.exclusion_reason',
                                                                'defender.exposure_level',
                                                                'defender.health_status',
                                                                'defender.managed_by',
                                                                'defender.managed_by_status',
                                                                'defender.onboarding_status',
                                                                'defender.os_architecture',
                                                                'defender.os_platform',
                                                                'defender.risk_score',
                                                                'intune.attestation_status',
                                                                'intune.compliance_state',
                                                                'intune.device_enrollment_type',
                                                                'intune.device_registration_state',
                                                                'intune.exchange_access_state',
                                                                'intune.exchange_access_state_reason',
                                                                'intune.managed_device_owner_type',
                                                                'intune.management_agent',
                                                                'intune.management_state',
                                                                'intune.partner_reported_threat_state',
                                                                'iru.cellular_technology',
                                                                'iru.device_family',
                                                                'iru.external_boot_level',
                                                                'iru.filevault_key_type',
                                                                'iru.firewall_logging_option',
                                                                'iru.lost_mode_status',
                                                                'iru.platform',
                                                                'iru.secure_boot_level',
                                                                'santa.configured_client_mode',
                                                                'santa.last_seen_client_mode',
                                                                'santa.os_type',
                                                                'sentinelone.apps_vulnerability_status',
                                                                'sentinelone.console_migration_status',
                                                                'sentinelone.detection_state',
                                                                'sentinelone.installer_type',
                                                                'sentinelone.location_type',
                                                                'sentinelone.machine_type',
                                                                'sentinelone.mitigation_mode',
                                                                'sentinelone.mitigation_mode_suspicious',
                                                                'sentinelone.network_status',
                                                                'sentinelone.operational_state',
                                                                'sentinelone.os_arch',
                                                                'sentinelone.os_type',
                                                                'sentinelone.proxy_method',
                                                                'sentinelone.ranger_status',
                                                                'sentinelone.remote_profiling_state',
                                                                'sentinelone.scan_status',
                                                                'sophos.cloud_provider',
                                                                'sophos.encryption_overall_status',
                                                                'sophos.health_overall',
                                                                'sophos.health_services_status',
                                                                'sophos.health_threats_status',
                                                                'sophos.isolation_status',
                                                                'sophos.lockdown_status',
                                                                'sophos.os_platform',
                                                                'sophos.type',
                                                              )
                                                              .describe(
                                                                'enum_string field; see PolicyPostureNode for platform applicability',
                                                              ),
                                                            op: "'exists' | 'does_not_exist'",
                                                            'rows?': type("'any' | 'all'").describe(
                                                              'Match any or every provider row; applies to this leaf independently',
                                                            ),
                                                            'value?': type('null | null').describe(
                                                              'Omit value or use null for this operator',
                                                            ),
                                                            '+': 'reject',
                                                          }),
                                                        ),
                                                      ).or(
                                                        type({
                                                          field: type
                                                            .enumerated(
                                                              'defender.device_value',
                                                              'defender.exclusion_reason',
                                                              'defender.exposure_level',
                                                              'defender.health_status',
                                                              'defender.managed_by',
                                                              'defender.managed_by_status',
                                                              'defender.onboarding_status',
                                                              'defender.os_architecture',
                                                              'defender.os_platform',
                                                              'defender.risk_score',
                                                              'intune.attestation_status',
                                                              'intune.compliance_state',
                                                              'intune.device_enrollment_type',
                                                              'intune.device_registration_state',
                                                              'intune.exchange_access_state',
                                                              'intune.exchange_access_state_reason',
                                                              'intune.managed_device_owner_type',
                                                              'intune.management_agent',
                                                              'intune.management_state',
                                                              'intune.partner_reported_threat_state',
                                                              'iru.cellular_technology',
                                                              'iru.device_family',
                                                              'iru.external_boot_level',
                                                              'iru.filevault_key_type',
                                                              'iru.firewall_logging_option',
                                                              'iru.lost_mode_status',
                                                              'iru.platform',
                                                              'iru.secure_boot_level',
                                                              'santa.configured_client_mode',
                                                              'santa.last_seen_client_mode',
                                                              'santa.os_type',
                                                              'sentinelone.apps_vulnerability_status',
                                                              'sentinelone.console_migration_status',
                                                              'sentinelone.detection_state',
                                                              'sentinelone.installer_type',
                                                              'sentinelone.location_type',
                                                              'sentinelone.machine_type',
                                                              'sentinelone.mitigation_mode',
                                                              'sentinelone.mitigation_mode_suspicious',
                                                              'sentinelone.network_status',
                                                              'sentinelone.operational_state',
                                                              'sentinelone.os_arch',
                                                              'sentinelone.os_type',
                                                              'sentinelone.proxy_method',
                                                              'sentinelone.ranger_status',
                                                              'sentinelone.remote_profiling_state',
                                                              'sentinelone.scan_status',
                                                              'sophos.cloud_provider',
                                                              'sophos.encryption_overall_status',
                                                              'sophos.health_overall',
                                                              'sophos.health_services_status',
                                                              'sophos.health_threats_status',
                                                              'sophos.isolation_status',
                                                              'sophos.lockdown_status',
                                                              'sophos.os_platform',
                                                              'sophos.type',
                                                            )
                                                            .describe(
                                                              'enum_string field; see PolicyPostureNode for platform applicability',
                                                            ),
                                                          op: "'matches' | 'does_not_match'",
                                                          'rows?': type("'any' | 'all'").describe(
                                                            'Match any or every provider row; applies to this leaf independently',
                                                          ),
                                                          value: type('string')
                                                            .narrow(
                                                              (data, ctx) =>
                                                                [...data].length <= 256 ||
                                                                ctx.mustBe(
                                                                  'at most 256 characters',
                                                                ),
                                                            )
                                                            .describe(
                                                              'Regular expression; at most 256 bytes',
                                                            ),
                                                          '+': 'reject',
                                                        }),
                                                      ),
                                                    ).or(
                                                      type({
                                                        field: type
                                                          .enumerated(
                                                            'defender.device_value',
                                                            'defender.exclusion_reason',
                                                            'defender.exposure_level',
                                                            'defender.health_status',
                                                            'defender.managed_by',
                                                            'defender.managed_by_status',
                                                            'defender.onboarding_status',
                                                            'defender.os_architecture',
                                                            'defender.os_platform',
                                                            'defender.risk_score',
                                                            'intune.attestation_status',
                                                            'intune.compliance_state',
                                                            'intune.device_enrollment_type',
                                                            'intune.device_registration_state',
                                                            'intune.exchange_access_state',
                                                            'intune.exchange_access_state_reason',
                                                            'intune.managed_device_owner_type',
                                                            'intune.management_agent',
                                                            'intune.management_state',
                                                            'intune.partner_reported_threat_state',
                                                            'iru.cellular_technology',
                                                            'iru.device_family',
                                                            'iru.external_boot_level',
                                                            'iru.filevault_key_type',
                                                            'iru.firewall_logging_option',
                                                            'iru.lost_mode_status',
                                                            'iru.platform',
                                                            'iru.secure_boot_level',
                                                            'santa.configured_client_mode',
                                                            'santa.last_seen_client_mode',
                                                            'santa.os_type',
                                                            'sentinelone.apps_vulnerability_status',
                                                            'sentinelone.console_migration_status',
                                                            'sentinelone.detection_state',
                                                            'sentinelone.installer_type',
                                                            'sentinelone.location_type',
                                                            'sentinelone.machine_type',
                                                            'sentinelone.mitigation_mode',
                                                            'sentinelone.mitigation_mode_suspicious',
                                                            'sentinelone.network_status',
                                                            'sentinelone.operational_state',
                                                            'sentinelone.os_arch',
                                                            'sentinelone.os_type',
                                                            'sentinelone.proxy_method',
                                                            'sentinelone.ranger_status',
                                                            'sentinelone.remote_profiling_state',
                                                            'sentinelone.scan_status',
                                                            'sophos.cloud_provider',
                                                            'sophos.encryption_overall_status',
                                                            'sophos.health_overall',
                                                            'sophos.health_services_status',
                                                            'sophos.health_threats_status',
                                                            'sophos.isolation_status',
                                                            'sophos.lockdown_status',
                                                            'sophos.os_platform',
                                                            'sophos.type',
                                                          )
                                                          .describe(
                                                            'enum_string field; see PolicyPostureNode for platform applicability',
                                                          ),
                                                        op: "'is' | 'is_not' | 'contains' | 'does_not_contain' | 'starts_with' | 'ends_with'",
                                                        'rows?': type("'any' | 'all'").describe(
                                                          'Match any or every provider row; applies to this leaf independently',
                                                        ),
                                                        value: type('string').narrow(
                                                          (data, ctx) =>
                                                            [...data].length <= 1024 ||
                                                            ctx.mustBe('at most 1024 characters'),
                                                        ),
                                                        '+': 'reject',
                                                      }),
                                                    ),
                                                  ).or(
                                                    type({
                                                      field: type(
                                                        "'iru.device_capacity_gb'",
                                                      ).describe(
                                                        'float field; see PolicyPostureNode for platform applicability',
                                                      ),
                                                      op: "'exists' | 'does_not_exist'",
                                                      'rows?': type("'any' | 'all'").describe(
                                                        'Match any or every provider row; applies to this leaf independently',
                                                      ),
                                                      'value?': type('null | null').describe(
                                                        'Omit value or use null for this operator',
                                                      ),
                                                      '+': 'reject',
                                                    }),
                                                  ),
                                                ).or(
                                                  type({
                                                    field: type(
                                                      "'iru.device_capacity_gb'",
                                                    ).describe(
                                                      'float field; see PolicyPostureNode for platform applicability',
                                                    ),
                                                    op: "'eq' | 'ne' | 'gt' | 'gte' | 'lt' | 'lte'",
                                                    'rows?': type("'any' | 'all'").describe(
                                                      'Match any or every provider row; applies to this leaf independently',
                                                    ),
                                                    value: 'number',
                                                    '+': 'reject',
                                                  }),
                                                ),
                                              ).or(
                                                type({
                                                  field: type
                                                    .enumerated(
                                                      'defender.os_build',
                                                      'defender.rbac_group_id',
                                                      'intune.attestation_reset_count',
                                                      'intune.attestation_restart_count',
                                                      'intune.free_storage_space_bytes',
                                                      'intune.physical_memory_bytes',
                                                      'intune.total_storage_space_bytes',
                                                      'santa.sip_status',
                                                      'sentinelone.active_threats',
                                                      'sentinelone.core_count',
                                                      'sentinelone.cpu_count',
                                                      'sentinelone.protected_containers_count',
                                                      'sentinelone.protected_pods_count',
                                                      'sentinelone.protected_tasks_count',
                                                      'sentinelone.total_memory',
                                                      'sophos.os_build',
                                                      'sophos.os_major_version',
                                                      'sophos.os_minor_version',
                                                    )
                                                    .describe(
                                                      'integer field; see PolicyPostureNode for platform applicability',
                                                    ),
                                                  op: "'exists' | 'does_not_exist'",
                                                  'rows?': type("'any' | 'all'").describe(
                                                    'Match any or every provider row; applies to this leaf independently',
                                                  ),
                                                  'value?': type('null | null').describe(
                                                    'Omit value or use null for this operator',
                                                  ),
                                                  '+': 'reject',
                                                }),
                                              ),
                                            ).or(
                                              type({
                                                field: type
                                                  .enumerated(
                                                    'defender.os_build',
                                                    'defender.rbac_group_id',
                                                    'intune.attestation_reset_count',
                                                    'intune.attestation_restart_count',
                                                    'intune.free_storage_space_bytes',
                                                    'intune.physical_memory_bytes',
                                                    'intune.total_storage_space_bytes',
                                                    'santa.sip_status',
                                                    'sentinelone.active_threats',
                                                    'sentinelone.core_count',
                                                    'sentinelone.cpu_count',
                                                    'sentinelone.protected_containers_count',
                                                    'sentinelone.protected_pods_count',
                                                    'sentinelone.protected_tasks_count',
                                                    'sentinelone.total_memory',
                                                    'sophos.os_build',
                                                    'sophos.os_major_version',
                                                    'sophos.os_minor_version',
                                                  )
                                                  .describe(
                                                    'integer field; see PolicyPostureNode for platform applicability',
                                                  ),
                                                op: "'eq' | 'ne' | 'gt' | 'gte' | 'lt' | 'lte'",
                                                'rows?': type("'any' | 'all'").describe(
                                                  'Match any or every provider row; applies to this leaf independently',
                                                ),
                                                value: 'number.integer',
                                                '+': 'reject',
                                              }),
                                            ),
                                          ).or(
                                            type({
                                              field: type(
                                                "'defender.last_external_ip_address' | 'defender.last_ip_address' | 'santa.last_preflight_ip' | 'sentinelone.external_ip' | 'sentinelone.last_ip_to_management'",
                                              ).describe(
                                                'ip field; see PolicyPostureNode for platform applicability',
                                              ),
                                              op: "'is_in_cidr' | 'is_not_in_cidr'",
                                              'rows?': type("'any' | 'all'").describe(
                                                'Match any or every provider row; applies to this leaf independently',
                                              ),
                                              value: type(
                                                type(
                                                  type('string').narrow(
                                                    (data, ctx) =>
                                                      [...data].length <= 1024 ||
                                                      ctx.mustBe('at most 1024 characters'),
                                                  ),
                                                ).array(),
                                              ).and(type('1 <= unknown[] <= 100')),
                                              '+': 'reject',
                                            }),
                                          ),
                                        ).or(
                                          type({
                                            field: type(
                                              "'defender.last_external_ip_address' | 'defender.last_ip_address' | 'santa.last_preflight_ip' | 'sentinelone.external_ip' | 'sentinelone.last_ip_to_management'",
                                            ).describe(
                                              'ip field; see PolicyPostureNode for platform applicability',
                                            ),
                                            op: "'exists' | 'does_not_exist'",
                                            'rows?': type("'any' | 'all'").describe(
                                              'Match any or every provider row; applies to this leaf independently',
                                            ),
                                            'value?': type('null | null').describe(
                                              'Omit value or use null for this operator',
                                            ),
                                            '+': 'reject',
                                          }),
                                        ),
                                      ).or(
                                        type({
                                          field: type("'firezone.ipv4'").describe(
                                            'ipv4 field; see PolicyPostureNode for platform applicability',
                                          ),
                                          op: "'is_in_cidr' | 'is_not_in_cidr'",
                                          value: type(
                                            type(
                                              type('string').narrow(
                                                (data, ctx) =>
                                                  [...data].length <= 1024 ||
                                                  ctx.mustBe('at most 1024 characters'),
                                              ),
                                            ).array(),
                                          ).and(type('1 <= unknown[] <= 100')),
                                          '+': 'reject',
                                        }),
                                      ),
                                    ).or(
                                      type({
                                        field: type("'firezone.ipv4'").describe(
                                          'ipv4 field; see PolicyPostureNode for platform applicability',
                                        ),
                                        op: "'exists' | 'does_not_exist'",
                                        'value?': type('null | null').describe(
                                          'Omit value or use null for this operator',
                                        ),
                                        '+': 'reject',
                                      }),
                                    ),
                                  ).or(
                                    type({
                                      field: type("'firezone.ipv6'").describe(
                                        'ipv6 field; see PolicyPostureNode for platform applicability',
                                      ),
                                      op: "'is_in_cidr' | 'is_not_in_cidr'",
                                      value: type(
                                        type(
                                          type('string').narrow(
                                            (data, ctx) =>
                                              [...data].length <= 1024 ||
                                              ctx.mustBe('at most 1024 characters'),
                                          ),
                                        ).array(),
                                      ).and(type('1 <= unknown[] <= 100')),
                                      '+': 'reject',
                                    }),
                                  ),
                                ).or(
                                  type({
                                    field: type("'firezone.ipv6'").describe(
                                      'ipv6 field; see PolicyPostureNode for platform applicability',
                                    ),
                                    op: "'exists' | 'does_not_exist'",
                                    'value?': type('null | null').describe(
                                      'Omit value or use null for this operator',
                                    ),
                                    '+': 'reject',
                                  }),
                                ),
                              ).or(
                                type({
                                  field: type(
                                    "'defender.ip_addresses' | 'sentinelone.cloud_providers' | 'sentinelone.locations' | 'sentinelone.network_interfaces' | 'sentinelone.tags' | 'sophos.assigned_products' | 'sophos.device_software' | 'sophos.encryption_volumes' | 'sophos.group_hierarchy' | 'sophos.health_service_details' | 'sophos.packages' | 'sophos.tags'",
                                  ).describe(
                                    'json field; see PolicyPostureNode for platform applicability',
                                  ),
                                  op: "'is_empty' | 'is_not_empty' | 'exists' | 'does_not_exist'",
                                  'rows?': type("'any' | 'all'").describe(
                                    'Match any or every provider row; applies to this leaf independently',
                                  ),
                                  'value?': type('null | null').describe(
                                    'Omit value or use null for this operator',
                                  ),
                                  '+': 'reject',
                                }),
                              ),
                            ).or(
                              type({
                                field: type
                                  .enumerated(
                                    'defender.computer_dns_name',
                                    'defender.defender_id',
                                    'defender.entra_device_id',
                                    'defender.os_processor',
                                    'defender.rbac_group_name',
                                    'defender.version',
                                    'defender.vm_cloud_provider',
                                    'defender.vm_id',
                                    'defender.vm_resource_id',
                                    'defender.vm_subscription_id',
                                    'intune.attestation_boot_revision_list_info',
                                    'intune.attestation_code_integrity_policy',
                                    'intune.attestation_health_status_mismatch_info',
                                    'intune.attestation_identity_key',
                                    'intune.attestation_operating_system_rev_list_info',
                                    'intune.attestation_pcr0',
                                    'intune.attestation_pcr_hash_algorithm',
                                    'intune.attestation_secure_boot_config_policy_fingerprint',
                                    'intune.device_category_display_name',
                                    'intune.device_name',
                                    'intune.eas_device_id',
                                    'intune.email_address',
                                    'intune.enrollment_profile_name',
                                    'intune.entra_device_id',
                                    'intune.ethernet_mac_address',
                                    'intune.iccid',
                                    'intune.imei',
                                    'intune.intune_id',
                                    'intune.managed_device_name',
                                    'intune.manufacturer',
                                    'intune.meid',
                                    'intune.model',
                                    'intune.notes',
                                    'intune.operating_system',
                                    'intune.phone_number',
                                    'intune.serial_number',
                                    'intune.subscriber_carrier',
                                    'intune.udid',
                                    'intune.user_display_name',
                                    'intune.user_id',
                                    'intune.user_principal_name',
                                    'intune.wifi_mac_address',
                                    'iru.asset_tag',
                                    'iru.blueprint_id',
                                    'iru.blueprint_name',
                                    'iru.device_name',
                                    'iru.host_name',
                                    'iru.iru_id',
                                    'iru.local_hostname',
                                    'iru.model',
                                    'iru.model_identifier',
                                    'iru.model_name',
                                    'iru.os_build',
                                    'iru.os_name',
                                    'iru.serial_number',
                                    'iru.supplemental_build_version',
                                    'iru.user_email',
                                    'iru.user_id',
                                    'iru.user_name',
                                    'santa.hostname',
                                    'santa.machine_model',
                                    'santa.os_build',
                                    'santa.primary_user',
                                    'santa.santa_id',
                                    'santa.serial_number',
                                    'santa.temporary_admin_mode_user',
                                    'sentinelone.account_name',
                                    'sentinelone.ad_computer_distinguished_name',
                                    'sentinelone.ad_last_user_distinguished_name',
                                    'sentinelone.ad_mail',
                                    'sentinelone.ad_user_principal_name',
                                    'sentinelone.computer_name',
                                    'sentinelone.cpu_id',
                                    'sentinelone.domain',
                                    'sentinelone.external_id',
                                    'sentinelone.group_id',
                                    'sentinelone.group_ip',
                                    'sentinelone.group_name',
                                    'sentinelone.last_logged_in_user_name',
                                    'sentinelone.machine_sid',
                                    'sentinelone.model_name',
                                    'sentinelone.os_name',
                                    'sentinelone.os_username',
                                    'sentinelone.sentinelone_account_id',
                                    'sentinelone.sentinelone_id',
                                    'sentinelone.serial_number',
                                    'sentinelone.site_id',
                                    'sentinelone.site_name',
                                    'sentinelone.storage_name',
                                    'sentinelone.storage_type',
                                    'sentinelone.uuid',
                                    'sophos.associated_person_id',
                                    'sophos.associated_person_name',
                                    'sophos.associated_person_via_login',
                                    'sophos.cloud_instance_id',
                                    'sophos.group_id',
                                    'sophos.group_name',
                                    'sophos.hostname',
                                    'sophos.os_name',
                                    'sophos.serial_number',
                                    'sophos.sophos_id',
                                  )
                                  .describe(
                                    'string field; see PolicyPostureNode for platform applicability',
                                  ),
                                op: "'is_in' | 'is_not_in'",
                                'rows?': type("'any' | 'all'").describe(
                                  'Match any or every provider row; applies to this leaf independently',
                                ),
                                value: type(
                                  type(
                                    type('string').narrow(
                                      (data, ctx) =>
                                        [...data].length <= 1024 ||
                                        ctx.mustBe('at most 1024 characters'),
                                    ),
                                  ).array(),
                                ).and(type('1 <= unknown[] <= 100')),
                                '+': 'reject',
                              }),
                            ),
                          ).or(
                            type({
                              field: type
                                .enumerated(
                                  'defender.computer_dns_name',
                                  'defender.defender_id',
                                  'defender.entra_device_id',
                                  'defender.os_processor',
                                  'defender.rbac_group_name',
                                  'defender.version',
                                  'defender.vm_cloud_provider',
                                  'defender.vm_id',
                                  'defender.vm_resource_id',
                                  'defender.vm_subscription_id',
                                  'intune.attestation_boot_revision_list_info',
                                  'intune.attestation_code_integrity_policy',
                                  'intune.attestation_health_status_mismatch_info',
                                  'intune.attestation_identity_key',
                                  'intune.attestation_operating_system_rev_list_info',
                                  'intune.attestation_pcr0',
                                  'intune.attestation_pcr_hash_algorithm',
                                  'intune.attestation_secure_boot_config_policy_fingerprint',
                                  'intune.device_category_display_name',
                                  'intune.device_name',
                                  'intune.eas_device_id',
                                  'intune.email_address',
                                  'intune.enrollment_profile_name',
                                  'intune.entra_device_id',
                                  'intune.ethernet_mac_address',
                                  'intune.iccid',
                                  'intune.imei',
                                  'intune.intune_id',
                                  'intune.managed_device_name',
                                  'intune.manufacturer',
                                  'intune.meid',
                                  'intune.model',
                                  'intune.notes',
                                  'intune.operating_system',
                                  'intune.phone_number',
                                  'intune.serial_number',
                                  'intune.subscriber_carrier',
                                  'intune.udid',
                                  'intune.user_display_name',
                                  'intune.user_id',
                                  'intune.user_principal_name',
                                  'intune.wifi_mac_address',
                                  'iru.asset_tag',
                                  'iru.blueprint_id',
                                  'iru.blueprint_name',
                                  'iru.device_name',
                                  'iru.host_name',
                                  'iru.iru_id',
                                  'iru.local_hostname',
                                  'iru.model',
                                  'iru.model_identifier',
                                  'iru.model_name',
                                  'iru.os_build',
                                  'iru.os_name',
                                  'iru.serial_number',
                                  'iru.supplemental_build_version',
                                  'iru.user_email',
                                  'iru.user_id',
                                  'iru.user_name',
                                  'santa.hostname',
                                  'santa.machine_model',
                                  'santa.os_build',
                                  'santa.primary_user',
                                  'santa.santa_id',
                                  'santa.serial_number',
                                  'santa.temporary_admin_mode_user',
                                  'sentinelone.account_name',
                                  'sentinelone.ad_computer_distinguished_name',
                                  'sentinelone.ad_last_user_distinguished_name',
                                  'sentinelone.ad_mail',
                                  'sentinelone.ad_user_principal_name',
                                  'sentinelone.computer_name',
                                  'sentinelone.cpu_id',
                                  'sentinelone.domain',
                                  'sentinelone.external_id',
                                  'sentinelone.group_id',
                                  'sentinelone.group_ip',
                                  'sentinelone.group_name',
                                  'sentinelone.last_logged_in_user_name',
                                  'sentinelone.machine_sid',
                                  'sentinelone.model_name',
                                  'sentinelone.os_name',
                                  'sentinelone.os_username',
                                  'sentinelone.sentinelone_account_id',
                                  'sentinelone.sentinelone_id',
                                  'sentinelone.serial_number',
                                  'sentinelone.site_id',
                                  'sentinelone.site_name',
                                  'sentinelone.storage_name',
                                  'sentinelone.storage_type',
                                  'sentinelone.uuid',
                                  'sophos.associated_person_id',
                                  'sophos.associated_person_name',
                                  'sophos.associated_person_via_login',
                                  'sophos.cloud_instance_id',
                                  'sophos.group_id',
                                  'sophos.group_name',
                                  'sophos.hostname',
                                  'sophos.os_name',
                                  'sophos.serial_number',
                                  'sophos.sophos_id',
                                )
                                .describe(
                                  'string field; see PolicyPostureNode for platform applicability',
                                ),
                              op: "'exists' | 'does_not_exist'",
                              'rows?': type("'any' | 'all'").describe(
                                'Match any or every provider row; applies to this leaf independently',
                              ),
                              'value?': type('null | null').describe(
                                'Omit value or use null for this operator',
                              ),
                              '+': 'reject',
                            }),
                          ),
                        ).or(
                          type({
                            field: type
                              .enumerated(
                                'defender.computer_dns_name',
                                'defender.defender_id',
                                'defender.entra_device_id',
                                'defender.os_processor',
                                'defender.rbac_group_name',
                                'defender.version',
                                'defender.vm_cloud_provider',
                                'defender.vm_id',
                                'defender.vm_resource_id',
                                'defender.vm_subscription_id',
                                'intune.attestation_boot_revision_list_info',
                                'intune.attestation_code_integrity_policy',
                                'intune.attestation_health_status_mismatch_info',
                                'intune.attestation_identity_key',
                                'intune.attestation_operating_system_rev_list_info',
                                'intune.attestation_pcr0',
                                'intune.attestation_pcr_hash_algorithm',
                                'intune.attestation_secure_boot_config_policy_fingerprint',
                                'intune.device_category_display_name',
                                'intune.device_name',
                                'intune.eas_device_id',
                                'intune.email_address',
                                'intune.enrollment_profile_name',
                                'intune.entra_device_id',
                                'intune.ethernet_mac_address',
                                'intune.iccid',
                                'intune.imei',
                                'intune.intune_id',
                                'intune.managed_device_name',
                                'intune.manufacturer',
                                'intune.meid',
                                'intune.model',
                                'intune.notes',
                                'intune.operating_system',
                                'intune.phone_number',
                                'intune.serial_number',
                                'intune.subscriber_carrier',
                                'intune.udid',
                                'intune.user_display_name',
                                'intune.user_id',
                                'intune.user_principal_name',
                                'intune.wifi_mac_address',
                                'iru.asset_tag',
                                'iru.blueprint_id',
                                'iru.blueprint_name',
                                'iru.device_name',
                                'iru.host_name',
                                'iru.iru_id',
                                'iru.local_hostname',
                                'iru.model',
                                'iru.model_identifier',
                                'iru.model_name',
                                'iru.os_build',
                                'iru.os_name',
                                'iru.serial_number',
                                'iru.supplemental_build_version',
                                'iru.user_email',
                                'iru.user_id',
                                'iru.user_name',
                                'santa.hostname',
                                'santa.machine_model',
                                'santa.os_build',
                                'santa.primary_user',
                                'santa.santa_id',
                                'santa.serial_number',
                                'santa.temporary_admin_mode_user',
                                'sentinelone.account_name',
                                'sentinelone.ad_computer_distinguished_name',
                                'sentinelone.ad_last_user_distinguished_name',
                                'sentinelone.ad_mail',
                                'sentinelone.ad_user_principal_name',
                                'sentinelone.computer_name',
                                'sentinelone.cpu_id',
                                'sentinelone.domain',
                                'sentinelone.external_id',
                                'sentinelone.group_id',
                                'sentinelone.group_ip',
                                'sentinelone.group_name',
                                'sentinelone.last_logged_in_user_name',
                                'sentinelone.machine_sid',
                                'sentinelone.model_name',
                                'sentinelone.os_name',
                                'sentinelone.os_username',
                                'sentinelone.sentinelone_account_id',
                                'sentinelone.sentinelone_id',
                                'sentinelone.serial_number',
                                'sentinelone.site_id',
                                'sentinelone.site_name',
                                'sentinelone.storage_name',
                                'sentinelone.storage_type',
                                'sentinelone.uuid',
                                'sophos.associated_person_id',
                                'sophos.associated_person_name',
                                'sophos.associated_person_via_login',
                                'sophos.cloud_instance_id',
                                'sophos.group_id',
                                'sophos.group_name',
                                'sophos.hostname',
                                'sophos.os_name',
                                'sophos.serial_number',
                                'sophos.sophos_id',
                              )
                              .describe(
                                'string field; see PolicyPostureNode for platform applicability',
                              ),
                            op: "'matches' | 'does_not_match'",
                            'rows?': type("'any' | 'all'").describe(
                              'Match any or every provider row; applies to this leaf independently',
                            ),
                            value: type('string')
                              .narrow(
                                (data, ctx) =>
                                  [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
                              )
                              .describe('Regular expression; at most 256 bytes'),
                            '+': 'reject',
                          }),
                        ),
                      ).or(
                        type({
                          field: type
                            .enumerated(
                              'defender.computer_dns_name',
                              'defender.defender_id',
                              'defender.entra_device_id',
                              'defender.os_processor',
                              'defender.rbac_group_name',
                              'defender.version',
                              'defender.vm_cloud_provider',
                              'defender.vm_id',
                              'defender.vm_resource_id',
                              'defender.vm_subscription_id',
                              'intune.attestation_boot_revision_list_info',
                              'intune.attestation_code_integrity_policy',
                              'intune.attestation_health_status_mismatch_info',
                              'intune.attestation_identity_key',
                              'intune.attestation_operating_system_rev_list_info',
                              'intune.attestation_pcr0',
                              'intune.attestation_pcr_hash_algorithm',
                              'intune.attestation_secure_boot_config_policy_fingerprint',
                              'intune.device_category_display_name',
                              'intune.device_name',
                              'intune.eas_device_id',
                              'intune.email_address',
                              'intune.enrollment_profile_name',
                              'intune.entra_device_id',
                              'intune.ethernet_mac_address',
                              'intune.iccid',
                              'intune.imei',
                              'intune.intune_id',
                              'intune.managed_device_name',
                              'intune.manufacturer',
                              'intune.meid',
                              'intune.model',
                              'intune.notes',
                              'intune.operating_system',
                              'intune.phone_number',
                              'intune.serial_number',
                              'intune.subscriber_carrier',
                              'intune.udid',
                              'intune.user_display_name',
                              'intune.user_id',
                              'intune.user_principal_name',
                              'intune.wifi_mac_address',
                              'iru.asset_tag',
                              'iru.blueprint_id',
                              'iru.blueprint_name',
                              'iru.device_name',
                              'iru.host_name',
                              'iru.iru_id',
                              'iru.local_hostname',
                              'iru.model',
                              'iru.model_identifier',
                              'iru.model_name',
                              'iru.os_build',
                              'iru.os_name',
                              'iru.serial_number',
                              'iru.supplemental_build_version',
                              'iru.user_email',
                              'iru.user_id',
                              'iru.user_name',
                              'santa.hostname',
                              'santa.machine_model',
                              'santa.os_build',
                              'santa.primary_user',
                              'santa.santa_id',
                              'santa.serial_number',
                              'santa.temporary_admin_mode_user',
                              'sentinelone.account_name',
                              'sentinelone.ad_computer_distinguished_name',
                              'sentinelone.ad_last_user_distinguished_name',
                              'sentinelone.ad_mail',
                              'sentinelone.ad_user_principal_name',
                              'sentinelone.computer_name',
                              'sentinelone.cpu_id',
                              'sentinelone.domain',
                              'sentinelone.external_id',
                              'sentinelone.group_id',
                              'sentinelone.group_ip',
                              'sentinelone.group_name',
                              'sentinelone.last_logged_in_user_name',
                              'sentinelone.machine_sid',
                              'sentinelone.model_name',
                              'sentinelone.os_name',
                              'sentinelone.os_username',
                              'sentinelone.sentinelone_account_id',
                              'sentinelone.sentinelone_id',
                              'sentinelone.serial_number',
                              'sentinelone.site_id',
                              'sentinelone.site_name',
                              'sentinelone.storage_name',
                              'sentinelone.storage_type',
                              'sentinelone.uuid',
                              'sophos.associated_person_id',
                              'sophos.associated_person_name',
                              'sophos.associated_person_via_login',
                              'sophos.cloud_instance_id',
                              'sophos.group_id',
                              'sophos.group_name',
                              'sophos.hostname',
                              'sophos.os_name',
                              'sophos.serial_number',
                              'sophos.sophos_id',
                            )
                            .describe(
                              'string field; see PolicyPostureNode for platform applicability',
                            ),
                          op: "'is' | 'is_not' | 'contains' | 'does_not_contain' | 'starts_with' | 'ends_with'",
                          'rows?': type("'any' | 'all'").describe(
                            'Match any or every provider row; applies to this leaf independently',
                          ),
                          value: type('string').narrow(
                            (data, ctx) =>
                              [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
                          ),
                          '+': 'reject',
                        }),
                      ),
                    ).or(
                      type({
                        field: type(
                          "'firezone.device_serial' | 'firezone.device_uuid' | 'firezone.hostname' | 'firezone.identifier_for_vendor' | 'firezone.last_attested_cert_fingerprint' | 'firezone.last_attested_cert_serial' | 'firezone.last_attested_device_serial' | 'firezone.last_attested_device_uuid' | 'firezone.last_attested_mdm_device_id' | 'firezone.last_seen_remote_ip_location_city' | 'firezone.last_seen_user_agent' | 'firezone.name'",
                        ).describe(
                          'string field; see PolicyPostureNode for platform applicability',
                        ),
                        op: "'is_in' | 'is_not_in'",
                        value: type(
                          type(
                            type('string').narrow(
                              (data, ctx) =>
                                [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
                            ),
                          ).array(),
                        ).and(type('1 <= unknown[] <= 100')),
                        '+': 'reject',
                      }),
                    ),
                  ).or(
                    type({
                      field: type(
                        "'firezone.device_serial' | 'firezone.device_uuid' | 'firezone.hostname' | 'firezone.identifier_for_vendor' | 'firezone.last_attested_cert_fingerprint' | 'firezone.last_attested_cert_serial' | 'firezone.last_attested_device_serial' | 'firezone.last_attested_device_uuid' | 'firezone.last_attested_mdm_device_id' | 'firezone.last_seen_remote_ip_location_city' | 'firezone.last_seen_user_agent' | 'firezone.name'",
                      ).describe('string field; see PolicyPostureNode for platform applicability'),
                      op: "'exists' | 'does_not_exist'",
                      'value?': type('null | null').describe(
                        'Omit value or use null for this operator',
                      ),
                      '+': 'reject',
                    }),
                  ),
                ).or(
                  type({
                    field: type(
                      "'firezone.device_serial' | 'firezone.device_uuid' | 'firezone.hostname' | 'firezone.identifier_for_vendor' | 'firezone.last_attested_cert_fingerprint' | 'firezone.last_attested_cert_serial' | 'firezone.last_attested_device_serial' | 'firezone.last_attested_device_uuid' | 'firezone.last_attested_mdm_device_id' | 'firezone.last_seen_remote_ip_location_city' | 'firezone.last_seen_user_agent' | 'firezone.name'",
                    ).describe('string field; see PolicyPostureNode for platform applicability'),
                    op: "'matches' | 'does_not_match'",
                    value: type('string')
                      .narrow(
                        (data, ctx) =>
                          [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
                      )
                      .describe('Regular expression; at most 256 bytes'),
                    '+': 'reject',
                  }),
                ),
              ).or(
                type({
                  field: type(
                    "'firezone.device_serial' | 'firezone.device_uuid' | 'firezone.hostname' | 'firezone.identifier_for_vendor' | 'firezone.last_attested_cert_fingerprint' | 'firezone.last_attested_cert_serial' | 'firezone.last_attested_device_serial' | 'firezone.last_attested_device_uuid' | 'firezone.last_attested_mdm_device_id' | 'firezone.last_seen_remote_ip_location_city' | 'firezone.last_seen_user_agent' | 'firezone.name'",
                  ).describe('string field; see PolicyPostureNode for platform applicability'),
                  op: "'is' | 'is_not' | 'contains' | 'does_not_contain' | 'starts_with' | 'ends_with'",
                  value: type('string').narrow(
                    (data, ctx) =>
                      [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
                  ),
                  '+': 'reject',
                }),
              ),
            ).or(
              type({
                field: type(
                  "'defender.machine_tags' | 'iru.tags' | 'santa.primary_user_groups' | 'santa.tags' | 'sentinelone.active_protection' | 'sentinelone.ad_computer_member_of' | 'sentinelone.ad_last_user_member_of' | 'sentinelone.missing_permissions' | 'sentinelone.user_actions_needed' | 'sophos.ipv4_addresses' | 'sophos.ipv6_addresses' | 'sophos.mac_addresses'",
                ).describe('string_array field; see PolicyPostureNode for platform applicability'),
                op: "'contains_any_of' | 'contains_all_of'",
                'rows?': type("'any' | 'all'").describe(
                  'Match any or every provider row; applies to this leaf independently',
                ),
                value: type(
                  type(
                    type('string').narrow(
                      (data, ctx) =>
                        [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
                    ),
                  ).array(),
                ).and(type('1 <= unknown[] <= 100')),
                '+': 'reject',
              }),
            ),
          ).or(
            type({
              field: type(
                "'defender.machine_tags' | 'iru.tags' | 'santa.primary_user_groups' | 'santa.tags' | 'sentinelone.active_protection' | 'sentinelone.ad_computer_member_of' | 'sentinelone.ad_last_user_member_of' | 'sentinelone.missing_permissions' | 'sentinelone.user_actions_needed' | 'sophos.ipv4_addresses' | 'sophos.ipv6_addresses' | 'sophos.mac_addresses'",
              ).describe('string_array field; see PolicyPostureNode for platform applicability'),
              op: "'is_empty' | 'is_not_empty' | 'exists' | 'does_not_exist'",
              'rows?': type("'any' | 'all'").describe(
                'Match any or every provider row; applies to this leaf independently',
              ),
              'value?': type('null | null').describe('Omit value or use null for this operator'),
              '+': 'reject',
            }),
          ),
        ).or(
          type({
            field: type(
              "'defender.machine_tags' | 'iru.tags' | 'santa.primary_user_groups' | 'santa.tags' | 'sentinelone.active_protection' | 'sentinelone.ad_computer_member_of' | 'sentinelone.ad_last_user_member_of' | 'sentinelone.missing_permissions' | 'sentinelone.user_actions_needed' | 'sophos.ipv4_addresses' | 'sophos.ipv6_addresses' | 'sophos.mac_addresses'",
            ).describe('string_array field; see PolicyPostureNode for platform applicability'),
            op: "'contains' | 'does_not_contain'",
            'rows?': type("'any' | 'all'").describe(
              'Match any or every provider row; applies to this leaf independently',
            ),
            value: type('string').narrow(
              (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
            ),
            '+': 'reject',
          }),
        ),
      ).or(
        type({
          field: type
            .enumerated(
              'defender.agent_version',
              'intune.attestation_boot_app_security_version',
              'intune.attestation_boot_manager_security_version',
              'intune.attestation_boot_manager_version',
              'intune.attestation_code_integrity_check_version',
              'intune.attestation_content_version',
              'intune.attestation_tpm_version',
              'intune.os_version',
              'iru.agent_version',
              'iru.display_os_version',
              'iru.firewall_version',
              'iru.gatekeeper_opaque_version',
              'iru.gatekeeper_version',
              'iru.malware_removal_tool_version',
              'iru.os_version',
              'iru.supplemental_os_version_extra',
              'iru.xprotect_version',
              'santa.os_version',
              'santa.santa_version',
              'santa.santanetd_version',
              'sentinelone.agent_version',
              'sentinelone.os_revision',
              'sentinelone.ranger_version',
            )
            .describe('version field; see PolicyPostureNode for platform applicability'),
          op: "'exists' | 'does_not_exist'",
          'rows?': type("'any' | 'all'").describe(
            'Match any or every provider row; applies to this leaf independently',
          ),
          'value?': type('null | null').describe('Omit value or use null for this operator'),
          '+': 'reject',
        }),
      ),
    ).or(
      type({
        field: type
          .enumerated(
            'defender.agent_version',
            'intune.attestation_boot_app_security_version',
            'intune.attestation_boot_manager_security_version',
            'intune.attestation_boot_manager_version',
            'intune.attestation_code_integrity_check_version',
            'intune.attestation_content_version',
            'intune.attestation_tpm_version',
            'intune.os_version',
            'iru.agent_version',
            'iru.display_os_version',
            'iru.firewall_version',
            'iru.gatekeeper_opaque_version',
            'iru.gatekeeper_version',
            'iru.malware_removal_tool_version',
            'iru.os_version',
            'iru.supplemental_os_version_extra',
            'iru.xprotect_version',
            'santa.os_version',
            'santa.santa_version',
            'santa.santanetd_version',
            'sentinelone.agent_version',
            'sentinelone.os_revision',
            'sentinelone.ranger_version',
          )
          .describe('version field; see PolicyPostureNode for platform applicability'),
        op: "'is' | 'is_not' | 'gt' | 'gte' | 'lt' | 'lte'",
        'rows?': type("'any' | 'all'").describe(
          'Match any or every provider row; applies to this leaf independently',
        ),
        value: type('string')
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
          .describe('Segment-wise version, or @latest for firezone.last_seen_version only'),
        '+': 'reject',
      }),
    ),
  ).or(
    type({
      field: type("'firezone.last_seen_version'").describe(
        'version field; see PolicyPostureNode for platform applicability',
      ),
      op: "'exists' | 'does_not_exist'",
      'value?': type('null | null').describe('Omit value or use null for this operator'),
      '+': 'reject',
    }),
  ),
)
  .or(
    type({
      field: type("'firezone.last_seen_version'").describe(
        'version field; see PolicyPostureNode for platform applicability',
      ),
      op: "'is' | 'is_not' | 'gt' | 'gte' | 'lt' | 'lte'",
      value: type('string')
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe('Segment-wise version, or @latest for firezone.last_seen_version only'),
      '+': 'reject',
    }),
  )
  .describe(
    'One typed comparison. Each alternative enumerates valid fields, their\noperators, and the corresponding value type. All keys are explicit;\nunknown keys are rejected. Provider comparisons optionally accept `rows`;\nFirezone device comparisons do not.\n\nValue length limits are enforced in bytes by the policy parser, including\neach string in a list. The parser additionally checks regex syntax,\nversions, CIDR address families, positive durations, and the `@latest`\nmacro. See PolicyPostureNode for platform and missing-data semantics.\n',
  )

export type PolicyPostureLeaf = typeof PolicyPostureLeafSchema.infer

export const PolicyPostureNodeSchema = scope({
  PolicyPostureLeafSchema: PolicyPostureLeafSchema,
  PolicyPostureNotSchema: [
    { not: 'PolicyPostureNodeSchema', '+': 'reject' },
    '@',
    'Negates one applicable expression. Contains no other keys.',
  ],
  PolicyPostureOrSchema: [
    { or: ['PolicyPostureNodeSchema[]', '&', '1 <= unknown[] <= 100'], '+': 'reject' },
    '@',
    'At least one applicable child expression must hold. Contains no other keys.',
  ],
  PolicyPostureNodeSchema: [
    'PolicyPostureAndSchema | PolicyPostureOrSchema | PolicyPostureNotSchema | PolicyPostureLeafSchema',
    '@',
    "One node of a Policy's device posture expression. A node has exactly one\nof these shapes:\n\n* `and`: a non-empty list of nodes that must all hold.\n* `or`: a non-empty list of nodes of which at least one must hold.\n* `not`: a node that must not hold.\n* a leaf: a `field`, an `op`, and for most operators a `value`.\n\nA leaf's `field` is `<provider>.<attribute>`, such as\n`intune.compliance_state` or `firezone.last_seen_version`. The provider\nis one of `firezone` (the connecting device's own record), `intune`,\n`iru`, `defender`, `santa`, `sentinelone` or `sophos`. The attribute is\none of that provider's synced device attributes. Every synced provider also has a\nboolean `enrolled` that is true when the provider knows the device.\n\nThe attribute's type decides which operators apply and what `value`\nmust be:\n\n* strings: `is`, `is_not`, `is_in`, `is_not_in`, `contains`,\n  `does_not_contain`, `starts_with`, `ends_with`, `matches`,\n  `does_not_match`. Comparisons ignore case. `is_in` and `is_not_in`\n  take a list of strings. `matches` and `does_not_match` take a regular\n  expression.\n* booleans: `is` with `true` or `false`.\n* numbers: `eq`, `ne`, `gt`, `gte`, `lt`, `lte`.\n* versions: `is`, `is_not`, `gt`, `gte`, `lt`, `lte`, compared segment\n  by segment, so `14.4` equals `14.4.0`.\n* timestamps: `before` and `after` with an ISO 8601 datetime such as\n  `2026-01-01T00:00:00Z`; `within_last` and `not_within_last` with an\n  ISO 8601 duration such as `PT24H` or `P30D`. A date-only attribute\n  counts as the start of that day in UTC.\n* IP addresses: `is_in_cidr` and `is_not_in_cidr` with a list of CIDRs.\n  `firezone.ipv4` takes IPv4 CIDRs only and `firezone.ipv6` IPv6 only.\n* lists of strings: `contains`, `does_not_contain`, `contains_any_of`,\n  `contains_all_of`, `is_empty`, `is_not_empty`.\n* JSON attributes: `is_empty`, `is_not_empty`.\n\nThe value `@latest` on `firezone.last_seen_version` stands for the newest\nClient release for the device's platform.\n\n`enum_string` uses the string operators; `integer` and `float` use the\nnumeric operators. `string_array` values use a single string for `contains`\nand `does_not_contain`, or a non-empty string list for `contains_any_of`\nand `contains_all_of`.\n\nEvery attribute also accepts `exists` and `does_not_exist`. These and\n`is_empty` / `is_not_empty` take no value: omit `value` or set it to null.\nMissing attributes fail every operator except `does_not_exist`, including\nnegative operators such as `is_not`. A missing provider is evaluated as\none empty row. Its synthetic `enrolled` field is false, so `enrolled is\nfalse` can explicitly match an unenrolled device. `not` negates the\nresult and can also match missing data; use a positive `enrolled is true`\ncheck when enrollment is required.\n\nThe device's platform comes from its matched provider records, such as\nthe operating system an MDM or EDR reports. Leaves that do not apply to\nthat platform are removed before evaluation, including inside `or` and\n`not`. An expression with no applicable leaves passes. A provider with a\nmatched record keeps its leaves, except leaves on fields narrower than\nthe provider. If no record names a platform, no leaves are removed. Each\nfield lists the platforms it applies to.\nProvider `os_up_to_date` fields are computed from known OS releases;\nthey are not raw provider attributes.\n\nWhen a device matches more than one record of a provider, a leaf holds\nwhen any record satisfies it. Set `rows` to `all` to require every\nrecord. Different leaves may match different provider rows; `and` does\nnot require one row to satisfy all leaves. `rows` is not allowed for\n`firezone`, which always describes exactly one connecting device.\n\nExpressions allow at most 10 nested boolean levels and 100 leaves.\nList values contain 1–100 items; strings are at most 1024 bytes and\nregular expressions at most 256 bytes. Unknown fields, incompatible\noperators, invalid values, and exceeded limits return HTTP 422 with\na path in `validation_errors.postures`.\n\n`GET /posture_fields` lists the same fields as structured data.\n\nSupported fields (generated from the same registry used for validation):\n\n### defender fields\n\n| Field | Type | Platforms |\n| --- | --- | --- |\n| `defender.agent_version` | version | windows, macos, linux |\n| `defender.computer_dns_name` | string | windows, macos, linux |\n| `defender.defender_id` | string | windows, macos, linux |\n| `defender.device_value` | enum_string | windows, macos, linux |\n| `defender.enrolled` | boolean | windows, macos, linux |\n| `defender.entra_device_id` | string | windows, macos, linux |\n| `defender.entra_joined` | boolean | windows, macos, linux |\n| `defender.exclusion_reason` | enum_string | windows, macos, linux |\n| `defender.exposure_level` | enum_string | windows, macos, linux |\n| `defender.first_seen_at` | datetime | windows, macos, linux |\n| `defender.health_status` | enum_string | windows, macos, linux |\n| `defender.ip_addresses` | json | windows, macos, linux |\n| `defender.is_excluded` | boolean | windows, macos, linux |\n| `defender.is_potential_duplication` | boolean | windows, macos, linux |\n| `defender.last_external_ip_address` | ip | windows, macos, linux |\n| `defender.last_ip_address` | ip | windows, macos, linux |\n| `defender.last_seen_at` | datetime | windows, macos, linux |\n| `defender.machine_tags` | string_array | windows, macos, linux |\n| `defender.managed_by` | enum_string | windows, macos, linux |\n| `defender.managed_by_status` | enum_string | windows, macos, linux |\n| `defender.onboarding_status` | enum_string | windows, macos, linux |\n| `defender.os_architecture` | enum_string | windows, macos, linux |\n| `defender.os_build` | integer | windows, macos, linux |\n| `defender.os_platform` | enum_string | windows, macos, linux |\n| `defender.os_processor` | string | windows, macos, linux |\n| `defender.os_up_to_date` | boolean | macos |\n| `defender.rbac_group_id` | integer | windows, macos, linux |\n| `defender.rbac_group_name` | string | windows, macos, linux |\n| `defender.risk_score` | enum_string | windows, macos, linux |\n| `defender.version` | string | windows, macos, linux |\n| `defender.vm_cloud_provider` | string | windows, macos, linux |\n| `defender.vm_id` | string | windows, macos, linux |\n| `defender.vm_resource_id` | string | windows, macos, linux |\n| `defender.vm_subscription_id` | string | windows, macos, linux |\n\n### firezone fields\n\n| Field | Type | Platforms |\n| --- | --- | --- |\n| `firezone.device_serial` | string | windows, macos, linux, ios, android |\n| `firezone.device_uuid` | string | windows, macos, linux, ios, android |\n| `firezone.hostname` | string | windows, macos, linux, ios, android |\n| `firezone.identifier_for_vendor` | string | windows, macos, linux, ios, android |\n| `firezone.ipv4` | ipv4 | windows, macos, linux, ios, android |\n| `firezone.ipv6` | ipv6 | windows, macos, linux, ios, android |\n| `firezone.last_attested_at` | datetime | windows, macos, linux, ios, android |\n| `firezone.last_attested_cert_fingerprint` | string | windows, macos, linux, ios, android |\n| `firezone.last_attested_cert_serial` | string | windows, macos, linux, ios, android |\n| `firezone.last_attested_device_serial` | string | windows, macos, linux, ios, android |\n| `firezone.last_attested_device_uuid` | string | windows, macos, linux, ios, android |\n| `firezone.last_attested_mdm_device_id` | string | windows, macos, linux, ios, android |\n| `firezone.last_seen_remote_ip_location_city` | string | windows, macos, linux, ios, android |\n| `firezone.last_seen_user_agent` | string | windows, macos, linux, ios, android |\n| `firezone.last_seen_version` | version | windows, macos, linux, ios, android |\n| `firezone.name` | string | windows, macos, linux, ios, android |\n\n### intune fields\n\n| Field | Type | Platforms |\n| --- | --- | --- |\n| `intune.android_security_patch_level` | datetime | windows, macos, ios, android |\n| `intune.attestation_bit_locker_enabled` | boolean | windows |\n| `intune.attestation_boot_app_security_version` | version | windows |\n| `intune.attestation_boot_debugging` | boolean | windows |\n| `intune.attestation_boot_manager_security_version` | version | windows |\n| `intune.attestation_boot_manager_version` | version | windows |\n| `intune.attestation_boot_revision_list_info` | string | windows |\n| `intune.attestation_code_integrity` | boolean | windows |\n| `intune.attestation_code_integrity_check_version` | version | windows |\n| `intune.attestation_code_integrity_policy` | string | windows |\n| `intune.attestation_content_version` | version | windows |\n| `intune.attestation_data_execution_policy_enabled` | boolean | windows |\n| `intune.attestation_early_launch_anti_malware_driver_protection` | boolean | windows |\n| `intune.attestation_health_status_mismatch_info` | string | windows |\n| `intune.attestation_identity_key` | string | windows |\n| `intune.attestation_issued_at` | datetime | windows |\n| `intune.attestation_operating_system_kernel_debugging` | boolean | windows |\n| `intune.attestation_operating_system_rev_list_info` | string | windows |\n| `intune.attestation_pcr0` | string | windows |\n| `intune.attestation_pcr_hash_algorithm` | string | windows |\n| `intune.attestation_reset_count` | integer | windows |\n| `intune.attestation_restart_count` | integer | windows |\n| `intune.attestation_safe_mode` | boolean | windows |\n| `intune.attestation_secure_boot` | boolean | windows |\n| `intune.attestation_secure_boot_config_policy_fingerprint` | string | windows |\n| `intune.attestation_status` | enum_string | windows |\n| `intune.attestation_supported` | boolean | windows |\n| `intune.attestation_test_signing` | boolean | windows |\n| `intune.attestation_tpm_version` | version | windows |\n| `intune.attestation_virtual_secure_mode` | boolean | windows |\n| `intune.attestation_windows_pe` | boolean | windows |\n| `intune.compliance_grace_period_expiration_at` | datetime | windows, macos, ios, android |\n| `intune.compliance_state` | enum_string | windows, macos, ios, android |\n| `intune.config_manager_compliance_policy` | boolean | windows, macos, ios, android |\n| `intune.config_manager_device_configuration` | boolean | windows, macos, ios, android |\n| `intune.config_manager_inventory` | boolean | windows, macos, ios, android |\n| `intune.config_manager_modern_apps` | boolean | windows, macos, ios, android |\n| `intune.config_manager_resource_access` | boolean | windows, macos, ios, android |\n| `intune.config_manager_windows_update_for_business` | boolean | windows, macos, ios, android |\n| `intune.device_category_display_name` | string | windows, macos, ios, android |\n| `intune.device_enrollment_type` | enum_string | windows, macos, ios, android |\n| `intune.device_name` | string | windows, macos, ios, android |\n| `intune.device_registration_state` | enum_string | windows, macos, ios, android |\n| `intune.eas_activated` | boolean | windows, macos, ios, android |\n| `intune.eas_activated_at` | datetime | windows, macos, ios, android |\n| `intune.eas_device_id` | string | windows, macos, ios, android |\n| `intune.email_address` | string | windows, macos, ios, android |\n| `intune.enrolled` | boolean | windows, macos, ios, android |\n| `intune.enrolled_at` | datetime | windows, macos, ios, android |\n| `intune.enrollment_profile_name` | string | windows, macos, ios, android |\n| `intune.entra_device_id` | string | windows, macos, ios, android |\n| `intune.entra_registered` | boolean | windows, macos, ios, android |\n| `intune.ethernet_mac_address` | string | windows, macos, ios, android |\n| `intune.exchange_access_state` | enum_string | windows, macos, ios, android |\n| `intune.exchange_access_state_reason` | enum_string | windows, macos, ios, android |\n| `intune.exchange_last_successful_sync_at` | datetime | windows, macos, ios, android |\n| `intune.free_storage_space_bytes` | integer | windows, macos, ios, android |\n| `intune.iccid` | string | windows, macos, ios, android |\n| `intune.imei` | string | windows, macos, ios, android |\n| `intune.intune_id` | string | windows, macos, ios, android |\n| `intune.is_encrypted` | boolean | windows, macos, ios, android |\n| `intune.is_supervised` | boolean | macos, ios |\n| `intune.jail_broken` | boolean | ios, android |\n| `intune.last_sync_at` | datetime | windows, macos, ios, android |\n| `intune.managed_device_name` | string | windows, macos, ios, android |\n| `intune.managed_device_owner_type` | enum_string | windows, macos, ios, android |\n| `intune.management_agent` | enum_string | windows, macos, ios, android |\n| `intune.management_certificate_expires_at` | datetime | windows, macos, ios, android |\n| `intune.management_state` | enum_string | windows, macos, ios, android |\n| `intune.manufacturer` | string | windows, macos, ios, android |\n| `intune.meid` | string | windows, macos, ios, android |\n| `intune.model` | string | windows, macos, ios, android |\n| `intune.notes` | string | windows, macos, ios, android |\n| `intune.operating_system` | string | windows, macos, ios, android |\n| `intune.os_up_to_date` | boolean | windows, macos, ios, android |\n| `intune.os_version` | version | windows, macos, ios, android |\n| `intune.partner_reported_threat_state` | enum_string | windows, macos, ios, android |\n| `intune.phone_number` | string | windows, macos, ios, android |\n| `intune.physical_memory_bytes` | integer | windows, macos, ios, android |\n| `intune.require_user_enrollment_approval` | boolean | windows, macos, ios, android |\n| `intune.serial_number` | string | windows, macos, ios, android |\n| `intune.subscriber_carrier` | string | windows, macos, ios, android |\n| `intune.total_storage_space_bytes` | integer | windows, macos, ios, android |\n| `intune.udid` | string | windows, macos, ios, android |\n| `intune.user_display_name` | string | windows, macos, ios, android |\n| `intune.user_id` | string | windows, macos, ios, android |\n| `intune.user_principal_name` | string | windows, macos, ios, android |\n| `intune.wifi_mac_address` | string | windows, macos, ios, android |\n\n### iru fields\n\n| Field | Type | Platforms |\n| --- | --- | --- |\n| `iru.activation_lock_allowed_while_supervised` | boolean | macos, ios |\n| `iru.activation_lock_bypass_code_failed` | boolean | macos, ios |\n| `iru.activation_lock_collected_at` | datetime | macos, ios |\n| `iru.activation_lock_supported` | boolean | macos, ios |\n| `iru.agent_installed` | boolean | macos, ios |\n| `iru.agent_version` | version | macos, ios |\n| `iru.any_signed_os` | boolean | macos, ios |\n| `iru.apple_silicon` | boolean | macos, ios |\n| `iru.asset_tag` | string | macos, ios |\n| `iru.blueprint_id` | string | macos, ios |\n| `iru.blueprint_name` | string | macos, ios |\n| `iru.bootstrap_token_auth` | boolean | macos, ios |\n| `iru.bootstrap_token_escrowed` | boolean | macos, ios |\n| `iru.cellular_technology` | enum_string | macos, ios |\n| `iru.data_roaming` | boolean | macos, ios |\n| `iru.device_activation_lock_enabled` | boolean | macos, ios |\n| `iru.device_capacity_gb` | float | macos, ios |\n| `iru.device_family` | enum_string | macos, ios |\n| `iru.device_name` | string | macos, ios |\n| `iru.display_os_version` | version | macos, ios |\n| `iru.enrolled` | boolean | macos, ios |\n| `iru.external_boot_level` | enum_string | macos |\n| `iru.filevault_collected_at` | datetime | macos, ios |\n| `iru.filevault_enabled` | boolean | macos |\n| `iru.filevault_key_escrowed` | boolean | macos, ios |\n| `iru.filevault_key_rotation_scheduled_at` | datetime | macos, ios |\n| `iru.filevault_key_type` | enum_string | macos |\n| `iru.filevault_regeneration_needed` | boolean | macos, ios |\n| `iru.firewall_allow_signed_applications` | boolean | macos, ios |\n| `iru.firewall_block_all_incoming` | boolean | macos, ios |\n| `iru.firewall_collected_at` | datetime | macos, ios |\n| `iru.firewall_enabled` | boolean | macos |\n| `iru.firewall_logging` | boolean | macos, ios |\n| `iru.firewall_logging_option` | enum_string | macos |\n| `iru.firewall_stealth_mode` | boolean | macos, ios |\n| `iru.firewall_unloading` | boolean | macos, ios |\n| `iru.firewall_version` | version | macos |\n| `iru.first_enrolled_at` | datetime | macos, ios |\n| `iru.gatekeeper_collected_at` | datetime | macos, ios |\n| `iru.gatekeeper_enabled` | boolean | macos |\n| `iru.gatekeeper_opaque_version` | version | macos |\n| `iru.gatekeeper_trusted_developers` | boolean | macos, ios |\n| `iru.gatekeeper_version` | version | macos |\n| `iru.host_name` | string | macos, ios |\n| `iru.hotspot` | boolean | macos, ios |\n| `iru.inventory_collected_at` | datetime | macos, ios |\n| `iru.iru_id` | string | macos, ios |\n| `iru.is_missing` | boolean | macos, ios |\n| `iru.is_removed` | boolean | macos, ios |\n| `iru.kext_requires_bootstrap_token` | boolean | macos, ios |\n| `iru.last_check_in_at` | datetime | macos, ios |\n| `iru.last_enrolled_at` | datetime | macos, ios |\n| `iru.local_hostname` | string | macos, ios |\n| `iru.lost_mode_status` | enum_string | macos, ios |\n| `iru.malware_removal_tool_version` | version | macos |\n| `iru.mdm_enabled` | boolean | macos, ios |\n| `iru.mdm_manages_kext` | boolean | macos, ios |\n| `iru.model` | string | macos, ios |\n| `iru.model_identifier` | string | macos, ios |\n| `iru.model_name` | string | macos, ios |\n| `iru.os_build` | string | macos, ios |\n| `iru.os_name` | string | macos, ios |\n| `iru.os_up_to_date` | boolean | macos, ios |\n| `iru.os_version` | version | macos, ios |\n| `iru.platform` | enum_string | macos, ios |\n| `iru.secure_boot_level` | enum_string | macos |\n| `iru.serial_number` | string | macos, ios |\n| `iru.shared_ipad` | boolean | macos, ios |\n| `iru.sip_enabled` | boolean | macos |\n| `iru.software_update_requires_bootstrap_token` | boolean | macos, ios |\n| `iru.ssv_enabled` | boolean | macos |\n| `iru.startup_settings_collected_at` | datetime | macos, ios |\n| `iru.supplemental_build_version` | string | macos, ios |\n| `iru.supplemental_os_version_extra` | version | macos, ios |\n| `iru.tags` | string_array | macos, ios |\n| `iru.user_activation_lock_enabled` | boolean | macos, ios |\n| `iru.user_email` | string | macos, ios |\n| `iru.user_id` | string | macos, ios |\n| `iru.user_is_archived` | boolean | macos, ios |\n| `iru.user_manages_kext` | boolean | macos, ios |\n| `iru.user_name` | string | macos, ios |\n| `iru.xprotect_version` | version | macos |\n\n### santa fields\n\n| Field | Type | Platforms |\n| --- | --- | --- |\n| `santa.configured_client_mode` | enum_string | macos |\n| `santa.enrolled` | boolean | macos |\n| `santa.first_seen_at` | datetime | macos |\n| `santa.hostname` | string | macos |\n| `santa.last_preflight_at` | datetime | macos |\n| `santa.last_preflight_ip` | ip | macos |\n| `santa.last_seen_client_mode` | enum_string | macos |\n| `santa.last_sync_at` | datetime | macos |\n| `santa.machine_model` | string | macos |\n| `santa.os_build` | string | macos |\n| `santa.os_type` | enum_string | macos |\n| `santa.os_up_to_date` | boolean | macos |\n| `santa.os_version` | version | macos |\n| `santa.primary_user` | string | macos |\n| `santa.primary_user_groups` | string_array | macos |\n| `santa.rule_sync_at` | datetime | macos |\n| `santa.santa_id` | string | macos |\n| `santa.santa_version` | version | macos |\n| `santa.santanetd_version` | version | macos |\n| `santa.serial_number` | string | macos |\n| `santa.sip_status` | integer | macos |\n| `santa.tags` | string_array | macos |\n| `santa.temporary_admin_mode_ends_at` | datetime | macos |\n| `santa.temporary_admin_mode_user` | string | macos |\n| `santa.temporary_monitor_mode_ends_at` | datetime | macos |\n\n### sentinelone fields\n\n| Field | Type | Platforms |\n| --- | --- | --- |\n| `sentinelone.account_name` | string | windows, macos, linux |\n| `sentinelone.active_protection` | string_array | windows, macos, linux |\n| `sentinelone.active_threats` | integer | windows, macos, linux |\n| `sentinelone.ad_computer_distinguished_name` | string | windows, macos, linux |\n| `sentinelone.ad_computer_member_of` | string_array | windows, macos, linux |\n| `sentinelone.ad_last_user_distinguished_name` | string | windows, macos, linux |\n| `sentinelone.ad_last_user_member_of` | string_array | windows, macos, linux |\n| `sentinelone.ad_mail` | string | windows, macos, linux |\n| `sentinelone.ad_user_principal_name` | string | windows, macos, linux |\n| `sentinelone.agent_version` | version | windows, macos, linux |\n| `sentinelone.allow_remote_shell` | boolean | windows, macos, linux |\n| `sentinelone.apps_vulnerability_status` | enum_string | windows, macos, linux |\n| `sentinelone.cloud_providers` | json | windows, macos, linux |\n| `sentinelone.computer_name` | string | windows, macos, linux |\n| `sentinelone.console_migration_status` | enum_string | windows, macos, linux |\n| `sentinelone.core_count` | integer | windows, macos, linux |\n| `sentinelone.cpu_count` | integer | windows, macos, linux |\n| `sentinelone.cpu_id` | string | windows, macos, linux |\n| `sentinelone.detection_state` | enum_string | windows, macos, linux |\n| `sentinelone.domain` | string | windows, macos, linux |\n| `sentinelone.encrypted_applications` | boolean | windows, macos, linux |\n| `sentinelone.enrolled` | boolean | windows, macos, linux |\n| `sentinelone.external_id` | string | windows, macos, linux |\n| `sentinelone.external_ip` | ip | windows, macos, linux |\n| `sentinelone.firewall_enabled` | boolean | windows, macos, linux |\n| `sentinelone.first_full_mode_at` | datetime | windows, macos, linux |\n| `sentinelone.full_disk_scan_updated_at` | datetime | windows, macos, linux |\n| `sentinelone.group_id` | string | windows, macos, linux |\n| `sentinelone.group_ip` | string | windows, macos, linux |\n| `sentinelone.group_name` | string | windows, macos, linux |\n| `sentinelone.has_containerized_workload` | boolean | windows, macos, linux |\n| `sentinelone.in_remote_shell_session` | boolean | windows, macos, linux |\n| `sentinelone.infected` | boolean | windows, macos, linux |\n| `sentinelone.installer_type` | enum_string | windows, macos, linux |\n| `sentinelone.is_active` | boolean | windows, macos, linux |\n| `sentinelone.is_ad_connector` | boolean | windows, macos, linux |\n| `sentinelone.is_decommissioned` | boolean | windows, macos, linux |\n| `sentinelone.is_hyper_automate` | boolean | windows, macos, linux |\n| `sentinelone.is_pending_uninstall` | boolean | windows, macos, linux |\n| `sentinelone.is_uninstalled` | boolean | windows, macos, linux |\n| `sentinelone.is_up_to_date` | boolean | windows, macos, linux |\n| `sentinelone.last_active_at` | datetime | windows, macos, linux |\n| `sentinelone.last_ip_to_management` | ip | windows, macos, linux |\n| `sentinelone.last_logged_in_user_name` | string | windows, macos, linux |\n| `sentinelone.last_successful_scan_at` | datetime | windows, macos, linux |\n| `sentinelone.location_enabled` | boolean | windows, macos, linux |\n| `sentinelone.location_type` | enum_string | windows, macos, linux |\n| `sentinelone.locations` | json | windows, macos, linux |\n| `sentinelone.machine_sid` | string | windows, macos, linux |\n| `sentinelone.machine_type` | enum_string | windows, macos, linux |\n| `sentinelone.missing_permissions` | string_array | windows, macos, linux |\n| `sentinelone.mitigation_mode` | enum_string | windows, macos, linux |\n| `sentinelone.mitigation_mode_suspicious` | enum_string | windows, macos, linux |\n| `sentinelone.model_name` | string | windows, macos, linux |\n| `sentinelone.network_interfaces` | json | windows, macos, linux |\n| `sentinelone.network_quarantine_enabled` | boolean | windows, macos, linux |\n| `sentinelone.network_status` | enum_string | windows, macos, linux |\n| `sentinelone.operational_state` | enum_string | windows, macos, linux |\n| `sentinelone.operational_state_expires_at` | datetime | windows, macos, linux |\n| `sentinelone.os_arch` | enum_string | windows, macos, linux |\n| `sentinelone.os_name` | string | windows, macos, linux |\n| `sentinelone.os_revision` | version | windows, macos, linux |\n| `sentinelone.os_start_time` | datetime | windows, macos, linux |\n| `sentinelone.os_type` | enum_string | windows, macos, linux |\n| `sentinelone.os_up_to_date` | boolean | windows, macos |\n| `sentinelone.os_username` | string | windows, macos, linux |\n| `sentinelone.protected_containers_count` | integer | windows, macos, linux |\n| `sentinelone.protected_pods_count` | integer | windows, macos, linux |\n| `sentinelone.protected_tasks_count` | integer | windows, macos, linux |\n| `sentinelone.proxy_console` | boolean | windows, macos, linux |\n| `sentinelone.proxy_deep_visibility` | boolean | windows, macos, linux |\n| `sentinelone.proxy_method` | enum_string | windows, macos, linux |\n| `sentinelone.proxy_pac_file_usage` | boolean | windows, macos, linux |\n| `sentinelone.ranger_status` | enum_string | windows, macos, linux |\n| `sentinelone.ranger_version` | version | windows, macos, linux |\n| `sentinelone.registered_at` | datetime | windows, macos, linux |\n| `sentinelone.remote_profiling_state` | enum_string | windows, macos, linux |\n| `sentinelone.remote_profiling_state_expires_at` | datetime | windows, macos, linux |\n| `sentinelone.scan_aborted_at` | datetime | windows, macos, linux |\n| `sentinelone.scan_finished_at` | datetime | windows, macos, linux |\n| `sentinelone.scan_started_at` | datetime | windows, macos, linux |\n| `sentinelone.scan_status` | enum_string | windows, macos, linux |\n| `sentinelone.sentinelone_account_id` | string | windows, macos, linux |\n| `sentinelone.sentinelone_id` | string | windows, macos, linux |\n| `sentinelone.serial_number` | string | windows, macos, linux |\n| `sentinelone.site_id` | string | windows, macos, linux |\n| `sentinelone.site_name` | string | windows, macos, linux |\n| `sentinelone.storage_name` | string | windows, macos, linux |\n| `sentinelone.storage_type` | string | windows, macos, linux |\n| `sentinelone.tags` | json | windows, macos, linux |\n| `sentinelone.threat_reboot_required` | boolean | windows, macos, linux |\n| `sentinelone.total_memory` | integer | windows, macos, linux |\n| `sentinelone.user_actions_needed` | string_array | windows, macos, linux |\n| `sentinelone.uuid` | string | windows, macos, linux |\n\n### sophos fields\n\n| Field | Type | Platforms |\n| --- | --- | --- |\n| `sophos.assigned_products` | json | windows, macos, linux |\n| `sophos.associated_person_id` | string | windows, macos, linux |\n| `sophos.associated_person_name` | string | windows, macos, linux |\n| `sophos.associated_person_via_login` | string | windows, macos, linux |\n| `sophos.cloned` | boolean | windows, macos, linux |\n| `sophos.cloud_instance_id` | string | windows, macos, linux |\n| `sophos.cloud_provider` | enum_string | windows, macos, linux |\n| `sophos.device_software` | json | windows, macos, linux |\n| `sophos.encryption_overall_status` | enum_string | windows, macos, linux |\n| `sophos.encryption_volumes` | json | windows, macos, linux |\n| `sophos.enrolled` | boolean | windows, macos, linux |\n| `sophos.group_hierarchy` | json | windows, macos, linux |\n| `sophos.group_id` | string | windows, macos, linux |\n| `sophos.group_name` | string | windows, macos, linux |\n| `sophos.health_overall` | enum_string | windows, macos, linux |\n| `sophos.health_service_details` | json | windows, macos, linux |\n| `sophos.health_services_status` | enum_string | windows, macos, linux |\n| `sophos.health_threats_status` | enum_string | windows, macos, linux |\n| `sophos.hostname` | string | windows, macos, linux |\n| `sophos.ipv4_addresses` | string_array | windows, macos, linux |\n| `sophos.ipv6_addresses` | string_array | windows, macos, linux |\n| `sophos.isolation_admin_isolated` | boolean | windows, macos, linux |\n| `sophos.isolation_self_isolated` | boolean | windows, macos, linux |\n| `sophos.isolation_status` | enum_string | windows, macos, linux |\n| `sophos.last_agent_update_at` | datetime | windows, macos, linux |\n| `sophos.last_os_update_at` | datetime | windows, macos, linux |\n| `sophos.last_seen_at` | datetime | windows, macos, linux |\n| `sophos.lockdown_status` | enum_string | windows, macos, linux |\n| `sophos.mac_addresses` | string_array | windows, macos, linux |\n| `sophos.online` | boolean | windows, macos, linux |\n| `sophos.os_build` | integer | windows, macos, linux |\n| `sophos.os_is_server` | boolean | windows, macos, linux |\n| `sophos.os_major_version` | integer | windows, macos, linux |\n| `sophos.os_minor_version` | integer | windows, macos, linux |\n| `sophos.os_name` | string | windows, macos, linux |\n| `sophos.os_platform` | enum_string | windows, macos, linux |\n| `sophos.os_up_to_date` | boolean | macos |\n| `sophos.packages` | json | windows, macos, linux |\n| `sophos.serial_number` | string | windows, macos, linux |\n| `sophos.sophos_id` | string | windows, macos, linux |\n| `sophos.tags` | json | windows, macos, linux |\n| `sophos.tamper_protection_enabled` | boolean | windows, macos, linux |\n| `sophos.tamper_protection_supported` | boolean | windows, macos, linux |\n| `sophos.type` | enum_string | windows, macos, linux |",
  ],
  PolicyPostureAndSchema: [
    { and: ['PolicyPostureNodeSchema[]', '&', '1 <= unknown[] <= 100'], '+': 'reject' },
    '@',
    'Every applicable child expression must hold. Contains no other keys.',
  ],
}).export().PolicyPostureNodeSchema

export type PolicyPostureNode = typeof PolicyPostureNodeSchema.infer

export const PolicyPostureAndSchema = scope({
  PolicyPostureLeafSchema: PolicyPostureLeafSchema,
  PolicyPostureNotSchema: [
    { not: 'PolicyPostureNodeSchema', '+': 'reject' },
    '@',
    'Negates one applicable expression. Contains no other keys.',
  ],
  PolicyPostureOrSchema: [
    { or: ['PolicyPostureNodeSchema[]', '&', '1 <= unknown[] <= 100'], '+': 'reject' },
    '@',
    'At least one applicable child expression must hold. Contains no other keys.',
  ],
  PolicyPostureNodeSchema: [
    'PolicyPostureAndSchema | PolicyPostureOrSchema | PolicyPostureNotSchema | PolicyPostureLeafSchema',
    '@',
    "One node of a Policy's device posture expression. A node has exactly one\nof these shapes:\n\n* `and`: a non-empty list of nodes that must all hold.\n* `or`: a non-empty list of nodes of which at least one must hold.\n* `not`: a node that must not hold.\n* a leaf: a `field`, an `op`, and for most operators a `value`.\n\nA leaf's `field` is `<provider>.<attribute>`, such as\n`intune.compliance_state` or `firezone.last_seen_version`. The provider\nis one of `firezone` (the connecting device's own record), `intune`,\n`iru`, `defender`, `santa`, `sentinelone` or `sophos`. The attribute is\none of that provider's synced device attributes. Every synced provider also has a\nboolean `enrolled` that is true when the provider knows the device.\n\nThe attribute's type decides which operators apply and what `value`\nmust be:\n\n* strings: `is`, `is_not`, `is_in`, `is_not_in`, `contains`,\n  `does_not_contain`, `starts_with`, `ends_with`, `matches`,\n  `does_not_match`. Comparisons ignore case. `is_in` and `is_not_in`\n  take a list of strings. `matches` and `does_not_match` take a regular\n  expression.\n* booleans: `is` with `true` or `false`.\n* numbers: `eq`, `ne`, `gt`, `gte`, `lt`, `lte`.\n* versions: `is`, `is_not`, `gt`, `gte`, `lt`, `lte`, compared segment\n  by segment, so `14.4` equals `14.4.0`.\n* timestamps: `before` and `after` with an ISO 8601 datetime such as\n  `2026-01-01T00:00:00Z`; `within_last` and `not_within_last` with an\n  ISO 8601 duration such as `PT24H` or `P30D`. A date-only attribute\n  counts as the start of that day in UTC.\n* IP addresses: `is_in_cidr` and `is_not_in_cidr` with a list of CIDRs.\n  `firezone.ipv4` takes IPv4 CIDRs only and `firezone.ipv6` IPv6 only.\n* lists of strings: `contains`, `does_not_contain`, `contains_any_of`,\n  `contains_all_of`, `is_empty`, `is_not_empty`.\n* JSON attributes: `is_empty`, `is_not_empty`.\n\nThe value `@latest` on `firezone.last_seen_version` stands for the newest\nClient release for the device's platform.\n\n`enum_string` uses the string operators; `integer` and `float` use the\nnumeric operators. `string_array` values use a single string for `contains`\nand `does_not_contain`, or a non-empty string list for `contains_any_of`\nand `contains_all_of`.\n\nEvery attribute also accepts `exists` and `does_not_exist`. These and\n`is_empty` / `is_not_empty` take no value: omit `value` or set it to null.\nMissing attributes fail every operator except `does_not_exist`, including\nnegative operators such as `is_not`. A missing provider is evaluated as\none empty row. Its synthetic `enrolled` field is false, so `enrolled is\nfalse` can explicitly match an unenrolled device. `not` negates the\nresult and can also match missing data; use a positive `enrolled is true`\ncheck when enrollment is required.\n\nThe device's platform comes from its matched provider records, such as\nthe operating system an MDM or EDR reports. Leaves that do not apply to\nthat platform are removed before evaluation, including inside `or` and\n`not`. An expression with no applicable leaves passes. A provider with a\nmatched record keeps its leaves, except leaves on fields narrower than\nthe provider. If no record names a platform, no leaves are removed. Each\nfield lists the platforms it applies to.\nProvider `os_up_to_date` fields are computed from known OS releases;\nthey are not raw provider attributes.\n\nWhen a device matches more than one record of a provider, a leaf holds\nwhen any record satisfies it. Set `rows` to `all` to require every\nrecord. Different leaves may match different provider rows; `and` does\nnot require one row to satisfy all leaves. `rows` is not allowed for\n`firezone`, which always describes exactly one connecting device.\n\nExpressions allow at most 10 nested boolean levels and 100 leaves.\nList values contain 1–100 items; strings are at most 1024 bytes and\nregular expressions at most 256 bytes. Unknown fields, incompatible\noperators, invalid values, and exceeded limits return HTTP 422 with\na path in `validation_errors.postures`.\n\n`GET /posture_fields` lists the same fields as structured data.\n\nSupported fields (generated from the same registry used for validation):\n\n### defender fields\n\n| Field | Type | Platforms |\n| --- | --- | --- |\n| `defender.agent_version` | version | windows, macos, linux |\n| `defender.computer_dns_name` | string | windows, macos, linux |\n| `defender.defender_id` | string | windows, macos, linux |\n| `defender.device_value` | enum_string | windows, macos, linux |\n| `defender.enrolled` | boolean | windows, macos, linux |\n| `defender.entra_device_id` | string | windows, macos, linux |\n| `defender.entra_joined` | boolean | windows, macos, linux |\n| `defender.exclusion_reason` | enum_string | windows, macos, linux |\n| `defender.exposure_level` | enum_string | windows, macos, linux |\n| `defender.first_seen_at` | datetime | windows, macos, linux |\n| `defender.health_status` | enum_string | windows, macos, linux |\n| `defender.ip_addresses` | json | windows, macos, linux |\n| `defender.is_excluded` | boolean | windows, macos, linux |\n| `defender.is_potential_duplication` | boolean | windows, macos, linux |\n| `defender.last_external_ip_address` | ip | windows, macos, linux |\n| `defender.last_ip_address` | ip | windows, macos, linux |\n| `defender.last_seen_at` | datetime | windows, macos, linux |\n| `defender.machine_tags` | string_array | windows, macos, linux |\n| `defender.managed_by` | enum_string | windows, macos, linux |\n| `defender.managed_by_status` | enum_string | windows, macos, linux |\n| `defender.onboarding_status` | enum_string | windows, macos, linux |\n| `defender.os_architecture` | enum_string | windows, macos, linux |\n| `defender.os_build` | integer | windows, macos, linux |\n| `defender.os_platform` | enum_string | windows, macos, linux |\n| `defender.os_processor` | string | windows, macos, linux |\n| `defender.os_up_to_date` | boolean | macos |\n| `defender.rbac_group_id` | integer | windows, macos, linux |\n| `defender.rbac_group_name` | string | windows, macos, linux |\n| `defender.risk_score` | enum_string | windows, macos, linux |\n| `defender.version` | string | windows, macos, linux |\n| `defender.vm_cloud_provider` | string | windows, macos, linux |\n| `defender.vm_id` | string | windows, macos, linux |\n| `defender.vm_resource_id` | string | windows, macos, linux |\n| `defender.vm_subscription_id` | string | windows, macos, linux |\n\n### firezone fields\n\n| Field | Type | Platforms |\n| --- | --- | --- |\n| `firezone.device_serial` | string | windows, macos, linux, ios, android |\n| `firezone.device_uuid` | string | windows, macos, linux, ios, android |\n| `firezone.hostname` | string | windows, macos, linux, ios, android |\n| `firezone.identifier_for_vendor` | string | windows, macos, linux, ios, android |\n| `firezone.ipv4` | ipv4 | windows, macos, linux, ios, android |\n| `firezone.ipv6` | ipv6 | windows, macos, linux, ios, android |\n| `firezone.last_attested_at` | datetime | windows, macos, linux, ios, android |\n| `firezone.last_attested_cert_fingerprint` | string | windows, macos, linux, ios, android |\n| `firezone.last_attested_cert_serial` | string | windows, macos, linux, ios, android |\n| `firezone.last_attested_device_serial` | string | windows, macos, linux, ios, android |\n| `firezone.last_attested_device_uuid` | string | windows, macos, linux, ios, android |\n| `firezone.last_attested_mdm_device_id` | string | windows, macos, linux, ios, android |\n| `firezone.last_seen_remote_ip_location_city` | string | windows, macos, linux, ios, android |\n| `firezone.last_seen_user_agent` | string | windows, macos, linux, ios, android |\n| `firezone.last_seen_version` | version | windows, macos, linux, ios, android |\n| `firezone.name` | string | windows, macos, linux, ios, android |\n\n### intune fields\n\n| Field | Type | Platforms |\n| --- | --- | --- |\n| `intune.android_security_patch_level` | datetime | windows, macos, ios, android |\n| `intune.attestation_bit_locker_enabled` | boolean | windows |\n| `intune.attestation_boot_app_security_version` | version | windows |\n| `intune.attestation_boot_debugging` | boolean | windows |\n| `intune.attestation_boot_manager_security_version` | version | windows |\n| `intune.attestation_boot_manager_version` | version | windows |\n| `intune.attestation_boot_revision_list_info` | string | windows |\n| `intune.attestation_code_integrity` | boolean | windows |\n| `intune.attestation_code_integrity_check_version` | version | windows |\n| `intune.attestation_code_integrity_policy` | string | windows |\n| `intune.attestation_content_version` | version | windows |\n| `intune.attestation_data_execution_policy_enabled` | boolean | windows |\n| `intune.attestation_early_launch_anti_malware_driver_protection` | boolean | windows |\n| `intune.attestation_health_status_mismatch_info` | string | windows |\n| `intune.attestation_identity_key` | string | windows |\n| `intune.attestation_issued_at` | datetime | windows |\n| `intune.attestation_operating_system_kernel_debugging` | boolean | windows |\n| `intune.attestation_operating_system_rev_list_info` | string | windows |\n| `intune.attestation_pcr0` | string | windows |\n| `intune.attestation_pcr_hash_algorithm` | string | windows |\n| `intune.attestation_reset_count` | integer | windows |\n| `intune.attestation_restart_count` | integer | windows |\n| `intune.attestation_safe_mode` | boolean | windows |\n| `intune.attestation_secure_boot` | boolean | windows |\n| `intune.attestation_secure_boot_config_policy_fingerprint` | string | windows |\n| `intune.attestation_status` | enum_string | windows |\n| `intune.attestation_supported` | boolean | windows |\n| `intune.attestation_test_signing` | boolean | windows |\n| `intune.attestation_tpm_version` | version | windows |\n| `intune.attestation_virtual_secure_mode` | boolean | windows |\n| `intune.attestation_windows_pe` | boolean | windows |\n| `intune.compliance_grace_period_expiration_at` | datetime | windows, macos, ios, android |\n| `intune.compliance_state` | enum_string | windows, macos, ios, android |\n| `intune.config_manager_compliance_policy` | boolean | windows, macos, ios, android |\n| `intune.config_manager_device_configuration` | boolean | windows, macos, ios, android |\n| `intune.config_manager_inventory` | boolean | windows, macos, ios, android |\n| `intune.config_manager_modern_apps` | boolean | windows, macos, ios, android |\n| `intune.config_manager_resource_access` | boolean | windows, macos, ios, android |\n| `intune.config_manager_windows_update_for_business` | boolean | windows, macos, ios, android |\n| `intune.device_category_display_name` | string | windows, macos, ios, android |\n| `intune.device_enrollment_type` | enum_string | windows, macos, ios, android |\n| `intune.device_name` | string | windows, macos, ios, android |\n| `intune.device_registration_state` | enum_string | windows, macos, ios, android |\n| `intune.eas_activated` | boolean | windows, macos, ios, android |\n| `intune.eas_activated_at` | datetime | windows, macos, ios, android |\n| `intune.eas_device_id` | string | windows, macos, ios, android |\n| `intune.email_address` | string | windows, macos, ios, android |\n| `intune.enrolled` | boolean | windows, macos, ios, android |\n| `intune.enrolled_at` | datetime | windows, macos, ios, android |\n| `intune.enrollment_profile_name` | string | windows, macos, ios, android |\n| `intune.entra_device_id` | string | windows, macos, ios, android |\n| `intune.entra_registered` | boolean | windows, macos, ios, android |\n| `intune.ethernet_mac_address` | string | windows, macos, ios, android |\n| `intune.exchange_access_state` | enum_string | windows, macos, ios, android |\n| `intune.exchange_access_state_reason` | enum_string | windows, macos, ios, android |\n| `intune.exchange_last_successful_sync_at` | datetime | windows, macos, ios, android |\n| `intune.free_storage_space_bytes` | integer | windows, macos, ios, android |\n| `intune.iccid` | string | windows, macos, ios, android |\n| `intune.imei` | string | windows, macos, ios, android |\n| `intune.intune_id` | string | windows, macos, ios, android |\n| `intune.is_encrypted` | boolean | windows, macos, ios, android |\n| `intune.is_supervised` | boolean | macos, ios |\n| `intune.jail_broken` | boolean | ios, android |\n| `intune.last_sync_at` | datetime | windows, macos, ios, android |\n| `intune.managed_device_name` | string | windows, macos, ios, android |\n| `intune.managed_device_owner_type` | enum_string | windows, macos, ios, android |\n| `intune.management_agent` | enum_string | windows, macos, ios, android |\n| `intune.management_certificate_expires_at` | datetime | windows, macos, ios, android |\n| `intune.management_state` | enum_string | windows, macos, ios, android |\n| `intune.manufacturer` | string | windows, macos, ios, android |\n| `intune.meid` | string | windows, macos, ios, android |\n| `intune.model` | string | windows, macos, ios, android |\n| `intune.notes` | string | windows, macos, ios, android |\n| `intune.operating_system` | string | windows, macos, ios, android |\n| `intune.os_up_to_date` | boolean | windows, macos, ios, android |\n| `intune.os_version` | version | windows, macos, ios, android |\n| `intune.partner_reported_threat_state` | enum_string | windows, macos, ios, android |\n| `intune.phone_number` | string | windows, macos, ios, android |\n| `intune.physical_memory_bytes` | integer | windows, macos, ios, android |\n| `intune.require_user_enrollment_approval` | boolean | windows, macos, ios, android |\n| `intune.serial_number` | string | windows, macos, ios, android |\n| `intune.subscriber_carrier` | string | windows, macos, ios, android |\n| `intune.total_storage_space_bytes` | integer | windows, macos, ios, android |\n| `intune.udid` | string | windows, macos, ios, android |\n| `intune.user_display_name` | string | windows, macos, ios, android |\n| `intune.user_id` | string | windows, macos, ios, android |\n| `intune.user_principal_name` | string | windows, macos, ios, android |\n| `intune.wifi_mac_address` | string | windows, macos, ios, android |\n\n### iru fields\n\n| Field | Type | Platforms |\n| --- | --- | --- |\n| `iru.activation_lock_allowed_while_supervised` | boolean | macos, ios |\n| `iru.activation_lock_bypass_code_failed` | boolean | macos, ios |\n| `iru.activation_lock_collected_at` | datetime | macos, ios |\n| `iru.activation_lock_supported` | boolean | macos, ios |\n| `iru.agent_installed` | boolean | macos, ios |\n| `iru.agent_version` | version | macos, ios |\n| `iru.any_signed_os` | boolean | macos, ios |\n| `iru.apple_silicon` | boolean | macos, ios |\n| `iru.asset_tag` | string | macos, ios |\n| `iru.blueprint_id` | string | macos, ios |\n| `iru.blueprint_name` | string | macos, ios |\n| `iru.bootstrap_token_auth` | boolean | macos, ios |\n| `iru.bootstrap_token_escrowed` | boolean | macos, ios |\n| `iru.cellular_technology` | enum_string | macos, ios |\n| `iru.data_roaming` | boolean | macos, ios |\n| `iru.device_activation_lock_enabled` | boolean | macos, ios |\n| `iru.device_capacity_gb` | float | macos, ios |\n| `iru.device_family` | enum_string | macos, ios |\n| `iru.device_name` | string | macos, ios |\n| `iru.display_os_version` | version | macos, ios |\n| `iru.enrolled` | boolean | macos, ios |\n| `iru.external_boot_level` | enum_string | macos |\n| `iru.filevault_collected_at` | datetime | macos, ios |\n| `iru.filevault_enabled` | boolean | macos |\n| `iru.filevault_key_escrowed` | boolean | macos, ios |\n| `iru.filevault_key_rotation_scheduled_at` | datetime | macos, ios |\n| `iru.filevault_key_type` | enum_string | macos |\n| `iru.filevault_regeneration_needed` | boolean | macos, ios |\n| `iru.firewall_allow_signed_applications` | boolean | macos, ios |\n| `iru.firewall_block_all_incoming` | boolean | macos, ios |\n| `iru.firewall_collected_at` | datetime | macos, ios |\n| `iru.firewall_enabled` | boolean | macos |\n| `iru.firewall_logging` | boolean | macos, ios |\n| `iru.firewall_logging_option` | enum_string | macos |\n| `iru.firewall_stealth_mode` | boolean | macos, ios |\n| `iru.firewall_unloading` | boolean | macos, ios |\n| `iru.firewall_version` | version | macos |\n| `iru.first_enrolled_at` | datetime | macos, ios |\n| `iru.gatekeeper_collected_at` | datetime | macos, ios |\n| `iru.gatekeeper_enabled` | boolean | macos |\n| `iru.gatekeeper_opaque_version` | version | macos |\n| `iru.gatekeeper_trusted_developers` | boolean | macos, ios |\n| `iru.gatekeeper_version` | version | macos |\n| `iru.host_name` | string | macos, ios |\n| `iru.hotspot` | boolean | macos, ios |\n| `iru.inventory_collected_at` | datetime | macos, ios |\n| `iru.iru_id` | string | macos, ios |\n| `iru.is_missing` | boolean | macos, ios |\n| `iru.is_removed` | boolean | macos, ios |\n| `iru.kext_requires_bootstrap_token` | boolean | macos, ios |\n| `iru.last_check_in_at` | datetime | macos, ios |\n| `iru.last_enrolled_at` | datetime | macos, ios |\n| `iru.local_hostname` | string | macos, ios |\n| `iru.lost_mode_status` | enum_string | macos, ios |\n| `iru.malware_removal_tool_version` | version | macos |\n| `iru.mdm_enabled` | boolean | macos, ios |\n| `iru.mdm_manages_kext` | boolean | macos, ios |\n| `iru.model` | string | macos, ios |\n| `iru.model_identifier` | string | macos, ios |\n| `iru.model_name` | string | macos, ios |\n| `iru.os_build` | string | macos, ios |\n| `iru.os_name` | string | macos, ios |\n| `iru.os_up_to_date` | boolean | macos, ios |\n| `iru.os_version` | version | macos, ios |\n| `iru.platform` | enum_string | macos, ios |\n| `iru.secure_boot_level` | enum_string | macos |\n| `iru.serial_number` | string | macos, ios |\n| `iru.shared_ipad` | boolean | macos, ios |\n| `iru.sip_enabled` | boolean | macos |\n| `iru.software_update_requires_bootstrap_token` | boolean | macos, ios |\n| `iru.ssv_enabled` | boolean | macos |\n| `iru.startup_settings_collected_at` | datetime | macos, ios |\n| `iru.supplemental_build_version` | string | macos, ios |\n| `iru.supplemental_os_version_extra` | version | macos, ios |\n| `iru.tags` | string_array | macos, ios |\n| `iru.user_activation_lock_enabled` | boolean | macos, ios |\n| `iru.user_email` | string | macos, ios |\n| `iru.user_id` | string | macos, ios |\n| `iru.user_is_archived` | boolean | macos, ios |\n| `iru.user_manages_kext` | boolean | macos, ios |\n| `iru.user_name` | string | macos, ios |\n| `iru.xprotect_version` | version | macos |\n\n### santa fields\n\n| Field | Type | Platforms |\n| --- | --- | --- |\n| `santa.configured_client_mode` | enum_string | macos |\n| `santa.enrolled` | boolean | macos |\n| `santa.first_seen_at` | datetime | macos |\n| `santa.hostname` | string | macos |\n| `santa.last_preflight_at` | datetime | macos |\n| `santa.last_preflight_ip` | ip | macos |\n| `santa.last_seen_client_mode` | enum_string | macos |\n| `santa.last_sync_at` | datetime | macos |\n| `santa.machine_model` | string | macos |\n| `santa.os_build` | string | macos |\n| `santa.os_type` | enum_string | macos |\n| `santa.os_up_to_date` | boolean | macos |\n| `santa.os_version` | version | macos |\n| `santa.primary_user` | string | macos |\n| `santa.primary_user_groups` | string_array | macos |\n| `santa.rule_sync_at` | datetime | macos |\n| `santa.santa_id` | string | macos |\n| `santa.santa_version` | version | macos |\n| `santa.santanetd_version` | version | macos |\n| `santa.serial_number` | string | macos |\n| `santa.sip_status` | integer | macos |\n| `santa.tags` | string_array | macos |\n| `santa.temporary_admin_mode_ends_at` | datetime | macos |\n| `santa.temporary_admin_mode_user` | string | macos |\n| `santa.temporary_monitor_mode_ends_at` | datetime | macos |\n\n### sentinelone fields\n\n| Field | Type | Platforms |\n| --- | --- | --- |\n| `sentinelone.account_name` | string | windows, macos, linux |\n| `sentinelone.active_protection` | string_array | windows, macos, linux |\n| `sentinelone.active_threats` | integer | windows, macos, linux |\n| `sentinelone.ad_computer_distinguished_name` | string | windows, macos, linux |\n| `sentinelone.ad_computer_member_of` | string_array | windows, macos, linux |\n| `sentinelone.ad_last_user_distinguished_name` | string | windows, macos, linux |\n| `sentinelone.ad_last_user_member_of` | string_array | windows, macos, linux |\n| `sentinelone.ad_mail` | string | windows, macos, linux |\n| `sentinelone.ad_user_principal_name` | string | windows, macos, linux |\n| `sentinelone.agent_version` | version | windows, macos, linux |\n| `sentinelone.allow_remote_shell` | boolean | windows, macos, linux |\n| `sentinelone.apps_vulnerability_status` | enum_string | windows, macos, linux |\n| `sentinelone.cloud_providers` | json | windows, macos, linux |\n| `sentinelone.computer_name` | string | windows, macos, linux |\n| `sentinelone.console_migration_status` | enum_string | windows, macos, linux |\n| `sentinelone.core_count` | integer | windows, macos, linux |\n| `sentinelone.cpu_count` | integer | windows, macos, linux |\n| `sentinelone.cpu_id` | string | windows, macos, linux |\n| `sentinelone.detection_state` | enum_string | windows, macos, linux |\n| `sentinelone.domain` | string | windows, macos, linux |\n| `sentinelone.encrypted_applications` | boolean | windows, macos, linux |\n| `sentinelone.enrolled` | boolean | windows, macos, linux |\n| `sentinelone.external_id` | string | windows, macos, linux |\n| `sentinelone.external_ip` | ip | windows, macos, linux |\n| `sentinelone.firewall_enabled` | boolean | windows, macos, linux |\n| `sentinelone.first_full_mode_at` | datetime | windows, macos, linux |\n| `sentinelone.full_disk_scan_updated_at` | datetime | windows, macos, linux |\n| `sentinelone.group_id` | string | windows, macos, linux |\n| `sentinelone.group_ip` | string | windows, macos, linux |\n| `sentinelone.group_name` | string | windows, macos, linux |\n| `sentinelone.has_containerized_workload` | boolean | windows, macos, linux |\n| `sentinelone.in_remote_shell_session` | boolean | windows, macos, linux |\n| `sentinelone.infected` | boolean | windows, macos, linux |\n| `sentinelone.installer_type` | enum_string | windows, macos, linux |\n| `sentinelone.is_active` | boolean | windows, macos, linux |\n| `sentinelone.is_ad_connector` | boolean | windows, macos, linux |\n| `sentinelone.is_decommissioned` | boolean | windows, macos, linux |\n| `sentinelone.is_hyper_automate` | boolean | windows, macos, linux |\n| `sentinelone.is_pending_uninstall` | boolean | windows, macos, linux |\n| `sentinelone.is_uninstalled` | boolean | windows, macos, linux |\n| `sentinelone.is_up_to_date` | boolean | windows, macos, linux |\n| `sentinelone.last_active_at` | datetime | windows, macos, linux |\n| `sentinelone.last_ip_to_management` | ip | windows, macos, linux |\n| `sentinelone.last_logged_in_user_name` | string | windows, macos, linux |\n| `sentinelone.last_successful_scan_at` | datetime | windows, macos, linux |\n| `sentinelone.location_enabled` | boolean | windows, macos, linux |\n| `sentinelone.location_type` | enum_string | windows, macos, linux |\n| `sentinelone.locations` | json | windows, macos, linux |\n| `sentinelone.machine_sid` | string | windows, macos, linux |\n| `sentinelone.machine_type` | enum_string | windows, macos, linux |\n| `sentinelone.missing_permissions` | string_array | windows, macos, linux |\n| `sentinelone.mitigation_mode` | enum_string | windows, macos, linux |\n| `sentinelone.mitigation_mode_suspicious` | enum_string | windows, macos, linux |\n| `sentinelone.model_name` | string | windows, macos, linux |\n| `sentinelone.network_interfaces` | json | windows, macos, linux |\n| `sentinelone.network_quarantine_enabled` | boolean | windows, macos, linux |\n| `sentinelone.network_status` | enum_string | windows, macos, linux |\n| `sentinelone.operational_state` | enum_string | windows, macos, linux |\n| `sentinelone.operational_state_expires_at` | datetime | windows, macos, linux |\n| `sentinelone.os_arch` | enum_string | windows, macos, linux |\n| `sentinelone.os_name` | string | windows, macos, linux |\n| `sentinelone.os_revision` | version | windows, macos, linux |\n| `sentinelone.os_start_time` | datetime | windows, macos, linux |\n| `sentinelone.os_type` | enum_string | windows, macos, linux |\n| `sentinelone.os_up_to_date` | boolean | windows, macos |\n| `sentinelone.os_username` | string | windows, macos, linux |\n| `sentinelone.protected_containers_count` | integer | windows, macos, linux |\n| `sentinelone.protected_pods_count` | integer | windows, macos, linux |\n| `sentinelone.protected_tasks_count` | integer | windows, macos, linux |\n| `sentinelone.proxy_console` | boolean | windows, macos, linux |\n| `sentinelone.proxy_deep_visibility` | boolean | windows, macos, linux |\n| `sentinelone.proxy_method` | enum_string | windows, macos, linux |\n| `sentinelone.proxy_pac_file_usage` | boolean | windows, macos, linux |\n| `sentinelone.ranger_status` | enum_string | windows, macos, linux |\n| `sentinelone.ranger_version` | version | windows, macos, linux |\n| `sentinelone.registered_at` | datetime | windows, macos, linux |\n| `sentinelone.remote_profiling_state` | enum_string | windows, macos, linux |\n| `sentinelone.remote_profiling_state_expires_at` | datetime | windows, macos, linux |\n| `sentinelone.scan_aborted_at` | datetime | windows, macos, linux |\n| `sentinelone.scan_finished_at` | datetime | windows, macos, linux |\n| `sentinelone.scan_started_at` | datetime | windows, macos, linux |\n| `sentinelone.scan_status` | enum_string | windows, macos, linux |\n| `sentinelone.sentinelone_account_id` | string | windows, macos, linux |\n| `sentinelone.sentinelone_id` | string | windows, macos, linux |\n| `sentinelone.serial_number` | string | windows, macos, linux |\n| `sentinelone.site_id` | string | windows, macos, linux |\n| `sentinelone.site_name` | string | windows, macos, linux |\n| `sentinelone.storage_name` | string | windows, macos, linux |\n| `sentinelone.storage_type` | string | windows, macos, linux |\n| `sentinelone.tags` | json | windows, macos, linux |\n| `sentinelone.threat_reboot_required` | boolean | windows, macos, linux |\n| `sentinelone.total_memory` | integer | windows, macos, linux |\n| `sentinelone.user_actions_needed` | string_array | windows, macos, linux |\n| `sentinelone.uuid` | string | windows, macos, linux |\n\n### sophos fields\n\n| Field | Type | Platforms |\n| --- | --- | --- |\n| `sophos.assigned_products` | json | windows, macos, linux |\n| `sophos.associated_person_id` | string | windows, macos, linux |\n| `sophos.associated_person_name` | string | windows, macos, linux |\n| `sophos.associated_person_via_login` | string | windows, macos, linux |\n| `sophos.cloned` | boolean | windows, macos, linux |\n| `sophos.cloud_instance_id` | string | windows, macos, linux |\n| `sophos.cloud_provider` | enum_string | windows, macos, linux |\n| `sophos.device_software` | json | windows, macos, linux |\n| `sophos.encryption_overall_status` | enum_string | windows, macos, linux |\n| `sophos.encryption_volumes` | json | windows, macos, linux |\n| `sophos.enrolled` | boolean | windows, macos, linux |\n| `sophos.group_hierarchy` | json | windows, macos, linux |\n| `sophos.group_id` | string | windows, macos, linux |\n| `sophos.group_name` | string | windows, macos, linux |\n| `sophos.health_overall` | enum_string | windows, macos, linux |\n| `sophos.health_service_details` | json | windows, macos, linux |\n| `sophos.health_services_status` | enum_string | windows, macos, linux |\n| `sophos.health_threats_status` | enum_string | windows, macos, linux |\n| `sophos.hostname` | string | windows, macos, linux |\n| `sophos.ipv4_addresses` | string_array | windows, macos, linux |\n| `sophos.ipv6_addresses` | string_array | windows, macos, linux |\n| `sophos.isolation_admin_isolated` | boolean | windows, macos, linux |\n| `sophos.isolation_self_isolated` | boolean | windows, macos, linux |\n| `sophos.isolation_status` | enum_string | windows, macos, linux |\n| `sophos.last_agent_update_at` | datetime | windows, macos, linux |\n| `sophos.last_os_update_at` | datetime | windows, macos, linux |\n| `sophos.last_seen_at` | datetime | windows, macos, linux |\n| `sophos.lockdown_status` | enum_string | windows, macos, linux |\n| `sophos.mac_addresses` | string_array | windows, macos, linux |\n| `sophos.online` | boolean | windows, macos, linux |\n| `sophos.os_build` | integer | windows, macos, linux |\n| `sophos.os_is_server` | boolean | windows, macos, linux |\n| `sophos.os_major_version` | integer | windows, macos, linux |\n| `sophos.os_minor_version` | integer | windows, macos, linux |\n| `sophos.os_name` | string | windows, macos, linux |\n| `sophos.os_platform` | enum_string | windows, macos, linux |\n| `sophos.os_up_to_date` | boolean | macos |\n| `sophos.packages` | json | windows, macos, linux |\n| `sophos.serial_number` | string | windows, macos, linux |\n| `sophos.sophos_id` | string | windows, macos, linux |\n| `sophos.tags` | json | windows, macos, linux |\n| `sophos.tamper_protection_enabled` | boolean | windows, macos, linux |\n| `sophos.tamper_protection_supported` | boolean | windows, macos, linux |\n| `sophos.type` | enum_string | windows, macos, linux |",
  ],
  PolicyPostureAndSchema: [
    { and: ['PolicyPostureNodeSchema[]', '&', '1 <= unknown[] <= 100'], '+': 'reject' },
    '@',
    'Every applicable child expression must hold. Contains no other keys.',
  ],
}).export().PolicyPostureAndSchema

export type PolicyPostureAnd = typeof PolicyPostureAndSchema.infer

export const PolicyPostureOrSchema = scope({
  PolicyPostureLeafSchema: PolicyPostureLeafSchema,
  PolicyPostureNotSchema: [
    { not: 'PolicyPostureNodeSchema', '+': 'reject' },
    '@',
    'Negates one applicable expression. Contains no other keys.',
  ],
  PolicyPostureOrSchema: [
    { or: ['PolicyPostureNodeSchema[]', '&', '1 <= unknown[] <= 100'], '+': 'reject' },
    '@',
    'At least one applicable child expression must hold. Contains no other keys.',
  ],
  PolicyPostureNodeSchema: [
    'PolicyPostureAndSchema | PolicyPostureOrSchema | PolicyPostureNotSchema | PolicyPostureLeafSchema',
    '@',
    "One node of a Policy's device posture expression. A node has exactly one\nof these shapes:\n\n* `and`: a non-empty list of nodes that must all hold.\n* `or`: a non-empty list of nodes of which at least one must hold.\n* `not`: a node that must not hold.\n* a leaf: a `field`, an `op`, and for most operators a `value`.\n\nA leaf's `field` is `<provider>.<attribute>`, such as\n`intune.compliance_state` or `firezone.last_seen_version`. The provider\nis one of `firezone` (the connecting device's own record), `intune`,\n`iru`, `defender`, `santa`, `sentinelone` or `sophos`. The attribute is\none of that provider's synced device attributes. Every synced provider also has a\nboolean `enrolled` that is true when the provider knows the device.\n\nThe attribute's type decides which operators apply and what `value`\nmust be:\n\n* strings: `is`, `is_not`, `is_in`, `is_not_in`, `contains`,\n  `does_not_contain`, `starts_with`, `ends_with`, `matches`,\n  `does_not_match`. Comparisons ignore case. `is_in` and `is_not_in`\n  take a list of strings. `matches` and `does_not_match` take a regular\n  expression.\n* booleans: `is` with `true` or `false`.\n* numbers: `eq`, `ne`, `gt`, `gte`, `lt`, `lte`.\n* versions: `is`, `is_not`, `gt`, `gte`, `lt`, `lte`, compared segment\n  by segment, so `14.4` equals `14.4.0`.\n* timestamps: `before` and `after` with an ISO 8601 datetime such as\n  `2026-01-01T00:00:00Z`; `within_last` and `not_within_last` with an\n  ISO 8601 duration such as `PT24H` or `P30D`. A date-only attribute\n  counts as the start of that day in UTC.\n* IP addresses: `is_in_cidr` and `is_not_in_cidr` with a list of CIDRs.\n  `firezone.ipv4` takes IPv4 CIDRs only and `firezone.ipv6` IPv6 only.\n* lists of strings: `contains`, `does_not_contain`, `contains_any_of`,\n  `contains_all_of`, `is_empty`, `is_not_empty`.\n* JSON attributes: `is_empty`, `is_not_empty`.\n\nThe value `@latest` on `firezone.last_seen_version` stands for the newest\nClient release for the device's platform.\n\n`enum_string` uses the string operators; `integer` and `float` use the\nnumeric operators. `string_array` values use a single string for `contains`\nand `does_not_contain`, or a non-empty string list for `contains_any_of`\nand `contains_all_of`.\n\nEvery attribute also accepts `exists` and `does_not_exist`. These and\n`is_empty` / `is_not_empty` take no value: omit `value` or set it to null.\nMissing attributes fail every operator except `does_not_exist`, including\nnegative operators such as `is_not`. A missing provider is evaluated as\none empty row. Its synthetic `enrolled` field is false, so `enrolled is\nfalse` can explicitly match an unenrolled device. `not` negates the\nresult and can also match missing data; use a positive `enrolled is true`\ncheck when enrollment is required.\n\nThe device's platform comes from its matched provider records, such as\nthe operating system an MDM or EDR reports. Leaves that do not apply to\nthat platform are removed before evaluation, including inside `or` and\n`not`. An expression with no applicable leaves passes. A provider with a\nmatched record keeps its leaves, except leaves on fields narrower than\nthe provider. If no record names a platform, no leaves are removed. Each\nfield lists the platforms it applies to.\nProvider `os_up_to_date` fields are computed from known OS releases;\nthey are not raw provider attributes.\n\nWhen a device matches more than one record of a provider, a leaf holds\nwhen any record satisfies it. Set `rows` to `all` to require every\nrecord. Different leaves may match different provider rows; `and` does\nnot require one row to satisfy all leaves. `rows` is not allowed for\n`firezone`, which always describes exactly one connecting device.\n\nExpressions allow at most 10 nested boolean levels and 100 leaves.\nList values contain 1–100 items; strings are at most 1024 bytes and\nregular expressions at most 256 bytes. Unknown fields, incompatible\noperators, invalid values, and exceeded limits return HTTP 422 with\na path in `validation_errors.postures`.\n\n`GET /posture_fields` lists the same fields as structured data.\n\nSupported fields (generated from the same registry used for validation):\n\n### defender fields\n\n| Field | Type | Platforms |\n| --- | --- | --- |\n| `defender.agent_version` | version | windows, macos, linux |\n| `defender.computer_dns_name` | string | windows, macos, linux |\n| `defender.defender_id` | string | windows, macos, linux |\n| `defender.device_value` | enum_string | windows, macos, linux |\n| `defender.enrolled` | boolean | windows, macos, linux |\n| `defender.entra_device_id` | string | windows, macos, linux |\n| `defender.entra_joined` | boolean | windows, macos, linux |\n| `defender.exclusion_reason` | enum_string | windows, macos, linux |\n| `defender.exposure_level` | enum_string | windows, macos, linux |\n| `defender.first_seen_at` | datetime | windows, macos, linux |\n| `defender.health_status` | enum_string | windows, macos, linux |\n| `defender.ip_addresses` | json | windows, macos, linux |\n| `defender.is_excluded` | boolean | windows, macos, linux |\n| `defender.is_potential_duplication` | boolean | windows, macos, linux |\n| `defender.last_external_ip_address` | ip | windows, macos, linux |\n| `defender.last_ip_address` | ip | windows, macos, linux |\n| `defender.last_seen_at` | datetime | windows, macos, linux |\n| `defender.machine_tags` | string_array | windows, macos, linux |\n| `defender.managed_by` | enum_string | windows, macos, linux |\n| `defender.managed_by_status` | enum_string | windows, macos, linux |\n| `defender.onboarding_status` | enum_string | windows, macos, linux |\n| `defender.os_architecture` | enum_string | windows, macos, linux |\n| `defender.os_build` | integer | windows, macos, linux |\n| `defender.os_platform` | enum_string | windows, macos, linux |\n| `defender.os_processor` | string | windows, macos, linux |\n| `defender.os_up_to_date` | boolean | macos |\n| `defender.rbac_group_id` | integer | windows, macos, linux |\n| `defender.rbac_group_name` | string | windows, macos, linux |\n| `defender.risk_score` | enum_string | windows, macos, linux |\n| `defender.version` | string | windows, macos, linux |\n| `defender.vm_cloud_provider` | string | windows, macos, linux |\n| `defender.vm_id` | string | windows, macos, linux |\n| `defender.vm_resource_id` | string | windows, macos, linux |\n| `defender.vm_subscription_id` | string | windows, macos, linux |\n\n### firezone fields\n\n| Field | Type | Platforms |\n| --- | --- | --- |\n| `firezone.device_serial` | string | windows, macos, linux, ios, android |\n| `firezone.device_uuid` | string | windows, macos, linux, ios, android |\n| `firezone.hostname` | string | windows, macos, linux, ios, android |\n| `firezone.identifier_for_vendor` | string | windows, macos, linux, ios, android |\n| `firezone.ipv4` | ipv4 | windows, macos, linux, ios, android |\n| `firezone.ipv6` | ipv6 | windows, macos, linux, ios, android |\n| `firezone.last_attested_at` | datetime | windows, macos, linux, ios, android |\n| `firezone.last_attested_cert_fingerprint` | string | windows, macos, linux, ios, android |\n| `firezone.last_attested_cert_serial` | string | windows, macos, linux, ios, android |\n| `firezone.last_attested_device_serial` | string | windows, macos, linux, ios, android |\n| `firezone.last_attested_device_uuid` | string | windows, macos, linux, ios, android |\n| `firezone.last_attested_mdm_device_id` | string | windows, macos, linux, ios, android |\n| `firezone.last_seen_remote_ip_location_city` | string | windows, macos, linux, ios, android |\n| `firezone.last_seen_user_agent` | string | windows, macos, linux, ios, android |\n| `firezone.last_seen_version` | version | windows, macos, linux, ios, android |\n| `firezone.name` | string | windows, macos, linux, ios, android |\n\n### intune fields\n\n| Field | Type | Platforms |\n| --- | --- | --- |\n| `intune.android_security_patch_level` | datetime | windows, macos, ios, android |\n| `intune.attestation_bit_locker_enabled` | boolean | windows |\n| `intune.attestation_boot_app_security_version` | version | windows |\n| `intune.attestation_boot_debugging` | boolean | windows |\n| `intune.attestation_boot_manager_security_version` | version | windows |\n| `intune.attestation_boot_manager_version` | version | windows |\n| `intune.attestation_boot_revision_list_info` | string | windows |\n| `intune.attestation_code_integrity` | boolean | windows |\n| `intune.attestation_code_integrity_check_version` | version | windows |\n| `intune.attestation_code_integrity_policy` | string | windows |\n| `intune.attestation_content_version` | version | windows |\n| `intune.attestation_data_execution_policy_enabled` | boolean | windows |\n| `intune.attestation_early_launch_anti_malware_driver_protection` | boolean | windows |\n| `intune.attestation_health_status_mismatch_info` | string | windows |\n| `intune.attestation_identity_key` | string | windows |\n| `intune.attestation_issued_at` | datetime | windows |\n| `intune.attestation_operating_system_kernel_debugging` | boolean | windows |\n| `intune.attestation_operating_system_rev_list_info` | string | windows |\n| `intune.attestation_pcr0` | string | windows |\n| `intune.attestation_pcr_hash_algorithm` | string | windows |\n| `intune.attestation_reset_count` | integer | windows |\n| `intune.attestation_restart_count` | integer | windows |\n| `intune.attestation_safe_mode` | boolean | windows |\n| `intune.attestation_secure_boot` | boolean | windows |\n| `intune.attestation_secure_boot_config_policy_fingerprint` | string | windows |\n| `intune.attestation_status` | enum_string | windows |\n| `intune.attestation_supported` | boolean | windows |\n| `intune.attestation_test_signing` | boolean | windows |\n| `intune.attestation_tpm_version` | version | windows |\n| `intune.attestation_virtual_secure_mode` | boolean | windows |\n| `intune.attestation_windows_pe` | boolean | windows |\n| `intune.compliance_grace_period_expiration_at` | datetime | windows, macos, ios, android |\n| `intune.compliance_state` | enum_string | windows, macos, ios, android |\n| `intune.config_manager_compliance_policy` | boolean | windows, macos, ios, android |\n| `intune.config_manager_device_configuration` | boolean | windows, macos, ios, android |\n| `intune.config_manager_inventory` | boolean | windows, macos, ios, android |\n| `intune.config_manager_modern_apps` | boolean | windows, macos, ios, android |\n| `intune.config_manager_resource_access` | boolean | windows, macos, ios, android |\n| `intune.config_manager_windows_update_for_business` | boolean | windows, macos, ios, android |\n| `intune.device_category_display_name` | string | windows, macos, ios, android |\n| `intune.device_enrollment_type` | enum_string | windows, macos, ios, android |\n| `intune.device_name` | string | windows, macos, ios, android |\n| `intune.device_registration_state` | enum_string | windows, macos, ios, android |\n| `intune.eas_activated` | boolean | windows, macos, ios, android |\n| `intune.eas_activated_at` | datetime | windows, macos, ios, android |\n| `intune.eas_device_id` | string | windows, macos, ios, android |\n| `intune.email_address` | string | windows, macos, ios, android |\n| `intune.enrolled` | boolean | windows, macos, ios, android |\n| `intune.enrolled_at` | datetime | windows, macos, ios, android |\n| `intune.enrollment_profile_name` | string | windows, macos, ios, android |\n| `intune.entra_device_id` | string | windows, macos, ios, android |\n| `intune.entra_registered` | boolean | windows, macos, ios, android |\n| `intune.ethernet_mac_address` | string | windows, macos, ios, android |\n| `intune.exchange_access_state` | enum_string | windows, macos, ios, android |\n| `intune.exchange_access_state_reason` | enum_string | windows, macos, ios, android |\n| `intune.exchange_last_successful_sync_at` | datetime | windows, macos, ios, android |\n| `intune.free_storage_space_bytes` | integer | windows, macos, ios, android |\n| `intune.iccid` | string | windows, macos, ios, android |\n| `intune.imei` | string | windows, macos, ios, android |\n| `intune.intune_id` | string | windows, macos, ios, android |\n| `intune.is_encrypted` | boolean | windows, macos, ios, android |\n| `intune.is_supervised` | boolean | macos, ios |\n| `intune.jail_broken` | boolean | ios, android |\n| `intune.last_sync_at` | datetime | windows, macos, ios, android |\n| `intune.managed_device_name` | string | windows, macos, ios, android |\n| `intune.managed_device_owner_type` | enum_string | windows, macos, ios, android |\n| `intune.management_agent` | enum_string | windows, macos, ios, android |\n| `intune.management_certificate_expires_at` | datetime | windows, macos, ios, android |\n| `intune.management_state` | enum_string | windows, macos, ios, android |\n| `intune.manufacturer` | string | windows, macos, ios, android |\n| `intune.meid` | string | windows, macos, ios, android |\n| `intune.model` | string | windows, macos, ios, android |\n| `intune.notes` | string | windows, macos, ios, android |\n| `intune.operating_system` | string | windows, macos, ios, android |\n| `intune.os_up_to_date` | boolean | windows, macos, ios, android |\n| `intune.os_version` | version | windows, macos, ios, android |\n| `intune.partner_reported_threat_state` | enum_string | windows, macos, ios, android |\n| `intune.phone_number` | string | windows, macos, ios, android |\n| `intune.physical_memory_bytes` | integer | windows, macos, ios, android |\n| `intune.require_user_enrollment_approval` | boolean | windows, macos, ios, android |\n| `intune.serial_number` | string | windows, macos, ios, android |\n| `intune.subscriber_carrier` | string | windows, macos, ios, android |\n| `intune.total_storage_space_bytes` | integer | windows, macos, ios, android |\n| `intune.udid` | string | windows, macos, ios, android |\n| `intune.user_display_name` | string | windows, macos, ios, android |\n| `intune.user_id` | string | windows, macos, ios, android |\n| `intune.user_principal_name` | string | windows, macos, ios, android |\n| `intune.wifi_mac_address` | string | windows, macos, ios, android |\n\n### iru fields\n\n| Field | Type | Platforms |\n| --- | --- | --- |\n| `iru.activation_lock_allowed_while_supervised` | boolean | macos, ios |\n| `iru.activation_lock_bypass_code_failed` | boolean | macos, ios |\n| `iru.activation_lock_collected_at` | datetime | macos, ios |\n| `iru.activation_lock_supported` | boolean | macos, ios |\n| `iru.agent_installed` | boolean | macos, ios |\n| `iru.agent_version` | version | macos, ios |\n| `iru.any_signed_os` | boolean | macos, ios |\n| `iru.apple_silicon` | boolean | macos, ios |\n| `iru.asset_tag` | string | macos, ios |\n| `iru.blueprint_id` | string | macos, ios |\n| `iru.blueprint_name` | string | macos, ios |\n| `iru.bootstrap_token_auth` | boolean | macos, ios |\n| `iru.bootstrap_token_escrowed` | boolean | macos, ios |\n| `iru.cellular_technology` | enum_string | macos, ios |\n| `iru.data_roaming` | boolean | macos, ios |\n| `iru.device_activation_lock_enabled` | boolean | macos, ios |\n| `iru.device_capacity_gb` | float | macos, ios |\n| `iru.device_family` | enum_string | macos, ios |\n| `iru.device_name` | string | macos, ios |\n| `iru.display_os_version` | version | macos, ios |\n| `iru.enrolled` | boolean | macos, ios |\n| `iru.external_boot_level` | enum_string | macos |\n| `iru.filevault_collected_at` | datetime | macos, ios |\n| `iru.filevault_enabled` | boolean | macos |\n| `iru.filevault_key_escrowed` | boolean | macos, ios |\n| `iru.filevault_key_rotation_scheduled_at` | datetime | macos, ios |\n| `iru.filevault_key_type` | enum_string | macos |\n| `iru.filevault_regeneration_needed` | boolean | macos, ios |\n| `iru.firewall_allow_signed_applications` | boolean | macos, ios |\n| `iru.firewall_block_all_incoming` | boolean | macos, ios |\n| `iru.firewall_collected_at` | datetime | macos, ios |\n| `iru.firewall_enabled` | boolean | macos |\n| `iru.firewall_logging` | boolean | macos, ios |\n| `iru.firewall_logging_option` | enum_string | macos |\n| `iru.firewall_stealth_mode` | boolean | macos, ios |\n| `iru.firewall_unloading` | boolean | macos, ios |\n| `iru.firewall_version` | version | macos |\n| `iru.first_enrolled_at` | datetime | macos, ios |\n| `iru.gatekeeper_collected_at` | datetime | macos, ios |\n| `iru.gatekeeper_enabled` | boolean | macos |\n| `iru.gatekeeper_opaque_version` | version | macos |\n| `iru.gatekeeper_trusted_developers` | boolean | macos, ios |\n| `iru.gatekeeper_version` | version | macos |\n| `iru.host_name` | string | macos, ios |\n| `iru.hotspot` | boolean | macos, ios |\n| `iru.inventory_collected_at` | datetime | macos, ios |\n| `iru.iru_id` | string | macos, ios |\n| `iru.is_missing` | boolean | macos, ios |\n| `iru.is_removed` | boolean | macos, ios |\n| `iru.kext_requires_bootstrap_token` | boolean | macos, ios |\n| `iru.last_check_in_at` | datetime | macos, ios |\n| `iru.last_enrolled_at` | datetime | macos, ios |\n| `iru.local_hostname` | string | macos, ios |\n| `iru.lost_mode_status` | enum_string | macos, ios |\n| `iru.malware_removal_tool_version` | version | macos |\n| `iru.mdm_enabled` | boolean | macos, ios |\n| `iru.mdm_manages_kext` | boolean | macos, ios |\n| `iru.model` | string | macos, ios |\n| `iru.model_identifier` | string | macos, ios |\n| `iru.model_name` | string | macos, ios |\n| `iru.os_build` | string | macos, ios |\n| `iru.os_name` | string | macos, ios |\n| `iru.os_up_to_date` | boolean | macos, ios |\n| `iru.os_version` | version | macos, ios |\n| `iru.platform` | enum_string | macos, ios |\n| `iru.secure_boot_level` | enum_string | macos |\n| `iru.serial_number` | string | macos, ios |\n| `iru.shared_ipad` | boolean | macos, ios |\n| `iru.sip_enabled` | boolean | macos |\n| `iru.software_update_requires_bootstrap_token` | boolean | macos, ios |\n| `iru.ssv_enabled` | boolean | macos |\n| `iru.startup_settings_collected_at` | datetime | macos, ios |\n| `iru.supplemental_build_version` | string | macos, ios |\n| `iru.supplemental_os_version_extra` | version | macos, ios |\n| `iru.tags` | string_array | macos, ios |\n| `iru.user_activation_lock_enabled` | boolean | macos, ios |\n| `iru.user_email` | string | macos, ios |\n| `iru.user_id` | string | macos, ios |\n| `iru.user_is_archived` | boolean | macos, ios |\n| `iru.user_manages_kext` | boolean | macos, ios |\n| `iru.user_name` | string | macos, ios |\n| `iru.xprotect_version` | version | macos |\n\n### santa fields\n\n| Field | Type | Platforms |\n| --- | --- | --- |\n| `santa.configured_client_mode` | enum_string | macos |\n| `santa.enrolled` | boolean | macos |\n| `santa.first_seen_at` | datetime | macos |\n| `santa.hostname` | string | macos |\n| `santa.last_preflight_at` | datetime | macos |\n| `santa.last_preflight_ip` | ip | macos |\n| `santa.last_seen_client_mode` | enum_string | macos |\n| `santa.last_sync_at` | datetime | macos |\n| `santa.machine_model` | string | macos |\n| `santa.os_build` | string | macos |\n| `santa.os_type` | enum_string | macos |\n| `santa.os_up_to_date` | boolean | macos |\n| `santa.os_version` | version | macos |\n| `santa.primary_user` | string | macos |\n| `santa.primary_user_groups` | string_array | macos |\n| `santa.rule_sync_at` | datetime | macos |\n| `santa.santa_id` | string | macos |\n| `santa.santa_version` | version | macos |\n| `santa.santanetd_version` | version | macos |\n| `santa.serial_number` | string | macos |\n| `santa.sip_status` | integer | macos |\n| `santa.tags` | string_array | macos |\n| `santa.temporary_admin_mode_ends_at` | datetime | macos |\n| `santa.temporary_admin_mode_user` | string | macos |\n| `santa.temporary_monitor_mode_ends_at` | datetime | macos |\n\n### sentinelone fields\n\n| Field | Type | Platforms |\n| --- | --- | --- |\n| `sentinelone.account_name` | string | windows, macos, linux |\n| `sentinelone.active_protection` | string_array | windows, macos, linux |\n| `sentinelone.active_threats` | integer | windows, macos, linux |\n| `sentinelone.ad_computer_distinguished_name` | string | windows, macos, linux |\n| `sentinelone.ad_computer_member_of` | string_array | windows, macos, linux |\n| `sentinelone.ad_last_user_distinguished_name` | string | windows, macos, linux |\n| `sentinelone.ad_last_user_member_of` | string_array | windows, macos, linux |\n| `sentinelone.ad_mail` | string | windows, macos, linux |\n| `sentinelone.ad_user_principal_name` | string | windows, macos, linux |\n| `sentinelone.agent_version` | version | windows, macos, linux |\n| `sentinelone.allow_remote_shell` | boolean | windows, macos, linux |\n| `sentinelone.apps_vulnerability_status` | enum_string | windows, macos, linux |\n| `sentinelone.cloud_providers` | json | windows, macos, linux |\n| `sentinelone.computer_name` | string | windows, macos, linux |\n| `sentinelone.console_migration_status` | enum_string | windows, macos, linux |\n| `sentinelone.core_count` | integer | windows, macos, linux |\n| `sentinelone.cpu_count` | integer | windows, macos, linux |\n| `sentinelone.cpu_id` | string | windows, macos, linux |\n| `sentinelone.detection_state` | enum_string | windows, macos, linux |\n| `sentinelone.domain` | string | windows, macos, linux |\n| `sentinelone.encrypted_applications` | boolean | windows, macos, linux |\n| `sentinelone.enrolled` | boolean | windows, macos, linux |\n| `sentinelone.external_id` | string | windows, macos, linux |\n| `sentinelone.external_ip` | ip | windows, macos, linux |\n| `sentinelone.firewall_enabled` | boolean | windows, macos, linux |\n| `sentinelone.first_full_mode_at` | datetime | windows, macos, linux |\n| `sentinelone.full_disk_scan_updated_at` | datetime | windows, macos, linux |\n| `sentinelone.group_id` | string | windows, macos, linux |\n| `sentinelone.group_ip` | string | windows, macos, linux |\n| `sentinelone.group_name` | string | windows, macos, linux |\n| `sentinelone.has_containerized_workload` | boolean | windows, macos, linux |\n| `sentinelone.in_remote_shell_session` | boolean | windows, macos, linux |\n| `sentinelone.infected` | boolean | windows, macos, linux |\n| `sentinelone.installer_type` | enum_string | windows, macos, linux |\n| `sentinelone.is_active` | boolean | windows, macos, linux |\n| `sentinelone.is_ad_connector` | boolean | windows, macos, linux |\n| `sentinelone.is_decommissioned` | boolean | windows, macos, linux |\n| `sentinelone.is_hyper_automate` | boolean | windows, macos, linux |\n| `sentinelone.is_pending_uninstall` | boolean | windows, macos, linux |\n| `sentinelone.is_uninstalled` | boolean | windows, macos, linux |\n| `sentinelone.is_up_to_date` | boolean | windows, macos, linux |\n| `sentinelone.last_active_at` | datetime | windows, macos, linux |\n| `sentinelone.last_ip_to_management` | ip | windows, macos, linux |\n| `sentinelone.last_logged_in_user_name` | string | windows, macos, linux |\n| `sentinelone.last_successful_scan_at` | datetime | windows, macos, linux |\n| `sentinelone.location_enabled` | boolean | windows, macos, linux |\n| `sentinelone.location_type` | enum_string | windows, macos, linux |\n| `sentinelone.locations` | json | windows, macos, linux |\n| `sentinelone.machine_sid` | string | windows, macos, linux |\n| `sentinelone.machine_type` | enum_string | windows, macos, linux |\n| `sentinelone.missing_permissions` | string_array | windows, macos, linux |\n| `sentinelone.mitigation_mode` | enum_string | windows, macos, linux |\n| `sentinelone.mitigation_mode_suspicious` | enum_string | windows, macos, linux |\n| `sentinelone.model_name` | string | windows, macos, linux |\n| `sentinelone.network_interfaces` | json | windows, macos, linux |\n| `sentinelone.network_quarantine_enabled` | boolean | windows, macos, linux |\n| `sentinelone.network_status` | enum_string | windows, macos, linux |\n| `sentinelone.operational_state` | enum_string | windows, macos, linux |\n| `sentinelone.operational_state_expires_at` | datetime | windows, macos, linux |\n| `sentinelone.os_arch` | enum_string | windows, macos, linux |\n| `sentinelone.os_name` | string | windows, macos, linux |\n| `sentinelone.os_revision` | version | windows, macos, linux |\n| `sentinelone.os_start_time` | datetime | windows, macos, linux |\n| `sentinelone.os_type` | enum_string | windows, macos, linux |\n| `sentinelone.os_up_to_date` | boolean | windows, macos |\n| `sentinelone.os_username` | string | windows, macos, linux |\n| `sentinelone.protected_containers_count` | integer | windows, macos, linux |\n| `sentinelone.protected_pods_count` | integer | windows, macos, linux |\n| `sentinelone.protected_tasks_count` | integer | windows, macos, linux |\n| `sentinelone.proxy_console` | boolean | windows, macos, linux |\n| `sentinelone.proxy_deep_visibility` | boolean | windows, macos, linux |\n| `sentinelone.proxy_method` | enum_string | windows, macos, linux |\n| `sentinelone.proxy_pac_file_usage` | boolean | windows, macos, linux |\n| `sentinelone.ranger_status` | enum_string | windows, macos, linux |\n| `sentinelone.ranger_version` | version | windows, macos, linux |\n| `sentinelone.registered_at` | datetime | windows, macos, linux |\n| `sentinelone.remote_profiling_state` | enum_string | windows, macos, linux |\n| `sentinelone.remote_profiling_state_expires_at` | datetime | windows, macos, linux |\n| `sentinelone.scan_aborted_at` | datetime | windows, macos, linux |\n| `sentinelone.scan_finished_at` | datetime | windows, macos, linux |\n| `sentinelone.scan_started_at` | datetime | windows, macos, linux |\n| `sentinelone.scan_status` | enum_string | windows, macos, linux |\n| `sentinelone.sentinelone_account_id` | string | windows, macos, linux |\n| `sentinelone.sentinelone_id` | string | windows, macos, linux |\n| `sentinelone.serial_number` | string | windows, macos, linux |\n| `sentinelone.site_id` | string | windows, macos, linux |\n| `sentinelone.site_name` | string | windows, macos, linux |\n| `sentinelone.storage_name` | string | windows, macos, linux |\n| `sentinelone.storage_type` | string | windows, macos, linux |\n| `sentinelone.tags` | json | windows, macos, linux |\n| `sentinelone.threat_reboot_required` | boolean | windows, macos, linux |\n| `sentinelone.total_memory` | integer | windows, macos, linux |\n| `sentinelone.user_actions_needed` | string_array | windows, macos, linux |\n| `sentinelone.uuid` | string | windows, macos, linux |\n\n### sophos fields\n\n| Field | Type | Platforms |\n| --- | --- | --- |\n| `sophos.assigned_products` | json | windows, macos, linux |\n| `sophos.associated_person_id` | string | windows, macos, linux |\n| `sophos.associated_person_name` | string | windows, macos, linux |\n| `sophos.associated_person_via_login` | string | windows, macos, linux |\n| `sophos.cloned` | boolean | windows, macos, linux |\n| `sophos.cloud_instance_id` | string | windows, macos, linux |\n| `sophos.cloud_provider` | enum_string | windows, macos, linux |\n| `sophos.device_software` | json | windows, macos, linux |\n| `sophos.encryption_overall_status` | enum_string | windows, macos, linux |\n| `sophos.encryption_volumes` | json | windows, macos, linux |\n| `sophos.enrolled` | boolean | windows, macos, linux |\n| `sophos.group_hierarchy` | json | windows, macos, linux |\n| `sophos.group_id` | string | windows, macos, linux |\n| `sophos.group_name` | string | windows, macos, linux |\n| `sophos.health_overall` | enum_string | windows, macos, linux |\n| `sophos.health_service_details` | json | windows, macos, linux |\n| `sophos.health_services_status` | enum_string | windows, macos, linux |\n| `sophos.health_threats_status` | enum_string | windows, macos, linux |\n| `sophos.hostname` | string | windows, macos, linux |\n| `sophos.ipv4_addresses` | string_array | windows, macos, linux |\n| `sophos.ipv6_addresses` | string_array | windows, macos, linux |\n| `sophos.isolation_admin_isolated` | boolean | windows, macos, linux |\n| `sophos.isolation_self_isolated` | boolean | windows, macos, linux |\n| `sophos.isolation_status` | enum_string | windows, macos, linux |\n| `sophos.last_agent_update_at` | datetime | windows, macos, linux |\n| `sophos.last_os_update_at` | datetime | windows, macos, linux |\n| `sophos.last_seen_at` | datetime | windows, macos, linux |\n| `sophos.lockdown_status` | enum_string | windows, macos, linux |\n| `sophos.mac_addresses` | string_array | windows, macos, linux |\n| `sophos.online` | boolean | windows, macos, linux |\n| `sophos.os_build` | integer | windows, macos, linux |\n| `sophos.os_is_server` | boolean | windows, macos, linux |\n| `sophos.os_major_version` | integer | windows, macos, linux |\n| `sophos.os_minor_version` | integer | windows, macos, linux |\n| `sophos.os_name` | string | windows, macos, linux |\n| `sophos.os_platform` | enum_string | windows, macos, linux |\n| `sophos.os_up_to_date` | boolean | macos |\n| `sophos.packages` | json | windows, macos, linux |\n| `sophos.serial_number` | string | windows, macos, linux |\n| `sophos.sophos_id` | string | windows, macos, linux |\n| `sophos.tags` | json | windows, macos, linux |\n| `sophos.tamper_protection_enabled` | boolean | windows, macos, linux |\n| `sophos.tamper_protection_supported` | boolean | windows, macos, linux |\n| `sophos.type` | enum_string | windows, macos, linux |",
  ],
  PolicyPostureAndSchema: [
    { and: ['PolicyPostureNodeSchema[]', '&', '1 <= unknown[] <= 100'], '+': 'reject' },
    '@',
    'Every applicable child expression must hold. Contains no other keys.',
  ],
}).export().PolicyPostureOrSchema

export type PolicyPostureOr = typeof PolicyPostureOrSchema.infer

export const PolicyPostureNotSchema = scope({
  PolicyPostureLeafSchema: PolicyPostureLeafSchema,
  PolicyPostureNotSchema: [
    { not: 'PolicyPostureNodeSchema', '+': 'reject' },
    '@',
    'Negates one applicable expression. Contains no other keys.',
  ],
  PolicyPostureOrSchema: [
    { or: ['PolicyPostureNodeSchema[]', '&', '1 <= unknown[] <= 100'], '+': 'reject' },
    '@',
    'At least one applicable child expression must hold. Contains no other keys.',
  ],
  PolicyPostureNodeSchema: [
    'PolicyPostureAndSchema | PolicyPostureOrSchema | PolicyPostureNotSchema | PolicyPostureLeafSchema',
    '@',
    "One node of a Policy's device posture expression. A node has exactly one\nof these shapes:\n\n* `and`: a non-empty list of nodes that must all hold.\n* `or`: a non-empty list of nodes of which at least one must hold.\n* `not`: a node that must not hold.\n* a leaf: a `field`, an `op`, and for most operators a `value`.\n\nA leaf's `field` is `<provider>.<attribute>`, such as\n`intune.compliance_state` or `firezone.last_seen_version`. The provider\nis one of `firezone` (the connecting device's own record), `intune`,\n`iru`, `defender`, `santa`, `sentinelone` or `sophos`. The attribute is\none of that provider's synced device attributes. Every synced provider also has a\nboolean `enrolled` that is true when the provider knows the device.\n\nThe attribute's type decides which operators apply and what `value`\nmust be:\n\n* strings: `is`, `is_not`, `is_in`, `is_not_in`, `contains`,\n  `does_not_contain`, `starts_with`, `ends_with`, `matches`,\n  `does_not_match`. Comparisons ignore case. `is_in` and `is_not_in`\n  take a list of strings. `matches` and `does_not_match` take a regular\n  expression.\n* booleans: `is` with `true` or `false`.\n* numbers: `eq`, `ne`, `gt`, `gte`, `lt`, `lte`.\n* versions: `is`, `is_not`, `gt`, `gte`, `lt`, `lte`, compared segment\n  by segment, so `14.4` equals `14.4.0`.\n* timestamps: `before` and `after` with an ISO 8601 datetime such as\n  `2026-01-01T00:00:00Z`; `within_last` and `not_within_last` with an\n  ISO 8601 duration such as `PT24H` or `P30D`. A date-only attribute\n  counts as the start of that day in UTC.\n* IP addresses: `is_in_cidr` and `is_not_in_cidr` with a list of CIDRs.\n  `firezone.ipv4` takes IPv4 CIDRs only and `firezone.ipv6` IPv6 only.\n* lists of strings: `contains`, `does_not_contain`, `contains_any_of`,\n  `contains_all_of`, `is_empty`, `is_not_empty`.\n* JSON attributes: `is_empty`, `is_not_empty`.\n\nThe value `@latest` on `firezone.last_seen_version` stands for the newest\nClient release for the device's platform.\n\n`enum_string` uses the string operators; `integer` and `float` use the\nnumeric operators. `string_array` values use a single string for `contains`\nand `does_not_contain`, or a non-empty string list for `contains_any_of`\nand `contains_all_of`.\n\nEvery attribute also accepts `exists` and `does_not_exist`. These and\n`is_empty` / `is_not_empty` take no value: omit `value` or set it to null.\nMissing attributes fail every operator except `does_not_exist`, including\nnegative operators such as `is_not`. A missing provider is evaluated as\none empty row. Its synthetic `enrolled` field is false, so `enrolled is\nfalse` can explicitly match an unenrolled device. `not` negates the\nresult and can also match missing data; use a positive `enrolled is true`\ncheck when enrollment is required.\n\nThe device's platform comes from its matched provider records, such as\nthe operating system an MDM or EDR reports. Leaves that do not apply to\nthat platform are removed before evaluation, including inside `or` and\n`not`. An expression with no applicable leaves passes. A provider with a\nmatched record keeps its leaves, except leaves on fields narrower than\nthe provider. If no record names a platform, no leaves are removed. Each\nfield lists the platforms it applies to.\nProvider `os_up_to_date` fields are computed from known OS releases;\nthey are not raw provider attributes.\n\nWhen a device matches more than one record of a provider, a leaf holds\nwhen any record satisfies it. Set `rows` to `all` to require every\nrecord. Different leaves may match different provider rows; `and` does\nnot require one row to satisfy all leaves. `rows` is not allowed for\n`firezone`, which always describes exactly one connecting device.\n\nExpressions allow at most 10 nested boolean levels and 100 leaves.\nList values contain 1–100 items; strings are at most 1024 bytes and\nregular expressions at most 256 bytes. Unknown fields, incompatible\noperators, invalid values, and exceeded limits return HTTP 422 with\na path in `validation_errors.postures`.\n\n`GET /posture_fields` lists the same fields as structured data.\n\nSupported fields (generated from the same registry used for validation):\n\n### defender fields\n\n| Field | Type | Platforms |\n| --- | --- | --- |\n| `defender.agent_version` | version | windows, macos, linux |\n| `defender.computer_dns_name` | string | windows, macos, linux |\n| `defender.defender_id` | string | windows, macos, linux |\n| `defender.device_value` | enum_string | windows, macos, linux |\n| `defender.enrolled` | boolean | windows, macos, linux |\n| `defender.entra_device_id` | string | windows, macos, linux |\n| `defender.entra_joined` | boolean | windows, macos, linux |\n| `defender.exclusion_reason` | enum_string | windows, macos, linux |\n| `defender.exposure_level` | enum_string | windows, macos, linux |\n| `defender.first_seen_at` | datetime | windows, macos, linux |\n| `defender.health_status` | enum_string | windows, macos, linux |\n| `defender.ip_addresses` | json | windows, macos, linux |\n| `defender.is_excluded` | boolean | windows, macos, linux |\n| `defender.is_potential_duplication` | boolean | windows, macos, linux |\n| `defender.last_external_ip_address` | ip | windows, macos, linux |\n| `defender.last_ip_address` | ip | windows, macos, linux |\n| `defender.last_seen_at` | datetime | windows, macos, linux |\n| `defender.machine_tags` | string_array | windows, macos, linux |\n| `defender.managed_by` | enum_string | windows, macos, linux |\n| `defender.managed_by_status` | enum_string | windows, macos, linux |\n| `defender.onboarding_status` | enum_string | windows, macos, linux |\n| `defender.os_architecture` | enum_string | windows, macos, linux |\n| `defender.os_build` | integer | windows, macos, linux |\n| `defender.os_platform` | enum_string | windows, macos, linux |\n| `defender.os_processor` | string | windows, macos, linux |\n| `defender.os_up_to_date` | boolean | macos |\n| `defender.rbac_group_id` | integer | windows, macos, linux |\n| `defender.rbac_group_name` | string | windows, macos, linux |\n| `defender.risk_score` | enum_string | windows, macos, linux |\n| `defender.version` | string | windows, macos, linux |\n| `defender.vm_cloud_provider` | string | windows, macos, linux |\n| `defender.vm_id` | string | windows, macos, linux |\n| `defender.vm_resource_id` | string | windows, macos, linux |\n| `defender.vm_subscription_id` | string | windows, macos, linux |\n\n### firezone fields\n\n| Field | Type | Platforms |\n| --- | --- | --- |\n| `firezone.device_serial` | string | windows, macos, linux, ios, android |\n| `firezone.device_uuid` | string | windows, macos, linux, ios, android |\n| `firezone.hostname` | string | windows, macos, linux, ios, android |\n| `firezone.identifier_for_vendor` | string | windows, macos, linux, ios, android |\n| `firezone.ipv4` | ipv4 | windows, macos, linux, ios, android |\n| `firezone.ipv6` | ipv6 | windows, macos, linux, ios, android |\n| `firezone.last_attested_at` | datetime | windows, macos, linux, ios, android |\n| `firezone.last_attested_cert_fingerprint` | string | windows, macos, linux, ios, android |\n| `firezone.last_attested_cert_serial` | string | windows, macos, linux, ios, android |\n| `firezone.last_attested_device_serial` | string | windows, macos, linux, ios, android |\n| `firezone.last_attested_device_uuid` | string | windows, macos, linux, ios, android |\n| `firezone.last_attested_mdm_device_id` | string | windows, macos, linux, ios, android |\n| `firezone.last_seen_remote_ip_location_city` | string | windows, macos, linux, ios, android |\n| `firezone.last_seen_user_agent` | string | windows, macos, linux, ios, android |\n| `firezone.last_seen_version` | version | windows, macos, linux, ios, android |\n| `firezone.name` | string | windows, macos, linux, ios, android |\n\n### intune fields\n\n| Field | Type | Platforms |\n| --- | --- | --- |\n| `intune.android_security_patch_level` | datetime | windows, macos, ios, android |\n| `intune.attestation_bit_locker_enabled` | boolean | windows |\n| `intune.attestation_boot_app_security_version` | version | windows |\n| `intune.attestation_boot_debugging` | boolean | windows |\n| `intune.attestation_boot_manager_security_version` | version | windows |\n| `intune.attestation_boot_manager_version` | version | windows |\n| `intune.attestation_boot_revision_list_info` | string | windows |\n| `intune.attestation_code_integrity` | boolean | windows |\n| `intune.attestation_code_integrity_check_version` | version | windows |\n| `intune.attestation_code_integrity_policy` | string | windows |\n| `intune.attestation_content_version` | version | windows |\n| `intune.attestation_data_execution_policy_enabled` | boolean | windows |\n| `intune.attestation_early_launch_anti_malware_driver_protection` | boolean | windows |\n| `intune.attestation_health_status_mismatch_info` | string | windows |\n| `intune.attestation_identity_key` | string | windows |\n| `intune.attestation_issued_at` | datetime | windows |\n| `intune.attestation_operating_system_kernel_debugging` | boolean | windows |\n| `intune.attestation_operating_system_rev_list_info` | string | windows |\n| `intune.attestation_pcr0` | string | windows |\n| `intune.attestation_pcr_hash_algorithm` | string | windows |\n| `intune.attestation_reset_count` | integer | windows |\n| `intune.attestation_restart_count` | integer | windows |\n| `intune.attestation_safe_mode` | boolean | windows |\n| `intune.attestation_secure_boot` | boolean | windows |\n| `intune.attestation_secure_boot_config_policy_fingerprint` | string | windows |\n| `intune.attestation_status` | enum_string | windows |\n| `intune.attestation_supported` | boolean | windows |\n| `intune.attestation_test_signing` | boolean | windows |\n| `intune.attestation_tpm_version` | version | windows |\n| `intune.attestation_virtual_secure_mode` | boolean | windows |\n| `intune.attestation_windows_pe` | boolean | windows |\n| `intune.compliance_grace_period_expiration_at` | datetime | windows, macos, ios, android |\n| `intune.compliance_state` | enum_string | windows, macos, ios, android |\n| `intune.config_manager_compliance_policy` | boolean | windows, macos, ios, android |\n| `intune.config_manager_device_configuration` | boolean | windows, macos, ios, android |\n| `intune.config_manager_inventory` | boolean | windows, macos, ios, android |\n| `intune.config_manager_modern_apps` | boolean | windows, macos, ios, android |\n| `intune.config_manager_resource_access` | boolean | windows, macos, ios, android |\n| `intune.config_manager_windows_update_for_business` | boolean | windows, macos, ios, android |\n| `intune.device_category_display_name` | string | windows, macos, ios, android |\n| `intune.device_enrollment_type` | enum_string | windows, macos, ios, android |\n| `intune.device_name` | string | windows, macos, ios, android |\n| `intune.device_registration_state` | enum_string | windows, macos, ios, android |\n| `intune.eas_activated` | boolean | windows, macos, ios, android |\n| `intune.eas_activated_at` | datetime | windows, macos, ios, android |\n| `intune.eas_device_id` | string | windows, macos, ios, android |\n| `intune.email_address` | string | windows, macos, ios, android |\n| `intune.enrolled` | boolean | windows, macos, ios, android |\n| `intune.enrolled_at` | datetime | windows, macos, ios, android |\n| `intune.enrollment_profile_name` | string | windows, macos, ios, android |\n| `intune.entra_device_id` | string | windows, macos, ios, android |\n| `intune.entra_registered` | boolean | windows, macos, ios, android |\n| `intune.ethernet_mac_address` | string | windows, macos, ios, android |\n| `intune.exchange_access_state` | enum_string | windows, macos, ios, android |\n| `intune.exchange_access_state_reason` | enum_string | windows, macos, ios, android |\n| `intune.exchange_last_successful_sync_at` | datetime | windows, macos, ios, android |\n| `intune.free_storage_space_bytes` | integer | windows, macos, ios, android |\n| `intune.iccid` | string | windows, macos, ios, android |\n| `intune.imei` | string | windows, macos, ios, android |\n| `intune.intune_id` | string | windows, macos, ios, android |\n| `intune.is_encrypted` | boolean | windows, macos, ios, android |\n| `intune.is_supervised` | boolean | macos, ios |\n| `intune.jail_broken` | boolean | ios, android |\n| `intune.last_sync_at` | datetime | windows, macos, ios, android |\n| `intune.managed_device_name` | string | windows, macos, ios, android |\n| `intune.managed_device_owner_type` | enum_string | windows, macos, ios, android |\n| `intune.management_agent` | enum_string | windows, macos, ios, android |\n| `intune.management_certificate_expires_at` | datetime | windows, macos, ios, android |\n| `intune.management_state` | enum_string | windows, macos, ios, android |\n| `intune.manufacturer` | string | windows, macos, ios, android |\n| `intune.meid` | string | windows, macos, ios, android |\n| `intune.model` | string | windows, macos, ios, android |\n| `intune.notes` | string | windows, macos, ios, android |\n| `intune.operating_system` | string | windows, macos, ios, android |\n| `intune.os_up_to_date` | boolean | windows, macos, ios, android |\n| `intune.os_version` | version | windows, macos, ios, android |\n| `intune.partner_reported_threat_state` | enum_string | windows, macos, ios, android |\n| `intune.phone_number` | string | windows, macos, ios, android |\n| `intune.physical_memory_bytes` | integer | windows, macos, ios, android |\n| `intune.require_user_enrollment_approval` | boolean | windows, macos, ios, android |\n| `intune.serial_number` | string | windows, macos, ios, android |\n| `intune.subscriber_carrier` | string | windows, macos, ios, android |\n| `intune.total_storage_space_bytes` | integer | windows, macos, ios, android |\n| `intune.udid` | string | windows, macos, ios, android |\n| `intune.user_display_name` | string | windows, macos, ios, android |\n| `intune.user_id` | string | windows, macos, ios, android |\n| `intune.user_principal_name` | string | windows, macos, ios, android |\n| `intune.wifi_mac_address` | string | windows, macos, ios, android |\n\n### iru fields\n\n| Field | Type | Platforms |\n| --- | --- | --- |\n| `iru.activation_lock_allowed_while_supervised` | boolean | macos, ios |\n| `iru.activation_lock_bypass_code_failed` | boolean | macos, ios |\n| `iru.activation_lock_collected_at` | datetime | macos, ios |\n| `iru.activation_lock_supported` | boolean | macos, ios |\n| `iru.agent_installed` | boolean | macos, ios |\n| `iru.agent_version` | version | macos, ios |\n| `iru.any_signed_os` | boolean | macos, ios |\n| `iru.apple_silicon` | boolean | macos, ios |\n| `iru.asset_tag` | string | macos, ios |\n| `iru.blueprint_id` | string | macos, ios |\n| `iru.blueprint_name` | string | macos, ios |\n| `iru.bootstrap_token_auth` | boolean | macos, ios |\n| `iru.bootstrap_token_escrowed` | boolean | macos, ios |\n| `iru.cellular_technology` | enum_string | macos, ios |\n| `iru.data_roaming` | boolean | macos, ios |\n| `iru.device_activation_lock_enabled` | boolean | macos, ios |\n| `iru.device_capacity_gb` | float | macos, ios |\n| `iru.device_family` | enum_string | macos, ios |\n| `iru.device_name` | string | macos, ios |\n| `iru.display_os_version` | version | macos, ios |\n| `iru.enrolled` | boolean | macos, ios |\n| `iru.external_boot_level` | enum_string | macos |\n| `iru.filevault_collected_at` | datetime | macos, ios |\n| `iru.filevault_enabled` | boolean | macos |\n| `iru.filevault_key_escrowed` | boolean | macos, ios |\n| `iru.filevault_key_rotation_scheduled_at` | datetime | macos, ios |\n| `iru.filevault_key_type` | enum_string | macos |\n| `iru.filevault_regeneration_needed` | boolean | macos, ios |\n| `iru.firewall_allow_signed_applications` | boolean | macos, ios |\n| `iru.firewall_block_all_incoming` | boolean | macos, ios |\n| `iru.firewall_collected_at` | datetime | macos, ios |\n| `iru.firewall_enabled` | boolean | macos |\n| `iru.firewall_logging` | boolean | macos, ios |\n| `iru.firewall_logging_option` | enum_string | macos |\n| `iru.firewall_stealth_mode` | boolean | macos, ios |\n| `iru.firewall_unloading` | boolean | macos, ios |\n| `iru.firewall_version` | version | macos |\n| `iru.first_enrolled_at` | datetime | macos, ios |\n| `iru.gatekeeper_collected_at` | datetime | macos, ios |\n| `iru.gatekeeper_enabled` | boolean | macos |\n| `iru.gatekeeper_opaque_version` | version | macos |\n| `iru.gatekeeper_trusted_developers` | boolean | macos, ios |\n| `iru.gatekeeper_version` | version | macos |\n| `iru.host_name` | string | macos, ios |\n| `iru.hotspot` | boolean | macos, ios |\n| `iru.inventory_collected_at` | datetime | macos, ios |\n| `iru.iru_id` | string | macos, ios |\n| `iru.is_missing` | boolean | macos, ios |\n| `iru.is_removed` | boolean | macos, ios |\n| `iru.kext_requires_bootstrap_token` | boolean | macos, ios |\n| `iru.last_check_in_at` | datetime | macos, ios |\n| `iru.last_enrolled_at` | datetime | macos, ios |\n| `iru.local_hostname` | string | macos, ios |\n| `iru.lost_mode_status` | enum_string | macos, ios |\n| `iru.malware_removal_tool_version` | version | macos |\n| `iru.mdm_enabled` | boolean | macos, ios |\n| `iru.mdm_manages_kext` | boolean | macos, ios |\n| `iru.model` | string | macos, ios |\n| `iru.model_identifier` | string | macos, ios |\n| `iru.model_name` | string | macos, ios |\n| `iru.os_build` | string | macos, ios |\n| `iru.os_name` | string | macos, ios |\n| `iru.os_up_to_date` | boolean | macos, ios |\n| `iru.os_version` | version | macos, ios |\n| `iru.platform` | enum_string | macos, ios |\n| `iru.secure_boot_level` | enum_string | macos |\n| `iru.serial_number` | string | macos, ios |\n| `iru.shared_ipad` | boolean | macos, ios |\n| `iru.sip_enabled` | boolean | macos |\n| `iru.software_update_requires_bootstrap_token` | boolean | macos, ios |\n| `iru.ssv_enabled` | boolean | macos |\n| `iru.startup_settings_collected_at` | datetime | macos, ios |\n| `iru.supplemental_build_version` | string | macos, ios |\n| `iru.supplemental_os_version_extra` | version | macos, ios |\n| `iru.tags` | string_array | macos, ios |\n| `iru.user_activation_lock_enabled` | boolean | macos, ios |\n| `iru.user_email` | string | macos, ios |\n| `iru.user_id` | string | macos, ios |\n| `iru.user_is_archived` | boolean | macos, ios |\n| `iru.user_manages_kext` | boolean | macos, ios |\n| `iru.user_name` | string | macos, ios |\n| `iru.xprotect_version` | version | macos |\n\n### santa fields\n\n| Field | Type | Platforms |\n| --- | --- | --- |\n| `santa.configured_client_mode` | enum_string | macos |\n| `santa.enrolled` | boolean | macos |\n| `santa.first_seen_at` | datetime | macos |\n| `santa.hostname` | string | macos |\n| `santa.last_preflight_at` | datetime | macos |\n| `santa.last_preflight_ip` | ip | macos |\n| `santa.last_seen_client_mode` | enum_string | macos |\n| `santa.last_sync_at` | datetime | macos |\n| `santa.machine_model` | string | macos |\n| `santa.os_build` | string | macos |\n| `santa.os_type` | enum_string | macos |\n| `santa.os_up_to_date` | boolean | macos |\n| `santa.os_version` | version | macos |\n| `santa.primary_user` | string | macos |\n| `santa.primary_user_groups` | string_array | macos |\n| `santa.rule_sync_at` | datetime | macos |\n| `santa.santa_id` | string | macos |\n| `santa.santa_version` | version | macos |\n| `santa.santanetd_version` | version | macos |\n| `santa.serial_number` | string | macos |\n| `santa.sip_status` | integer | macos |\n| `santa.tags` | string_array | macos |\n| `santa.temporary_admin_mode_ends_at` | datetime | macos |\n| `santa.temporary_admin_mode_user` | string | macos |\n| `santa.temporary_monitor_mode_ends_at` | datetime | macos |\n\n### sentinelone fields\n\n| Field | Type | Platforms |\n| --- | --- | --- |\n| `sentinelone.account_name` | string | windows, macos, linux |\n| `sentinelone.active_protection` | string_array | windows, macos, linux |\n| `sentinelone.active_threats` | integer | windows, macos, linux |\n| `sentinelone.ad_computer_distinguished_name` | string | windows, macos, linux |\n| `sentinelone.ad_computer_member_of` | string_array | windows, macos, linux |\n| `sentinelone.ad_last_user_distinguished_name` | string | windows, macos, linux |\n| `sentinelone.ad_last_user_member_of` | string_array | windows, macos, linux |\n| `sentinelone.ad_mail` | string | windows, macos, linux |\n| `sentinelone.ad_user_principal_name` | string | windows, macos, linux |\n| `sentinelone.agent_version` | version | windows, macos, linux |\n| `sentinelone.allow_remote_shell` | boolean | windows, macos, linux |\n| `sentinelone.apps_vulnerability_status` | enum_string | windows, macos, linux |\n| `sentinelone.cloud_providers` | json | windows, macos, linux |\n| `sentinelone.computer_name` | string | windows, macos, linux |\n| `sentinelone.console_migration_status` | enum_string | windows, macos, linux |\n| `sentinelone.core_count` | integer | windows, macos, linux |\n| `sentinelone.cpu_count` | integer | windows, macos, linux |\n| `sentinelone.cpu_id` | string | windows, macos, linux |\n| `sentinelone.detection_state` | enum_string | windows, macos, linux |\n| `sentinelone.domain` | string | windows, macos, linux |\n| `sentinelone.encrypted_applications` | boolean | windows, macos, linux |\n| `sentinelone.enrolled` | boolean | windows, macos, linux |\n| `sentinelone.external_id` | string | windows, macos, linux |\n| `sentinelone.external_ip` | ip | windows, macos, linux |\n| `sentinelone.firewall_enabled` | boolean | windows, macos, linux |\n| `sentinelone.first_full_mode_at` | datetime | windows, macos, linux |\n| `sentinelone.full_disk_scan_updated_at` | datetime | windows, macos, linux |\n| `sentinelone.group_id` | string | windows, macos, linux |\n| `sentinelone.group_ip` | string | windows, macos, linux |\n| `sentinelone.group_name` | string | windows, macos, linux |\n| `sentinelone.has_containerized_workload` | boolean | windows, macos, linux |\n| `sentinelone.in_remote_shell_session` | boolean | windows, macos, linux |\n| `sentinelone.infected` | boolean | windows, macos, linux |\n| `sentinelone.installer_type` | enum_string | windows, macos, linux |\n| `sentinelone.is_active` | boolean | windows, macos, linux |\n| `sentinelone.is_ad_connector` | boolean | windows, macos, linux |\n| `sentinelone.is_decommissioned` | boolean | windows, macos, linux |\n| `sentinelone.is_hyper_automate` | boolean | windows, macos, linux |\n| `sentinelone.is_pending_uninstall` | boolean | windows, macos, linux |\n| `sentinelone.is_uninstalled` | boolean | windows, macos, linux |\n| `sentinelone.is_up_to_date` | boolean | windows, macos, linux |\n| `sentinelone.last_active_at` | datetime | windows, macos, linux |\n| `sentinelone.last_ip_to_management` | ip | windows, macos, linux |\n| `sentinelone.last_logged_in_user_name` | string | windows, macos, linux |\n| `sentinelone.last_successful_scan_at` | datetime | windows, macos, linux |\n| `sentinelone.location_enabled` | boolean | windows, macos, linux |\n| `sentinelone.location_type` | enum_string | windows, macos, linux |\n| `sentinelone.locations` | json | windows, macos, linux |\n| `sentinelone.machine_sid` | string | windows, macos, linux |\n| `sentinelone.machine_type` | enum_string | windows, macos, linux |\n| `sentinelone.missing_permissions` | string_array | windows, macos, linux |\n| `sentinelone.mitigation_mode` | enum_string | windows, macos, linux |\n| `sentinelone.mitigation_mode_suspicious` | enum_string | windows, macos, linux |\n| `sentinelone.model_name` | string | windows, macos, linux |\n| `sentinelone.network_interfaces` | json | windows, macos, linux |\n| `sentinelone.network_quarantine_enabled` | boolean | windows, macos, linux |\n| `sentinelone.network_status` | enum_string | windows, macos, linux |\n| `sentinelone.operational_state` | enum_string | windows, macos, linux |\n| `sentinelone.operational_state_expires_at` | datetime | windows, macos, linux |\n| `sentinelone.os_arch` | enum_string | windows, macos, linux |\n| `sentinelone.os_name` | string | windows, macos, linux |\n| `sentinelone.os_revision` | version | windows, macos, linux |\n| `sentinelone.os_start_time` | datetime | windows, macos, linux |\n| `sentinelone.os_type` | enum_string | windows, macos, linux |\n| `sentinelone.os_up_to_date` | boolean | windows, macos |\n| `sentinelone.os_username` | string | windows, macos, linux |\n| `sentinelone.protected_containers_count` | integer | windows, macos, linux |\n| `sentinelone.protected_pods_count` | integer | windows, macos, linux |\n| `sentinelone.protected_tasks_count` | integer | windows, macos, linux |\n| `sentinelone.proxy_console` | boolean | windows, macos, linux |\n| `sentinelone.proxy_deep_visibility` | boolean | windows, macos, linux |\n| `sentinelone.proxy_method` | enum_string | windows, macos, linux |\n| `sentinelone.proxy_pac_file_usage` | boolean | windows, macos, linux |\n| `sentinelone.ranger_status` | enum_string | windows, macos, linux |\n| `sentinelone.ranger_version` | version | windows, macos, linux |\n| `sentinelone.registered_at` | datetime | windows, macos, linux |\n| `sentinelone.remote_profiling_state` | enum_string | windows, macos, linux |\n| `sentinelone.remote_profiling_state_expires_at` | datetime | windows, macos, linux |\n| `sentinelone.scan_aborted_at` | datetime | windows, macos, linux |\n| `sentinelone.scan_finished_at` | datetime | windows, macos, linux |\n| `sentinelone.scan_started_at` | datetime | windows, macos, linux |\n| `sentinelone.scan_status` | enum_string | windows, macos, linux |\n| `sentinelone.sentinelone_account_id` | string | windows, macos, linux |\n| `sentinelone.sentinelone_id` | string | windows, macos, linux |\n| `sentinelone.serial_number` | string | windows, macos, linux |\n| `sentinelone.site_id` | string | windows, macos, linux |\n| `sentinelone.site_name` | string | windows, macos, linux |\n| `sentinelone.storage_name` | string | windows, macos, linux |\n| `sentinelone.storage_type` | string | windows, macos, linux |\n| `sentinelone.tags` | json | windows, macos, linux |\n| `sentinelone.threat_reboot_required` | boolean | windows, macos, linux |\n| `sentinelone.total_memory` | integer | windows, macos, linux |\n| `sentinelone.user_actions_needed` | string_array | windows, macos, linux |\n| `sentinelone.uuid` | string | windows, macos, linux |\n\n### sophos fields\n\n| Field | Type | Platforms |\n| --- | --- | --- |\n| `sophos.assigned_products` | json | windows, macos, linux |\n| `sophos.associated_person_id` | string | windows, macos, linux |\n| `sophos.associated_person_name` | string | windows, macos, linux |\n| `sophos.associated_person_via_login` | string | windows, macos, linux |\n| `sophos.cloned` | boolean | windows, macos, linux |\n| `sophos.cloud_instance_id` | string | windows, macos, linux |\n| `sophos.cloud_provider` | enum_string | windows, macos, linux |\n| `sophos.device_software` | json | windows, macos, linux |\n| `sophos.encryption_overall_status` | enum_string | windows, macos, linux |\n| `sophos.encryption_volumes` | json | windows, macos, linux |\n| `sophos.enrolled` | boolean | windows, macos, linux |\n| `sophos.group_hierarchy` | json | windows, macos, linux |\n| `sophos.group_id` | string | windows, macos, linux |\n| `sophos.group_name` | string | windows, macos, linux |\n| `sophos.health_overall` | enum_string | windows, macos, linux |\n| `sophos.health_service_details` | json | windows, macos, linux |\n| `sophos.health_services_status` | enum_string | windows, macos, linux |\n| `sophos.health_threats_status` | enum_string | windows, macos, linux |\n| `sophos.hostname` | string | windows, macos, linux |\n| `sophos.ipv4_addresses` | string_array | windows, macos, linux |\n| `sophos.ipv6_addresses` | string_array | windows, macos, linux |\n| `sophos.isolation_admin_isolated` | boolean | windows, macos, linux |\n| `sophos.isolation_self_isolated` | boolean | windows, macos, linux |\n| `sophos.isolation_status` | enum_string | windows, macos, linux |\n| `sophos.last_agent_update_at` | datetime | windows, macos, linux |\n| `sophos.last_os_update_at` | datetime | windows, macos, linux |\n| `sophos.last_seen_at` | datetime | windows, macos, linux |\n| `sophos.lockdown_status` | enum_string | windows, macos, linux |\n| `sophos.mac_addresses` | string_array | windows, macos, linux |\n| `sophos.online` | boolean | windows, macos, linux |\n| `sophos.os_build` | integer | windows, macos, linux |\n| `sophos.os_is_server` | boolean | windows, macos, linux |\n| `sophos.os_major_version` | integer | windows, macos, linux |\n| `sophos.os_minor_version` | integer | windows, macos, linux |\n| `sophos.os_name` | string | windows, macos, linux |\n| `sophos.os_platform` | enum_string | windows, macos, linux |\n| `sophos.os_up_to_date` | boolean | macos |\n| `sophos.packages` | json | windows, macos, linux |\n| `sophos.serial_number` | string | windows, macos, linux |\n| `sophos.sophos_id` | string | windows, macos, linux |\n| `sophos.tags` | json | windows, macos, linux |\n| `sophos.tamper_protection_enabled` | boolean | windows, macos, linux |\n| `sophos.tamper_protection_supported` | boolean | windows, macos, linux |\n| `sophos.type` | enum_string | windows, macos, linux |",
  ],
  PolicyPostureAndSchema: [
    { and: ['PolicyPostureNodeSchema[]', '&', '1 <= unknown[] <= 100'], '+': 'reject' },
    '@',
    'Every applicable child expression must hold. Contains no other keys.',
  ],
}).export().PolicyPostureNotSchema

export type PolicyPostureNot = typeof PolicyPostureNotSchema.infer

export const PolicyCreateParamsSchema = type({
  'conditions?': type(PolicyConditionSchema)
    .array()
    .describe('Conditions that must be satisfied for the Policy to grant access'),
  'description?': type('string | null').describe('Policy Description'),
  'device_trust?': type("'none' | 'organization'").describe(
    "The certificate the Client must present on its current connection. `none` asks for none. `organization` asks for one that chains to one of the account's trust anchors, and returns 422 when the account has no trust anchors.",
  ),
  'flow_log_uploads_enabled?': type('boolean').describe(
    'Whether flow logs are reported for connections authorized by this Policy. Defaults to true. Always false for Internet Resource policies.',
  ),
  group_id: type('string.uuid').describe('Group ID'),
  'is_disabled?': type('boolean').describe(
    'Whether the Policy is disabled. A disabled Policy grants no access but is otherwise retained. Defaults to false.',
  ),
  'postures?': type(type(PolicyPostureNodeSchema).or('null | null'))
    .or('null')
    .describe(
      "Device posture expression required in addition to every entry in conditions. Omit or set to null for no posture requirement. A non-null expression requires the account's device_posture entitlement (Enterprise); otherwise returns HTTP 403. See PolicyPostureNode for fields, operators, platform behavior, and limits.",
    ),
  'require_attestation?': type('boolean').describe(
    'Deprecated: use `device_trust`. `true` is `organization` and `false` is `none`. Ignored when `device_trust` is also given.',
  ),
  resource_id: type('string.uuid').describe('Resource ID'),
}).describe('Policy attributes accepted when creating a Policy')

export type PolicyCreateParams = typeof PolicyCreateParamsSchema.infer

export const StringListProviderComparisonSchema = type({
  field: type
    .enumerated(
      'defender.computer_dns_name',
      'defender.defender_id',
      'defender.entra_device_id',
      'defender.os_processor',
      'defender.rbac_group_name',
      'defender.version',
      'defender.vm_cloud_provider',
      'defender.vm_id',
      'defender.vm_resource_id',
      'defender.vm_subscription_id',
      'intune.attestation_boot_revision_list_info',
      'intune.attestation_code_integrity_policy',
      'intune.attestation_health_status_mismatch_info',
      'intune.attestation_identity_key',
      'intune.attestation_operating_system_rev_list_info',
      'intune.attestation_pcr0',
      'intune.attestation_pcr_hash_algorithm',
      'intune.attestation_secure_boot_config_policy_fingerprint',
      'intune.device_category_display_name',
      'intune.device_name',
      'intune.eas_device_id',
      'intune.email_address',
      'intune.enrollment_profile_name',
      'intune.entra_device_id',
      'intune.ethernet_mac_address',
      'intune.iccid',
      'intune.imei',
      'intune.intune_id',
      'intune.managed_device_name',
      'intune.manufacturer',
      'intune.meid',
      'intune.model',
      'intune.notes',
      'intune.operating_system',
      'intune.phone_number',
      'intune.serial_number',
      'intune.subscriber_carrier',
      'intune.udid',
      'intune.user_display_name',
      'intune.user_id',
      'intune.user_principal_name',
      'intune.wifi_mac_address',
      'iru.asset_tag',
      'iru.blueprint_id',
      'iru.blueprint_name',
      'iru.device_name',
      'iru.host_name',
      'iru.iru_id',
      'iru.local_hostname',
      'iru.model',
      'iru.model_identifier',
      'iru.model_name',
      'iru.os_build',
      'iru.os_name',
      'iru.serial_number',
      'iru.supplemental_build_version',
      'iru.user_email',
      'iru.user_id',
      'iru.user_name',
      'santa.hostname',
      'santa.machine_model',
      'santa.os_build',
      'santa.primary_user',
      'santa.santa_id',
      'santa.serial_number',
      'santa.temporary_admin_mode_user',
      'sentinelone.account_name',
      'sentinelone.ad_computer_distinguished_name',
      'sentinelone.ad_last_user_distinguished_name',
      'sentinelone.ad_mail',
      'sentinelone.ad_user_principal_name',
      'sentinelone.computer_name',
      'sentinelone.cpu_id',
      'sentinelone.domain',
      'sentinelone.external_id',
      'sentinelone.group_id',
      'sentinelone.group_ip',
      'sentinelone.group_name',
      'sentinelone.last_logged_in_user_name',
      'sentinelone.machine_sid',
      'sentinelone.model_name',
      'sentinelone.os_name',
      'sentinelone.os_username',
      'sentinelone.sentinelone_account_id',
      'sentinelone.sentinelone_id',
      'sentinelone.serial_number',
      'sentinelone.site_id',
      'sentinelone.site_name',
      'sentinelone.storage_name',
      'sentinelone.storage_type',
      'sentinelone.uuid',
      'sophos.associated_person_id',
      'sophos.associated_person_name',
      'sophos.associated_person_via_login',
      'sophos.cloud_instance_id',
      'sophos.group_id',
      'sophos.group_name',
      'sophos.hostname',
      'sophos.os_name',
      'sophos.serial_number',
      'sophos.sophos_id',
    )
    .describe('string field; see PolicyPostureNode for platform applicability'),
  op: "'is_in' | 'is_not_in'",
  'rows?': type("'any' | 'all'").describe(
    'Match any or every provider row; applies to this leaf independently',
  ),
  value: type(
    type(
      type('string').narrow(
        (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
      ),
    ).array(),
  ).and(type('1 <= unknown[] <= 100')),
  '+': 'reject',
})

export type StringListProviderComparison = typeof StringListProviderComparisonSchema.infer

export const SantaDeviceSchema = type({
  account_id: 'string.uuid',
  configured_client_mode: 'string | null',
  first_seen_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  hostname: 'string | null',
  id: 'string.uuid',
  inserted_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  last_preflight_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  last_preflight_ip: 'string | null',
  last_seen_client_mode: 'string | null',
  last_sync_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  machine_model: 'string | null',
  os_build: 'string | null',
  os_type: 'string | null',
  os_version: 'string | null',
  posture_provider_id: 'string.uuid',
  primary_user: 'string | null',
  primary_user_groups: 'string[] | null',
  rule_sync_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  santa_id: 'string',
  santa_version: 'string | null',
  santanetd_version: 'string | null',
  serial_number: 'string | null',
  sip_status: 'number.integer | null',
  synced_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  tags: 'string[] | null',
  temporary_admin_mode_ends_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  temporary_admin_mode_user: 'string | null',
  temporary_monitor_mode_ends_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  updated_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
}).describe('Santa host synced from North Pole Security Workshop')

export type SantaDevice = typeof SantaDeviceSchema.infer

export const IntunePostureProviderSchema = type({
  account_id: 'string.uuid',
  disabled_reason: 'string | null',
  error_message: 'string | null',
  errored_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  id: 'string.uuid',
  inserted_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  is_disabled: 'boolean',
  is_verified: 'boolean',
  name: 'string',
  synced_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  tenant_id: 'string',
  type: "'intune'",
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
}).describe('Microsoft Intune posture provider')

export type IntunePostureProvider = typeof IntunePostureProviderSchema.infer

export const IntunePostureProviderListResponseSchema = type({
  'data?': type(IntunePostureProviderSchema).array(),
  'metadata?': PaginationMetadataSchema,
})

export type IntunePostureProviderListResponse = typeof IntunePostureProviderListResponseSchema.infer

export const DatetimeScalarProviderComparisonSchema = type({
  field: type
    .enumerated(
      'defender.first_seen_at',
      'defender.last_seen_at',
      'intune.android_security_patch_level',
      'intune.attestation_issued_at',
      'intune.compliance_grace_period_expiration_at',
      'intune.eas_activated_at',
      'intune.enrolled_at',
      'intune.exchange_last_successful_sync_at',
      'intune.last_sync_at',
      'intune.management_certificate_expires_at',
      'iru.activation_lock_collected_at',
      'iru.filevault_collected_at',
      'iru.filevault_key_rotation_scheduled_at',
      'iru.firewall_collected_at',
      'iru.first_enrolled_at',
      'iru.gatekeeper_collected_at',
      'iru.inventory_collected_at',
      'iru.last_check_in_at',
      'iru.last_enrolled_at',
      'iru.startup_settings_collected_at',
      'santa.first_seen_at',
      'santa.last_preflight_at',
      'santa.last_sync_at',
      'santa.rule_sync_at',
      'santa.temporary_admin_mode_ends_at',
      'santa.temporary_monitor_mode_ends_at',
      'sentinelone.first_full_mode_at',
      'sentinelone.full_disk_scan_updated_at',
      'sentinelone.last_active_at',
      'sentinelone.last_successful_scan_at',
      'sentinelone.operational_state_expires_at',
      'sentinelone.os_start_time',
      'sentinelone.registered_at',
      'sentinelone.remote_profiling_state_expires_at',
      'sentinelone.scan_aborted_at',
      'sentinelone.scan_finished_at',
      'sentinelone.scan_started_at',
      'sophos.last_agent_update_at',
      'sophos.last_os_update_at',
      'sophos.last_seen_at',
    )
    .describe('datetime field; see PolicyPostureNode for platform applicability'),
  op: "'before' | 'after'",
  'rows?': type("'any' | 'all'").describe(
    'Match any or every provider row; applies to this leaf independently',
  ),
  value: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
  '+': 'reject',
})

export type DatetimeScalarProviderComparison = typeof DatetimeScalarProviderComparisonSchema.infer

export const SantaPostureProviderSchema = type({
  account_id: 'string.uuid',
  api_url: 'string.url',
  disabled_reason: 'string | null',
  error_message: 'string | null',
  errored_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  id: 'string.uuid',
  inserted_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  is_disabled: 'boolean',
  is_verified: 'boolean',
  name: 'string',
  synced_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  type: "'santa'",
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
}).describe('Santa posture provider backed by North Pole Security Workshop')

export type SantaPostureProvider = typeof SantaPostureProviderSchema.infer

export const VersionScalarProviderComparisonSchema = type({
  field: type
    .enumerated(
      'defender.agent_version',
      'intune.attestation_boot_app_security_version',
      'intune.attestation_boot_manager_security_version',
      'intune.attestation_boot_manager_version',
      'intune.attestation_code_integrity_check_version',
      'intune.attestation_content_version',
      'intune.attestation_tpm_version',
      'intune.os_version',
      'iru.agent_version',
      'iru.display_os_version',
      'iru.firewall_version',
      'iru.gatekeeper_opaque_version',
      'iru.gatekeeper_version',
      'iru.malware_removal_tool_version',
      'iru.os_version',
      'iru.supplemental_os_version_extra',
      'iru.xprotect_version',
      'santa.os_version',
      'santa.santa_version',
      'santa.santanetd_version',
      'sentinelone.agent_version',
      'sentinelone.os_revision',
      'sentinelone.ranger_version',
    )
    .describe('version field; see PolicyPostureNode for platform applicability'),
  op: "'is' | 'is_not' | 'gt' | 'gte' | 'lt' | 'lte'",
  'rows?': type("'any' | 'all'").describe(
    'Match any or every provider row; applies to this leaf independently',
  ),
  value: type('string')
    .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
    .describe('Segment-wise version, or @latest for firezone.last_seen_version only'),
  '+': 'reject',
})

export type VersionScalarProviderComparison = typeof VersionScalarProviderComparisonSchema.infer

export const BooleanScalarProviderComparisonSchema = type({
  field: type
    .enumerated(
      'defender.enrolled',
      'defender.entra_joined',
      'defender.is_excluded',
      'defender.is_potential_duplication',
      'defender.os_up_to_date',
      'intune.attestation_bit_locker_enabled',
      'intune.attestation_boot_debugging',
      'intune.attestation_code_integrity',
      'intune.attestation_data_execution_policy_enabled',
      'intune.attestation_early_launch_anti_malware_driver_protection',
      'intune.attestation_operating_system_kernel_debugging',
      'intune.attestation_safe_mode',
      'intune.attestation_secure_boot',
      'intune.attestation_supported',
      'intune.attestation_test_signing',
      'intune.attestation_virtual_secure_mode',
      'intune.attestation_windows_pe',
      'intune.config_manager_compliance_policy',
      'intune.config_manager_device_configuration',
      'intune.config_manager_inventory',
      'intune.config_manager_modern_apps',
      'intune.config_manager_resource_access',
      'intune.config_manager_windows_update_for_business',
      'intune.eas_activated',
      'intune.enrolled',
      'intune.entra_registered',
      'intune.is_encrypted',
      'intune.is_supervised',
      'intune.jail_broken',
      'intune.os_up_to_date',
      'intune.require_user_enrollment_approval',
      'iru.activation_lock_allowed_while_supervised',
      'iru.activation_lock_bypass_code_failed',
      'iru.activation_lock_supported',
      'iru.agent_installed',
      'iru.any_signed_os',
      'iru.apple_silicon',
      'iru.bootstrap_token_auth',
      'iru.bootstrap_token_escrowed',
      'iru.data_roaming',
      'iru.device_activation_lock_enabled',
      'iru.enrolled',
      'iru.filevault_enabled',
      'iru.filevault_key_escrowed',
      'iru.filevault_regeneration_needed',
      'iru.firewall_allow_signed_applications',
      'iru.firewall_block_all_incoming',
      'iru.firewall_enabled',
      'iru.firewall_logging',
      'iru.firewall_stealth_mode',
      'iru.firewall_unloading',
      'iru.gatekeeper_enabled',
      'iru.gatekeeper_trusted_developers',
      'iru.hotspot',
      'iru.is_missing',
      'iru.is_removed',
      'iru.kext_requires_bootstrap_token',
      'iru.mdm_enabled',
      'iru.mdm_manages_kext',
      'iru.os_up_to_date',
      'iru.shared_ipad',
      'iru.sip_enabled',
      'iru.software_update_requires_bootstrap_token',
      'iru.ssv_enabled',
      'iru.user_activation_lock_enabled',
      'iru.user_is_archived',
      'iru.user_manages_kext',
      'santa.enrolled',
      'santa.os_up_to_date',
      'sentinelone.allow_remote_shell',
      'sentinelone.encrypted_applications',
      'sentinelone.enrolled',
      'sentinelone.firewall_enabled',
      'sentinelone.has_containerized_workload',
      'sentinelone.in_remote_shell_session',
      'sentinelone.infected',
      'sentinelone.is_active',
      'sentinelone.is_ad_connector',
      'sentinelone.is_decommissioned',
      'sentinelone.is_hyper_automate',
      'sentinelone.is_pending_uninstall',
      'sentinelone.is_uninstalled',
      'sentinelone.is_up_to_date',
      'sentinelone.location_enabled',
      'sentinelone.network_quarantine_enabled',
      'sentinelone.os_up_to_date',
      'sentinelone.proxy_console',
      'sentinelone.proxy_deep_visibility',
      'sentinelone.proxy_pac_file_usage',
      'sentinelone.threat_reboot_required',
      'sophos.cloned',
      'sophos.enrolled',
      'sophos.isolation_admin_isolated',
      'sophos.isolation_self_isolated',
      'sophos.online',
      'sophos.os_is_server',
      'sophos.os_up_to_date',
      'sophos.tamper_protection_enabled',
      'sophos.tamper_protection_supported',
    )
    .describe('boolean field; see PolicyPostureNode for platform applicability'),
  op: "'is'",
  'rows?': type("'any' | 'all'").describe(
    'Match any or every provider row; applies to this leaf independently',
  ),
  value: 'boolean',
  '+': 'reject',
})

export type BooleanScalarProviderComparison = typeof BooleanScalarProviderComparisonSchema.infer

export const StringArrayScalarProviderComparisonSchema = type({
  field: type(
    "'defender.machine_tags' | 'iru.tags' | 'santa.primary_user_groups' | 'santa.tags' | 'sentinelone.active_protection' | 'sentinelone.ad_computer_member_of' | 'sentinelone.ad_last_user_member_of' | 'sentinelone.missing_permissions' | 'sentinelone.user_actions_needed' | 'sophos.ipv4_addresses' | 'sophos.ipv6_addresses' | 'sophos.mac_addresses'",
  ).describe('string_array field; see PolicyPostureNode for platform applicability'),
  op: "'contains' | 'does_not_contain'",
  'rows?': type("'any' | 'all'").describe(
    'Match any or every provider row; applies to this leaf independently',
  ),
  value: type('string').narrow(
    (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
  ),
  '+': 'reject',
})

export type StringArrayScalarProviderComparison =
  typeof StringArrayScalarProviderComparisonSchema.infer

export const OktaAuthProviderSchema = type({
  account_id: type('string.uuid').describe('Account ID'),
  client_id: type('string').describe('Client ID'),
  client_session_lifetime_secs: type('number.integer | null').describe(
    'Client session lifetime in seconds. Null when the account default applies.',
  ),
  context: type("'clients_and_portal' | 'clients_only' | 'portal_only'").describe('Context'),
  id: type('string.uuid').describe('Provider ID'),
  inserted_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Creation timestamp'),
  is_default: type('boolean').describe('Whether provider is default'),
  is_disabled: type('boolean').describe('Whether provider is disabled'),
  issuer: type('string').describe('Issuer'),
  name: type('string').describe('Provider name'),
  okta_domain: type('string').describe('Okta domain'),
  portal_session_lifetime_secs: type('number.integer | null').describe(
    'Portal session lifetime in seconds. Null when the account default applies.',
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Update timestamp'),
}).describe('Okta Auth Provider')

export type OktaAuthProvider = typeof OktaAuthProviderSchema.infer

export const GatewaySchema = type({
  gateway_token_id: type('string.uuid | null').describe(
    'ID of the token this Gateway last connected with. Null until the Gateway connects for the first time.',
  ),
  id: type('string.uuid').describe('Gateway ID'),
  ipv4: type('string').describe('Tunnel IPv4 address (see last_seen_remote_ip for the public IP)'),
  ipv6: type('string').describe('Tunnel IPv6 address (see last_seen_remote_ip for the public IP)'),
  last_seen_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Timestamp of the latest connection'),
  last_seen_remote_ip: type('string | null').describe('Remote IP from the latest session'),
  last_seen_remote_ip_location_city: type('string | null').describe(
    'Remote IP city from the latest session',
  ),
  last_seen_remote_ip_location_lat: type('number | null').describe(
    'Remote IP latitude from the latest session',
  ),
  last_seen_remote_ip_location_lon: type('number | null').describe(
    'Remote IP longitude from the latest session',
  ),
  last_seen_remote_ip_location_region: type('string | null').describe(
    'Remote IP region from the latest session',
  ),
  last_seen_user_agent: type('string | null').describe('User agent from the latest session'),
  last_seen_version: type('string | null').describe('Gateway version from the latest session'),
  name: type('string').describe('Gateway Name'),
  online: type('boolean').describe('Online status of Gateway'),
  public_key: type('string | null').describe('WireGuard public key from the latest session'),
  rotated_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'When the token identified by `gateway_token_id` was rotated out. Null in the normal case. When set, a replacement token has been minted and this one stays valid only until the Gateway connects with the replacement or 4 hours elapse from this timestamp, whichever comes first - so a non-null value means a rotation is pending and the Gateway has not picked it up yet.',
    ),
}).describe('Gateway')

export type Gateway = typeof GatewaySchema.infer

export const GatewayResponseSchema = type({ 'data?': GatewaySchema }).describe(
  'Response schema for single Gateway',
)

export type GatewayResponse = typeof GatewayResponseSchema.infer

export const DeviceMembershipCriteriaSchema = type(
  type(
    type(
      type({
        device: type({
          field: "'id'",
          op: "'in'",
          value: type('string.uuid[]').describe('Client IDs'),
          '+': 'reject',
        }),
        '+': 'reject',
      }).describe('Exactly the Clients named'),
    ).or(
      type({
        device: type({
          field: "'actor_id'",
          op: "'eq'",
          value: type({ subject: "'actor_id'", '+': 'reject' }),
          '+': 'reject',
        }),
        '+': 'reject',
      }).describe('The Clients of the Actor asking for access'),
    ),
  ).or(
    type({
      device: type({
        field: "'account_id'",
        op: "'eq'",
        value: type({ subject: "'account_id'", '+': 'reject' }),
        '+': 'reject',
      }),
      '+': 'reject',
    }).describe('Every Client in the Account'),
  ),
)
  .or(
    type({
      actor_group: type({
        field: "'id'",
        op: "'eq'",
        value: type('string.uuid').describe('Group ID'),
        '+': 'reject',
      }),
      '+': 'reject',
    }).describe('The Clients of every Actor in one Group'),
  )
  .describe(
    'Who a `device_pool` Resource holds. Required for a device pool, absent for every\nother Resource type.\n\nThe object has exactly one key, naming where the field lives: `device` is the\nClient row itself, and `actor_group` is a group the Client\'s owner belongs to.\nThe value is one rule comparing a field against either a literal or an attribute\nof the Actor asking for access. More sources can be added later without changing\nthe rules already stored.\n\nThe four rules the API accepts, and who each one holds:\n\n    {"device": {"field": "id", "op": "in", "value": ["<client id>", ...]}}\n    {"device": {"field": "actor_id", "op": "eq", "value": {"subject": "actor_id"}}}\n    {"device": {"field": "account_id", "op": "eq", "value": {"subject": "account_id"}}}\n    {"actor_group": {"field": "id", "op": "eq", "value": "<group id>"}}\n\nIn order: exactly the Clients named, the asking Actor\'s own Clients, every Client\nin the Account, and the Clients of every Actor in one Group.\n\nEditing the list of Clients the first rule names drops the connections to the\nClients removed and leaves every other connection through the pool alone.\n\nEvery other change to this field is a breaking update, because any Client can move\nin or out of the pool: every active connection through the pool is dropped, and\nClients reconnect to the members they may still reach.\n\nClients older than the device-pool protocol only understand a pool that names its\nmembers, so they are sent the first rule and never the other three.\n',
  )

export type DeviceMembershipCriteria = typeof DeviceMembershipCriteriaSchema.infer

export const ResourceFilterSchema = type({
  'ports?': type('string[]').describe(
    'Port numbers or ranges (e.g. `80` or `8000 - 9000`) the filter allows. Not applicable to `icmp`.',
  ),
  protocol: type("'tcp' | 'udp' | 'icmp'").describe('Transport protocol the filter applies to'),
}).describe('Traffic filter restricting the protocols and ports the Resource exposes')

export type ResourceFilter = typeof ResourceFilterSchema.infer

export const ResourceCreateRequestSchema = type({
  resource: type({
    'address?': type('string | null').describe(
      'Resource address. Required for `cidr`, `ip` and `dns`. `device_pool` and `internet` Resources ignore it.',
    ),
    'address_description?': type('string | null').describe('Resource address description'),
    'device_membership_criteria?': DeviceMembershipCriteriaSchema,
    'filters?': type(ResourceFilterSchema)
      .array()
      .describe('Traffic filters restricting the protocols and ports the Resource exposes'),
    'ip_stack?': type("'ipv4_only' | 'ipv6_only' | 'dual' | null").describe(
      'IP stack type. Only supported for DNS resources.',
    ),
    name: type('string').describe('Resource name'),
    'site_id?': type('string.uuid | null').describe(
      'Site to connect the Resource to. Required for all types except `device_pool`, which takes none. The Internet Site is reserved for the Internet Resource and cannot be used.',
    ),
    type: type("'cidr' | 'ip' | 'dns' | 'internet' | 'device_pool'").describe(
      'Resource type. `internet` is accepted only in the Internet Site. `device_pool` takes no `site_id` and no `address`.',
    ),
  }),
}).describe(
  'POST body for creating a Resource. `site_id` is required for every type except `device_pool`, which needs `device_membership_criteria` instead.',
)

export type ResourceCreateRequest = typeof ResourceCreateRequestSchema.infer

export const ClientTokenWithSecretSchema = type({
  actor_id: type('string.uuid').describe('Actor ID'),
  expires_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Expiration'),
  id: type('string.uuid').describe('Client Token ID'),
  inserted_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Creation timestamp'),
  token: type('string').describe('Encoded token secret'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Update timestamp'),
}).describe(
  'Client Token as returned when it is created, including the encoded secret. The secret is shown once and cannot be retrieved later.',
)

export type ClientTokenWithSecret = typeof ClientTokenWithSecretSchema.infer

export const ClientTokenCreateResponseSchema = type({
  'data?': ClientTokenWithSecretSchema,
}).describe('Response schema for a new Client Token')

export type ClientTokenCreateResponse = typeof ClientTokenCreateResponseSchema.infer

export const PostureFieldSchema = type({
  field: type('string').describe("Value for a leaf's `field`, as `<provider>.<attribute>`"),
  operators: type(
    type.enumerated(
      'is',
      'is_not',
      'is_in',
      'is_not_in',
      'contains',
      'does_not_contain',
      'starts_with',
      'ends_with',
      'matches',
      'does_not_match',
      'eq',
      'ne',
      'gt',
      'gte',
      'lt',
      'lte',
      'before',
      'after',
      'within_last',
      'not_within_last',
      'is_in_cidr',
      'is_not_in_cidr',
      'contains_any_of',
      'contains_all_of',
      'is_empty',
      'is_not_empty',
      'exists',
      'does_not_exist',
    ),
  )
    .array()
    .describe("Values for a leaf's `op` that this field accepts"),
  platforms: type("'windows' | 'macos' | 'linux' | 'ios' | 'android'")
    .array()
    .describe(
      "Platforms the field applies to. A leaf on this field is skipped when the device's provider records place it on any other platform.",
    ),
  provider: type(
    "'firezone' | 'intune' | 'iru' | 'defender' | 'santa' | 'sentinelone' | 'sophos'",
  ).describe('Provider the field comes from'),
  rows_supported: type('boolean').describe(
    'Whether a leaf on this field accepts `rows`. False for `firezone` fields, which describe exactly one connecting device.',
  ),
  type: type(
    "'string' | 'enum_string' | 'boolean' | 'integer' | 'float' | 'version' | 'datetime' | 'ip' | 'ipv4' | 'ipv6' | 'string_array' | 'json'",
  ).describe('Type of the field, which decides the operators and the value'),
}).describe("A field a Policy's `postures` expression can test")

export type PostureField = typeof PostureFieldSchema.infer

export const DefenderPostureProviderSchema = type({
  account_id: 'string.uuid',
  disabled_reason: 'string | null',
  error_message: 'string | null',
  errored_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  id: 'string.uuid',
  inserted_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  is_disabled: 'boolean',
  is_verified: 'boolean',
  name: 'string',
  synced_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  tenant_id: 'string',
  type: "'defender'",
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
}).describe('Microsoft Defender for Endpoint posture provider')

export type DefenderPostureProvider = typeof DefenderPostureProviderSchema.infer

export const GatewayCreateSchema = type({
  'name?': type('string').describe('Gateway Name. Randomly generated when omitted.'),
}).describe('Create schema for a single Gateway')

export type GatewayCreate = typeof GatewayCreateSchema.infer

export const GatewayCreateRequestSchema = type({
  'gateway?': GatewayCreateSchema,
  'issue_token?': type('boolean').describe(
    "Whether to mint the Gateway's token and return it in the response. Requires the `gateway_tokens:write` scope when true.\n",
  ),
}).describe('Request body for provisioning a Gateway')

export type GatewayCreateRequest = typeof GatewayCreateRequestSchema.infer

export const ClientTokenSchema = type({
  actor_id: type('string.uuid').describe('Actor ID'),
  expires_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Expiration'),
  id: type('string.uuid').describe('Client Token ID'),
  inserted_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Creation timestamp'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Update timestamp'),
}).describe('Client Token metadata')

export type ClientToken = typeof ClientTokenSchema.infer

export const EntraAuthProviderSchema = type({
  account_id: type('string.uuid').describe('Account ID'),
  client_session_lifetime_secs: type('number.integer | null').describe(
    'Client session lifetime in seconds. Null when the account default applies.',
  ),
  context: type("'clients_and_portal' | 'clients_only' | 'portal_only'").describe('Context'),
  email_claim: type("'email' | 'upn' | 'preferred_username'").describe(
    'OIDC claim to use as email',
  ),
  id: type('string.uuid').describe('Provider ID'),
  inserted_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Creation timestamp'),
  is_default: type('boolean').describe('Whether provider is default'),
  is_disabled: type('boolean').describe('Whether provider is disabled'),
  name: type('string').describe('Provider name'),
  portal_session_lifetime_secs: type('number.integer | null').describe(
    'Portal session lifetime in seconds. Null when the account default applies.',
  ),
  sign_in_tenant_id: type('string.uuid | null').describe(
    'Verified tenant ID whose sign-in endpoint users authenticate through, so that B2B guest users of that tenant can sign in. Null when users authenticate through their home tenant.',
  ),
  tenant_ids: type('string.uuid[]')
    .and(type('unknown[] >= 1'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('Verified Entra tenant IDs allowed to authenticate through this provider'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Update timestamp'),
}).describe('Entra Auth Provider')

export type EntraAuthProvider = typeof EntraAuthProviderSchema.infer

export const StringArrayListProviderComparisonSchema = type({
  field: type(
    "'defender.machine_tags' | 'iru.tags' | 'santa.primary_user_groups' | 'santa.tags' | 'sentinelone.active_protection' | 'sentinelone.ad_computer_member_of' | 'sentinelone.ad_last_user_member_of' | 'sentinelone.missing_permissions' | 'sentinelone.user_actions_needed' | 'sophos.ipv4_addresses' | 'sophos.ipv6_addresses' | 'sophos.mac_addresses'",
  ).describe('string_array field; see PolicyPostureNode for platform applicability'),
  op: "'contains_any_of' | 'contains_all_of'",
  'rows?': type("'any' | 'all'").describe(
    'Match any or every provider row; applies to this leaf independently',
  ),
  value: type(
    type(
      type('string').narrow(
        (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
      ),
    ).array(),
  ).and(type('1 <= unknown[] <= 100')),
  '+': 'reject',
})

export type StringArrayListProviderComparison = typeof StringArrayListProviderComparisonSchema.infer

export const StringNoValueProviderComparisonSchema = type({
  field: type
    .enumerated(
      'defender.computer_dns_name',
      'defender.defender_id',
      'defender.entra_device_id',
      'defender.os_processor',
      'defender.rbac_group_name',
      'defender.version',
      'defender.vm_cloud_provider',
      'defender.vm_id',
      'defender.vm_resource_id',
      'defender.vm_subscription_id',
      'intune.attestation_boot_revision_list_info',
      'intune.attestation_code_integrity_policy',
      'intune.attestation_health_status_mismatch_info',
      'intune.attestation_identity_key',
      'intune.attestation_operating_system_rev_list_info',
      'intune.attestation_pcr0',
      'intune.attestation_pcr_hash_algorithm',
      'intune.attestation_secure_boot_config_policy_fingerprint',
      'intune.device_category_display_name',
      'intune.device_name',
      'intune.eas_device_id',
      'intune.email_address',
      'intune.enrollment_profile_name',
      'intune.entra_device_id',
      'intune.ethernet_mac_address',
      'intune.iccid',
      'intune.imei',
      'intune.intune_id',
      'intune.managed_device_name',
      'intune.manufacturer',
      'intune.meid',
      'intune.model',
      'intune.notes',
      'intune.operating_system',
      'intune.phone_number',
      'intune.serial_number',
      'intune.subscriber_carrier',
      'intune.udid',
      'intune.user_display_name',
      'intune.user_id',
      'intune.user_principal_name',
      'intune.wifi_mac_address',
      'iru.asset_tag',
      'iru.blueprint_id',
      'iru.blueprint_name',
      'iru.device_name',
      'iru.host_name',
      'iru.iru_id',
      'iru.local_hostname',
      'iru.model',
      'iru.model_identifier',
      'iru.model_name',
      'iru.os_build',
      'iru.os_name',
      'iru.serial_number',
      'iru.supplemental_build_version',
      'iru.user_email',
      'iru.user_id',
      'iru.user_name',
      'santa.hostname',
      'santa.machine_model',
      'santa.os_build',
      'santa.primary_user',
      'santa.santa_id',
      'santa.serial_number',
      'santa.temporary_admin_mode_user',
      'sentinelone.account_name',
      'sentinelone.ad_computer_distinguished_name',
      'sentinelone.ad_last_user_distinguished_name',
      'sentinelone.ad_mail',
      'sentinelone.ad_user_principal_name',
      'sentinelone.computer_name',
      'sentinelone.cpu_id',
      'sentinelone.domain',
      'sentinelone.external_id',
      'sentinelone.group_id',
      'sentinelone.group_ip',
      'sentinelone.group_name',
      'sentinelone.last_logged_in_user_name',
      'sentinelone.machine_sid',
      'sentinelone.model_name',
      'sentinelone.os_name',
      'sentinelone.os_username',
      'sentinelone.sentinelone_account_id',
      'sentinelone.sentinelone_id',
      'sentinelone.serial_number',
      'sentinelone.site_id',
      'sentinelone.site_name',
      'sentinelone.storage_name',
      'sentinelone.storage_type',
      'sentinelone.uuid',
      'sophos.associated_person_id',
      'sophos.associated_person_name',
      'sophos.associated_person_via_login',
      'sophos.cloud_instance_id',
      'sophos.group_id',
      'sophos.group_name',
      'sophos.hostname',
      'sophos.os_name',
      'sophos.serial_number',
      'sophos.sophos_id',
    )
    .describe('string field; see PolicyPostureNode for platform applicability'),
  op: "'exists' | 'does_not_exist'",
  'rows?': type("'any' | 'all'").describe(
    'Match any or every provider row; applies to this leaf independently',
  ),
  'value?': type('null | null').describe('Omit value or use null for this operator'),
  '+': 'reject',
})

export type StringNoValueProviderComparison = typeof StringNoValueProviderComparisonSchema.infer

export const EntraAuthProviderResponseSchema = type({ 'data?': EntraAuthProviderSchema }).describe(
  'Response schema for single Entra Auth Provider',
)

export type EntraAuthProviderResponse = typeof EntraAuthProviderResponseSchema.infer

export const ClientTokenCreateSchema = type({
  expires_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Expiration'),
}).describe('Client Token attributes')

export type ClientTokenCreate = typeof ClientTokenCreateSchema.infer

export const ClientTokenRequestSchema = type({ client_token: ClientTokenCreateSchema }).describe(
  'POST body for creating a Client Token',
)

export type ClientTokenRequest = typeof ClientTokenRequestSchema.infer

export const DatetimeNoValueDeviceComparisonSchema = type({
  field: type("'firezone.last_attested_at'").describe(
    'datetime field; see PolicyPostureNode for platform applicability',
  ),
  op: "'exists' | 'does_not_exist'",
  'value?': type('null | null').describe('Omit value or use null for this operator'),
  '+': 'reject',
})

export type DatetimeNoValueDeviceComparison = typeof DatetimeNoValueDeviceComparisonSchema.infer

export const ExternalIdentitySchema = type({
  account_id: type('string.uuid').describe('Account ID'),
  actor_id: type('string.uuid').describe('Actor ID'),
  directory_id: type('string.uuid | null').describe('Directory UUID reference'),
  email: type('string').describe('Email address, falling back to the IdP identifier when unset'),
  family_name: type('string | null').describe('Family name'),
  firezone_avatar_url: type('string | null').describe('Firezone-hosted avatar URL'),
  given_name: type('string | null').describe('Given name'),
  id: type('string.uuid').describe('External Identity ID'),
  idp_id: type('string').describe('IDP-specific identifier for this identity'),
  inserted_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Creation timestamp'),
  issuer: type('string').describe(
    "Identity issuer URL (e.g., 'https://accounts.google.com', 'https://company.okta.com')",
  ),
  middle_name: type('string | null').describe('Middle name'),
  name: type('string | null').describe('Full name'),
  nickname: type('string | null').describe('Nickname'),
  picture: type('string | null').describe(
    'Profile picture URL, from the identity provider at sign-in or else from directory sync',
  ),
  preferred_username: type('string | null').describe('Preferred username'),
  profile: type('string | null').describe('Profile URL'),
  synced_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Last sync timestamp'),
}).describe('External Identity')

export type ExternalIdentity = typeof ExternalIdentitySchema.infer

export const IntuneDeviceResponseSchema = type({ 'data?': IntuneDeviceSchema })

export type IntuneDeviceResponse = typeof IntuneDeviceResponseSchema.infer

export const ClientPutSchema = type({
  name: type('string').describe('Client Name'),
  'slug?': type('string').describe(
    'DNS label the Client is reached at under `firezone.network`, unique within the Account. One to 63 lowercase letters, digits or hyphens, starting and ending with a letter or digit. Left as it is when omitted.',
  ),
}).describe('Put schema for updating a single Client')

export type ClientPut = typeof ClientPutSchema.infer

export const ClientPutRequestSchema = type({ client: ClientPutSchema }).describe(
  'PUT body for updating a Client',
)

export type ClientPutRequest = typeof ClientPutRequestSchema.infer

export const OktaDirectorySchema = type({
  account_id: type('string.uuid').describe('Account ID'),
  client_id: type('string').describe('Client ID'),
  disabled_reason: type('string | null').describe('Reason for disabling'),
  error_message: type('string | null').describe('Last error message'),
  errored_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Last error timestamp'),
  id: type('string.uuid').describe('Directory ID'),
  inserted_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Creation timestamp'),
  is_disabled: type('boolean').describe('Whether directory is disabled'),
  kid: type('string').describe('Key ID'),
  name: type('string').describe('Directory name'),
  okta_domain: type('string').describe('Okta domain'),
  synced_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Last sync timestamp'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Update timestamp'),
}).describe('Okta Directory')

export type OktaDirectory = typeof OktaDirectorySchema.infer

export const OktaDirectoryResponseSchema = type({ 'data?': OktaDirectorySchema }).describe(
  'Response schema for single Okta Directory',
)

export type OktaDirectoryResponse = typeof OktaDirectoryResponseSchema.infer

export const GatewaySessionSubjectSchema = type({
  gateway_id: type('string.uuid | null').describe(
    'Identifier of the Gateway the session was established from.',
  ),
  ip: type('string | null').describe('IP address the session came from.'),
  ip_city: type('string | null').describe('Geo-located city for `ip`, if known.'),
  ip_lat: type('number | null').describe('Geo-located latitude for `ip`, if known.'),
  ip_lon: type('number | null').describe('Geo-located longitude for `ip`, if known.'),
  ip_region: type('string | null').describe('Geo-located region for `ip`, if known.'),
  token_id: type('string.uuid | null').describe(
    'Identifier of the Gateway token the session was established with.',
  ),
  user_agent: type('string | null').describe('User agent reported by the Gateway.'),
}).describe(
  'Subject of a session created by a Gateway (`context: "gateway"`).\n\nA Gateway authenticates with a token rather than as an actor, so no actor\nfields are recorded.\n',
)

export type GatewaySessionSubject = typeof GatewaySessionSubjectSchema.infer

export const GatewayTokenSchema = type({
  id: type('string.uuid').describe('Gateway Token ID'),
  token: type('string').describe('Gateway Token'),
}).describe('Gateway Token')

export type GatewayToken = typeof GatewayTokenSchema.infer

export const GatewayTokenResponseSchema = type({ 'data?': GatewayTokenSchema }).describe(
  'Response schema for a new Gateway Token',
)

export type GatewayTokenResponse = typeof GatewayTokenResponseSchema.infer

export const GatewayUpdateSchema = type({ name: type('string').describe('Gateway Name') }).describe(
  'Update schema for a single Gateway',
)

export type GatewayUpdate = typeof GatewayUpdateSchema.infer

export const GatewayUpdateRequestSchema = type({ gateway: GatewayUpdateSchema }).describe(
  'Request body for updating a Gateway',
)

export type GatewayUpdateRequest = typeof GatewayUpdateRequestSchema.infer

export const SophosPostureProviderSchema = type({
  account_id: 'string.uuid',
  client_id: 'string',
  data_region_url: 'string.url',
  disabled_reason: 'string | null',
  error_message: 'string | null',
  errored_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  id: 'string.uuid',
  inserted_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  is_disabled: 'boolean',
  is_verified: 'boolean',
  name: 'string',
  synced_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  tenant_id: 'string',
  type: "'sophos'",
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
}).describe('Sophos XDR posture provider')

export type SophosPostureProvider = typeof SophosPostureProviderSchema.infer

export const GroupCreateRequestSchema = type({
  group: type({ name: type('string').describe('Group Name') }),
}).describe('POST body for creating a Group')

export type GroupCreateRequest = typeof GroupCreateRequestSchema.infer

export const SubjectSchema = type(
  type({
    'actor_email?': type('string | null').describe('Email address of the actor, if any.'),
    'actor_id?': type('string.uuid').describe('Identifier of the actor that initiated the action.'),
    'actor_name?': type('string').describe('Display name of the actor.'),
    'actor_type?': type(
      "'account_user' | 'account_admin_user' | 'service_account' | 'api_client'",
    ).describe('Type of the actor.'),
    'attested_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'When the device last attested, snapshotted for this subject. Does not imply the current connection attested. Omitted when absent.',
    ),
    'attested_cert_fingerprint?': type('string').describe(
      "Certificate fingerprint from the device's last attestation. Omitted when absent.",
    ),
    'attested_cert_issuer?': type('string').describe(
      "Base64-encoded DER X.509 issuer Name from the device's last attestation. Omitted when absent.",
    ),
    'attested_cert_serial?': type('string').describe(
      "Certificate serial from the device's last attestation. Omitted when absent.",
    ),
    'attested_device_serial?': type('string').describe(
      "Device serial from the device's last attestation. Omitted when absent.",
    ),
    'attested_device_uuid?': type('string').describe(
      "Device UUID from the device's last attestation. Omitted when absent.",
    ),
    'attested_mdm_device_id?': type('string').describe(
      "MDM device ID from the device's last attestation. Omitted when absent.",
    ),
    'auth_provider_id?': type('string.uuid | null').describe(
      'Identifier of the authentication provider that authenticated the actor.',
    ),
    'ip?': type('string | null').describe('IP address the action originated from.'),
    'ip_city?': type('string | null').describe('Geo-located city for `ip`, if known.'),
    'ip_lat?': type('number | null').describe('Geo-located latitude for `ip`, if known.'),
    'ip_lon?': type('number | null').describe('Geo-located longitude for `ip`, if known.'),
    'ip_region?': type('string | null').describe('Geo-located region for `ip`, if known.'),
    'user_agent?': type('string | null').describe(
      'User agent of the client that initiated the action.',
    ),
  }),
)
  .or('null')
  .describe(
    'Identifies the actor and request context that initiated an action.\n\nUsed to describe the principal behind an audit log entry, an authorized\nflow, or any other event surfaced through the API. May be `null` when\nthe action originated outside the context of a Firezone session.\n',
  )

export type Subject = typeof SubjectSchema.infer

export const ChangeLogSchema = type({
  after: type('unknown | null').describe(
    'The state of the object after the change. `null` for `delete`\nevents. Sensitive fields such as tokens, secrets, and password\nhashes are replaced with the literal string `"[redacted]"`.\n',
  ),
  before: type('unknown | null').describe(
    'The state of the object before the change. `null` for `insert`\nevents. Sensitive fields such as tokens, secrets, and password\nhashes are replaced with the literal string `"[redacted]"`.\n',
  ),
  log_id: type('string').describe(
    'Opaque identifier for the audit log entry. A 24-character lowercase\nhexadecimal string starting with `c`, lexicographically sortable\nwithin an account and aligned with the order changes were committed.\n',
  ),
  object: type('string').describe('The kind of object that was changed.'),
  operation: type("'insert' | 'update' | 'delete'").describe(
    'The kind of change that was applied.',
  ),
  subject: SubjectSchema,
  timestamp: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('RFC 3339 timestamp identifying when the change was committed.'),
  type: "'change'",
}).describe(
  'A single entry from the account audit log.\n\nEach entry records one create, update, or delete event against an\naccount-scoped object.\n',
)

export type ChangeLog = typeof ChangeLogSchema.infer

export const ClientSessionSubjectSchema = type({
  actor_email: type('string | null').describe('Email address of the actor, if any.'),
  actor_id: type('string.uuid').describe('Identifier of the actor that initiated the action.'),
  actor_name: type('string').describe('Display name of the actor.'),
  actor_type: type(
    "'account_user' | 'account_admin_user' | 'service_account' | 'api_client'",
  ).describe('Type of the actor.'),
  'attested_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'When the device last attested, snapshotted for this subject. Does not imply the current connection attested. Omitted when absent.',
  ),
  'attested_cert_fingerprint?': type('string').describe(
    "Certificate fingerprint from the device's last attestation. Omitted when absent.",
  ),
  'attested_cert_issuer?': type('string').describe(
    "Base64-encoded DER X.509 issuer Name from the device's last attestation. Omitted when absent.",
  ),
  'attested_cert_serial?': type('string').describe(
    "Certificate serial from the device's last attestation. Omitted when absent.",
  ),
  'attested_device_serial?': type('string').describe(
    "Device serial from the device's last attestation. Omitted when absent.",
  ),
  'attested_device_uuid?': type('string').describe(
    "Device UUID from the device's last attestation. Omitted when absent.",
  ),
  'attested_mdm_device_id?': type('string').describe(
    "MDM device ID from the device's last attestation. Omitted when absent.",
  ),
  auth_provider_id: type('string.uuid | null').describe(
    'Identifier of the authentication provider that authenticated the actor.',
  ),
  device_id: type('string.uuid | null').describe(
    'Identifier of the Client the session was established from.',
  ),
  ip: type('string | null').describe('IP address the action originated from.'),
  ip_city: type('string | null').describe('Geo-located city for `ip`, if known.'),
  ip_lat: type('number | null').describe('Geo-located latitude for `ip`, if known.'),
  ip_lon: type('number | null').describe('Geo-located longitude for `ip`, if known.'),
  ip_region: type('string | null').describe('Geo-located region for `ip`, if known.'),
  token_id: type('string.uuid | null').describe(
    'Identifier of the Client token the session was established with.',
  ),
  user_agent: type('string | null').describe('User agent of the client that initiated the action.'),
}).describe(
  'Subject of a session created by a Client (`context: "client"`).\n\nA `Subject` plus the Client and token the session was established with.\n',
)

export type ClientSessionSubject = typeof ClientSessionSubjectSchema.infer

export const SessionLogSchema = type({
  context: type("'client' | 'gateway' | 'portal'").describe(
    'The kind of session that was created.',
  ),
  log_id: type('string').describe(
    'Opaque identifier for the Session Log entry. A 24-character\nlowercase hexadecimal string starting with `5`.\n',
  ),
  subject: type(type(ClientSessionSubjectSchema).or(GatewaySessionSubjectSchema))
    .or(SubjectSchema)
    .describe(
      'Who established the session and from where. The shape depends on\n`context`:\n\n- `client`: a `ClientSessionSubject`, the actor plus the Client and\n  token the session was established with.\n- `gateway`: a `GatewaySessionSubject`, the Gateway and its token. A\n  Gateway authenticates as itself, so no actor fields are recorded.\n- `portal`: a plain `Subject`.\n',
    ),
  timestamp: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('RFC 3339 timestamp identifying when the session was created.'),
  type: "'session'",
}).describe(
  'A single Session Log entry, recording one Client, Gateway, or Portal\nsession that was created, along with the auth context it was created\nwith.\n',
)

export type SessionLog = typeof SessionLogSchema.infer

export const FlowLogSchema = type({
  log_id: type('string').describe(
    'Opaque identifier for the Flow Log entry. A 24-character lowercase\nhexadecimal string starting with `f`.\n',
  ),
  initiator_device_id: type('string.uuid').describe(
    'ID of the Client that opened the flow. Always a Client.',
  ),
  last_packet: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('When the last packet was seen. Null while the flow is open.'),
  inner_dst_ip: type('string').describe('Tunnel IP of the responder, on both entries of the flow.'),
  initiator_auth_provider_id: type('string.uuid | null').describe(
    'ID of the Auth Provider the initiating Client authenticated with.\n',
  ),
  initiator_device_uuid: type('string | null').describe(
    'Device UUID reported by the initiating Client.',
  ),
  flow_end: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('RFC 3339 timestamp of when the flow ended. Null while the flow is open.'),
  initiator_device_identifier_for_vendor: type('string | null').describe(
    'Vendor identifier reported by the initiating Client.',
  ),
  policy_authorization_id: type('string.uuid').describe(
    'ID of the Policy Authorization that permitted the flow.',
  ),
  tx_bytes: type('number.integer | null').describe(
    'Bytes sent initiator-to-responder, as counted by the reporting side. Null while the flow is open.',
  ),
  initiator_client_version: type('string | null').describe(
    'Firezone Client version reported by the initiating Client.',
  ),
  type: "'flow'",
  rx_packets: type('number.integer | null').describe(
    'Packets sent responder-to-initiator, as counted by the reporting side. Null while the flow is open.',
  ),
  initiator_device_os_name: type('string | null').describe(
    'Operating system reported by the initiating Client.',
  ),
  timestamp: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('RFC 3339 timestamp identifying when the flow was ingested.'),
  role: type("'initiator' | 'responder'").describe(
    'Which of the two endpoints reported this entry: `initiator` means\n`initiator_device_id` wrote it, `responder` means\n`responder_device_id` did. Gateways always report `responder`;\n  Clients report either role.\n',
  ),
  tx_packets: type('number.integer | null').describe(
    'Packets sent initiator-to-responder, as counted by the reporting side. Null while the flow is open.',
  ),
  inner_dst_port: 'number.integer',
  initiator_device_firebase_installation_id: type('string | null').describe(
    'Firebase installation ID reported by the initiating Client.',
  ),
  inner_src_ip: type('string').describe('Tunnel IP of the initiator, on both entries of the flow.'),
  responder_device_id: type('string.uuid').describe(
    'ID of the device the flow was opened to: the Gateway serving the\nResource, or the receiving Client for device-to-device flows.\n',
  ),
  initiator_actor_email: 'string | null',
  protocol: type("'tcp' | 'udp'").describe('Transport protocol of the flow.'),
  authorization_expires_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the Policy Authorization expires.'),
  outers: type(
    type(
      type(
        type({
          dst_ip: 'string',
          dst_port: 'number.integer',
          'path_activated_at?': type(
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          )
            .or('null')
            .describe('RFC 3339 timestamp of when the path was selected.'),
          'src_ip?': 'string | null',
          'src_port?': 'number.integer | null',
        }),
      ).array(),
    ).and(type('unknown[] >= 1')),
  )
    .or('null')
    .describe(
      'Outer network paths in observation order. Null while the flow is open;\nthe close report replaces it with the complete array. Source IP and\nport must either both be populated or both be absent/null. The two\nentries of a flow can disagree whenever NAT or a relay sits between\nthe peers.\n',
    ),
  resource_id: type('string.uuid').describe('ID of the Resource accessed.'),
  inner_src_port: 'number.integer',
  rx_bytes: type('number.integer | null').describe(
    'Bytes sent responder-to-initiator, as counted by the reporting side. Null while the flow is open.',
  ),
  authorized_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When access to the Resource was authorized.'),
  flow_start: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'RFC 3339 timestamp of when the flow began. The `begin`/`end`\nwindow matches flows whose [`flow_start`, `flow_end`) range\noverlaps it.\n',
  ),
  initiator_device_os_version: type('string | null').describe(
    'Operating system version reported by the initiating Client.',
  ),
  inner_domain: type('string | null').describe('Domain name for flows to DNS Resources.'),
  initiator_actor_id: type('string.uuid | null').describe(
    "ID of the Actor who opened the flow. This is always the initiating\nClient's Actor. A Gateway has no Actor, and for device-to-device\nflows the receiving Client's own Actor is not recorded here.\n",
  ),
  initiator_actor_name: 'string | null',
  resource_address: type('string | null').describe(
    'Resource address, when the Resource type has one.',
  ),
  initiator_device_serial: type('string | null').describe(
    'Device serial number reported by the initiating Client.',
  ),
  resource_name: 'string',
  policy_id: type('string.uuid').describe('ID of the Policy that permitted the flow.'),
}).describe(
  'A single Flow Log entry, recording one network flow as accounted by one\nof its two endpoints.\n\nBoth endpoints of a flow report it independently, so a flow yields up to\ntwo entries that differ only in `role` and in the counters each side\nobserved. Every other field is oriented from the initiator regardless of\nwhich side reported the entry: `inner_src_*` is always the initiator,\n`inner_dst_*` always the responder, and `tx_*` always counts\ninitiator-to-responder traffic. `outers` records each outer network path\nin the order it was observed. Comparing the two entries of a flow is how\nreported traffic is cross-checked.\n',
)

export type FlowLog = typeof FlowLogSchema.infer

export const APIRequestLogSchema = type({
  actor_id: type('string.uuid').describe('ID of the actor making the API or MCP request.'),
  api_token_id: type('string.uuid').describe('ID of the API token or MCP OAuth access token used.'),
  content_length: type('number.integer | null').describe(
    'Value of the Content-Length request header, when present.',
  ),
  ip: 'string',
  ip_city: 'string | null',
  ip_lat: 'number | null',
  ip_lon: 'number | null',
  ip_region: 'string | null',
  log_id: type('string').describe(
    'Opaque identifier for the API Request Log entry. A 24-character\nlowercase hexadecimal string starting with `a`.\n',
  ),
  mcp: type('unknown | null').describe(
    'MCP execution metadata, null for REST requests. tool_name is the\nrequested tool, not proof of execution. outcome is received, rejected,\nignored, protocol_response, dispatched, succeeded, or failed. A\ndispatched outcome without completion has an unknown result. method\nand path identify the dispatched REST operation; rest_status is its\nstatus and http_status is the outer response status. No arguments or\nresponse bodies are logged. A succeeded result means the REST handler\nreturned 2xx, not necessarily that it changed data.\n',
  ),
  method: type('string').describe('HTTP request method.'),
  path: type('string').describe('HTTP request path.'),
  request_id: type('string').describe(
    'Request ID assigned by the server, for correlating with server logs.',
  ),
  timestamp: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('RFC 3339 timestamp identifying when the request was received.'),
  type: "'api_request'",
  user_agent: 'string | null',
}).describe('A single API Request Log entry, recording one authenticated REST API\nrequest.\n')

export type APIRequestLog = typeof APIRequestLogSchema.infer

export const LogSchema = type(type(type(ChangeLogSchema).or(SessionLogSchema)).or(FlowLogSchema))
  .or(APIRequestLogSchema)
  .describe(
    'A single Log entry. The `type` field identifies the log stream the\nentry belongs to, which is also encoded in the first character of its\n`log_id` (`c` change, `5` session, `f` flow, `a` api_request).\n',
  )

export type Log = typeof LogSchema.infer

export const DeletedClientTokenResponseSchema = type({
  'data?': type({ id: type('string.uuid').describe('Client Token ID') }),
}).describe('Response schema for a deleted Client Token')

export type DeletedClientTokenResponse = typeof DeletedClientTokenResponseSchema.infer

export const EnumStringScalarProviderComparisonSchema = type({
  field: type
    .enumerated(
      'defender.device_value',
      'defender.exclusion_reason',
      'defender.exposure_level',
      'defender.health_status',
      'defender.managed_by',
      'defender.managed_by_status',
      'defender.onboarding_status',
      'defender.os_architecture',
      'defender.os_platform',
      'defender.risk_score',
      'intune.attestation_status',
      'intune.compliance_state',
      'intune.device_enrollment_type',
      'intune.device_registration_state',
      'intune.exchange_access_state',
      'intune.exchange_access_state_reason',
      'intune.managed_device_owner_type',
      'intune.management_agent',
      'intune.management_state',
      'intune.partner_reported_threat_state',
      'iru.cellular_technology',
      'iru.device_family',
      'iru.external_boot_level',
      'iru.filevault_key_type',
      'iru.firewall_logging_option',
      'iru.lost_mode_status',
      'iru.platform',
      'iru.secure_boot_level',
      'santa.configured_client_mode',
      'santa.last_seen_client_mode',
      'santa.os_type',
      'sentinelone.apps_vulnerability_status',
      'sentinelone.console_migration_status',
      'sentinelone.detection_state',
      'sentinelone.installer_type',
      'sentinelone.location_type',
      'sentinelone.machine_type',
      'sentinelone.mitigation_mode',
      'sentinelone.mitigation_mode_suspicious',
      'sentinelone.network_status',
      'sentinelone.operational_state',
      'sentinelone.os_arch',
      'sentinelone.os_type',
      'sentinelone.proxy_method',
      'sentinelone.ranger_status',
      'sentinelone.remote_profiling_state',
      'sentinelone.scan_status',
      'sophos.cloud_provider',
      'sophos.encryption_overall_status',
      'sophos.health_overall',
      'sophos.health_services_status',
      'sophos.health_threats_status',
      'sophos.isolation_status',
      'sophos.lockdown_status',
      'sophos.os_platform',
      'sophos.type',
    )
    .describe('enum_string field; see PolicyPostureNode for platform applicability'),
  op: "'is' | 'is_not' | 'contains' | 'does_not_contain' | 'starts_with' | 'ends_with'",
  'rows?': type("'any' | 'all'").describe(
    'Match any or every provider row; applies to this leaf independently',
  ),
  value: type('string').narrow(
    (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
  ),
  '+': 'reject',
})

export type EnumStringScalarProviderComparison =
  typeof EnumStringScalarProviderComparisonSchema.infer

export const FlowLogIngestRecordSchema = type(
  type('unknown').describe(
    'An open report may include paths known so far, but omits its end time and counters.',
  ),
)
  .or(
    type('unknown').describe(
      'A close report includes outer paths, its end time, and all counters.',
    ),
  )
  .describe(
    "One flow-log record reported by connlib. Attribution is supplied by the\nrequest's ingest token rather than by each record.\n",
  )

export type FlowLogIngestRecord = typeof FlowLogIngestRecordSchema.infer

export const SiteSchema = type({
  id: type('string.uuid').describe('Site ID'),
  name: type('string').describe('Site Name'),
}).describe('Site')

export type Site = typeof SiteSchema.infer

export const SiteResponseSchema = type({ 'data?': SiteSchema }).describe(
  'Response schema for single Site',
)

export type SiteResponse = typeof SiteResponseSchema.infer

export const ClientTokenListResponseSchema = type({
  'data?': type(ClientTokenSchema).array().describe('Client Token metadata'),
  'metadata?': PaginationMetadataSchema,
}).describe('Response schema for multiple Client Tokens')

export type ClientTokenListResponse = typeof ClientTokenListResponseSchema.infer

export const IntunePostureProviderUpdateRequestSchema = type({
  intune_posture_provider: type({
    'is_disabled?': type('boolean').describe(
      'Whether the provider is disabled. A provider can be enabled only while it is verified.',
    ),
    'name?': type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
      .describe("Name shown to admins, unique across the account's posture providers"),
    '+': 'reject',
  }),
}).describe(
  'PUT/PATCH body for updating an Intune posture provider. All fields are optional; omitted fields keep their current value.',
)

export type IntunePostureProviderUpdateRequest =
  typeof IntunePostureProviderUpdateRequestSchema.infer

export const IruPostureProviderListResponseSchema = type({
  'data?': type(IruPostureProviderSchema).array(),
  'metadata?': PaginationMetadataSchema,
})

export type IruPostureProviderListResponse = typeof IruPostureProviderListResponseSchema.infer

export const EnumStringListProviderComparisonSchema = type({
  field: type
    .enumerated(
      'defender.device_value',
      'defender.exclusion_reason',
      'defender.exposure_level',
      'defender.health_status',
      'defender.managed_by',
      'defender.managed_by_status',
      'defender.onboarding_status',
      'defender.os_architecture',
      'defender.os_platform',
      'defender.risk_score',
      'intune.attestation_status',
      'intune.compliance_state',
      'intune.device_enrollment_type',
      'intune.device_registration_state',
      'intune.exchange_access_state',
      'intune.exchange_access_state_reason',
      'intune.managed_device_owner_type',
      'intune.management_agent',
      'intune.management_state',
      'intune.partner_reported_threat_state',
      'iru.cellular_technology',
      'iru.device_family',
      'iru.external_boot_level',
      'iru.filevault_key_type',
      'iru.firewall_logging_option',
      'iru.lost_mode_status',
      'iru.platform',
      'iru.secure_boot_level',
      'santa.configured_client_mode',
      'santa.last_seen_client_mode',
      'santa.os_type',
      'sentinelone.apps_vulnerability_status',
      'sentinelone.console_migration_status',
      'sentinelone.detection_state',
      'sentinelone.installer_type',
      'sentinelone.location_type',
      'sentinelone.machine_type',
      'sentinelone.mitigation_mode',
      'sentinelone.mitigation_mode_suspicious',
      'sentinelone.network_status',
      'sentinelone.operational_state',
      'sentinelone.os_arch',
      'sentinelone.os_type',
      'sentinelone.proxy_method',
      'sentinelone.ranger_status',
      'sentinelone.remote_profiling_state',
      'sentinelone.scan_status',
      'sophos.cloud_provider',
      'sophos.encryption_overall_status',
      'sophos.health_overall',
      'sophos.health_services_status',
      'sophos.health_threats_status',
      'sophos.isolation_status',
      'sophos.lockdown_status',
      'sophos.os_platform',
      'sophos.type',
    )
    .describe('enum_string field; see PolicyPostureNode for platform applicability'),
  op: "'is_in' | 'is_not_in'",
  'rows?': type("'any' | 'all'").describe(
    'Match any or every provider row; applies to this leaf independently',
  ),
  value: type(
    type(
      type('string').narrow(
        (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
      ),
    ).array(),
  ).and(type('1 <= unknown[] <= 100')),
  '+': 'reject',
})

export type EnumStringListProviderComparison = typeof EnumStringListProviderComparisonSchema.infer

export const IruPostureProviderUpdateRequestSchema = type({
  iru_posture_provider: type({
    'is_disabled?': type('boolean').describe(
      'Whether the provider is disabled. A provider can be enabled only while it is verified.',
    ),
    'name?': type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
      .describe("Name shown to admins, unique across the account's posture providers"),
    '+': 'reject',
  }),
}).describe(
  'PUT/PATCH body for updating an Iru posture provider. All fields are optional; omitted fields keep their current value.',
)

export type IruPostureProviderUpdateRequest = typeof IruPostureProviderUpdateRequestSchema.infer

export const PolicySchema = type({
  conditions: type(PolicyConditionSchema)
    .array()
    .describe('Conditions that must be satisfied for the Policy to grant access'),
  description: type('string | null').describe('Policy Description'),
  device_trust: type("'none' | 'organization'").describe(
    'The certificate the Client must present on its current connection',
  ),
  flow_log_uploads_enabled: type('boolean').describe(
    'Whether flow logs are reported for connections authorized by this Policy',
  ),
  group_id: type('string.uuid | null').describe(
    'Group ID. Null if the Group was deleted during directory sync; it is relinked automatically if the Group reappears on a subsequent sync.',
  ),
  id: type('string.uuid').describe('Policy ID'),
  is_disabled: type('boolean').describe(
    'Whether the Policy is disabled. A disabled Policy grants no access but is otherwise retained.',
  ),
  postures: type(type(PolicyPostureNodeSchema).or('null | null'))
    .or('null')
    .describe(
      'The stored device posture expression, or null when none is required. The connecting device must satisfy this expression and every entry in conditions. Returned on create, update, show, and list, including after an account downgrade.',
    ),
  require_attestation: type('boolean').describe(
    'Deprecated: use `device_trust`. True when `device_trust` is `organization`.',
  ),
  resource_id: type('string.uuid').describe('Resource ID'),
}).describe('Policy')

export type Policy = typeof PolicySchema.infer

export const PolicyResponseSchema = type({ 'data?': PolicySchema }).describe(
  'Response schema for single Policy',
)

export type PolicyResponse = typeof PolicyResponseSchema.infer

export const DeletedClientTokensResponseSchema = type({
  'data?': type({
    deleted_count: type('number.integer').describe('Number of tokens that were deleted'),
  }),
}).describe('Response schema for deleted Client Tokens')

export type DeletedClientTokensResponse = typeof DeletedClientTokensResponseSchema.infer

export const GroupListResponseSchema = type({
  'data?': type(GroupSchema).array().describe('Group details'),
  'metadata?': PaginationMetadataSchema,
}).describe('Response schema for multiple Groups')

export type GroupListResponse = typeof GroupListResponseSchema.infer

export const IntunePostureProviderResponseSchema = type({ 'data?': IntunePostureProviderSchema })

export type IntunePostureProviderResponse = typeof IntunePostureProviderResponseSchema.infer

export const OktaAuthProviderListResponseSchema = type({
  'data?': type(OktaAuthProviderSchema).array().describe('Okta Auth Provider details'),
  'metadata?': PaginationMetadataSchema,
}).describe('Response schema for multiple Okta Auth Providers')

export type OktaAuthProviderListResponse = typeof OktaAuthProviderListResponseSchema.infer

export const DeletedGatewayTokenResponseSchema = type({
  'data?': type({ id: type('string.uuid').describe('Gateway Token ID') }),
}).describe('Response schema for a deleted Gateway Token')

export type DeletedGatewayTokenResponse = typeof DeletedGatewayTokenResponseSchema.infer

export const VersionNoValueDeviceComparisonSchema = type({
  field: type("'firezone.last_seen_version'").describe(
    'version field; see PolicyPostureNode for platform applicability',
  ),
  op: "'exists' | 'does_not_exist'",
  'value?': type('null | null').describe('Omit value or use null for this operator'),
  '+': 'reject',
})

export type VersionNoValueDeviceComparison = typeof VersionNoValueDeviceComparisonSchema.infer

export const EntraAuthProviderListResponseSchema = type({
  'data?': type(EntraAuthProviderSchema).array().describe('Entra Auth Provider details'),
  'metadata?': PaginationMetadataSchema,
}).describe('Response schema for multiple Entra Auth Providers')

export type EntraAuthProviderListResponse = typeof EntraAuthProviderListResponseSchema.infer

export const MembershipSchema = type({
  email: type('string | null').describe('Actor Email'),
  id: type('string.uuid').describe('Actor ID'),
  name: type('string').describe('Actor Name'),
  type: type("'account_admin_user' | 'account_user' | 'api_client' | 'service_account'").describe(
    'Actor Type',
  ),
}).describe('Membership')

export type Membership = typeof MembershipSchema.infer

export const OIDCAuthProviderSchema = type({
  account_id: type('string.uuid').describe('Account ID'),
  client_id: type('string').describe('Client ID'),
  client_session_lifetime_secs: type('number.integer | null').describe(
    'Client session lifetime in seconds. Null when the account default applies.',
  ),
  context: type("'clients_and_portal' | 'clients_only' | 'portal_only'").describe('Context'),
  discovery_document_uri: type('string').describe('Discovery document URI'),
  email_verification_method: type("'none' | 'claim' | 'proof'").describe(
    'How sign-in verifies the email claim',
  ),
  id: type('string.uuid').describe('Provider ID'),
  inserted_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Creation timestamp'),
  is_default: type('boolean').describe('Whether provider is default'),
  is_disabled: type('boolean').describe('Whether provider is disabled'),
  issuer: type('string').describe('Issuer'),
  name: type('string').describe('Provider name'),
  portal_session_lifetime_secs: type('number.integer | null').describe(
    'Portal session lifetime in seconds. Null when the account default applies.',
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Update timestamp'),
}).describe('OIDC Auth Provider')

export type OIDCAuthProvider = typeof OIDCAuthProviderSchema.infer

export const DefenderDeviceSchema = type({
  last_seen_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  machine_tags: 'string[] | null',
  managed_by: 'string | null',
  vm_resource_id: 'string | null',
  updated_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  os_platform: 'string | null',
  synced_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  last_ip_address: 'string | null',
  device_value: 'string | null',
  inserted_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  os_architecture: 'string | null',
  rbac_group_name: 'string | null',
  exposure_level: 'string | null',
  defender_id: 'string',
  entra_joined: 'boolean | null',
  exclusion_reason: 'string | null',
  vm_id: 'string | null',
  vm_cloud_provider: 'string | null',
  os_processor: 'string | null',
  account_id: 'string.uuid',
  entra_device_id: 'string | null',
  os_build: 'number.integer | null',
  managed_by_status: 'string | null',
  is_excluded: 'boolean | null',
  vm_subscription_id: 'string | null',
  last_external_ip_address: 'string | null',
  health_status: 'string | null',
  risk_score: 'string | null',
  is_potential_duplication: 'boolean | null',
  agent_version: 'string | null',
  rbac_group_id: 'number.integer | null',
  version: 'string | null',
  ip_addresses: type(type(type({})).array()).or('null'),
  onboarding_status: 'string | null',
  computer_dns_name: 'string | null',
  first_seen_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  posture_provider_id: 'string.uuid',
}).describe('Device synced from Microsoft Defender for Endpoint')

export type DefenderDevice = typeof DefenderDeviceSchema.infer

export const DefenderDeviceListResponseSchema = type({
  'data?': type(DefenderDeviceSchema).array(),
  'metadata?': PaginationMetadataSchema,
})

export type DefenderDeviceListResponse = typeof DefenderDeviceListResponseSchema.infer

export const ExternalIdentityListResponseSchema = type({
  'data?': type(ExternalIdentitySchema).array().describe('External Identity details'),
  'metadata?': PaginationMetadataSchema,
}).describe('Response schema for multiple External Identities')

export type ExternalIdentityListResponse = typeof ExternalIdentityListResponseSchema.infer

export const ClientSchema = type({
  actor_id: type('string.uuid').describe(
    'ID of the Actor who connected from this Client most recently. `00000000-0000-0000-0000-000000000000` when none of its Actors remain.',
  ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Client creation timestamp'),
  device_serial: type('string | null').describe(
    'Device manufacturer serial number (unavailable for mobile devices)',
  ),
  device_uuid: type('string | null').describe(
    'Device manufacturer UUID (unavailable for mobile devices)',
  ),
  firebase_installation_id: type('string | null').describe(
    'Firebase installation ID (Android only)',
  ),
  firezone_id: type('string | null').describe(
    "Identifier the Client reports for itself. Null for a Client whose identity comes from an MDM-issued certificate, since a self-reported value could otherwise be used to claim another Client's record.",
  ),
  hostname: type('string | null').describe('Client hostname'),
  id: type('string.uuid').describe('Client ID'),
  identifier_for_vendor: type('string | null').describe('App installation ID (iOS only)'),
  ipv4: type('string').describe('Tunnel IPv4 Address of Client'),
  ipv6: type('string').describe('Tunnel IPv6 Address of Client'),
  last_attested_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('When the device last proved possession of an MDM-provisioned client certificate'),
  last_attested_cert_fingerprint: type('string | null').describe(
    'SHA-256 fingerprint of the client certificate used for device verification',
  ),
  last_attested_cert_serial: type('string | null').describe(
    'Serial number of the client certificate used for device verification',
  ),
  last_attested_device_serial: type('string | null').describe(
    'Device serial number attested by an MDM-provisioned client certificate',
  ),
  last_attested_device_uuid: type('string | null').describe(
    'Device UUID attested by an MDM-provisioned client certificate',
  ),
  last_attested_mdm_device_id: type('string | null').describe(
    'MDM device ID attested by an MDM-provisioned client certificate',
  ),
  last_seen_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'When the latest connection started. It is not updated while the Client stays connected, so check `online` too. Every Client has connected at least once, when it was created. Null when the Client has not connected since this field started to be recorded in February 2026.',
    ),
  last_seen_remote_ip: type('string | null').describe('Remote IP from the latest session'),
  last_seen_remote_ip_location_city: type('string | null').describe(
    'Remote IP city from the latest session',
  ),
  last_seen_remote_ip_location_lat: type('number | null').describe(
    'Remote IP latitude from the latest session',
  ),
  last_seen_remote_ip_location_lon: type('number | null').describe(
    'Remote IP longitude from the latest session',
  ),
  last_seen_remote_ip_location_region: type('string | null').describe(
    'Remote IP region from the latest session',
  ),
  last_seen_user_agent: type('string | null').describe('User agent from the latest session'),
  last_seen_version: type('string | null').describe('Client version from the latest session'),
  name: type('string').describe('Client Name'),
  online: type('boolean').describe('Online status of Client'),
  public_key: type('string | null').describe('WireGuard public key from the latest session'),
  slug: type('string | null').describe(
    'DNS label the Client is reached at under `firezone.network`, unique within the Account. Null until the Client connects once.',
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Client update timestamp'),
  verified_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Client verification timestamp'),
}).describe('Client')

export type Client = typeof ClientSchema.infer

export const ClientsResponseSchema = type({
  'data?': type(ClientSchema).array().describe('Clients details'),
  'metadata?': PaginationMetadataSchema,
}).describe('Response schema for multiple Clients')

export type ClientsResponse = typeof ClientsResponseSchema.infer

export const GoogleDirectoryListResponseSchema = type({
  'data?': type(GoogleDirectorySchema).array().describe('Google Directory details'),
  'metadata?': PaginationMetadataSchema,
}).describe('Response schema for multiple Google Directories')

export type GoogleDirectoryListResponse = typeof GoogleDirectoryListResponseSchema.infer

export const GatewaysResponseSchema = type({
  'data?': type(GatewaySchema).array().describe('Gateways details'),
  'metadata?': PaginationMetadataSchema,
}).describe('Response schema for multiple Gateways')

export type GatewaysResponse = typeof GatewaysResponseSchema.infer

export const PolicyCreateRequestSchema = type({ policy: PolicyCreateParamsSchema }).describe(
  'POST body for creating a Policy',
)

export type PolicyCreateRequest = typeof PolicyCreateRequestSchema.infer

export const ResourceSchema = type({
  address: type('string | null').describe('Resource address. Null for `device_pool` Resources.'),
  address_description: type('string | null').describe('Resource address description'),
  'device_membership_criteria?': DeviceMembershipCriteriaSchema,
  filters: type(ResourceFilterSchema)
    .array()
    .describe('Traffic filters restricting the protocols and ports the Resource exposes'),
  id: type('string.uuid').describe('Resource ID'),
  'ip_stack?': type("'ipv4_only' | 'ipv6_only' | 'dual'").describe(
    'IP stack type. Only supported for DNS resources.',
  ),
  name: type('string').describe('Resource name'),
  'site_id?': type('string.uuid').describe(
    'Site to connect the Resource to. Required for all types except device pools.',
  ),
  type: type("'cidr' | 'ip' | 'dns' | 'internet' | 'device_pool'").describe(
    'Resource type. A `device_pool` has no `address` and no `site_id`; who it holds is `device_membership_criteria`.',
  ),
}).describe('Resource')

export type Resource = typeof ResourceSchema.infer

export const ResourceResponseSchema = type({ 'data?': ResourceSchema }).describe(
  'Response schema for single Resource',
)

export type ResourceResponse = typeof ResourceResponseSchema.infer

export const VersionNoValueProviderComparisonSchema = type({
  field: type
    .enumerated(
      'defender.agent_version',
      'intune.attestation_boot_app_security_version',
      'intune.attestation_boot_manager_security_version',
      'intune.attestation_boot_manager_version',
      'intune.attestation_code_integrity_check_version',
      'intune.attestation_content_version',
      'intune.attestation_tpm_version',
      'intune.os_version',
      'iru.agent_version',
      'iru.display_os_version',
      'iru.firewall_version',
      'iru.gatekeeper_opaque_version',
      'iru.gatekeeper_version',
      'iru.malware_removal_tool_version',
      'iru.os_version',
      'iru.supplemental_os_version_extra',
      'iru.xprotect_version',
      'santa.os_version',
      'santa.santa_version',
      'santa.santanetd_version',
      'sentinelone.agent_version',
      'sentinelone.os_revision',
      'sentinelone.ranger_version',
    )
    .describe('version field; see PolicyPostureNode for platform applicability'),
  op: "'exists' | 'does_not_exist'",
  'rows?': type("'any' | 'all'").describe(
    'Match any or every provider row; applies to this leaf independently',
  ),
  'value?': type('null | null').describe('Omit value or use null for this operator'),
  '+': 'reject',
})

export type VersionNoValueProviderComparison = typeof VersionNoValueProviderComparisonSchema.infer

export const ExternalIdentityResponseSchema = type({ 'data?': ExternalIdentitySchema }).describe(
  'Response schema for single External Identity',
)

export type ExternalIdentityResponse = typeof ExternalIdentityResponseSchema.infer

export const SantaDeviceResponseSchema = type({ 'data?': SantaDeviceSchema })

export type SantaDeviceResponse = typeof SantaDeviceResponseSchema.infer

export const SentinelOnePostureProviderUpdateRequestSchema = type({
  sentinelone_posture_provider: type({
    'is_disabled?': type('boolean').describe(
      'Whether the provider is disabled. A provider can be enabled only while it is verified.',
    ),
    'name?': type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
      .describe("Name shown to admins, unique across the account's posture providers"),
    '+': 'reject',
  }),
}).describe(
  'PUT/PATCH body for updating a SentinelOne posture provider. All fields are optional; omitted fields keep their current value.',
)

export type SentinelOnePostureProviderUpdateRequest =
  typeof SentinelOnePostureProviderUpdateRequestSchema.infer

export const OktaDirectoryListResponseSchema = type({
  'data?': type(OktaDirectorySchema).array().describe('Okta Directory details'),
  'metadata?': PaginationMetadataSchema,
}).describe('Response schema for multiple Okta Directories')

export type OktaDirectoryListResponse = typeof OktaDirectoryListResponseSchema.infer

export const SophosDeviceSchema = type({
  mac_addresses: 'string[] | null',
  os_name: 'string | null',
  last_seen_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  tamper_protection_supported: 'boolean | null',
  last_agent_update_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  os_minor_version: 'number.integer | null',
  associated_person_via_login: 'string | null',
  updated_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  os_platform: 'string | null',
  synced_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  inserted_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  ipv6_addresses: 'string[] | null',
  sophos_tenant_id: 'string | null',
  group_id: 'string | null',
  group_name: 'string | null',
  tags: type(type(type({})).array()).or('null'),
  serial_number: 'string | null',
  isolation_admin_isolated: 'boolean | null',
  group_hierarchy: type(type(type({})).array()).or('null'),
  health_threats_status: 'string | null',
  account_id: 'string.uuid',
  encryption_volumes: type(type(type({})).array()).or('null'),
  type: 'string | null',
  cloud_instance_id: 'string | null',
  associated_person_id: 'string | null',
  last_os_update_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  encryption_overall_status: 'string | null',
  associated_person_name: 'string | null',
  health_overall: 'string | null',
  assigned_products: type(type(type({})).array()).or('null'),
  cloud_provider: 'string | null',
  packages: 'unknown | null',
  os_build: 'number.integer | null',
  os_is_server: 'boolean | null',
  health_services_status: 'string | null',
  isolation_status: 'string | null',
  device_software: 'unknown | null',
  cloned: 'boolean | null',
  lockdown_status: 'string | null',
  ipv4_addresses: 'string[] | null',
  health_service_details: type(type(type({})).array()).or('null'),
  tamper_protection_enabled: 'boolean | null',
  online: 'boolean | null',
  sophos_id: 'string',
  isolation_self_isolated: 'boolean | null',
  os_major_version: 'number.integer | null',
  posture_provider_id: 'string.uuid',
  hostname: 'string | null',
}).describe('Endpoint synced from Sophos Central')

export type SophosDevice = typeof SophosDeviceSchema.infer

export const DefenderPostureProviderResponseSchema = type({
  'data?': DefenderPostureProviderSchema,
})

export type DefenderPostureProviderResponse = typeof DefenderPostureProviderResponseSchema.infer

export const SentinelOnePostureProviderSchema = type({
  account_id: 'string.uuid',
  disabled_reason: 'string | null',
  error_message: 'string | null',
  errored_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  id: 'string.uuid',
  inserted_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  is_disabled: 'boolean',
  is_verified: 'boolean',
  management_url: 'string.url',
  name: 'string',
  synced_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  type: "'sentinelone'",
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
}).describe('SentinelOne posture provider')

export type SentinelOnePostureProvider = typeof SentinelOnePostureProviderSchema.infer

export const SentinelOnePostureProviderResponseSchema = type({
  'data?': SentinelOnePostureProviderSchema,
})

export type SentinelOnePostureProviderResponse =
  typeof SentinelOnePostureProviderResponseSchema.infer

export const OktaAuthProviderResponseSchema = type({ 'data?': OktaAuthProviderSchema }).describe(
  'Response schema for single Okta Auth Provider',
)

export type OktaAuthProviderResponse = typeof OktaAuthProviderResponseSchema.infer

export const SophosPostureProviderResponseSchema = type({ 'data?': SophosPostureProviderSchema })

export type SophosPostureProviderResponse = typeof SophosPostureProviderResponseSchema.infer

export const StringArrayNoValueProviderComparisonSchema = type({
  field: type(
    "'defender.machine_tags' | 'iru.tags' | 'santa.primary_user_groups' | 'santa.tags' | 'sentinelone.active_protection' | 'sentinelone.ad_computer_member_of' | 'sentinelone.ad_last_user_member_of' | 'sentinelone.missing_permissions' | 'sentinelone.user_actions_needed' | 'sophos.ipv4_addresses' | 'sophos.ipv6_addresses' | 'sophos.mac_addresses'",
  ).describe('string_array field; see PolicyPostureNode for platform applicability'),
  op: "'is_empty' | 'is_not_empty' | 'exists' | 'does_not_exist'",
  'rows?': type("'any' | 'all'").describe(
    'Match any or every provider row; applies to this leaf independently',
  ),
  'value?': type('null | null').describe('Omit value or use null for this operator'),
  '+': 'reject',
})

export type StringArrayNoValueProviderComparison =
  typeof StringArrayNoValueProviderComparisonSchema.infer

export const IruPostureProviderResponseSchema = type({ 'data?': IruPostureProviderSchema })

export type IruPostureProviderResponse = typeof IruPostureProviderResponseSchema.infer

export const GatewayProvisionResponseSchema = type({
  'data?': type(GatewaySchema).and(
    type({
      'token?': type('string').describe(
        'One-time Gateway token secret. Omitted when `issue_token` is false.',
      ),
    }),
  ),
}).describe(
  'Response schema for a newly provisioned Gateway. Includes the one-time token secret - it is not shown again - unless the request set `issue_token` to false.\n',
)

export type GatewayProvisionResponse = typeof GatewayProvisionResponseSchema.infer

export const StringScalarProviderComparisonSchema = type({
  field: type
    .enumerated(
      'defender.computer_dns_name',
      'defender.defender_id',
      'defender.entra_device_id',
      'defender.os_processor',
      'defender.rbac_group_name',
      'defender.version',
      'defender.vm_cloud_provider',
      'defender.vm_id',
      'defender.vm_resource_id',
      'defender.vm_subscription_id',
      'intune.attestation_boot_revision_list_info',
      'intune.attestation_code_integrity_policy',
      'intune.attestation_health_status_mismatch_info',
      'intune.attestation_identity_key',
      'intune.attestation_operating_system_rev_list_info',
      'intune.attestation_pcr0',
      'intune.attestation_pcr_hash_algorithm',
      'intune.attestation_secure_boot_config_policy_fingerprint',
      'intune.device_category_display_name',
      'intune.device_name',
      'intune.eas_device_id',
      'intune.email_address',
      'intune.enrollment_profile_name',
      'intune.entra_device_id',
      'intune.ethernet_mac_address',
      'intune.iccid',
      'intune.imei',
      'intune.intune_id',
      'intune.managed_device_name',
      'intune.manufacturer',
      'intune.meid',
      'intune.model',
      'intune.notes',
      'intune.operating_system',
      'intune.phone_number',
      'intune.serial_number',
      'intune.subscriber_carrier',
      'intune.udid',
      'intune.user_display_name',
      'intune.user_id',
      'intune.user_principal_name',
      'intune.wifi_mac_address',
      'iru.asset_tag',
      'iru.blueprint_id',
      'iru.blueprint_name',
      'iru.device_name',
      'iru.host_name',
      'iru.iru_id',
      'iru.local_hostname',
      'iru.model',
      'iru.model_identifier',
      'iru.model_name',
      'iru.os_build',
      'iru.os_name',
      'iru.serial_number',
      'iru.supplemental_build_version',
      'iru.user_email',
      'iru.user_id',
      'iru.user_name',
      'santa.hostname',
      'santa.machine_model',
      'santa.os_build',
      'santa.primary_user',
      'santa.santa_id',
      'santa.serial_number',
      'santa.temporary_admin_mode_user',
      'sentinelone.account_name',
      'sentinelone.ad_computer_distinguished_name',
      'sentinelone.ad_last_user_distinguished_name',
      'sentinelone.ad_mail',
      'sentinelone.ad_user_principal_name',
      'sentinelone.computer_name',
      'sentinelone.cpu_id',
      'sentinelone.domain',
      'sentinelone.external_id',
      'sentinelone.group_id',
      'sentinelone.group_ip',
      'sentinelone.group_name',
      'sentinelone.last_logged_in_user_name',
      'sentinelone.machine_sid',
      'sentinelone.model_name',
      'sentinelone.os_name',
      'sentinelone.os_username',
      'sentinelone.sentinelone_account_id',
      'sentinelone.sentinelone_id',
      'sentinelone.serial_number',
      'sentinelone.site_id',
      'sentinelone.site_name',
      'sentinelone.storage_name',
      'sentinelone.storage_type',
      'sentinelone.uuid',
      'sophos.associated_person_id',
      'sophos.associated_person_name',
      'sophos.associated_person_via_login',
      'sophos.cloud_instance_id',
      'sophos.group_id',
      'sophos.group_name',
      'sophos.hostname',
      'sophos.os_name',
      'sophos.serial_number',
      'sophos.sophos_id',
    )
    .describe('string field; see PolicyPostureNode for platform applicability'),
  op: "'is' | 'is_not' | 'contains' | 'does_not_contain' | 'starts_with' | 'ends_with'",
  'rows?': type("'any' | 'all'").describe(
    'Match any or every provider row; applies to this leaf independently',
  ),
  value: type('string').narrow(
    (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
  ),
  '+': 'reject',
})

export type StringScalarProviderComparison = typeof StringScalarProviderComparisonSchema.infer

export const X509AuthProviderSchema = type({
  account_id: type('string.uuid').describe('Account ID'),
  context: type("'clients_only'").describe('Context'),
  id: type('string.uuid').describe('Provider ID'),
  inserted_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Creation timestamp'),
  is_disabled: type('boolean').describe('Whether provider is disabled'),
  name: type('string').describe('Provider name'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Update timestamp'),
}).describe('X.509 Auth Provider')

export type X509AuthProvider = typeof X509AuthProviderSchema.infer

export const ActorsResponseSchema = type({
  'data?': type(ActorSchema).array().describe('Actors details'),
  'metadata?': PaginationMetadataSchema,
}).describe('Response schema for multiple Actors')

export type ActorsResponse = typeof ActorsResponseSchema.infer

export const GoogleAuthProviderResponseSchema = type({
  'data?': GoogleAuthProviderSchema,
}).describe('Response schema for single Google Auth Provider')

export type GoogleAuthProviderResponse = typeof GoogleAuthProviderResponseSchema.infer

export const ActorUpdateRequestSchema = type({
  actor: type({
    'allow_email_otp_sign_in?': type('boolean').describe('Allow Email OTP Sign In'),
    'email?': type('string | null').describe('Actor Email. Optional for service accounts.'),
    'is_disabled?': type('boolean').describe(
      "Whether the Actor is disabled. Setting this to `true` immediately revokes the Actor's active Client tokens and portal sessions. An Actor cannot disable itself.",
    ),
    'name?': type('string').describe('Actor Name'),
    'type?': type("'account_user' | 'service_account'").describe(
      'Actor Type. Users can only be promoted to admin in the portal.',
    ),
  }),
}).describe(
  'PATCH/PUT body for updating an Actor. All fields are optional; omitted fields keep their current value.',
)

export type ActorUpdateRequest = typeof ActorUpdateRequestSchema.infer

export const FloatScalarProviderComparisonSchema = type({
  field: type("'iru.device_capacity_gb'").describe(
    'float field; see PolicyPostureNode for platform applicability',
  ),
  op: "'eq' | 'ne' | 'gt' | 'gte' | 'lt' | 'lte'",
  'rows?': type("'any' | 'all'").describe(
    'Match any or every provider row; applies to this leaf independently',
  ),
  value: 'number',
  '+': 'reject',
})

export type FloatScalarProviderComparison = typeof FloatScalarProviderComparisonSchema.infer

export const StringScalarDeviceComparisonSchema = type({
  field: type(
    "'firezone.device_serial' | 'firezone.device_uuid' | 'firezone.hostname' | 'firezone.identifier_for_vendor' | 'firezone.last_attested_cert_fingerprint' | 'firezone.last_attested_cert_serial' | 'firezone.last_attested_device_serial' | 'firezone.last_attested_device_uuid' | 'firezone.last_attested_mdm_device_id' | 'firezone.last_seen_remote_ip_location_city' | 'firezone.last_seen_user_agent' | 'firezone.name'",
  ).describe('string field; see PolicyPostureNode for platform applicability'),
  op: "'is' | 'is_not' | 'contains' | 'does_not_contain' | 'starts_with' | 'ends_with'",
  value: type('string').narrow(
    (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
  ),
  '+': 'reject',
})

export type StringScalarDeviceComparison = typeof StringScalarDeviceComparisonSchema.infer

export const MembershipResponseSchema = type({
  'data?': type({
    'actor_ids?': type(type('string.uuid').describe('Actor ID')).array().describe('Actor IDs'),
  }).describe('Memberships'),
}).describe('Response schema for Membership Updates')

export type MembershipResponse = typeof MembershipResponseSchema.infer

export const IpNoValueProviderComparisonSchema = type({
  field: type(
    "'defender.last_external_ip_address' | 'defender.last_ip_address' | 'santa.last_preflight_ip' | 'sentinelone.external_ip' | 'sentinelone.last_ip_to_management'",
  ).describe('ip field; see PolicyPostureNode for platform applicability'),
  op: "'exists' | 'does_not_exist'",
  'rows?': type("'any' | 'all'").describe(
    'Match any or every provider row; applies to this leaf independently',
  ),
  'value?': type('null | null').describe('Omit value or use null for this operator'),
  '+': 'reject',
})

export type IpNoValueProviderComparison = typeof IpNoValueProviderComparisonSchema.infer

export const DatetimeNoValueProviderComparisonSchema = type({
  field: type
    .enumerated(
      'defender.first_seen_at',
      'defender.last_seen_at',
      'intune.android_security_patch_level',
      'intune.attestation_issued_at',
      'intune.compliance_grace_period_expiration_at',
      'intune.eas_activated_at',
      'intune.enrolled_at',
      'intune.exchange_last_successful_sync_at',
      'intune.last_sync_at',
      'intune.management_certificate_expires_at',
      'iru.activation_lock_collected_at',
      'iru.filevault_collected_at',
      'iru.filevault_key_rotation_scheduled_at',
      'iru.firewall_collected_at',
      'iru.first_enrolled_at',
      'iru.gatekeeper_collected_at',
      'iru.inventory_collected_at',
      'iru.last_check_in_at',
      'iru.last_enrolled_at',
      'iru.startup_settings_collected_at',
      'santa.first_seen_at',
      'santa.last_preflight_at',
      'santa.last_sync_at',
      'santa.rule_sync_at',
      'santa.temporary_admin_mode_ends_at',
      'santa.temporary_monitor_mode_ends_at',
      'sentinelone.first_full_mode_at',
      'sentinelone.full_disk_scan_updated_at',
      'sentinelone.last_active_at',
      'sentinelone.last_successful_scan_at',
      'sentinelone.operational_state_expires_at',
      'sentinelone.os_start_time',
      'sentinelone.registered_at',
      'sentinelone.remote_profiling_state_expires_at',
      'sentinelone.scan_aborted_at',
      'sentinelone.scan_finished_at',
      'sentinelone.scan_started_at',
      'sophos.last_agent_update_at',
      'sophos.last_os_update_at',
      'sophos.last_seen_at',
    )
    .describe('datetime field; see PolicyPostureNode for platform applicability'),
  op: "'exists' | 'does_not_exist'",
  'rows?': type("'any' | 'all'").describe(
    'Match any or every provider row; applies to this leaf independently',
  ),
  'value?': type('null | null').describe('Omit value or use null for this operator'),
  '+': 'reject',
})

export type DatetimeNoValueProviderComparison = typeof DatetimeNoValueProviderComparisonSchema.infer

export const MembershipListResponseSchema = type({
  'data?': type(MembershipSchema).array().describe('Membership details'),
  'metadata?': PaginationMetadataSchema,
}).describe('Response schema for Memberships')

export type MembershipListResponse = typeof MembershipListResponseSchema.infer

export const DeletedGatewayTokensResponseSchema = type({
  'data?': type({
    deleted_count: type('number.integer').describe('Number of tokens that were deleted'),
  }),
}).describe('Response schema for deleted Gateway Tokens')

export type DeletedGatewayTokensResponse = typeof DeletedGatewayTokensResponseSchema.infer

export const PolicyUpdateParamsSchema = type({
  'conditions?': type(PolicyConditionSchema)
    .array()
    .describe('Conditions that must be satisfied for the Policy to grant access'),
  'description?': type('string | null').describe('Policy Description'),
  'device_trust?': type("'none' | 'organization'").describe(
    "The certificate the Client must present on its current connection. `none` asks for none. `organization` asks for one that chains to one of the account's trust anchors, and returns 422 when the account has no trust anchors.",
  ),
  'flow_log_uploads_enabled?': type('boolean').describe(
    'Whether flow logs are reported for connections authorized by this Policy. Always false for Internet Resource policies.',
  ),
  'group_id?': type('string.uuid').describe('Group ID'),
  'is_disabled?': type('boolean').describe(
    'Whether the Policy is disabled. A disabled Policy grants no access but is otherwise retained.',
  ),
  'postures?': type(type(PolicyPostureNodeSchema).or('null | null'))
    .or('null')
    .describe(
      "Replaces the entire device posture expression; it is not merged. Omit to preserve existing postures, or set to null to remove them. A non-null expression requires the account's device_posture entitlement (Enterprise); otherwise returns HTTP 403. Clearing postures remains allowed after downgrade. Conditions and postures must both hold. Changing postures revokes this policy's active authorizations and interrupts affected connections until they are reauthorized. See PolicyPostureNode for fields, operators, platform behavior, and limits.",
    ),
  'require_attestation?': type('boolean').describe(
    'Deprecated: use `device_trust`. `true` is `organization` and `false` is `none`. Ignored when `device_trust` is also given.',
  ),
  'resource_id?': type('string.uuid').describe('Resource ID'),
}).describe(
  'Policy attributes accepted when updating a Policy. All fields are optional; omitted fields keep their current value.',
)

export type PolicyUpdateParams = typeof PolicyUpdateParamsSchema.infer

export const ClientTokenShowResponseSchema = type({ 'data?': ClientTokenSchema }).describe(
  'Response schema for Client Token metadata',
)

export type ClientTokenShowResponse = typeof ClientTokenShowResponseSchema.infer

export const DatetimeScalarDeviceComparisonSchema = type({
  field: type("'firezone.last_attested_at'").describe(
    'datetime field; see PolicyPostureNode for platform applicability',
  ),
  op: "'before' | 'after'",
  value: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
  '+': 'reject',
})

export type DatetimeScalarDeviceComparison = typeof DatetimeScalarDeviceComparisonSchema.infer

export const X509AuthProviderResponseSchema = type({ 'data?': X509AuthProviderSchema }).describe(
  'Response schema for a single X.509 Auth Provider',
)

export type X509AuthProviderResponse = typeof X509AuthProviderResponseSchema.infer

export const DefenderPostureProviderListResponseSchema = type({
  'data?': type(DefenderPostureProviderSchema).array(),
  'metadata?': PaginationMetadataSchema,
})

export type DefenderPostureProviderListResponse =
  typeof DefenderPostureProviderListResponseSchema.infer

export const DeviceMembershipListedDevicesSchema = type({
  device: type({
    field: "'id'",
    op: "'in'",
    value: type('string.uuid[]').describe('Client IDs'),
    '+': 'reject',
  }),
  '+': 'reject',
}).describe('Exactly the Clients named')

export type DeviceMembershipListedDevices = typeof DeviceMembershipListedDevicesSchema.infer

export const LogsResponseSchema = type({
  'data?': type(LogSchema).array().describe('Log entries for the requested window.'),
  'metadata?': type({}).describe('Pagination metadata'),
}).describe(
  'Response schema for a page of Log entries.\n\nEntries are returned most recent first. Each page contains at most 100\nentries (50 by default); use the `metadata.next_page` cursor to fetch\nthe following page.\n',
)

export type LogsResponse = typeof LogsResponseSchema.infer

export const EnumStringNoValueProviderComparisonSchema = type({
  field: type
    .enumerated(
      'defender.device_value',
      'defender.exclusion_reason',
      'defender.exposure_level',
      'defender.health_status',
      'defender.managed_by',
      'defender.managed_by_status',
      'defender.onboarding_status',
      'defender.os_architecture',
      'defender.os_platform',
      'defender.risk_score',
      'intune.attestation_status',
      'intune.compliance_state',
      'intune.device_enrollment_type',
      'intune.device_registration_state',
      'intune.exchange_access_state',
      'intune.exchange_access_state_reason',
      'intune.managed_device_owner_type',
      'intune.management_agent',
      'intune.management_state',
      'intune.partner_reported_threat_state',
      'iru.cellular_technology',
      'iru.device_family',
      'iru.external_boot_level',
      'iru.filevault_key_type',
      'iru.firewall_logging_option',
      'iru.lost_mode_status',
      'iru.platform',
      'iru.secure_boot_level',
      'santa.configured_client_mode',
      'santa.last_seen_client_mode',
      'santa.os_type',
      'sentinelone.apps_vulnerability_status',
      'sentinelone.console_migration_status',
      'sentinelone.detection_state',
      'sentinelone.installer_type',
      'sentinelone.location_type',
      'sentinelone.machine_type',
      'sentinelone.mitigation_mode',
      'sentinelone.mitigation_mode_suspicious',
      'sentinelone.network_status',
      'sentinelone.operational_state',
      'sentinelone.os_arch',
      'sentinelone.os_type',
      'sentinelone.proxy_method',
      'sentinelone.ranger_status',
      'sentinelone.remote_profiling_state',
      'sentinelone.scan_status',
      'sophos.cloud_provider',
      'sophos.encryption_overall_status',
      'sophos.health_overall',
      'sophos.health_services_status',
      'sophos.health_threats_status',
      'sophos.isolation_status',
      'sophos.lockdown_status',
      'sophos.os_platform',
      'sophos.type',
    )
    .describe('enum_string field; see PolicyPostureNode for platform applicability'),
  op: "'exists' | 'does_not_exist'",
  'rows?': type("'any' | 'all'").describe(
    'Match any or every provider row; applies to this leaf independently',
  ),
  'value?': type('null | null').describe('Omit value or use null for this operator'),
  '+': 'reject',
})

export type EnumStringNoValueProviderComparison =
  typeof EnumStringNoValueProviderComparisonSchema.infer

export const SentinelOnePostureProviderListResponseSchema = type({
  'data?': type(SentinelOnePostureProviderSchema).array(),
  'metadata?': PaginationMetadataSchema,
})

export type SentinelOnePostureProviderListResponse =
  typeof SentinelOnePostureProviderListResponseSchema.infer

export const PoolMemberResponseSchema = type({
  'data?': type({
    'device_ids?': type(type('string.uuid').describe('Client ID'))
      .array()
      .describe('Client IDs currently in the pool'),
  }).describe('Pool members'),
}).describe('Response schema for Pool Member updates')

export type PoolMemberResponse = typeof PoolMemberResponseSchema.infer

export const SantaDeviceListResponseSchema = type({
  'data?': type(SantaDeviceSchema).array(),
  'metadata?': PaginationMetadataSchema,
})

export type SantaDeviceListResponse = typeof SantaDeviceListResponseSchema.infer

export const SophosDeviceResponseSchema = type({ 'data?': SophosDeviceSchema })

export type SophosDeviceResponse = typeof SophosDeviceResponseSchema.infer

export const SophosPostureProviderListResponseSchema = type({
  'data?': type(SophosPostureProviderSchema).array(),
  'metadata?': PaginationMetadataSchema,
})

export type SophosPostureProviderListResponse = typeof SophosPostureProviderListResponseSchema.infer

export const StringRegexDeviceComparisonSchema = type({
  field: type(
    "'firezone.device_serial' | 'firezone.device_uuid' | 'firezone.hostname' | 'firezone.identifier_for_vendor' | 'firezone.last_attested_cert_fingerprint' | 'firezone.last_attested_cert_serial' | 'firezone.last_attested_device_serial' | 'firezone.last_attested_device_uuid' | 'firezone.last_attested_mdm_device_id' | 'firezone.last_seen_remote_ip_location_city' | 'firezone.last_seen_user_agent' | 'firezone.name'",
  ).describe('string field; see PolicyPostureNode for platform applicability'),
  op: "'matches' | 'does_not_match'",
  value: type('string')
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe('Regular expression; at most 256 bytes'),
  '+': 'reject',
})

export type StringRegexDeviceComparison = typeof StringRegexDeviceComparisonSchema.infer

export const DefenderDeviceResponseSchema = type({ 'data?': DefenderDeviceSchema })

export type DefenderDeviceResponse = typeof DefenderDeviceResponseSchema.infer

export const EmailOTPAuthProviderSchema = type({
  account_id: type('string.uuid').describe('Account ID'),
  client_session_lifetime_secs: type('number.integer | null').describe(
    'Client session lifetime in seconds. Null when the account default applies.',
  ),
  context: type("'clients_and_portal' | 'clients_only' | 'portal_only'").describe('Context'),
  id: type('string.uuid').describe('Provider ID'),
  inserted_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Creation timestamp'),
  is_disabled: type('boolean').describe('Whether provider is disabled'),
  issuer: type('string').describe('Issuer'),
  name: type('string').describe('Provider name'),
  portal_session_lifetime_secs: type('number.integer | null').describe(
    'Portal session lifetime in seconds. Null when the account default applies.',
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Update timestamp'),
}).describe('Email OTP Auth Provider')

export type EmailOTPAuthProvider = typeof EmailOTPAuthProviderSchema.infer

export const EmailOTPAuthProviderResponseSchema = type({
  'data?': EmailOTPAuthProviderSchema,
}).describe('Response schema for single Email OTP Auth Provider')

export type EmailOTPAuthProviderResponse = typeof EmailOTPAuthProviderResponseSchema.infer

export const EntraDirectoryListResponseSchema = type({
  'data?': type(EntraDirectorySchema).array().describe('Entra Directory details'),
  'metadata?': PaginationMetadataSchema,
}).describe('Response schema for multiple Entra Directories')

export type EntraDirectoryListResponse = typeof EntraDirectoryListResponseSchema.infer

export const PolicyUpdateRequestSchema = type({ policy: PolicyUpdateParamsSchema }).describe(
  'PUT/PATCH body for updating a Policy',
)

export type PolicyUpdateRequest = typeof PolicyUpdateRequestSchema.infer

export const ValidationErrorsSchema = scope({
  ValidationErrorsSchema: [
    { '[string]': 'string[] | ValidationErrorsSchema[] | ValidationErrorsSchema' },
    '@',
    'Map of field name to its errors: a list of messages, or the errors of a nested object or list of objects under the same shape.',
  ],
}).export().ValidationErrorsSchema

export type ValidationErrors = typeof ValidationErrorsSchema.infer

export const OIDCAuthProviderListResponseSchema = type({
  'data?': type(OIDCAuthProviderSchema).array().describe('OIDC Auth Provider details'),
  'metadata?': PaginationMetadataSchema,
}).describe('Response schema for multiple OIDC Auth Providers')

export type OIDCAuthProviderListResponse = typeof OIDCAuthProviderListResponseSchema.infer

export const PoolMemberPutRequestSchema = type({
  pool_members: type(type({ device_id: type('string.uuid').describe('Client ID') })).array(),
}).describe(
  "PUT body replacing the pool's entire membership. Any Client not named\nhere is removed from the pool.\n",
)

export type PoolMemberPutRequest = typeof PoolMemberPutRequestSchema.infer

export const SiteIDSchema = type('string.uuid | null').describe(
  'Site to connect the Resource to. Required for all types except `device_pool`, which takes none. The Internet Site is reserved for the Internet Resource and cannot be used.',
)

export type SiteID = typeof SiteIDSchema.infer

export const StringNoValueDeviceComparisonSchema = type({
  field: type(
    "'firezone.device_serial' | 'firezone.device_uuid' | 'firezone.hostname' | 'firezone.identifier_for_vendor' | 'firezone.last_attested_cert_fingerprint' | 'firezone.last_attested_cert_serial' | 'firezone.last_attested_device_serial' | 'firezone.last_attested_device_uuid' | 'firezone.last_attested_mdm_device_id' | 'firezone.last_seen_remote_ip_location_city' | 'firezone.last_seen_user_agent' | 'firezone.name'",
  ).describe('string field; see PolicyPostureNode for platform applicability'),
  op: "'exists' | 'does_not_exist'",
  'value?': type('null | null').describe('Omit value or use null for this operator'),
  '+': 'reject',
})

export type StringNoValueDeviceComparison = typeof StringNoValueDeviceComparisonSchema.infer

export const JsonNoValueProviderComparisonSchema = type({
  field: type(
    "'defender.ip_addresses' | 'sentinelone.cloud_providers' | 'sentinelone.locations' | 'sentinelone.network_interfaces' | 'sentinelone.tags' | 'sophos.assigned_products' | 'sophos.device_software' | 'sophos.encryption_volumes' | 'sophos.group_hierarchy' | 'sophos.health_service_details' | 'sophos.packages' | 'sophos.tags'",
  ).describe('json field; see PolicyPostureNode for platform applicability'),
  op: "'is_empty' | 'is_not_empty' | 'exists' | 'does_not_exist'",
  'rows?': type("'any' | 'all'").describe(
    'Match any or every provider row; applies to this leaf independently',
  ),
  'value?': type('null | null').describe('Omit value or use null for this operator'),
  '+': 'reject',
})

export type JsonNoValueProviderComparison = typeof JsonNoValueProviderComparisonSchema.infer

export const ProblemDetailsSchema = type({
  'detail?': type('string').describe(
    'Human-readable explanation specific to this occurrence of the problem.',
  ),
  status: type('number.integer').describe('HTTP status code.'),
  title: type('string').describe(
    'Short, human-readable summary of the problem type (the HTTP status phrase).',
  ),
  type: type('string').describe('URI identifying the problem type. Always "about:blank" for now.'),
}).describe('RFC 9457 (Problem Details for HTTP APIs) error response.')

export type ProblemDetails = typeof ProblemDetailsSchema.infer

export const DatetimeDurationDeviceComparisonSchema = type({
  field: type("'firezone.last_attested_at'").describe(
    'datetime field; see PolicyPostureNode for platform applicability',
  ),
  op: "'within_last' | 'not_within_last'",
  value: type('string')
    .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
    .describe('Positive ISO 8601 duration, such as PT24H or P30D'),
  '+': 'reject',
})

export type DatetimeDurationDeviceComparison = typeof DatetimeDurationDeviceComparisonSchema.infer

export const SantaPostureProviderListResponseSchema = type({
  'data?': type(SantaPostureProviderSchema).array(),
  'metadata?': PaginationMetadataSchema,
})

export type SantaPostureProviderListResponse = typeof SantaPostureProviderListResponseSchema.infer

export const ResourceUpdateRequestSchema = type({
  resource: type({
    'address?': type('string | null').describe(
      'Resource address. Required for `cidr`, `ip` and `dns`. `device_pool` and `internet` Resources ignore it.',
    ),
    'address_description?': type('string | null').describe('Resource address description'),
    'device_membership_criteria?': DeviceMembershipCriteriaSchema,
    'filters?': type(ResourceFilterSchema)
      .array()
      .describe('Traffic filters restricting the protocols and ports the Resource exposes'),
    'ip_stack?': type("'ipv4_only' | 'ipv6_only' | 'dual' | null").describe(
      'IP stack type. Only supported for DNS resources.',
    ),
    'name?': type('string').describe('Resource name'),
    'site_id?': type('string.uuid | null').describe(
      'Site to connect the Resource to. Required for all types except `device_pool`, which takes none. The Internet Site is reserved for the Internet Resource and cannot be used.',
    ),
    'type?': type("'cidr' | 'ip' | 'dns' | 'internet' | 'device_pool'").describe(
      'Resource type. `internet` is accepted only in the Internet Site. `device_pool` takes no `site_id` and no `address`.',
    ),
  }),
}).describe(
  'PATCH/PUT body for updating a Resource. All fields are optional; omitted fields keep their current value.',
)

export type ResourceUpdateRequest = typeof ResourceUpdateRequestSchema.infer

export const ActorCreateRequestSchema = type({
  actor: type({
    'allow_email_otp_sign_in?': type('boolean').describe('Allow Email OTP Sign In'),
    'email?': type('string | null').describe('Actor Email. Optional for service accounts.'),
    name: type('string').describe('Actor Name'),
    type: type("'account_user' | 'service_account'").describe(
      'Actor Type. Admins can only be created in the portal.',
    ),
  }),
}).describe('POST body for creating an Actor')

export type ActorCreateRequest = typeof ActorCreateRequestSchema.infer

export const Ipv4ListDeviceComparisonSchema = type({
  field: type("'firezone.ipv4'").describe(
    'ipv4 field; see PolicyPostureNode for platform applicability',
  ),
  op: "'is_in_cidr' | 'is_not_in_cidr'",
  value: type(
    type(
      type('string').narrow(
        (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
      ),
    ).array(),
  ).and(type('1 <= unknown[] <= 100')),
  '+': 'reject',
})

export type Ipv4ListDeviceComparison = typeof Ipv4ListDeviceComparisonSchema.infer

export const SantaPostureProviderUpdateRequestSchema = type({
  santa_posture_provider: type({
    'is_disabled?': type('boolean').describe(
      'Whether the provider is disabled. A provider can be enabled only while it is verified.',
    ),
    'name?': type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
      .describe("Name shown to admins, unique across the account's posture providers"),
    '+': 'reject',
  }),
}).describe(
  'PUT/PATCH body for updating a Santa posture provider. All fields are optional; omitted fields keep their current value.',
)

export type SantaPostureProviderUpdateRequest = typeof SantaPostureProviderUpdateRequestSchema.infer

export const MembershipPatchRequestSchema = type({
  memberships: type({
    'add?': type(type('string.uuid').describe('Actor ID')).array().describe('Array of Actor IDs'),
    'remove?': type(type('string.uuid').describe('Actor ID'))
      .array()
      .describe('Array of Actor IDs'),
  }),
}).describe('PATCH body for updating Memberships')

export type MembershipPatchRequest = typeof MembershipPatchRequestSchema.infer

export const LogResponseSchema = type({ 'data?': LogSchema }).describe(
  'Response schema for a single Log entry.',
)

export type LogResponse = typeof LogResponseSchema.infer

export const SantaPostureProviderResponseSchema = type({ 'data?': SantaPostureProviderSchema })

export type SantaPostureProviderResponse = typeof SantaPostureProviderResponseSchema.infer

export const EnumStringRegexProviderComparisonSchema = type({
  field: type
    .enumerated(
      'defender.device_value',
      'defender.exclusion_reason',
      'defender.exposure_level',
      'defender.health_status',
      'defender.managed_by',
      'defender.managed_by_status',
      'defender.onboarding_status',
      'defender.os_architecture',
      'defender.os_platform',
      'defender.risk_score',
      'intune.attestation_status',
      'intune.compliance_state',
      'intune.device_enrollment_type',
      'intune.device_registration_state',
      'intune.exchange_access_state',
      'intune.exchange_access_state_reason',
      'intune.managed_device_owner_type',
      'intune.management_agent',
      'intune.management_state',
      'intune.partner_reported_threat_state',
      'iru.cellular_technology',
      'iru.device_family',
      'iru.external_boot_level',
      'iru.filevault_key_type',
      'iru.firewall_logging_option',
      'iru.lost_mode_status',
      'iru.platform',
      'iru.secure_boot_level',
      'santa.configured_client_mode',
      'santa.last_seen_client_mode',
      'santa.os_type',
      'sentinelone.apps_vulnerability_status',
      'sentinelone.console_migration_status',
      'sentinelone.detection_state',
      'sentinelone.installer_type',
      'sentinelone.location_type',
      'sentinelone.machine_type',
      'sentinelone.mitigation_mode',
      'sentinelone.mitigation_mode_suspicious',
      'sentinelone.network_status',
      'sentinelone.operational_state',
      'sentinelone.os_arch',
      'sentinelone.os_type',
      'sentinelone.proxy_method',
      'sentinelone.ranger_status',
      'sentinelone.remote_profiling_state',
      'sentinelone.scan_status',
      'sophos.cloud_provider',
      'sophos.encryption_overall_status',
      'sophos.health_overall',
      'sophos.health_services_status',
      'sophos.health_threats_status',
      'sophos.isolation_status',
      'sophos.lockdown_status',
      'sophos.os_platform',
      'sophos.type',
    )
    .describe('enum_string field; see PolicyPostureNode for platform applicability'),
  op: "'matches' | 'does_not_match'",
  'rows?': type("'any' | 'all'").describe(
    'Match any or every provider row; applies to this leaf independently',
  ),
  value: type('string')
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe('Regular expression; at most 256 bytes'),
  '+': 'reject',
})

export type EnumStringRegexProviderComparison = typeof EnumStringRegexProviderComparisonSchema.infer

export const ClientResponseSchema = type({ 'data?': ClientSchema }).describe(
  'Response schema for single Client',
)

export type ClientResponse = typeof ClientResponseSchema.infer

export const DefenderPostureProviderUpdateRequestSchema = type({
  defender_posture_provider: type({
    'is_disabled?': type('boolean').describe(
      'Whether the provider is disabled. A provider can be enabled only while it is verified.',
    ),
    'name?': type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
      .describe("Name shown to admins, unique across the account's posture providers"),
    '+': 'reject',
  }),
}).describe(
  'PUT/PATCH body for updating a Defender posture provider. All fields are optional; omitted fields keep their current value.',
)

export type DefenderPostureProviderUpdateRequest =
  typeof DefenderPostureProviderUpdateRequestSchema.infer

export const DatetimeDurationProviderComparisonSchema = type({
  field: type
    .enumerated(
      'defender.first_seen_at',
      'defender.last_seen_at',
      'intune.android_security_patch_level',
      'intune.attestation_issued_at',
      'intune.compliance_grace_period_expiration_at',
      'intune.eas_activated_at',
      'intune.enrolled_at',
      'intune.exchange_last_successful_sync_at',
      'intune.last_sync_at',
      'intune.management_certificate_expires_at',
      'iru.activation_lock_collected_at',
      'iru.filevault_collected_at',
      'iru.filevault_key_rotation_scheduled_at',
      'iru.firewall_collected_at',
      'iru.first_enrolled_at',
      'iru.gatekeeper_collected_at',
      'iru.inventory_collected_at',
      'iru.last_check_in_at',
      'iru.last_enrolled_at',
      'iru.startup_settings_collected_at',
      'santa.first_seen_at',
      'santa.last_preflight_at',
      'santa.last_sync_at',
      'santa.rule_sync_at',
      'santa.temporary_admin_mode_ends_at',
      'santa.temporary_monitor_mode_ends_at',
      'sentinelone.first_full_mode_at',
      'sentinelone.full_disk_scan_updated_at',
      'sentinelone.last_active_at',
      'sentinelone.last_successful_scan_at',
      'sentinelone.operational_state_expires_at',
      'sentinelone.os_start_time',
      'sentinelone.registered_at',
      'sentinelone.remote_profiling_state_expires_at',
      'sentinelone.scan_aborted_at',
      'sentinelone.scan_finished_at',
      'sentinelone.scan_started_at',
      'sophos.last_agent_update_at',
      'sophos.last_os_update_at',
      'sophos.last_seen_at',
    )
    .describe('datetime field; see PolicyPostureNode for platform applicability'),
  op: "'within_last' | 'not_within_last'",
  'rows?': type("'any' | 'all'").describe(
    'Match any or every provider row; applies to this leaf independently',
  ),
  value: type('string')
    .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
    .describe('Positive ISO 8601 duration, such as PT24H or P30D'),
  '+': 'reject',
})

export type DatetimeDurationProviderComparison =
  typeof DatetimeDurationProviderComparisonSchema.infer

export const PoolMemberSchema = type({
  id: type('string.uuid').describe('Client ID'),
  last_seen_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Last time the Client was seen'),
  name: type('string').describe('Client Name'),
}).describe('A Client a device pool Resource names as a member')

export type PoolMember = typeof PoolMemberSchema.infer

export const IntegerScalarProviderComparisonSchema = type({
  field: type
    .enumerated(
      'defender.os_build',
      'defender.rbac_group_id',
      'intune.attestation_reset_count',
      'intune.attestation_restart_count',
      'intune.free_storage_space_bytes',
      'intune.physical_memory_bytes',
      'intune.total_storage_space_bytes',
      'santa.sip_status',
      'sentinelone.active_threats',
      'sentinelone.core_count',
      'sentinelone.cpu_count',
      'sentinelone.protected_containers_count',
      'sentinelone.protected_pods_count',
      'sentinelone.protected_tasks_count',
      'sentinelone.total_memory',
      'sophos.os_build',
      'sophos.os_major_version',
      'sophos.os_minor_version',
    )
    .describe('integer field; see PolicyPostureNode for platform applicability'),
  op: "'eq' | 'ne' | 'gt' | 'gte' | 'lt' | 'lte'",
  'rows?': type("'any' | 'all'").describe(
    'Match any or every provider row; applies to this leaf independently',
  ),
  value: 'number.integer',
  '+': 'reject',
})

export type IntegerScalarProviderComparison = typeof IntegerScalarProviderComparisonSchema.infer

export const AccountLimitSchema = type({
  available: type('number.integer').describe('Remaining available count'),
  total: type('number.integer').describe('Total allowed count'),
  used: type('number.integer').describe('Current usage count'),
}).describe('Account limit with usage information')

export type AccountLimit = typeof AccountLimitSchema.infer

export const AccountLimitsSchema = type({
  'account_admin_users?': AccountLimitSchema,
  'adhoc_service_accounts?': AccountLimitSchema,
  'monthly_active_users?': AccountLimitSchema,
  'service_accounts?': AccountLimitSchema,
  'sites?': AccountLimitSchema,
  'users?': AccountLimitSchema,
}).describe('Account limits and usage information')

export type AccountLimits = typeof AccountLimitsSchema.infer

export const AccountSchema = type({
  id: type('string.uuid').describe('Account ID'),
  key: type('string')
    .narrow((data, ctx) => [...data].length === 6 || ctx.mustBe('exactly 6 characters'))
    .describe('6-character account key'),
  legal_name: type('string').describe('Account legal name'),
  limits: AccountLimitsSchema,
  name: type('string').describe('Account name'),
  slug: type('string').describe('Account slug'),
}).describe('Account schema')

export type Account = typeof AccountSchema.infer

export const AccountResponseSchema = type({ data: AccountSchema }).describe(
  'Response schema for Account',
)

export type AccountResponse = typeof AccountResponseSchema.infer

export const IntegerNoValueProviderComparisonSchema = type({
  field: type
    .enumerated(
      'defender.os_build',
      'defender.rbac_group_id',
      'intune.attestation_reset_count',
      'intune.attestation_restart_count',
      'intune.free_storage_space_bytes',
      'intune.physical_memory_bytes',
      'intune.total_storage_space_bytes',
      'santa.sip_status',
      'sentinelone.active_threats',
      'sentinelone.core_count',
      'sentinelone.cpu_count',
      'sentinelone.protected_containers_count',
      'sentinelone.protected_pods_count',
      'sentinelone.protected_tasks_count',
      'sentinelone.total_memory',
      'sophos.os_build',
      'sophos.os_major_version',
      'sophos.os_minor_version',
    )
    .describe('integer field; see PolicyPostureNode for platform applicability'),
  op: "'exists' | 'does_not_exist'",
  'rows?': type("'any' | 'all'").describe(
    'Match any or every provider row; applies to this leaf independently',
  ),
  'value?': type('null | null').describe('Omit value or use null for this operator'),
  '+': 'reject',
})

export type IntegerNoValueProviderComparison = typeof IntegerNoValueProviderComparisonSchema.infer

export const DeviceMembershipOwnDevicesSchema = type({
  device: type({
    field: "'actor_id'",
    op: "'eq'",
    value: type({ subject: "'actor_id'", '+': 'reject' }),
    '+': 'reject',
  }),
  '+': 'reject',
}).describe('The Clients of the Actor asking for access')

export type DeviceMembershipOwnDevices = typeof DeviceMembershipOwnDevicesSchema.infer

export const ValidationProblemDetailsSchema = type({
  'detail?': 'string',
  status: 'number.integer',
  title: 'string',
  type: 'string',
  'validation_errors?': ValidationErrorsSchema,
}).describe(
  'RFC 9457 error response for request validation failures. The `validation_errors` member maps each invalid field to a list of human-readable messages. Errors on nested objects and on the items of a list are reported under the same shape, keyed by field name or list index. It is omitted when the failure is not attributable to individual fields.',
)

export type ValidationProblemDetails = typeof ValidationProblemDetailsSchema.infer

export const SophosPostureProviderUpdateRequestSchema = type({
  sophos_posture_provider: type({
    'is_disabled?': type('boolean').describe(
      'Whether the provider is disabled. A provider can be enabled only while it is verified.',
    ),
    'name?': type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
      .describe("Name shown to admins, unique across the account's posture providers"),
    '+': 'reject',
  }),
}).describe(
  'PUT/PATCH body for updating a Sophos posture provider. All fields are optional; omitted fields keep their current value.',
)

export type SophosPostureProviderUpdateRequest =
  typeof SophosPostureProviderUpdateRequestSchema.infer

export const SentinelOneDeviceListResponseSchema = type({
  'data?': type(SentinelOneDeviceSchema).array(),
  'metadata?': PaginationMetadataSchema,
})

export type SentinelOneDeviceListResponse = typeof SentinelOneDeviceListResponseSchema.infer

export const GroupUpdateRequestSchema = type({
  group: type({ 'name?': type('string').describe('Group Name') }),
}).describe(
  'PATCH/PUT body for updating a Group. All fields are optional; omitted fields keep their current value.',
)

export type GroupUpdateRequest = typeof GroupUpdateRequestSchema.infer

export const GitHubAuthProviderSchema = type({
  account_id: type('string.uuid').describe('Account ID'),
  client_session_lifetime_secs: type('number.integer | null').describe(
    'Client session lifetime in seconds. Null when the account default applies.',
  ),
  context: type("'clients_and_portal' | 'clients_only' | 'portal_only'").describe('Context'),
  email_verification_method: type("'none' | 'proof'").describe(
    'How a GitHub identity is first linked to an existing user by email: proof emails a one-time code first, none links on a GitHub-verified email',
  ),
  id: type('string.uuid').describe('Provider ID'),
  inserted_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Creation timestamp'),
  is_default: type('boolean').describe('Whether provider is default'),
  is_disabled: type('boolean').describe('Whether provider is disabled'),
  issuer: type('string').describe('Issuer'),
  name: type('string').describe('Provider name'),
  portal_session_lifetime_secs: type('number.integer | null').describe(
    'Portal session lifetime in seconds. Null when the account default applies.',
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Update timestamp'),
}).describe('GitHub Auth Provider')

export type GitHubAuthProvider = typeof GitHubAuthProviderSchema.infer

export const GitHubAuthProviderResponseSchema = type({
  'data?': GitHubAuthProviderSchema,
}).describe('Response schema for single GitHub Auth Provider')

export type GitHubAuthProviderResponse = typeof GitHubAuthProviderResponseSchema.infer

export const PoolMemberListResponseSchema = type({
  'data?': type(PoolMemberSchema).array().describe('Pool member details'),
  'metadata?': PaginationMetadataSchema,
}).describe('Response schema for Pool Members')

export type PoolMemberListResponse = typeof PoolMemberListResponseSchema.infer

export const SophosDeviceListResponseSchema = type({
  'data?': type(SophosDeviceSchema).array(),
  'metadata?': PaginationMetadataSchema,
})

export type SophosDeviceListResponse = typeof SophosDeviceListResponseSchema.infer

export const VersionScalarDeviceComparisonSchema = type({
  field: type("'firezone.last_seen_version'").describe(
    'version field; see PolicyPostureNode for platform applicability',
  ),
  op: "'is' | 'is_not' | 'gt' | 'gte' | 'lt' | 'lte'",
  value: type('string')
    .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
    .describe('Segment-wise version, or @latest for firezone.last_seen_version only'),
  '+': 'reject',
})

export type VersionScalarDeviceComparison = typeof VersionScalarDeviceComparisonSchema.infer

export const SiteUpdateRequestSchema = type({
  site: type({ 'name?': type('string').describe('Site Name') }),
}).describe(
  'PATCH/PUT body for updating a Site. All fields are optional; omitted fields keep their current value.',
)

export type SiteUpdateRequest = typeof SiteUpdateRequestSchema.infer

export const PoolMemberPatchRequestSchema = type({
  pool_members: type({
    'add?': type(type('string.uuid').describe('Client ID'))
      .array()
      .describe('Client IDs to add to the pool'),
    'remove?': type(type('string.uuid').describe('Client ID'))
      .array()
      .describe('Client IDs to remove from the pool'),
  }),
}).describe(
  'PATCH body for adding and removing individual pool members. Both\noperations are idempotent, and `remove` is applied before `add`, so a\nClient named in both ends up in the pool.\n',
)

export type PoolMemberPatchRequest = typeof PoolMemberPatchRequestSchema.infer

export const SiteListResponseSchema = type({
  'data?': type(SiteSchema).array().describe('Site details'),
  'metadata?': PaginationMetadataSchema,
}).describe('Response schema for multiple Sites')

export type SiteListResponse = typeof SiteListResponseSchema.infer

export const PolicyListResponseSchema = type({
  'data?': type(PolicySchema).array().describe('Policy details'),
  'metadata?': PaginationMetadataSchema,
}).describe('Response schema for multiple Policies')

export type PolicyListResponse = typeof PolicyListResponseSchema.infer

export const EmailOTPAuthProviderListResponseSchema = type({
  'data?': type(EmailOTPAuthProviderSchema).array().describe('Email OTP Auth Provider details'),
  'metadata?': PaginationMetadataSchema,
}).describe('Response schema for multiple Email OTP Auth Providers')

export type EmailOTPAuthProviderListResponse = typeof EmailOTPAuthProviderListResponseSchema.infer

export const FloatNoValueProviderComparisonSchema = type({
  field: type("'iru.device_capacity_gb'").describe(
    'float field; see PolicyPostureNode for platform applicability',
  ),
  op: "'exists' | 'does_not_exist'",
  'rows?': type("'any' | 'all'").describe(
    'Match any or every provider row; applies to this leaf independently',
  ),
  'value?': type('null | null').describe('Omit value or use null for this operator'),
  '+': 'reject',
})

export type FloatNoValueProviderComparison = typeof FloatNoValueProviderComparisonSchema.infer

export const SiteCreateRequestSchema = type({
  site: type({ name: type('string').describe('Site Name') }),
}).describe('POST body for creating a Site')

export type SiteCreateRequest = typeof SiteCreateRequestSchema.infer

export const ResourceListResponseSchema = type({
  'data?': type(ResourceSchema).array().describe('Resource details'),
  'metadata?': PaginationMetadataSchema,
}).describe('Response schema for multiple Resources')

export type ResourceListResponse = typeof ResourceListResponseSchema.infer

export const StringListDeviceComparisonSchema = type({
  field: type(
    "'firezone.device_serial' | 'firezone.device_uuid' | 'firezone.hostname' | 'firezone.identifier_for_vendor' | 'firezone.last_attested_cert_fingerprint' | 'firezone.last_attested_cert_serial' | 'firezone.last_attested_device_serial' | 'firezone.last_attested_device_uuid' | 'firezone.last_attested_mdm_device_id' | 'firezone.last_seen_remote_ip_location_city' | 'firezone.last_seen_user_agent' | 'firezone.name'",
  ).describe('string field; see PolicyPostureNode for platform applicability'),
  op: "'is_in' | 'is_not_in'",
  value: type(
    type(
      type('string').narrow(
        (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
      ),
    ).array(),
  ).and(type('1 <= unknown[] <= 100')),
  '+': 'reject',
})

export type StringListDeviceComparison = typeof StringListDeviceComparisonSchema.infer

export const StringRegexProviderComparisonSchema = type({
  field: type
    .enumerated(
      'defender.computer_dns_name',
      'defender.defender_id',
      'defender.entra_device_id',
      'defender.os_processor',
      'defender.rbac_group_name',
      'defender.version',
      'defender.vm_cloud_provider',
      'defender.vm_id',
      'defender.vm_resource_id',
      'defender.vm_subscription_id',
      'intune.attestation_boot_revision_list_info',
      'intune.attestation_code_integrity_policy',
      'intune.attestation_health_status_mismatch_info',
      'intune.attestation_identity_key',
      'intune.attestation_operating_system_rev_list_info',
      'intune.attestation_pcr0',
      'intune.attestation_pcr_hash_algorithm',
      'intune.attestation_secure_boot_config_policy_fingerprint',
      'intune.device_category_display_name',
      'intune.device_name',
      'intune.eas_device_id',
      'intune.email_address',
      'intune.enrollment_profile_name',
      'intune.entra_device_id',
      'intune.ethernet_mac_address',
      'intune.iccid',
      'intune.imei',
      'intune.intune_id',
      'intune.managed_device_name',
      'intune.manufacturer',
      'intune.meid',
      'intune.model',
      'intune.notes',
      'intune.operating_system',
      'intune.phone_number',
      'intune.serial_number',
      'intune.subscriber_carrier',
      'intune.udid',
      'intune.user_display_name',
      'intune.user_id',
      'intune.user_principal_name',
      'intune.wifi_mac_address',
      'iru.asset_tag',
      'iru.blueprint_id',
      'iru.blueprint_name',
      'iru.device_name',
      'iru.host_name',
      'iru.iru_id',
      'iru.local_hostname',
      'iru.model',
      'iru.model_identifier',
      'iru.model_name',
      'iru.os_build',
      'iru.os_name',
      'iru.serial_number',
      'iru.supplemental_build_version',
      'iru.user_email',
      'iru.user_id',
      'iru.user_name',
      'santa.hostname',
      'santa.machine_model',
      'santa.os_build',
      'santa.primary_user',
      'santa.santa_id',
      'santa.serial_number',
      'santa.temporary_admin_mode_user',
      'sentinelone.account_name',
      'sentinelone.ad_computer_distinguished_name',
      'sentinelone.ad_last_user_distinguished_name',
      'sentinelone.ad_mail',
      'sentinelone.ad_user_principal_name',
      'sentinelone.computer_name',
      'sentinelone.cpu_id',
      'sentinelone.domain',
      'sentinelone.external_id',
      'sentinelone.group_id',
      'sentinelone.group_ip',
      'sentinelone.group_name',
      'sentinelone.last_logged_in_user_name',
      'sentinelone.machine_sid',
      'sentinelone.model_name',
      'sentinelone.os_name',
      'sentinelone.os_username',
      'sentinelone.sentinelone_account_id',
      'sentinelone.sentinelone_id',
      'sentinelone.serial_number',
      'sentinelone.site_id',
      'sentinelone.site_name',
      'sentinelone.storage_name',
      'sentinelone.storage_type',
      'sentinelone.uuid',
      'sophos.associated_person_id',
      'sophos.associated_person_name',
      'sophos.associated_person_via_login',
      'sophos.cloud_instance_id',
      'sophos.group_id',
      'sophos.group_name',
      'sophos.hostname',
      'sophos.os_name',
      'sophos.serial_number',
      'sophos.sophos_id',
    )
    .describe('string field; see PolicyPostureNode for platform applicability'),
  op: "'matches' | 'does_not_match'",
  'rows?': type("'any' | 'all'").describe(
    'Match any or every provider row; applies to this leaf independently',
  ),
  value: type('string')
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe('Regular expression; at most 256 bytes'),
  '+': 'reject',
})

export type StringRegexProviderComparison = typeof StringRegexProviderComparisonSchema.infer

export const Ipv6ListDeviceComparisonSchema = type({
  field: type("'firezone.ipv6'").describe(
    'ipv6 field; see PolicyPostureNode for platform applicability',
  ),
  op: "'is_in_cidr' | 'is_not_in_cidr'",
  value: type(
    type(
      type('string').narrow(
        (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
      ),
    ).array(),
  ).and(type('1 <= unknown[] <= 100')),
  '+': 'reject',
})

export type Ipv6ListDeviceComparison = typeof Ipv6ListDeviceComparisonSchema.infer

export const PostureFieldListResponseSchema = type({
  data: type(PostureFieldSchema).array().describe('Posture Fields'),
}).describe('Response schema for every Posture Field')

export type PostureFieldListResponse = typeof PostureFieldListResponseSchema.infer

export const FlowLogIngestRequestSchema = type({
  flow_logs: type(type(FlowLogIngestRecordSchema).array()).and(type('unknown[] <= 10000')),
  '+': 'reject',
}).describe('A batch of flow-log records for one policy authorization.')

export type FlowLogIngestRequest = typeof FlowLogIngestRequestSchema.infer

export const IruDeviceResponseSchema = type({ 'data?': IruDeviceSchema })

export type IruDeviceResponse = typeof IruDeviceResponseSchema.infer

export const OIDCAuthProviderResponseSchema = type({ 'data?': OIDCAuthProviderSchema }).describe(
  'Response schema for single OIDC Auth Provider',
)

export type OIDCAuthProviderResponse = typeof OIDCAuthProviderResponseSchema.infer

export const GitHubAuthProviderListResponseSchema = type({
  'data?': type(GitHubAuthProviderSchema).array().describe('GitHub Auth Provider details'),
  'metadata?': PaginationMetadataSchema,
}).describe('Response schema for multiple GitHub Auth Providers')

export type GitHubAuthProviderListResponse = typeof GitHubAuthProviderListResponseSchema.infer

export const AuthorizationSecurityScheme = { scheme: 'bearer', type: 'http' }

export const getGroupsHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'page_cursor?': 'string',
      'name?': 'string',
      'directory_id?': 'string',
      'entity_type?': 'string',
    })['~standard'],
  },
  response: { '~standard': GroupListResponseSchema['~standard'] },
})

export const postGroupsHandler = defineHandler({
  json: { '~standard': GroupCreateRequestSchema['~standard'] },
  response: { '~standard': GroupResponseSchema['~standard'] },
})

export const getGroupsGroupIdMembershipsHandler = defineHandler({
  param: { '~standard': type({ group_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'page_cursor?': 'string',
    })['~standard'],
  },
  response: { '~standard': MembershipListResponseSchema['~standard'] },
})

export const putGroupsGroupIdMembershipsHandler = defineHandler({
  param: { '~standard': type({ group_id: 'string' })['~standard'] },
  json: { '~standard': MembershipPutRequestSchema['~standard'] },
  response: { '~standard': MembershipResponseSchema['~standard'] },
})

export const patchGroupsGroupIdMembershipsHandler = defineHandler({
  param: { '~standard': type({ group_id: 'string' })['~standard'] },
  json: { '~standard': MembershipPatchRequestSchema['~standard'] },
  response: { '~standard': MembershipResponseSchema['~standard'] },
})

export const getGroupsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': GroupResponseSchema['~standard'] },
})

export const putGroupsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': GroupUpdateRequestSchema['~standard'] },
  response: { '~standard': GroupResponseSchema['~standard'] },
})

export const deleteGroupsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': GroupResponseSchema['~standard'] },
})

export const patchGroupsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': GroupUpdateRequestSchema['~standard'] },
  response: { '~standard': GroupResponseSchema['~standard'] },
})

export const getActorsActorIdExternalIdentitiesHandler = defineHandler({
  param: { '~standard': type({ actor_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'page_cursor?': 'string',
    })['~standard'],
  },
  response: { '~standard': ExternalIdentityListResponseSchema['~standard'] },
})

export const getActorsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': ActorResponseSchema['~standard'] },
})

export const putActorsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': ActorUpdateRequestSchema['~standard'] },
  response: { '~standard': ActorResponseSchema['~standard'] },
})

export const deleteActorsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': ActorResponseSchema['~standard'] },
})

export const patchActorsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': ActorUpdateRequestSchema['~standard'] },
  response: { '~standard': ActorResponseSchema['~standard'] },
})

export const getActorsActorIdClientTokensHandler = defineHandler({
  param: { '~standard': type({ actor_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'page_cursor?': 'string',
    })['~standard'],
  },
  response: { '~standard': ClientTokenListResponseSchema['~standard'] },
})

export const postActorsActorIdClientTokensHandler = defineHandler({
  param: { '~standard': type({ actor_id: 'string' })['~standard'] },
  json: { '~standard': ClientTokenRequestSchema['~standard'] },
  response: { '~standard': ClientTokenCreateResponseSchema['~standard'] },
})

export const deleteActorsActorIdClientTokensHandler = defineHandler({
  param: { '~standard': type({ actor_id: 'string' })['~standard'] },
  response: { '~standard': DeletedClientTokensResponseSchema['~standard'] },
})

export const getActorsActorIdClientTokensIdHandler = defineHandler({
  param: { '~standard': type({ actor_id: 'string', id: 'string' })['~standard'] },
  response: { '~standard': ClientTokenShowResponseSchema['~standard'] },
})

export const deleteActorsActorIdClientTokensIdHandler = defineHandler({
  param: { '~standard': type({ actor_id: 'string', id: 'string' })['~standard'] },
  response: { '~standard': DeletedClientTokenResponseSchema['~standard'] },
})

export const getActorsActorIdExternalIdentitiesIdHandler = defineHandler({
  param: { '~standard': type({ actor_id: 'string', id: 'string' })['~standard'] },
  response: { '~standard': ExternalIdentityResponseSchema['~standard'] },
})

export const deleteActorsActorIdExternalIdentitiesIdHandler = defineHandler({
  param: { '~standard': type({ actor_id: 'string', id: 'string' })['~standard'] },
  response: { '~standard': ExternalIdentityResponseSchema['~standard'] },
})

export const getActorsHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'page_cursor?': 'string',
      'name?': 'string',
      'email?': 'string',
      'type?': 'string',
    })['~standard'],
  },
  response: { '~standard': ActorsResponseSchema['~standard'] },
})

export const postActorsHandler = defineHandler({
  json: { '~standard': ActorCreateRequestSchema['~standard'] },
  response: { '~standard': ActorResponseSchema['~standard'] },
})

export const getClientsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': ClientResponseSchema['~standard'] },
})

export const putClientsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': ClientPutRequestSchema['~standard'] },
  response: { '~standard': ClientResponseSchema['~standard'] },
})

export const deleteClientsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': ClientResponseSchema['~standard'] },
})

export const patchClientsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': ClientPutRequestSchema['~standard'] },
  response: { '~standard': ClientResponseSchema['~standard'] },
})

export const putClientsIdVerifyHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': ClientResponseSchema['~standard'] },
})

export const putClientsIdUnverifyHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': ClientResponseSchema['~standard'] },
})

export const getClientsHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'page_cursor?': 'string',
      'name?': 'string',
      'firezone_id?': 'string',
      'actor_id?': 'string.uuid',
      'online?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'last_seen_before?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'last_seen_after?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'client_type?': "'headless' | 'gui' | 'apple' | 'android'",
    })['~standard'],
  },
  response: { '~standard': ClientsResponseSchema['~standard'] },
})

export const getSitesSiteIdGatewaysIdHandler = defineHandler({
  param: { '~standard': type({ site_id: 'string', id: 'string' })['~standard'] },
  response: { '~standard': GatewayResponseSchema['~standard'] },
})

export const putSitesSiteIdGatewaysIdHandler = defineHandler({
  param: { '~standard': type({ site_id: 'string', id: 'string' })['~standard'] },
  json: { '~standard': GatewayUpdateRequestSchema['~standard'] },
  response: { '~standard': GatewayResponseSchema['~standard'] },
})

export const deleteSitesSiteIdGatewaysIdHandler = defineHandler({
  param: { '~standard': type({ site_id: 'string', id: 'string' })['~standard'] },
  response: { '~standard': GatewayResponseSchema['~standard'] },
})

export const patchSitesSiteIdGatewaysIdHandler = defineHandler({
  param: { '~standard': type({ site_id: 'string', id: 'string' })['~standard'] },
  json: { '~standard': GatewayUpdateRequestSchema['~standard'] },
  response: { '~standard': GatewayResponseSchema['~standard'] },
})

export const deleteSitesSiteIdGatewayTokensIdHandler = defineHandler({
  param: { '~standard': type({ site_id: 'string', id: 'string' })['~standard'] },
  response: { '~standard': DeletedGatewayTokenResponseSchema['~standard'] },
})

export const getSitesHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'page_cursor?': 'string',
      'name?': 'string',
    })['~standard'],
  },
  response: { '~standard': SiteListResponseSchema['~standard'] },
})

export const postSitesHandler = defineHandler({
  json: { '~standard': SiteCreateRequestSchema['~standard'] },
  response: { '~standard': SiteResponseSchema['~standard'] },
})

export const getSitesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': SiteResponseSchema['~standard'] },
})

export const putSitesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': SiteUpdateRequestSchema['~standard'] },
  response: { '~standard': SiteResponseSchema['~standard'] },
})

export const deleteSitesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': SiteResponseSchema['~standard'] },
})

export const patchSitesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': SiteUpdateRequestSchema['~standard'] },
  response: { '~standard': SiteResponseSchema['~standard'] },
})

export const postSitesSiteIdGatewayTokensHandler = defineHandler({
  param: { '~standard': type({ site_id: 'string' })['~standard'] },
  response: { '~standard': GatewayTokenResponseSchema['~standard'] },
})

export const deleteSitesSiteIdGatewayTokensHandler = defineHandler({
  param: { '~standard': type({ site_id: 'string' })['~standard'] },
  response: { '~standard': DeletedGatewayTokensResponseSchema['~standard'] },
})

export const getSitesSiteIdGatewaysHandler = defineHandler({
  param: { '~standard': type({ site_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'page_cursor?': 'string',
      'name?': 'string',
      'ipv4?': 'string',
      'ipv6?': 'string',
    })['~standard'],
  },
  response: { '~standard': GatewaysResponseSchema['~standard'] },
})

export const postSitesSiteIdGatewaysHandler = defineHandler({
  param: { '~standard': type({ site_id: 'string' })['~standard'] },
  json: { '~standard': GatewayCreateRequestSchema['~standard'] },
  response: { '~standard': GatewayProvisionResponseSchema['~standard'] },
})

export const postSitesSiteIdGatewaysGatewayIdTokenRotateHandler = defineHandler({
  param: { '~standard': type({ site_id: 'string', gateway_id: 'string' })['~standard'] },
  response: { '~standard': GatewayTokenResponseSchema['~standard'] },
})

export const postSitesSiteIdGatewaysGatewayIdTokenHandler = defineHandler({
  param: { '~standard': type({ site_id: 'string', gateway_id: 'string' })['~standard'] },
  response: { '~standard': GatewayTokenResponseSchema['~standard'] },
})

export const getSantaPostureProvidersHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'page_cursor?': 'string',
    })['~standard'],
  },
  response: { '~standard': SantaPostureProviderListResponseSchema['~standard'] },
})

export const getSantaPostureProvidersIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': SantaPostureProviderResponseSchema['~standard'] },
})

export const putSantaPostureProvidersIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': SantaPostureProviderUpdateRequestSchema['~standard'] },
  response: { '~standard': SantaPostureProviderResponseSchema['~standard'] },
})

export const deleteSantaPostureProvidersIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': SantaPostureProviderResponseSchema['~standard'] },
})

export const patchSantaPostureProvidersIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': SantaPostureProviderUpdateRequestSchema['~standard'] },
  response: { '~standard': SantaPostureProviderResponseSchema['~standard'] },
})

export const getGithubAuthProvidersIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': GitHubAuthProviderResponseSchema['~standard'] },
})

export const getGithubAuthProvidersHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'page_cursor?': 'string',
      'name?': 'string',
    })['~standard'],
  },
  response: { '~standard': GitHubAuthProviderListResponseSchema['~standard'] },
})

export const getPostureFieldsHandler = defineHandler({
  query: {
    '~standard': type({
      'provider?':
        "'firezone' | 'intune' | 'iru' | 'defender' | 'santa' | 'sentinelone' | 'sophos'",
    })['~standard'],
  },
  response: { '~standard': PostureFieldListResponseSchema['~standard'] },
})

export const getOidcAuthProvidersHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'page_cursor?': 'string',
      'name?': 'string',
    })['~standard'],
  },
  response: { '~standard': OIDCAuthProviderListResponseSchema['~standard'] },
})

export const getOidcAuthProvidersIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': OIDCAuthProviderResponseSchema['~standard'] },
})

export const getSentinelonePostureProvidersHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'page_cursor?': 'string',
    })['~standard'],
  },
  response: { '~standard': SentinelOnePostureProviderListResponseSchema['~standard'] },
})

export const getSentinelonePostureProvidersIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': SentinelOnePostureProviderResponseSchema['~standard'] },
})

export const putSentinelonePostureProvidersIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': SentinelOnePostureProviderUpdateRequestSchema['~standard'] },
  response: { '~standard': SentinelOnePostureProviderResponseSchema['~standard'] },
})

export const deleteSentinelonePostureProvidersIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': SentinelOnePostureProviderResponseSchema['~standard'] },
})

export const patchSentinelonePostureProvidersIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': SentinelOnePostureProviderUpdateRequestSchema['~standard'] },
  response: { '~standard': SentinelOnePostureProviderResponseSchema['~standard'] },
})

export const getEmailOtpAuthProvidersHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'page_cursor?': 'string',
      'name?': 'string',
    })['~standard'],
  },
  response: { '~standard': EmailOTPAuthProviderListResponseSchema['~standard'] },
})

export const getEmailOtpAuthProvidersIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': EmailOTPAuthProviderResponseSchema['~standard'] },
})

export const getEntraAuthProvidersHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'page_cursor?': 'string',
      'name?': 'string',
    })['~standard'],
  },
  response: { '~standard': EntraAuthProviderListResponseSchema['~standard'] },
})

export const getEntraAuthProvidersIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': EntraAuthProviderResponseSchema['~standard'] },
})

export const getIruPostureProvidersIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': IruPostureProviderResponseSchema['~standard'] },
})

export const putIruPostureProvidersIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': IruPostureProviderUpdateRequestSchema['~standard'] },
  response: { '~standard': IruPostureProviderResponseSchema['~standard'] },
})

export const deleteIruPostureProvidersIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': IruPostureProviderResponseSchema['~standard'] },
})

export const patchIruPostureProvidersIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': IruPostureProviderUpdateRequestSchema['~standard'] },
  response: { '~standard': IruPostureProviderResponseSchema['~standard'] },
})

export const getIruPostureProvidersHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'page_cursor?': 'string',
    })['~standard'],
  },
  response: { '~standard': IruPostureProviderListResponseSchema['~standard'] },
})

export const getGoogleAuthProvidersHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'page_cursor?': 'string',
      'name?': 'string',
    })['~standard'],
  },
  response: { '~standard': GoogleAuthProviderListResponseSchema['~standard'] },
})

export const getGoogleAuthProvidersIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': GoogleAuthProviderResponseSchema['~standard'] },
})

export const getPoliciesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': PolicyResponseSchema['~standard'] },
})

export const putPoliciesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': PolicyUpdateRequestSchema['~standard'] },
  response: { '~standard': PolicyResponseSchema['~standard'] },
})

export const deletePoliciesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': PolicyResponseSchema['~standard'] },
})

export const patchPoliciesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': PolicyUpdateRequestSchema['~standard'] },
  response: { '~standard': PolicyResponseSchema['~standard'] },
})

export const getPoliciesHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'page_cursor?': 'string',
      'group_id?': 'string',
      'resource_id?': 'string',
    })['~standard'],
  },
  response: { '~standard': PolicyListResponseSchema['~standard'] },
})

export const postPoliciesHandler = defineHandler({
  json: { '~standard': PolicyCreateRequestSchema['~standard'] },
  response: { '~standard': PolicyResponseSchema['~standard'] },
})

export const getIntunePostureProvidersIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': IntunePostureProviderResponseSchema['~standard'] },
})

export const putIntunePostureProvidersIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': IntunePostureProviderUpdateRequestSchema['~standard'] },
  response: { '~standard': IntunePostureProviderResponseSchema['~standard'] },
})

export const deleteIntunePostureProvidersIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': IntunePostureProviderResponseSchema['~standard'] },
})

export const patchIntunePostureProvidersIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': IntunePostureProviderUpdateRequestSchema['~standard'] },
  response: { '~standard': IntunePostureProviderResponseSchema['~standard'] },
})

export const getIntunePostureProvidersHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'page_cursor?': 'string',
    })['~standard'],
  },
  response: { '~standard': IntunePostureProviderListResponseSchema['~standard'] },
})

export const getX509AuthProviderHandler = defineHandler({
  response: { '~standard': X509AuthProviderResponseSchema['~standard'] },
})

export const getResourcesHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'page_cursor?': 'string',
      'name?': 'string',
      'type?': 'string',
      'site_id?': 'string',
      'address?': 'string',
      'ip_stack?': 'string',
    })['~standard'],
  },
  response: { '~standard': ResourceListResponseSchema['~standard'] },
})

export const postResourcesHandler = defineHandler({
  json: { '~standard': ResourceCreateRequestSchema['~standard'] },
  response: { '~standard': ResourceResponseSchema['~standard'] },
})

export const getResourcesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': ResourceResponseSchema['~standard'] },
})

export const putResourcesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': ResourceUpdateRequestSchema['~standard'] },
  response: { '~standard': ResourceResponseSchema['~standard'] },
})

export const deleteResourcesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': ResourceResponseSchema['~standard'] },
})

export const patchResourcesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': ResourceUpdateRequestSchema['~standard'] },
  response: { '~standard': ResourceResponseSchema['~standard'] },
})

export const getResourcesResourceIdPoolMembersHandler = defineHandler({
  param: { '~standard': type({ resource_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'page_cursor?': 'string',
    })['~standard'],
  },
  response: { '~standard': PoolMemberListResponseSchema['~standard'] },
})

export const putResourcesResourceIdPoolMembersHandler = defineHandler({
  param: { '~standard': type({ resource_id: 'string' })['~standard'] },
  json: { '~standard': PoolMemberPutRequestSchema['~standard'] },
  response: { '~standard': PoolMemberResponseSchema['~standard'] },
})

export const patchResourcesResourceIdPoolMembersHandler = defineHandler({
  param: { '~standard': type({ resource_id: 'string' })['~standard'] },
  json: { '~standard': PoolMemberPatchRequestSchema['~standard'] },
  response: { '~standard': PoolMemberResponseSchema['~standard'] },
})

export const getSentineloneDevicesHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'page_cursor?': 'string',
    })['~standard'],
  },
  response: { '~standard': SentinelOneDeviceListResponseSchema['~standard'] },
})

export const getSentineloneDevicesSentineloneAgentHandler = defineHandler({
  param: { '~standard': type({ sentinelone_agent: 'string' })['~standard'] },
  response: { '~standard': SentinelOneDeviceResponseSchema['~standard'] },
})

export const getOktaAuthProvidersHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'page_cursor?': 'string',
      'name?': 'string',
    })['~standard'],
  },
  response: { '~standard': OktaAuthProviderListResponseSchema['~standard'] },
})

export const getOktaAuthProvidersIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': OktaAuthProviderResponseSchema['~standard'] },
})

export const getIntuneDevicesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': IntuneDeviceResponseSchema['~standard'] },
})

export const getIntuneDevicesHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'page_cursor?': 'string',
    })['~standard'],
  },
  response: { '~standard': IntuneDeviceListResponseSchema['~standard'] },
})

export const getSophosPostureProvidersHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'page_cursor?': 'string',
    })['~standard'],
  },
  response: { '~standard': SophosPostureProviderListResponseSchema['~standard'] },
})

export const getSophosPostureProvidersIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': SophosPostureProviderResponseSchema['~standard'] },
})

export const putSophosPostureProvidersIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': SophosPostureProviderUpdateRequestSchema['~standard'] },
  response: { '~standard': SophosPostureProviderResponseSchema['~standard'] },
})

export const deleteSophosPostureProvidersIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': SophosPostureProviderResponseSchema['~standard'] },
})

export const patchSophosPostureProvidersIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': SophosPostureProviderUpdateRequestSchema['~standard'] },
  response: { '~standard': SophosPostureProviderResponseSchema['~standard'] },
})

export const getDefenderPostureProvidersIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': DefenderPostureProviderResponseSchema['~standard'] },
})

export const putDefenderPostureProvidersIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': DefenderPostureProviderUpdateRequestSchema['~standard'] },
  response: { '~standard': DefenderPostureProviderResponseSchema['~standard'] },
})

export const deleteDefenderPostureProvidersIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': DefenderPostureProviderResponseSchema['~standard'] },
})

export const patchDefenderPostureProvidersIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': DefenderPostureProviderUpdateRequestSchema['~standard'] },
  response: { '~standard': DefenderPostureProviderResponseSchema['~standard'] },
})

export const getDefenderPostureProvidersHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'page_cursor?': 'string',
    })['~standard'],
  },
  response: { '~standard': DefenderPostureProviderListResponseSchema['~standard'] },
})

export const getGoogleDirectoriesHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'page_cursor?': 'string',
      'name?': 'string',
    })['~standard'],
  },
  response: { '~standard': GoogleDirectoryListResponseSchema['~standard'] },
})

export const getGoogleDirectoriesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': GoogleDirectoryResponseSchema['~standard'] },
})

export const getSantaDevicesHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'page_cursor?': 'string',
    })['~standard'],
  },
  response: { '~standard': SantaDeviceListResponseSchema['~standard'] },
})

export const getSantaDevicesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': SantaDeviceResponseSchema['~standard'] },
})

export const getEntraDirectoriesHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'page_cursor?': 'string',
      'name?': 'string',
    })['~standard'],
  },
  response: { '~standard': EntraDirectoryListResponseSchema['~standard'] },
})

export const getEntraDirectoriesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': EntraDirectoryResponseSchema['~standard'] },
})

export const getAccountHandler = defineHandler({
  response: { '~standard': AccountResponseSchema['~standard'] },
})

export const getSophosDevicesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': SophosDeviceResponseSchema['~standard'] },
})

export const getSophosDevicesHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'page_cursor?': 'string',
    })['~standard'],
  },
  response: { '~standard': SophosDeviceListResponseSchema['~standard'] },
})

export const getIruDevicesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': IruDeviceResponseSchema['~standard'] },
})

export const getIruDevicesHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'page_cursor?': 'string',
    })['~standard'],
  },
  response: { '~standard': IruDeviceListResponseSchema['~standard'] },
})

export const getOktaDirectoriesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': OktaDirectoryResponseSchema['~standard'] },
})

export const getOktaDirectoriesHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'page_cursor?': 'string',
      'name?': 'string',
    })['~standard'],
  },
  response: { '~standard': OktaDirectoryListResponseSchema['~standard'] },
})

export const getLogsLogIdHandler = defineHandler({
  param: { '~standard': type({ log_id: 'string' })['~standard'] },
  response: { '~standard': LogResponseSchema['~standard'] },
})

export const getLogsHandler = defineHandler({
  query: {
    '~standard': type({
      type: 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'page_cursor?': 'string',
      'begin?': 'string',
      'end?': 'string',
      'actor_id?': 'string',
      'actor_email?': 'string',
    })['~standard'],
  },
  response: { '~standard': LogsResponseSchema['~standard'] },
})

export const getDefenderDevicesHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'page_cursor?': 'string',
    })['~standard'],
  },
  response: { '~standard': DefenderDeviceListResponseSchema['~standard'] },
})

export const getDefenderDevicesDefenderDeviceHandler = defineHandler({
  param: { '~standard': type({ defender_device: 'string' })['~standard'] },
  response: { '~standard': DefenderDeviceResponseSchema['~standard'] },
})
