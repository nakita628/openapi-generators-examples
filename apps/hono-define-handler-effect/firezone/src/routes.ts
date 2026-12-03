import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const EntraDirectorySchema = Schema.Struct({
  account_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Account ID',
    jsonSchemaExamples: ['5e6f7d8c-9b0a-1c2d-3e4f-5a6b7c8d9e0f'],
  }),
  disabled_reason: Schema.NullOr(Schema.String).annotate({ description: 'Reason for disabling' }),
  email_field: Schema.Literals(['mail', 'userPrincipalName']).annotate({
    description: 'Graph API user field to use as email',
    jsonSchemaExamples: ['userPrincipalName'],
  }),
  error_message: Schema.NullOr(Schema.String).annotate({ description: 'Last error message' }),
  errored_at: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ).annotate({ description: 'Last error timestamp' }),
  id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Directory ID',
    jsonSchemaExamples: ['42a7f82f-831a-4a9d-8f17-c66c2bb6e205'],
  }),
  inserted_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Creation timestamp', jsonSchemaExamples: ['2025-01-01T00:00:00Z'] }),
  is_disabled: Schema.Boolean.annotate({
    description: 'Whether directory is disabled',
    jsonSchemaExamples: [false],
  }),
  name: Schema.String.annotate({ description: 'Directory name', jsonSchemaExamples: ['Entra'] }),
  sync_all_groups: Schema.Boolean.annotate({
    description: 'Sync all groups',
    jsonSchemaExamples: [false],
  }),
  synced_at: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ).annotate({ description: 'Last sync timestamp', jsonSchemaExamples: ['2025-01-15T10:30:00Z'] }),
  tenant_id: Schema.String.annotate({
    description: 'Microsoft Entra tenant ID',
    jsonSchemaExamples: ['12345678-1234-1234-1234-123456789012'],
  }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Update timestamp', jsonSchemaExamples: ['2025-01-15T10:30:00Z'] }),
}).annotate({ description: 'Entra Directory' })

export type EntraDirectory = Schema.Schema.Type<typeof EntraDirectorySchema>

export const EntraDirectoryResponseSchema = Schema.Struct({
  data: Schema.optionalKey(EntraDirectorySchema),
}).annotate({ description: 'Response schema for single Entra Directory' })

export type EntraDirectoryResponse = Schema.Schema.Type<typeof EntraDirectoryResponseSchema>

export const IruDeviceSchema = Schema.Struct({
  host_name: Schema.NullOr(Schema.String),
  gatekeeper_trusted_developers: Schema.NullOr(Schema.Boolean),
  secure_boot_level: Schema.NullOr(Schema.String),
  os_name: Schema.NullOr(Schema.String),
  filevault_key_rotation_scheduled_at: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  firewall_enabled: Schema.NullOr(Schema.Boolean),
  model_name: Schema.NullOr(Schema.String),
  firewall_logging_option: Schema.NullOr(Schema.String),
  shared_ipad: Schema.NullOr(Schema.Boolean),
  local_hostname: Schema.NullOr(Schema.String),
  activation_lock_allowed_while_supervised: Schema.NullOr(Schema.Boolean),
  updated_at: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  device_activation_lock_enabled: Schema.NullOr(Schema.Boolean),
  gatekeeper_version: Schema.NullOr(Schema.String),
  bootstrap_token_escrowed: Schema.NullOr(Schema.Boolean),
  iru_id: Schema.String,
  synced_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  asset_tag: Schema.NullOr(Schema.String),
  blueprint_name: Schema.NullOr(Schema.String),
  inserted_at: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  data_roaming: Schema.NullOr(Schema.Boolean),
  is_removed: Schema.NullOr(Schema.Boolean),
  ssv_enabled: Schema.NullOr(Schema.Boolean),
  filevault_key_type: Schema.NullOr(Schema.String),
  device_capacity_gb: Schema.NullOr(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
  tags: Schema.NullOr(Schema.Array(Schema.String)),
  filevault_key_escrowed: Schema.NullOr(Schema.Boolean),
  apple_silicon: Schema.NullOr(Schema.Boolean),
  serial_number: Schema.NullOr(Schema.String),
  cellular_technology: Schema.NullOr(Schema.String),
  blueprint_id: Schema.NullOr(Schema.String),
  user_manages_kext: Schema.NullOr(Schema.Boolean),
  hotspot: Schema.NullOr(Schema.Boolean),
  account_id: Schema.String.check(Schema.isUUID()),
  mdm_enabled: Schema.NullOr(Schema.Boolean),
  user_email: Schema.NullOr(Schema.String),
  gatekeeper_opaque_version: Schema.NullOr(Schema.String),
  external_boot_level: Schema.NullOr(Schema.String),
  firewall_collected_at: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  software_update_requires_bootstrap_token: Schema.NullOr(Schema.Boolean),
  xprotect_version: Schema.NullOr(Schema.String),
  agent_installed: Schema.NullOr(Schema.Boolean),
  mdm_manages_kext: Schema.NullOr(Schema.Boolean),
  display_os_version: Schema.NullOr(Schema.String),
  filevault_regeneration_needed: Schema.NullOr(Schema.Boolean),
  is_missing: Schema.NullOr(Schema.Boolean),
  last_enrolled_at: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  gatekeeper_enabled: Schema.NullOr(Schema.Boolean),
  firewall_version: Schema.NullOr(Schema.String),
  first_enrolled_at: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  firewall_logging: Schema.NullOr(Schema.Boolean),
  model_identifier: Schema.NullOr(Schema.String),
  os_build: Schema.NullOr(Schema.String),
  user_activation_lock_enabled: Schema.NullOr(Schema.Boolean),
  activation_lock_collected_at: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  lost_mode_status: Schema.NullOr(Schema.String),
  startup_settings_collected_at: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  platform: Schema.NullOr(Schema.String),
  filevault_enabled: Schema.NullOr(Schema.Boolean),
  user_is_archived: Schema.NullOr(Schema.Boolean),
  activation_lock_supported: Schema.NullOr(Schema.Boolean),
  supplemental_build_version: Schema.NullOr(Schema.String),
  sip_enabled: Schema.NullOr(Schema.Boolean),
  firewall_allow_signed_applications: Schema.NullOr(Schema.Boolean),
  model: Schema.NullOr(Schema.String),
  supplemental_os_version_extra: Schema.NullOr(Schema.String),
  user_id: Schema.NullOr(Schema.String),
  bootstrap_token_auth: Schema.NullOr(Schema.Boolean),
  firewall_block_all_incoming: Schema.NullOr(Schema.Boolean),
  last_check_in_at: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  firewall_stealth_mode: Schema.NullOr(Schema.Boolean),
  kext_requires_bootstrap_token: Schema.NullOr(Schema.Boolean),
  agent_version: Schema.NullOr(Schema.String),
  activation_lock_bypass_code_failed: Schema.NullOr(Schema.Boolean),
  inventory_collected_at: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  any_signed_os: Schema.NullOr(Schema.Boolean),
  filevault_collected_at: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  gatekeeper_collected_at: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  firewall_unloading: Schema.NullOr(Schema.Boolean),
  os_version: Schema.NullOr(Schema.String),
  malware_removal_tool_version: Schema.NullOr(Schema.String),
  device_family: Schema.NullOr(Schema.String),
  user_name: Schema.NullOr(Schema.String),
  device_name: Schema.NullOr(Schema.String),
  posture_provider_id: Schema.String.check(Schema.isUUID()),
}).annotate({ description: 'Device synced from Iru (formerly Kandji)' })

export type IruDevice = Schema.Schema.Type<typeof IruDeviceSchema>

export const PaginationMetadataSchema = Schema.Struct({
  count: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Total number of matching records',
    jsonSchemaExamples: [1],
  }),
  limit: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Page size',
    jsonSchemaExamples: [10],
  }),
  next_page: Schema.NullOr(Schema.String).annotate({
    description: 'Cursor to fetch the next page',
  }),
  prev_page: Schema.NullOr(Schema.String).annotate({
    description: 'Cursor to fetch the previous page',
  }),
}).annotate({ description: 'Pagination metadata for paginated responses.' })

export type PaginationMetadata = Schema.Schema.Type<typeof PaginationMetadataSchema>

export const IruDeviceListResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(IruDeviceSchema)),
  metadata: Schema.optionalKey(PaginationMetadataSchema),
})

export type IruDeviceListResponse = Schema.Schema.Type<typeof IruDeviceListResponseSchema>

export const ActorSchema = Schema.Struct({
  allow_email_otp_sign_in: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({ description: 'Allow Email OTP Sign In', jsonSchemaExamples: [false] }),
  created_by_directory_id: Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
    description: 'Directory ID that created this actor',
  }),
  disabled_by_directory_id: Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
    description:
      'Directory ID that disabled this actor because its user is inactive at the identity provider. The directory re-enables the actor when the user is active again. Null when the actor is enabled or was disabled by an admin.',
    readOnly: true,
  }),
  email: Schema.NullOr(Schema.String).annotate({
    description: 'Actor Email',
    jsonSchemaExamples: ['john.doe@example.com'],
  }),
  id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Actor ID',
    jsonSchemaExamples: ['42a7f82f-831a-4a9d-8f17-c66c2bb6e205'],
  }),
  inserted_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'When the actor was created',
    jsonSchemaExamples: ['2024-01-01T00:00:00Z'],
  }),
  is_disabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Whether the actor is disabled',
    jsonSchemaExamples: [false],
  }),
  last_seen_at: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ).annotate({
    description:
      'Latest time the Actor was active: a Client of theirs connected, they signed in to the admin portal, or one of their API or OAuth tokens was used. Null when none of these was recorded, and always null in a delete response.',
    jsonSchemaExamples: ['2024-01-15T10:30:00Z'],
  }),
  name: Schema.String.annotate({ description: 'Actor Name', jsonSchemaExamples: ['John Doe'] }),
  type: Schema.Literals([
    'account_admin_user',
    'account_user',
    'api_client',
    'service_account',
  ]).annotate({ description: 'Actor Type', jsonSchemaExamples: ['account_admin_user'] }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'When the actor was last updated',
    jsonSchemaExamples: ['2024-01-15T10:30:00Z'],
  }),
}).annotate({ description: 'Actor' })

export type Actor = Schema.Schema.Type<typeof ActorSchema>

export const ActorResponseSchema = Schema.Struct({
  data: Schema.optionalKey(ActorSchema),
}).annotate({ description: 'Response schema for single Actor' })

export type ActorResponse = Schema.Schema.Type<typeof ActorResponseSchema>

export const GoogleAuthProviderSchema = Schema.Struct({
  account_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Account ID',
    jsonSchemaExamples: ['5e6f7d8c-9b0a-1c2d-3e4f-5a6b7c8d9e0f'],
  }),
  client_session_lifetime_secs: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
    description: 'Client session lifetime in seconds. Null when the account default applies.',
    jsonSchemaExamples: [604800],
  }),
  context: Schema.Literals(['clients_and_portal', 'clients_only', 'portal_only']).annotate({
    description: 'Context',
    jsonSchemaExamples: ['clients_and_portal'],
  }),
  id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Provider ID',
    jsonSchemaExamples: ['42a7f82f-831a-4a9d-8f17-c66c2bb6e205'],
  }),
  inserted_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Creation timestamp', jsonSchemaExamples: ['2025-01-01T00:00:00Z'] }),
  is_default: Schema.Boolean.annotate({
    description: 'Whether provider is default',
    jsonSchemaExamples: [true],
  }),
  is_disabled: Schema.Boolean.annotate({
    description: 'Whether provider is disabled',
    jsonSchemaExamples: [false],
  }),
  issuer: Schema.String.annotate({
    description: 'Issuer',
    jsonSchemaExamples: ['https://accounts.google.com'],
  }),
  name: Schema.String.annotate({ description: 'Provider name', jsonSchemaExamples: ['Google'] }),
  portal_session_lifetime_secs: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
    description: 'Portal session lifetime in seconds. Null when the account default applies.',
    jsonSchemaExamples: [28800],
  }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Update timestamp', jsonSchemaExamples: ['2025-01-15T10:30:00Z'] }),
  workspace_domains: Schema.Array(Schema.String)
    .check(Schema.isUnique())
    .annotate({
      description:
        'Verified Google Workspace domains allowed to sign in. Empty for personal-only providers and existing unrestricted providers.',
      readOnly: true,
    }),
}).annotate({ description: 'Google Auth Provider' })

export type GoogleAuthProvider = Schema.Schema.Type<typeof GoogleAuthProviderSchema>

export const GoogleAuthProviderListResponseSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Array(GoogleAuthProviderSchema).annotate({
      description: 'Google Auth Provider details',
    }),
  ),
  metadata: Schema.optionalKey(PaginationMetadataSchema),
}).annotate({ description: 'Response schema for multiple Google Auth Providers' })

export type GoogleAuthProviderListResponse = Schema.Schema.Type<
  typeof GoogleAuthProviderListResponseSchema
>

export const GroupSchema = Schema.Struct({
  directory_id: Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
    description: 'Directory ID this group belongs to',
  }),
  email: Schema.NullOr(Schema.String).annotate({
    description: 'Group email address for synced groups',
  }),
  entity_type: Schema.Literals(['group', 'org_unit']).annotate({
    description: 'Entity type',
    jsonSchemaExamples: ['group'],
  }),
  id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Group ID',
    jsonSchemaExamples: ['42a7f82f-831a-4a9d-8f17-c66c2bb6e205'],
  }),
  idp_id: Schema.NullOr(Schema.String).annotate({
    description: 'Identity provider ID for synced groups',
  }),
  inserted_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Creation timestamp', jsonSchemaExamples: ['2024-01-15T10:30:00Z'] }),
  name: Schema.String.annotate({ description: 'Group Name', jsonSchemaExamples: ['Engineering'] }),
  synced_at: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ).annotate({ description: 'Last sync timestamp for synced groups' }),
  type: Schema.Literals(['managed', 'static']).annotate({
    description:
      '`managed` for the built-in Everyone Group, which includes every user and admin Actor implicitly, has no explicit memberships, and cannot be updated or deleted. `static` for every other Group.',
    jsonSchemaExamples: ['static'],
    readOnly: true,
  }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Last update timestamp',
    jsonSchemaExamples: ['2024-01-15T10:30:00Z'],
  }),
}).annotate({ description: 'Group' })

export type Group = Schema.Schema.Type<typeof GroupSchema>

export const GroupResponseSchema = Schema.Struct({
  data: Schema.optionalKey(GroupSchema),
}).annotate({ description: 'Response schema for single Group' })

export type GroupResponse = Schema.Schema.Type<typeof GroupResponseSchema>

export const GoogleDirectorySchema = Schema.Struct({
  account_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Account ID',
    jsonSchemaExamples: ['5e6f7d8c-9b0a-1c2d-3e4f-5a6b7c8d9e0f'],
  }),
  disabled_reason: Schema.NullOr(Schema.String).annotate({ description: 'Reason for disabling' }),
  domain: Schema.String.annotate({
    description: 'Google Workspace domain',
    jsonSchemaExamples: ['example.com'],
  }),
  error_message: Schema.NullOr(Schema.String).annotate({ description: 'Last error message' }),
  errored_at: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ).annotate({ description: 'Last error timestamp' }),
  group_sync_mode: Schema.Literals(['all', 'filtered', 'disabled']).annotate({
    description: 'Group sync mode',
    jsonSchemaExamples: ['all'],
  }),
  id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Directory ID',
    jsonSchemaExamples: ['42a7f82f-831a-4a9d-8f17-c66c2bb6e205'],
  }),
  impersonation_email: Schema.String.annotate({
    description: 'Impersonation email',
    jsonSchemaExamples: ['admin@example.com'],
  }),
  inserted_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Creation timestamp', jsonSchemaExamples: ['2025-01-01T00:00:00Z'] }),
  is_disabled: Schema.Boolean.annotate({
    description: 'Whether directory is disabled',
    jsonSchemaExamples: [false],
  }),
  name: Schema.String.annotate({ description: 'Directory name', jsonSchemaExamples: ['Google'] }),
  orgunit_sync_enabled: Schema.Boolean.annotate({
    description: 'Whether org unit sync is enabled',
    jsonSchemaExamples: [true],
  }),
  synced_at: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ).annotate({ description: 'Last sync timestamp', jsonSchemaExamples: ['2025-01-15T10:30:00Z'] }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Update timestamp', jsonSchemaExamples: ['2025-01-15T10:30:00Z'] }),
}).annotate({ description: 'Google Directory' })

export type GoogleDirectory = Schema.Schema.Type<typeof GoogleDirectorySchema>

export const GoogleDirectoryResponseSchema = Schema.Struct({
  data: Schema.optionalKey(GoogleDirectorySchema),
}).annotate({ description: 'Response schema for single Google Directory' })

export type GoogleDirectoryResponse = Schema.Schema.Type<typeof GoogleDirectoryResponseSchema>

export const MembershipPutRequestSchema = Schema.Struct({
  memberships: Schema.Array(
    Schema.Struct({
      actor_id: Schema.optionalKey(
        Schema.String.check(Schema.isUUID()).annotate({ description: 'Actor ID' }),
      ),
    }),
  ).annotate({
    jsonSchemaExamples: [
      [
        { actor_id: '4ddfa557-7dfc-484f-894c-2024ec3fe9f7' },
        { actor_id: '89d22f71-939d-442d-b148-897b730adfb4' },
      ],
    ],
  }),
}).annotate({ description: 'PUT body for updating Memberships' })

export type MembershipPutRequest = Schema.Schema.Type<typeof MembershipPutRequestSchema>

export const Ipv6NoValueDeviceComparisonSchema = Schema.StructWithRest(
  Schema.Struct({
    field: Schema.Literal('firezone.ipv6').annotate({
      description: 'ipv6 field; see PolicyPostureNode for platform applicability',
    }),
    op: Schema.Literals(['exists', 'does_not_exist']),
    value: Schema.optionalKey(
      Schema.NullOr(Schema.Null).annotate({
        description: 'Omit value or use null for this operator',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['field', 'op', 'value'].includes(key)),
  ),
)

export type Ipv6NoValueDeviceComparison = Schema.Schema.Type<
  typeof Ipv6NoValueDeviceComparisonSchema
>

export const IruPostureProviderSchema = Schema.Struct({
  account_id: Schema.String.check(Schema.isUUID()),
  disabled_reason: Schema.NullOr(Schema.String),
  error_message: Schema.NullOr(Schema.String),
  errored_at: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  id: Schema.String.check(Schema.isUUID()),
  inserted_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  is_disabled: Schema.Boolean,
  is_verified: Schema.Boolean,
  name: Schema.String,
  region: Schema.Literals(['us', 'eu']),
  subdomain: Schema.String,
  synced_at: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  type: Schema.Literal('iru'),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
}).annotate({ description: 'Iru (formerly Kandji) posture provider' })

export type IruPostureProvider = Schema.Schema.Type<typeof IruPostureProviderSchema>

export const Ipv4NoValueDeviceComparisonSchema = Schema.StructWithRest(
  Schema.Struct({
    field: Schema.Literal('firezone.ipv4').annotate({
      description: 'ipv4 field; see PolicyPostureNode for platform applicability',
    }),
    op: Schema.Literals(['exists', 'does_not_exist']),
    value: Schema.optionalKey(
      Schema.NullOr(Schema.Null).annotate({
        description: 'Omit value or use null for this operator',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['field', 'op', 'value'].includes(key)),
  ),
)

export type Ipv4NoValueDeviceComparison = Schema.Schema.Type<
  typeof Ipv4NoValueDeviceComparisonSchema
>

export const IpListProviderComparisonSchema = Schema.StructWithRest(
  Schema.Struct({
    field: Schema.Literals([
      'defender.last_external_ip_address',
      'defender.last_ip_address',
      'santa.last_preflight_ip',
      'sentinelone.external_ip',
      'sentinelone.last_ip_to_management',
    ]).annotate({ description: 'ip field; see PolicyPostureNode for platform applicability' }),
    op: Schema.Literals(['is_in_cidr', 'is_not_in_cidr']),
    rows: Schema.Literals(['any', 'all'])
      .pipe(Schema.withDecodingDefault(Effect.succeed('any')))
      .annotate({
        description: 'Match any or every provider row; applies to this leaf independently',
      }),
    value: Schema.Array(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 1024, {
          expected: 'a string of at most 1024 characters',
        }),
      ),
    ).check(Schema.isMinLength(1), Schema.isMaxLength(100)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['field', 'op', 'rows', 'value'].includes(key)),
  ),
)

export type IpListProviderComparison = Schema.Schema.Type<typeof IpListProviderComparisonSchema>

export const SentinelOneDeviceSchema = Schema.Struct({
  last_logged_in_user_name: Schema.NullOr(Schema.String),
  sentinelone_id: Schema.NullOr(Schema.String),
  user_actions_needed: Schema.NullOr(Schema.Array(Schema.String)),
  operational_state: Schema.NullOr(Schema.String),
  os_name: Schema.NullOr(Schema.String),
  os_arch: Schema.NullOr(Schema.String),
  remote_profiling_state: Schema.NullOr(Schema.String),
  has_containerized_workload: Schema.NullOr(Schema.Boolean),
  firewall_enabled: Schema.NullOr(Schema.Boolean),
  proxy_console: Schema.NullOr(Schema.Boolean),
  model_name: Schema.NullOr(Schema.String),
  infected: Schema.NullOr(Schema.Boolean),
  proxy_deep_visibility: Schema.NullOr(Schema.Boolean),
  console_migration_status: Schema.NullOr(Schema.String),
  is_hyper_automate: Schema.NullOr(Schema.Boolean),
  network_quarantine_enabled: Schema.NullOr(Schema.Boolean),
  scan_finished_at: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  is_active: Schema.NullOr(Schema.Boolean),
  external_id: Schema.NullOr(Schema.String),
  last_successful_scan_at: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  updated_at: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  os_username: Schema.NullOr(Schema.String),
  active_protection: Schema.NullOr(Schema.Array(Schema.String)),
  threat_reboot_required: Schema.NullOr(Schema.Boolean),
  synced_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  inserted_at: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  location_enabled: Schema.NullOr(Schema.Boolean),
  group_id: Schema.NullOr(Schema.String),
  site_id: Schema.NullOr(Schema.String),
  storage_name: Schema.NullOr(Schema.String),
  machine_sid: Schema.NullOr(Schema.String),
  remote_profiling_state_expires_at: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  group_name: Schema.NullOr(Schema.String),
  allow_remote_shell: Schema.NullOr(Schema.Boolean),
  tags: Schema.NullOr(Schema.Array(Schema.Struct({}))),
  protected_pods_count: Schema.NullOr(Schema.Number.check(Schema.isInt())),
  os_type: Schema.NullOr(Schema.String),
  proxy_pac_file_usage: Schema.NullOr(Schema.Boolean),
  serial_number: Schema.NullOr(Schema.String),
  ad_computer_member_of: Schema.NullOr(Schema.Array(Schema.String)),
  locations: Schema.NullOr(Schema.Array(Schema.Struct({}))),
  installer_type: Schema.NullOr(Schema.String),
  last_active_at: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  is_ad_connector: Schema.NullOr(Schema.Boolean),
  ad_user_principal_name: Schema.NullOr(Schema.String),
  core_count: Schema.NullOr(Schema.Number.check(Schema.isInt())),
  detection_state: Schema.NullOr(Schema.String),
  active_threats: Schema.NullOr(Schema.Number.check(Schema.isInt())),
  is_decommissioned: Schema.NullOr(Schema.Boolean),
  account_id: Schema.String.check(Schema.isUUID()),
  cpu_count: Schema.NullOr(Schema.Number.check(Schema.isInt())),
  group_ip: Schema.NullOr(Schema.String),
  protected_tasks_count: Schema.NullOr(Schema.Number.check(Schema.isInt())),
  storage_type: Schema.NullOr(Schema.String),
  account_name: Schema.NullOr(Schema.String),
  ranger_status: Schema.NullOr(Schema.String),
  scan_status: Schema.NullOr(Schema.String),
  total_memory: Schema.NullOr(Schema.Number.check(Schema.isInt())),
  encrypted_applications: Schema.NullOr(Schema.Boolean),
  ad_last_user_distinguished_name: Schema.NullOr(Schema.String),
  missing_permissions: Schema.NullOr(Schema.Array(Schema.String)),
  is_uninstalled: Schema.NullOr(Schema.Boolean),
  computer_name: Schema.NullOr(Schema.String),
  scan_aborted_at: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  in_remote_shell_session: Schema.NullOr(Schema.Boolean),
  first_full_mode_at: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  ad_last_user_member_of: Schema.NullOr(Schema.Array(Schema.String)),
  ad_mail: Schema.NullOr(Schema.String),
  external_ip: Schema.NullOr(Schema.String),
  is_pending_uninstall: Schema.NullOr(Schema.Boolean),
  sentinelone_account_id: Schema.NullOr(Schema.String),
  last_ip_to_management: Schema.NullOr(Schema.String),
  proxy_method: Schema.NullOr(Schema.String),
  network_status: Schema.NullOr(Schema.String),
  os_revision: Schema.NullOr(Schema.String),
  agent_version: Schema.NullOr(Schema.String),
  registered_at: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  is_up_to_date: Schema.NullOr(Schema.Boolean),
  site_name: Schema.NullOr(Schema.String),
  apps_vulnerability_status: Schema.NullOr(Schema.String),
  domain: Schema.NullOr(Schema.String),
  ad_computer_distinguished_name: Schema.NullOr(Schema.String),
  os_start_time: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  mitigation_mode_suspicious: Schema.NullOr(Schema.String),
  machine_type: Schema.NullOr(Schema.String),
  uuid: Schema.String,
  ranger_version: Schema.NullOr(Schema.String),
  mitigation_mode: Schema.NullOr(Schema.String),
  operational_state_expires_at: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  network_interfaces: Schema.NullOr(Schema.Array(Schema.Struct({}))),
  full_disk_scan_updated_at: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  cloud_providers: Schema.NullOr(Schema.Unknown),
  posture_provider_id: Schema.String.check(Schema.isUUID()),
  scan_started_at: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  protected_containers_count: Schema.NullOr(Schema.Number.check(Schema.isInt())),
  cpu_id: Schema.NullOr(Schema.String),
  location_type: Schema.NullOr(Schema.String),
}).annotate({ description: 'Endpoint agent synced from SentinelOne' })

export type SentinelOneDevice = Schema.Schema.Type<typeof SentinelOneDeviceSchema>

export const SentinelOneDeviceResponseSchema = Schema.Struct({
  data: Schema.optionalKey(SentinelOneDeviceSchema),
})

export type SentinelOneDeviceResponse = Schema.Schema.Type<typeof SentinelOneDeviceResponseSchema>

export const BooleanNoValueProviderComparisonSchema = Schema.StructWithRest(
  Schema.Struct({
    field: Schema.Literals([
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
    ]).annotate({ description: 'boolean field; see PolicyPostureNode for platform applicability' }),
    op: Schema.Literals(['exists', 'does_not_exist']),
    rows: Schema.Literals(['any', 'all'])
      .pipe(Schema.withDecodingDefault(Effect.succeed('any')))
      .annotate({
        description: 'Match any or every provider row; applies to this leaf independently',
      }),
    value: Schema.optionalKey(
      Schema.NullOr(Schema.Null).annotate({
        description: 'Omit value or use null for this operator',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['field', 'op', 'rows', 'value'].includes(key)),
  ),
)

export type BooleanNoValueProviderComparison = Schema.Schema.Type<
  typeof BooleanNoValueProviderComparisonSchema
>

export const DeviceMembershipAllDevicesSchema = Schema.StructWithRest(
  Schema.Struct({
    device: Schema.StructWithRest(
      Schema.Struct({
        field: Schema.Literal('account_id'),
        op: Schema.Literal('eq'),
        value: Schema.StructWithRest(Schema.Struct({ subject: Schema.Literal('account_id') }), [
          Schema.Record(Schema.String, Schema.Unknown),
        ]).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['subject'].includes(key)),
          ),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['field', 'op', 'value'].includes(key)),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['device'].includes(key))))
  .annotate({
    description: 'Every Client in the Account',
    jsonSchemaExamples: [
      { device: { field: 'account_id', op: 'eq', value: { subject: 'account_id' } } },
    ],
  })

export type DeviceMembershipAllDevices = Schema.Schema.Type<typeof DeviceMembershipAllDevicesSchema>

export const IntuneDeviceSchema = Schema.Struct({
  device_registration_state: Schema.NullOr(Schema.String),
  attestation_operating_system_rev_list_info: Schema.NullOr(Schema.String),
  entra_registered: Schema.NullOr(Schema.Boolean),
  attestation_boot_app_security_version: Schema.NullOr(Schema.String),
  operating_system: Schema.NullOr(Schema.String),
  is_supervised: Schema.NullOr(Schema.Boolean),
  notes: Schema.NullOr(Schema.String),
  free_storage_space_bytes: Schema.NullOr(Schema.Number.check(Schema.isInt())),
  attestation_issued_at: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  config_manager_compliance_policy: Schema.NullOr(Schema.Boolean),
  user_display_name: Schema.NullOr(Schema.String),
  config_manager_device_configuration: Schema.NullOr(Schema.Boolean),
  config_manager_inventory: Schema.NullOr(Schema.Boolean),
  updated_at: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  enrolled_at: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  total_storage_space_bytes: Schema.NullOr(Schema.Number.check(Schema.isInt())),
  attestation_operating_system_kernel_debugging: Schema.NullOr(Schema.Boolean),
  attestation_data_execution_policy_enabled: Schema.NullOr(Schema.Boolean),
  ethernet_mac_address: Schema.NullOr(Schema.String),
  synced_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  inserted_at: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  attestation_health_status_mismatch_info: Schema.NullOr(Schema.String),
  intune_id: Schema.String,
  management_certificate_expires_at: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  compliance_state: Schema.NullOr(Schema.String),
  require_user_enrollment_approval: Schema.NullOr(Schema.Boolean),
  attestation_code_integrity_check_version: Schema.NullOr(Schema.String),
  attestation_pcr0: Schema.NullOr(Schema.String),
  attestation_boot_revision_list_info: Schema.NullOr(Schema.String),
  attestation_reset_count: Schema.NullOr(Schema.Number.check(Schema.isInt())),
  attestation_safe_mode: Schema.NullOr(Schema.Boolean),
  managed_device_owner_type: Schema.NullOr(Schema.String),
  serial_number: Schema.NullOr(Schema.String),
  attestation_secure_boot: Schema.NullOr(Schema.Boolean),
  device_category_display_name: Schema.NullOr(Schema.String),
  attestation_code_integrity_policy: Schema.NullOr(Schema.String),
  attestation_virtual_secure_mode: Schema.NullOr(Schema.Boolean),
  last_sync_at: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  is_encrypted: Schema.NullOr(Schema.Boolean),
  eas_activated: Schema.NullOr(Schema.Boolean),
  manufacturer: Schema.NullOr(Schema.String),
  eas_activated_at: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  account_id: Schema.String.check(Schema.isUUID()),
  attestation_early_launch_anti_malware_driver_protection: Schema.NullOr(Schema.Boolean),
  management_agent: Schema.NullOr(Schema.String),
  attestation_tpm_version: Schema.NullOr(Schema.String),
  management_state: Schema.NullOr(Schema.String),
  wifi_mac_address: Schema.NullOr(Schema.String),
  attestation_code_integrity: Schema.NullOr(Schema.Boolean),
  user_principal_name: Schema.NullOr(Schema.String),
  entra_device_id: Schema.NullOr(Schema.String),
  android_security_patch_level: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  attestation_pcr_hash_algorithm: Schema.NullOr(Schema.String),
  device_enrollment_type: Schema.NullOr(Schema.String),
  subscriber_carrier: Schema.NullOr(Schema.String),
  enrollment_profile_name: Schema.NullOr(Schema.String),
  model: Schema.NullOr(Schema.String),
  attestation_boot_manager_version: Schema.NullOr(Schema.String),
  partner_reported_threat_state: Schema.NullOr(Schema.String),
  config_manager_modern_apps: Schema.NullOr(Schema.Boolean),
  user_id: Schema.NullOr(Schema.String),
  jail_broken: Schema.NullOr(Schema.Boolean),
  eas_device_id: Schema.NullOr(Schema.String),
  exchange_last_successful_sync_at: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  attestation_bit_locker_enabled: Schema.NullOr(Schema.Boolean),
  attestation_content_version: Schema.NullOr(Schema.String),
  exchange_access_state: Schema.NullOr(Schema.String),
  managed_device_name: Schema.NullOr(Schema.String),
  udid: Schema.NullOr(Schema.String),
  attestation_secure_boot_config_policy_fingerprint: Schema.NullOr(Schema.String),
  attestation_identity_key: Schema.NullOr(Schema.String),
  attestation_boot_manager_security_version: Schema.NullOr(Schema.String),
  compliance_grace_period_expiration_at: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  exchange_access_state_reason: Schema.NullOr(Schema.String),
  attestation_windows_pe: Schema.NullOr(Schema.Boolean),
  attestation_status: Schema.NullOr(Schema.String),
  iccid: Schema.NullOr(Schema.String),
  meid: Schema.NullOr(Schema.String),
  attestation_supported: Schema.NullOr(Schema.Boolean),
  attestation_test_signing: Schema.NullOr(Schema.Boolean),
  attestation_boot_debugging: Schema.NullOr(Schema.Boolean),
  phone_number: Schema.NullOr(Schema.String),
  attestation_restart_count: Schema.NullOr(Schema.Number.check(Schema.isInt())),
  imei: Schema.NullOr(Schema.String),
  os_version: Schema.NullOr(Schema.String),
  physical_memory_bytes: Schema.NullOr(Schema.Number.check(Schema.isInt())),
  config_manager_windows_update_for_business: Schema.NullOr(Schema.Boolean),
  email_address: Schema.NullOr(Schema.String),
  device_name: Schema.NullOr(Schema.String),
  posture_provider_id: Schema.String.check(Schema.isUUID()),
  config_manager_resource_access: Schema.NullOr(Schema.Boolean),
}).annotate({ description: 'Device synced from Microsoft Intune' })

export type IntuneDevice = Schema.Schema.Type<typeof IntuneDeviceSchema>

export const IntuneDeviceListResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(IntuneDeviceSchema)),
  metadata: Schema.optionalKey(PaginationMetadataSchema),
})

export type IntuneDeviceListResponse = Schema.Schema.Type<typeof IntuneDeviceListResponseSchema>

export const DeviceMembershipActorGroupSchema = Schema.StructWithRest(
  Schema.Struct({
    actor_group: Schema.StructWithRest(
      Schema.Struct({
        field: Schema.Literal('id'),
        op: Schema.Literal('eq'),
        value: Schema.String.check(Schema.isUUID()).annotate({ description: 'Group ID' }),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['field', 'op', 'value'].includes(key)),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['actor_group'].includes(key))),
  )
  .annotate({
    description: 'The Clients of every Actor in one Group',
    jsonSchemaExamples: [
      { actor_group: { field: 'id', op: 'eq', value: 'b3a1c6e2-5f4d-4e7a-9c8b-1d2e3f4a5b6c' } },
    ],
  })

export type DeviceMembershipActorGroup = Schema.Schema.Type<typeof DeviceMembershipActorGroupSchema>

export const PolicyConditionSchema = Schema.Struct({
  operator: Schema.Literals([
    'is_in',
    'is_not_in',
    'is_in_cidr',
    'is_not_in_cidr',
    'is_in_day_of_week_time_ranges',
    'is',
  ]).annotate({
    description: 'How the values are compared against the property',
    jsonSchemaExamples: ['is_in'],
  }),
  property: Schema.Literals([
    'remote_ip_location_region',
    'remote_ip',
    'auth_provider_id',
    'current_utc_datetime',
    'client_verified',
  ]).annotate({
    description: 'The attribute of the connection being matched against',
    jsonSchemaExamples: ['remote_ip_location_region'],
  }),
  values: Schema.Array(Schema.String).annotate({
    description: 'The values to compare against, interpreted per the property',
    jsonSchemaExamples: [['US', 'CA']],
  }),
}).annotate({
  description:
    'A condition that must be satisfied for the Policy to grant access.\n\nAll conditions on a Policy must evaluate to true for access to be\ngranted. A condition is made up of a `property`, an `operator`, and a\nlist of `values`. The valid operators and the meaning of `values`\ndepend on the `property`:\n\n* `remote_ip_location_region` with `is_in` / `is_not_in`: `values` are\n  ISO 3166-1 alpha-2 country codes, e.g. `["US", "CA"]`.\n* `remote_ip` with `is_in_cidr` / `is_not_in_cidr`: `values` are CIDR\n  ranges (IPv4 or IPv6), e.g. `["10.0.0.0/8", "2607:f8b0::/32"]`.\n* `auth_provider_id` with `is_in` / `is_not_in`: `values` are\n  authentication provider IDs (UUIDs).\n* `current_utc_datetime` with `is_in_day_of_week_time_ranges`: each\n  value is a `DAY/TIME_RANGES/TIMEZONE` string where `DAY` is one of\n  `M T W R F S U` (Monday through Sunday), `TIME_RANGES` is a\n  comma-separated list of `HH:MM-HH:MM` ranges, and `TIMEZONE` is an\n  IANA timezone name, e.g. `"M/09:00-17:00/America/New_York"`.\n* `client_verified` with `is`: `values` must be `["true"]`.\n',
})

export type PolicyCondition = Schema.Schema.Type<typeof PolicyConditionSchema>

export const PolicyPostureLeafSchema = Schema.Union([
  Schema.StructWithRest(
    Schema.Struct({
      field: Schema.Literals([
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
      ]).annotate({
        description: 'boolean field; see PolicyPostureNode for platform applicability',
      }),
      op: Schema.Literals(['exists', 'does_not_exist']),
      rows: Schema.Literals(['any', 'all'])
        .pipe(Schema.withDecodingDefault(Effect.succeed('any')))
        .annotate({
          description: 'Match any or every provider row; applies to this leaf independently',
        }),
      value: Schema.optionalKey(
        Schema.NullOr(Schema.Null).annotate({
          description: 'Omit value or use null for this operator',
        }),
      ),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['field', 'op', 'rows', 'value'].includes(key)),
    ),
  ),
  Schema.StructWithRest(
    Schema.Struct({
      field: Schema.Literals([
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
      ]).annotate({
        description: 'boolean field; see PolicyPostureNode for platform applicability',
      }),
      op: Schema.Literal('is'),
      rows: Schema.Literals(['any', 'all'])
        .pipe(Schema.withDecodingDefault(Effect.succeed('any')))
        .annotate({
          description: 'Match any or every provider row; applies to this leaf independently',
        }),
      value: Schema.Boolean,
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['field', 'op', 'rows', 'value'].includes(key)),
    ),
  ),
  Schema.StructWithRest(
    Schema.Struct({
      field: Schema.Literals([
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
      ]).annotate({
        description: 'datetime field; see PolicyPostureNode for platform applicability',
      }),
      op: Schema.Literals(['within_last', 'not_within_last']),
      rows: Schema.Literals(['any', 'all'])
        .pipe(Schema.withDecodingDefault(Effect.succeed('any')))
        .annotate({
          description: 'Match any or every provider row; applies to this leaf independently',
        }),
      value: Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 1024, {
          expected: 'a string of at most 1024 characters',
        }),
      ).annotate({ description: 'Positive ISO 8601 duration, such as PT24H or P30D' }),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['field', 'op', 'rows', 'value'].includes(key)),
    ),
  ),
  Schema.StructWithRest(
    Schema.Struct({
      field: Schema.Literals([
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
      ]).annotate({
        description: 'datetime field; see PolicyPostureNode for platform applicability',
      }),
      op: Schema.Literals(['exists', 'does_not_exist']),
      rows: Schema.Literals(['any', 'all'])
        .pipe(Schema.withDecodingDefault(Effect.succeed('any')))
        .annotate({
          description: 'Match any or every provider row; applies to this leaf independently',
        }),
      value: Schema.optionalKey(
        Schema.NullOr(Schema.Null).annotate({
          description: 'Omit value or use null for this operator',
        }),
      ),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['field', 'op', 'rows', 'value'].includes(key)),
    ),
  ),
  Schema.StructWithRest(
    Schema.Struct({
      field: Schema.Literals([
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
      ]).annotate({
        description: 'datetime field; see PolicyPostureNode for platform applicability',
      }),
      op: Schema.Literals(['before', 'after']),
      rows: Schema.Literals(['any', 'all'])
        .pipe(Schema.withDecodingDefault(Effect.succeed('any')))
        .annotate({
          description: 'Match any or every provider row; applies to this leaf independently',
        }),
      value: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        Schema.makeFilter((input) => [...input].length <= 1024, {
          expected: 'a string of at most 1024 characters',
        }),
      ),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['field', 'op', 'rows', 'value'].includes(key)),
    ),
  ),
  Schema.StructWithRest(
    Schema.Struct({
      field: Schema.Literal('firezone.last_attested_at').annotate({
        description: 'datetime field; see PolicyPostureNode for platform applicability',
      }),
      op: Schema.Literals(['within_last', 'not_within_last']),
      value: Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 1024, {
          expected: 'a string of at most 1024 characters',
        }),
      ).annotate({ description: 'Positive ISO 8601 duration, such as PT24H or P30D' }),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['field', 'op', 'value'].includes(key)),
    ),
  ),
  Schema.StructWithRest(
    Schema.Struct({
      field: Schema.Literal('firezone.last_attested_at').annotate({
        description: 'datetime field; see PolicyPostureNode for platform applicability',
      }),
      op: Schema.Literals(['exists', 'does_not_exist']),
      value: Schema.optionalKey(
        Schema.NullOr(Schema.Null).annotate({
          description: 'Omit value or use null for this operator',
        }),
      ),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['field', 'op', 'value'].includes(key)),
    ),
  ),
  Schema.StructWithRest(
    Schema.Struct({
      field: Schema.Literal('firezone.last_attested_at').annotate({
        description: 'datetime field; see PolicyPostureNode for platform applicability',
      }),
      op: Schema.Literals(['before', 'after']),
      value: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        Schema.makeFilter((input) => [...input].length <= 1024, {
          expected: 'a string of at most 1024 characters',
        }),
      ),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['field', 'op', 'value'].includes(key)),
    ),
  ),
  Schema.StructWithRest(
    Schema.Struct({
      field: Schema.Literals([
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
      ]).annotate({
        description: 'enum_string field; see PolicyPostureNode for platform applicability',
      }),
      op: Schema.Literals(['is_in', 'is_not_in']),
      rows: Schema.Literals(['any', 'all'])
        .pipe(Schema.withDecodingDefault(Effect.succeed('any')))
        .annotate({
          description: 'Match any or every provider row; applies to this leaf independently',
        }),
      value: Schema.Array(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 1024, {
            expected: 'a string of at most 1024 characters',
          }),
        ),
      ).check(Schema.isMinLength(1), Schema.isMaxLength(100)),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['field', 'op', 'rows', 'value'].includes(key)),
    ),
  ),
  Schema.StructWithRest(
    Schema.Struct({
      field: Schema.Literals([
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
      ]).annotate({
        description: 'enum_string field; see PolicyPostureNode for platform applicability',
      }),
      op: Schema.Literals(['exists', 'does_not_exist']),
      rows: Schema.Literals(['any', 'all'])
        .pipe(Schema.withDecodingDefault(Effect.succeed('any')))
        .annotate({
          description: 'Match any or every provider row; applies to this leaf independently',
        }),
      value: Schema.optionalKey(
        Schema.NullOr(Schema.Null).annotate({
          description: 'Omit value or use null for this operator',
        }),
      ),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['field', 'op', 'rows', 'value'].includes(key)),
    ),
  ),
  Schema.StructWithRest(
    Schema.Struct({
      field: Schema.Literals([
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
      ]).annotate({
        description: 'enum_string field; see PolicyPostureNode for platform applicability',
      }),
      op: Schema.Literals(['matches', 'does_not_match']),
      rows: Schema.Literals(['any', 'all'])
        .pipe(Schema.withDecodingDefault(Effect.succeed('any')))
        .annotate({
          description: 'Match any or every provider row; applies to this leaf independently',
        }),
      value: Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ).annotate({ description: 'Regular expression; at most 256 bytes' }),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['field', 'op', 'rows', 'value'].includes(key)),
    ),
  ),
  Schema.StructWithRest(
    Schema.Struct({
      field: Schema.Literals([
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
      ]).annotate({
        description: 'enum_string field; see PolicyPostureNode for platform applicability',
      }),
      op: Schema.Literals([
        'is',
        'is_not',
        'contains',
        'does_not_contain',
        'starts_with',
        'ends_with',
      ]),
      rows: Schema.Literals(['any', 'all'])
        .pipe(Schema.withDecodingDefault(Effect.succeed('any')))
        .annotate({
          description: 'Match any or every provider row; applies to this leaf independently',
        }),
      value: Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 1024, {
          expected: 'a string of at most 1024 characters',
        }),
      ),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['field', 'op', 'rows', 'value'].includes(key)),
    ),
  ),
  Schema.StructWithRest(
    Schema.Struct({
      field: Schema.Literal('iru.device_capacity_gb').annotate({
        description: 'float field; see PolicyPostureNode for platform applicability',
      }),
      op: Schema.Literals(['exists', 'does_not_exist']),
      rows: Schema.Literals(['any', 'all'])
        .pipe(Schema.withDecodingDefault(Effect.succeed('any')))
        .annotate({
          description: 'Match any or every provider row; applies to this leaf independently',
        }),
      value: Schema.optionalKey(
        Schema.NullOr(Schema.Null).annotate({
          description: 'Omit value or use null for this operator',
        }),
      ),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['field', 'op', 'rows', 'value'].includes(key)),
    ),
  ),
  Schema.StructWithRest(
    Schema.Struct({
      field: Schema.Literal('iru.device_capacity_gb').annotate({
        description: 'float field; see PolicyPostureNode for platform applicability',
      }),
      op: Schema.Literals(['eq', 'ne', 'gt', 'gte', 'lt', 'lte']),
      rows: Schema.Literals(['any', 'all'])
        .pipe(Schema.withDecodingDefault(Effect.succeed('any')))
        .annotate({
          description: 'Match any or every provider row; applies to this leaf independently',
        }),
      value: Schema.Number,
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['field', 'op', 'rows', 'value'].includes(key)),
    ),
  ),
  Schema.StructWithRest(
    Schema.Struct({
      field: Schema.Literals([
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
      ]).annotate({
        description: 'integer field; see PolicyPostureNode for platform applicability',
      }),
      op: Schema.Literals(['exists', 'does_not_exist']),
      rows: Schema.Literals(['any', 'all'])
        .pipe(Schema.withDecodingDefault(Effect.succeed('any')))
        .annotate({
          description: 'Match any or every provider row; applies to this leaf independently',
        }),
      value: Schema.optionalKey(
        Schema.NullOr(Schema.Null).annotate({
          description: 'Omit value or use null for this operator',
        }),
      ),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['field', 'op', 'rows', 'value'].includes(key)),
    ),
  ),
  Schema.StructWithRest(
    Schema.Struct({
      field: Schema.Literals([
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
      ]).annotate({
        description: 'integer field; see PolicyPostureNode for platform applicability',
      }),
      op: Schema.Literals(['eq', 'ne', 'gt', 'gte', 'lt', 'lte']),
      rows: Schema.Literals(['any', 'all'])
        .pipe(Schema.withDecodingDefault(Effect.succeed('any')))
        .annotate({
          description: 'Match any or every provider row; applies to this leaf independently',
        }),
      value: Schema.Number.check(Schema.isInt()),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['field', 'op', 'rows', 'value'].includes(key)),
    ),
  ),
  Schema.StructWithRest(
    Schema.Struct({
      field: Schema.Literals([
        'defender.last_external_ip_address',
        'defender.last_ip_address',
        'santa.last_preflight_ip',
        'sentinelone.external_ip',
        'sentinelone.last_ip_to_management',
      ]).annotate({ description: 'ip field; see PolicyPostureNode for platform applicability' }),
      op: Schema.Literals(['is_in_cidr', 'is_not_in_cidr']),
      rows: Schema.Literals(['any', 'all'])
        .pipe(Schema.withDecodingDefault(Effect.succeed('any')))
        .annotate({
          description: 'Match any or every provider row; applies to this leaf independently',
        }),
      value: Schema.Array(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 1024, {
            expected: 'a string of at most 1024 characters',
          }),
        ),
      ).check(Schema.isMinLength(1), Schema.isMaxLength(100)),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['field', 'op', 'rows', 'value'].includes(key)),
    ),
  ),
  Schema.StructWithRest(
    Schema.Struct({
      field: Schema.Literals([
        'defender.last_external_ip_address',
        'defender.last_ip_address',
        'santa.last_preflight_ip',
        'sentinelone.external_ip',
        'sentinelone.last_ip_to_management',
      ]).annotate({ description: 'ip field; see PolicyPostureNode for platform applicability' }),
      op: Schema.Literals(['exists', 'does_not_exist']),
      rows: Schema.Literals(['any', 'all'])
        .pipe(Schema.withDecodingDefault(Effect.succeed('any')))
        .annotate({
          description: 'Match any or every provider row; applies to this leaf independently',
        }),
      value: Schema.optionalKey(
        Schema.NullOr(Schema.Null).annotate({
          description: 'Omit value or use null for this operator',
        }),
      ),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['field', 'op', 'rows', 'value'].includes(key)),
    ),
  ),
  Schema.StructWithRest(
    Schema.Struct({
      field: Schema.Literal('firezone.ipv4').annotate({
        description: 'ipv4 field; see PolicyPostureNode for platform applicability',
      }),
      op: Schema.Literals(['is_in_cidr', 'is_not_in_cidr']),
      value: Schema.Array(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 1024, {
            expected: 'a string of at most 1024 characters',
          }),
        ),
      ).check(Schema.isMinLength(1), Schema.isMaxLength(100)),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['field', 'op', 'value'].includes(key)),
    ),
  ),
  Schema.StructWithRest(
    Schema.Struct({
      field: Schema.Literal('firezone.ipv4').annotate({
        description: 'ipv4 field; see PolicyPostureNode for platform applicability',
      }),
      op: Schema.Literals(['exists', 'does_not_exist']),
      value: Schema.optionalKey(
        Schema.NullOr(Schema.Null).annotate({
          description: 'Omit value or use null for this operator',
        }),
      ),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['field', 'op', 'value'].includes(key)),
    ),
  ),
  Schema.StructWithRest(
    Schema.Struct({
      field: Schema.Literal('firezone.ipv6').annotate({
        description: 'ipv6 field; see PolicyPostureNode for platform applicability',
      }),
      op: Schema.Literals(['is_in_cidr', 'is_not_in_cidr']),
      value: Schema.Array(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 1024, {
            expected: 'a string of at most 1024 characters',
          }),
        ),
      ).check(Schema.isMinLength(1), Schema.isMaxLength(100)),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['field', 'op', 'value'].includes(key)),
    ),
  ),
  Schema.StructWithRest(
    Schema.Struct({
      field: Schema.Literal('firezone.ipv6').annotate({
        description: 'ipv6 field; see PolicyPostureNode for platform applicability',
      }),
      op: Schema.Literals(['exists', 'does_not_exist']),
      value: Schema.optionalKey(
        Schema.NullOr(Schema.Null).annotate({
          description: 'Omit value or use null for this operator',
        }),
      ),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['field', 'op', 'value'].includes(key)),
    ),
  ),
  Schema.StructWithRest(
    Schema.Struct({
      field: Schema.Literals([
        'defender.ip_addresses',
        'sentinelone.cloud_providers',
        'sentinelone.locations',
        'sentinelone.network_interfaces',
        'sentinelone.tags',
        'sophos.assigned_products',
        'sophos.device_software',
        'sophos.encryption_volumes',
        'sophos.group_hierarchy',
        'sophos.health_service_details',
        'sophos.packages',
        'sophos.tags',
      ]).annotate({ description: 'json field; see PolicyPostureNode for platform applicability' }),
      op: Schema.Literals(['is_empty', 'is_not_empty', 'exists', 'does_not_exist']),
      rows: Schema.Literals(['any', 'all'])
        .pipe(Schema.withDecodingDefault(Effect.succeed('any')))
        .annotate({
          description: 'Match any or every provider row; applies to this leaf independently',
        }),
      value: Schema.optionalKey(
        Schema.NullOr(Schema.Null).annotate({
          description: 'Omit value or use null for this operator',
        }),
      ),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['field', 'op', 'rows', 'value'].includes(key)),
    ),
  ),
  Schema.StructWithRest(
    Schema.Struct({
      field: Schema.Literals([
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
      ]).annotate({
        description: 'string field; see PolicyPostureNode for platform applicability',
      }),
      op: Schema.Literals(['is_in', 'is_not_in']),
      rows: Schema.Literals(['any', 'all'])
        .pipe(Schema.withDecodingDefault(Effect.succeed('any')))
        .annotate({
          description: 'Match any or every provider row; applies to this leaf independently',
        }),
      value: Schema.Array(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 1024, {
            expected: 'a string of at most 1024 characters',
          }),
        ),
      ).check(Schema.isMinLength(1), Schema.isMaxLength(100)),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['field', 'op', 'rows', 'value'].includes(key)),
    ),
  ),
  Schema.StructWithRest(
    Schema.Struct({
      field: Schema.Literals([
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
      ]).annotate({
        description: 'string field; see PolicyPostureNode for platform applicability',
      }),
      op: Schema.Literals(['exists', 'does_not_exist']),
      rows: Schema.Literals(['any', 'all'])
        .pipe(Schema.withDecodingDefault(Effect.succeed('any')))
        .annotate({
          description: 'Match any or every provider row; applies to this leaf independently',
        }),
      value: Schema.optionalKey(
        Schema.NullOr(Schema.Null).annotate({
          description: 'Omit value or use null for this operator',
        }),
      ),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['field', 'op', 'rows', 'value'].includes(key)),
    ),
  ),
  Schema.StructWithRest(
    Schema.Struct({
      field: Schema.Literals([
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
      ]).annotate({
        description: 'string field; see PolicyPostureNode for platform applicability',
      }),
      op: Schema.Literals(['matches', 'does_not_match']),
      rows: Schema.Literals(['any', 'all'])
        .pipe(Schema.withDecodingDefault(Effect.succeed('any')))
        .annotate({
          description: 'Match any or every provider row; applies to this leaf independently',
        }),
      value: Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ).annotate({ description: 'Regular expression; at most 256 bytes' }),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['field', 'op', 'rows', 'value'].includes(key)),
    ),
  ),
  Schema.StructWithRest(
    Schema.Struct({
      field: Schema.Literals([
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
      ]).annotate({
        description: 'string field; see PolicyPostureNode for platform applicability',
      }),
      op: Schema.Literals([
        'is',
        'is_not',
        'contains',
        'does_not_contain',
        'starts_with',
        'ends_with',
      ]),
      rows: Schema.Literals(['any', 'all'])
        .pipe(Schema.withDecodingDefault(Effect.succeed('any')))
        .annotate({
          description: 'Match any or every provider row; applies to this leaf independently',
        }),
      value: Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 1024, {
          expected: 'a string of at most 1024 characters',
        }),
      ),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['field', 'op', 'rows', 'value'].includes(key)),
    ),
  ),
  Schema.StructWithRest(
    Schema.Struct({
      field: Schema.Literals([
        'firezone.device_serial',
        'firezone.device_uuid',
        'firezone.hostname',
        'firezone.identifier_for_vendor',
        'firezone.last_attested_cert_fingerprint',
        'firezone.last_attested_cert_serial',
        'firezone.last_attested_device_serial',
        'firezone.last_attested_device_uuid',
        'firezone.last_attested_mdm_device_id',
        'firezone.last_seen_remote_ip_location_city',
        'firezone.last_seen_user_agent',
        'firezone.name',
      ]).annotate({
        description: 'string field; see PolicyPostureNode for platform applicability',
      }),
      op: Schema.Literals(['is_in', 'is_not_in']),
      value: Schema.Array(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 1024, {
            expected: 'a string of at most 1024 characters',
          }),
        ),
      ).check(Schema.isMinLength(1), Schema.isMaxLength(100)),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['field', 'op', 'value'].includes(key)),
    ),
  ),
  Schema.StructWithRest(
    Schema.Struct({
      field: Schema.Literals([
        'firezone.device_serial',
        'firezone.device_uuid',
        'firezone.hostname',
        'firezone.identifier_for_vendor',
        'firezone.last_attested_cert_fingerprint',
        'firezone.last_attested_cert_serial',
        'firezone.last_attested_device_serial',
        'firezone.last_attested_device_uuid',
        'firezone.last_attested_mdm_device_id',
        'firezone.last_seen_remote_ip_location_city',
        'firezone.last_seen_user_agent',
        'firezone.name',
      ]).annotate({
        description: 'string field; see PolicyPostureNode for platform applicability',
      }),
      op: Schema.Literals(['exists', 'does_not_exist']),
      value: Schema.optionalKey(
        Schema.NullOr(Schema.Null).annotate({
          description: 'Omit value or use null for this operator',
        }),
      ),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['field', 'op', 'value'].includes(key)),
    ),
  ),
  Schema.StructWithRest(
    Schema.Struct({
      field: Schema.Literals([
        'firezone.device_serial',
        'firezone.device_uuid',
        'firezone.hostname',
        'firezone.identifier_for_vendor',
        'firezone.last_attested_cert_fingerprint',
        'firezone.last_attested_cert_serial',
        'firezone.last_attested_device_serial',
        'firezone.last_attested_device_uuid',
        'firezone.last_attested_mdm_device_id',
        'firezone.last_seen_remote_ip_location_city',
        'firezone.last_seen_user_agent',
        'firezone.name',
      ]).annotate({
        description: 'string field; see PolicyPostureNode for platform applicability',
      }),
      op: Schema.Literals(['matches', 'does_not_match']),
      value: Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ).annotate({ description: 'Regular expression; at most 256 bytes' }),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['field', 'op', 'value'].includes(key)),
    ),
  ),
  Schema.StructWithRest(
    Schema.Struct({
      field: Schema.Literals([
        'firezone.device_serial',
        'firezone.device_uuid',
        'firezone.hostname',
        'firezone.identifier_for_vendor',
        'firezone.last_attested_cert_fingerprint',
        'firezone.last_attested_cert_serial',
        'firezone.last_attested_device_serial',
        'firezone.last_attested_device_uuid',
        'firezone.last_attested_mdm_device_id',
        'firezone.last_seen_remote_ip_location_city',
        'firezone.last_seen_user_agent',
        'firezone.name',
      ]).annotate({
        description: 'string field; see PolicyPostureNode for platform applicability',
      }),
      op: Schema.Literals([
        'is',
        'is_not',
        'contains',
        'does_not_contain',
        'starts_with',
        'ends_with',
      ]),
      value: Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 1024, {
          expected: 'a string of at most 1024 characters',
        }),
      ),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['field', 'op', 'value'].includes(key)),
    ),
  ),
  Schema.StructWithRest(
    Schema.Struct({
      field: Schema.Literals([
        'defender.machine_tags',
        'iru.tags',
        'santa.primary_user_groups',
        'santa.tags',
        'sentinelone.active_protection',
        'sentinelone.ad_computer_member_of',
        'sentinelone.ad_last_user_member_of',
        'sentinelone.missing_permissions',
        'sentinelone.user_actions_needed',
        'sophos.ipv4_addresses',
        'sophos.ipv6_addresses',
        'sophos.mac_addresses',
      ]).annotate({
        description: 'string_array field; see PolicyPostureNode for platform applicability',
      }),
      op: Schema.Literals(['contains_any_of', 'contains_all_of']),
      rows: Schema.Literals(['any', 'all'])
        .pipe(Schema.withDecodingDefault(Effect.succeed('any')))
        .annotate({
          description: 'Match any or every provider row; applies to this leaf independently',
        }),
      value: Schema.Array(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 1024, {
            expected: 'a string of at most 1024 characters',
          }),
        ),
      ).check(Schema.isMinLength(1), Schema.isMaxLength(100)),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['field', 'op', 'rows', 'value'].includes(key)),
    ),
  ),
  Schema.StructWithRest(
    Schema.Struct({
      field: Schema.Literals([
        'defender.machine_tags',
        'iru.tags',
        'santa.primary_user_groups',
        'santa.tags',
        'sentinelone.active_protection',
        'sentinelone.ad_computer_member_of',
        'sentinelone.ad_last_user_member_of',
        'sentinelone.missing_permissions',
        'sentinelone.user_actions_needed',
        'sophos.ipv4_addresses',
        'sophos.ipv6_addresses',
        'sophos.mac_addresses',
      ]).annotate({
        description: 'string_array field; see PolicyPostureNode for platform applicability',
      }),
      op: Schema.Literals(['is_empty', 'is_not_empty', 'exists', 'does_not_exist']),
      rows: Schema.Literals(['any', 'all'])
        .pipe(Schema.withDecodingDefault(Effect.succeed('any')))
        .annotate({
          description: 'Match any or every provider row; applies to this leaf independently',
        }),
      value: Schema.optionalKey(
        Schema.NullOr(Schema.Null).annotate({
          description: 'Omit value or use null for this operator',
        }),
      ),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['field', 'op', 'rows', 'value'].includes(key)),
    ),
  ),
  Schema.StructWithRest(
    Schema.Struct({
      field: Schema.Literals([
        'defender.machine_tags',
        'iru.tags',
        'santa.primary_user_groups',
        'santa.tags',
        'sentinelone.active_protection',
        'sentinelone.ad_computer_member_of',
        'sentinelone.ad_last_user_member_of',
        'sentinelone.missing_permissions',
        'sentinelone.user_actions_needed',
        'sophos.ipv4_addresses',
        'sophos.ipv6_addresses',
        'sophos.mac_addresses',
      ]).annotate({
        description: 'string_array field; see PolicyPostureNode for platform applicability',
      }),
      op: Schema.Literals(['contains', 'does_not_contain']),
      rows: Schema.Literals(['any', 'all'])
        .pipe(Schema.withDecodingDefault(Effect.succeed('any')))
        .annotate({
          description: 'Match any or every provider row; applies to this leaf independently',
        }),
      value: Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 1024, {
          expected: 'a string of at most 1024 characters',
        }),
      ),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['field', 'op', 'rows', 'value'].includes(key)),
    ),
  ),
  Schema.StructWithRest(
    Schema.Struct({
      field: Schema.Literals([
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
      ]).annotate({
        description: 'version field; see PolicyPostureNode for platform applicability',
      }),
      op: Schema.Literals(['exists', 'does_not_exist']),
      rows: Schema.Literals(['any', 'all'])
        .pipe(Schema.withDecodingDefault(Effect.succeed('any')))
        .annotate({
          description: 'Match any or every provider row; applies to this leaf independently',
        }),
      value: Schema.optionalKey(
        Schema.NullOr(Schema.Null).annotate({
          description: 'Omit value or use null for this operator',
        }),
      ),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['field', 'op', 'rows', 'value'].includes(key)),
    ),
  ),
  Schema.StructWithRest(
    Schema.Struct({
      field: Schema.Literals([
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
      ]).annotate({
        description: 'version field; see PolicyPostureNode for platform applicability',
      }),
      op: Schema.Literals(['is', 'is_not', 'gt', 'gte', 'lt', 'lte']),
      rows: Schema.Literals(['any', 'all'])
        .pipe(Schema.withDecodingDefault(Effect.succeed('any')))
        .annotate({
          description: 'Match any or every provider row; applies to this leaf independently',
        }),
      value: Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 1024, {
          expected: 'a string of at most 1024 characters',
        }),
      ).annotate({
        description: 'Segment-wise version, or @latest for firezone.last_seen_version only',
      }),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['field', 'op', 'rows', 'value'].includes(key)),
    ),
  ),
  Schema.StructWithRest(
    Schema.Struct({
      field: Schema.Literal('firezone.last_seen_version').annotate({
        description: 'version field; see PolicyPostureNode for platform applicability',
      }),
      op: Schema.Literals(['exists', 'does_not_exist']),
      value: Schema.optionalKey(
        Schema.NullOr(Schema.Null).annotate({
          description: 'Omit value or use null for this operator',
        }),
      ),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['field', 'op', 'value'].includes(key)),
    ),
  ),
  Schema.StructWithRest(
    Schema.Struct({
      field: Schema.Literal('firezone.last_seen_version').annotate({
        description: 'version field; see PolicyPostureNode for platform applicability',
      }),
      op: Schema.Literals(['is', 'is_not', 'gt', 'gte', 'lt', 'lte']),
      value: Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 1024, {
          expected: 'a string of at most 1024 characters',
        }),
      ).annotate({
        description: 'Segment-wise version, or @latest for firezone.last_seen_version only',
      }),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['field', 'op', 'value'].includes(key)),
    ),
  ),
]).annotate({
  description:
    'One typed comparison. Each alternative enumerates valid fields, their\noperators, and the corresponding value type. All keys are explicit;\nunknown keys are rejected. Provider comparisons optionally accept `rows`;\nFirezone device comparisons do not.\n\nValue length limits are enforced in bytes by the policy parser, including\neach string in a list. The parser additionally checks regex syntax,\nversions, CIDR address families, positive durations, and the `@latest`\nmacro. See PolicyPostureNode for platform and missing-data semantics.\n',
  jsonSchemaExamples: [
    { field: 'intune.compliance_state', op: 'is', rows: 'all', value: 'compliant' },
  ],
})

export type PolicyPostureLeaf = Schema.Schema.Type<typeof PolicyPostureLeafSchema>

type PolicyPostureNodeType =
  | Schema.Schema.Type<typeof PolicyPostureAndSchema>
  | Schema.Schema.Type<typeof PolicyPostureOrSchema>
  | Schema.Schema.Type<typeof PolicyPostureNotSchema>
  | Schema.Schema.Type<typeof PolicyPostureLeafSchema>

export const PolicyPostureNodeSchema: Schema.Codec<PolicyPostureNodeType, unknown> = Schema.Union([
  Schema.suspend(() => PolicyPostureAndSchema),
  Schema.suspend(() => PolicyPostureOrSchema),
  Schema.suspend(() => PolicyPostureNotSchema),
  PolicyPostureLeafSchema,
]).annotate({
  description:
    "One node of a Policy's device posture expression. A node has exactly one\nof these shapes:\n\n* `and`: a non-empty list of nodes that must all hold.\n* `or`: a non-empty list of nodes of which at least one must hold.\n* `not`: a node that must not hold.\n* a leaf: a `field`, an `op`, and for most operators a `value`.\n\nA leaf's `field` is `<provider>.<attribute>`, such as\n`intune.compliance_state` or `firezone.last_seen_version`. The provider\nis one of `firezone` (the connecting device's own record), `intune`,\n`iru`, `defender`, `santa`, `sentinelone` or `sophos`. The attribute is\none of that provider's synced device attributes. Every synced provider also has a\nboolean `enrolled` that is true when the provider knows the device.\n\nThe attribute's type decides which operators apply and what `value`\nmust be:\n\n* strings: `is`, `is_not`, `is_in`, `is_not_in`, `contains`,\n  `does_not_contain`, `starts_with`, `ends_with`, `matches`,\n  `does_not_match`. Comparisons ignore case. `is_in` and `is_not_in`\n  take a list of strings. `matches` and `does_not_match` take a regular\n  expression.\n* booleans: `is` with `true` or `false`.\n* numbers: `eq`, `ne`, `gt`, `gte`, `lt`, `lte`.\n* versions: `is`, `is_not`, `gt`, `gte`, `lt`, `lte`, compared segment\n  by segment, so `14.4` equals `14.4.0`.\n* timestamps: `before` and `after` with an ISO 8601 datetime such as\n  `2026-01-01T00:00:00Z`; `within_last` and `not_within_last` with an\n  ISO 8601 duration such as `PT24H` or `P30D`. A date-only attribute\n  counts as the start of that day in UTC.\n* IP addresses: `is_in_cidr` and `is_not_in_cidr` with a list of CIDRs.\n  `firezone.ipv4` takes IPv4 CIDRs only and `firezone.ipv6` IPv6 only.\n* lists of strings: `contains`, `does_not_contain`, `contains_any_of`,\n  `contains_all_of`, `is_empty`, `is_not_empty`.\n* JSON attributes: `is_empty`, `is_not_empty`.\n\nThe value `@latest` on `firezone.last_seen_version` stands for the newest\nClient release for the device's platform.\n\n`enum_string` uses the string operators; `integer` and `float` use the\nnumeric operators. `string_array` values use a single string for `contains`\nand `does_not_contain`, or a non-empty string list for `contains_any_of`\nand `contains_all_of`.\n\nEvery attribute also accepts `exists` and `does_not_exist`. These and\n`is_empty` / `is_not_empty` take no value: omit `value` or set it to null.\nMissing attributes fail every operator except `does_not_exist`, including\nnegative operators such as `is_not`. A missing provider is evaluated as\none empty row. Its synthetic `enrolled` field is false, so `enrolled is\nfalse` can explicitly match an unenrolled device. `not` negates the\nresult and can also match missing data; use a positive `enrolled is true`\ncheck when enrollment is required.\n\nThe device's platform comes from its matched provider records, such as\nthe operating system an MDM or EDR reports. Leaves that do not apply to\nthat platform are removed before evaluation, including inside `or` and\n`not`. An expression with no applicable leaves passes. A provider with a\nmatched record keeps its leaves, except leaves on fields narrower than\nthe provider. If no record names a platform, no leaves are removed. Each\nfield lists the platforms it applies to.\nProvider `os_up_to_date` fields are computed from known OS releases;\nthey are not raw provider attributes.\n\nWhen a device matches more than one record of a provider, a leaf holds\nwhen any record satisfies it. Set `rows` to `all` to require every\nrecord. Different leaves may match different provider rows; `and` does\nnot require one row to satisfy all leaves. `rows` is not allowed for\n`firezone`, which always describes exactly one connecting device.\n\nExpressions allow at most 10 nested boolean levels and 100 leaves.\nList values contain 1–100 items; strings are at most 1024 bytes and\nregular expressions at most 256 bytes. Unknown fields, incompatible\noperators, invalid values, and exceeded limits return HTTP 422 with\na path in `validation_errors.postures`.\n\n`GET /posture_fields` lists the same fields as structured data.\n\nSupported fields (generated from the same registry used for validation):\n\n### defender fields\n\n| Field | Type | Platforms |\n| --- | --- | --- |\n| `defender.agent_version` | version | windows, macos, linux |\n| `defender.computer_dns_name` | string | windows, macos, linux |\n| `defender.defender_id` | string | windows, macos, linux |\n| `defender.device_value` | enum_string | windows, macos, linux |\n| `defender.enrolled` | boolean | windows, macos, linux |\n| `defender.entra_device_id` | string | windows, macos, linux |\n| `defender.entra_joined` | boolean | windows, macos, linux |\n| `defender.exclusion_reason` | enum_string | windows, macos, linux |\n| `defender.exposure_level` | enum_string | windows, macos, linux |\n| `defender.first_seen_at` | datetime | windows, macos, linux |\n| `defender.health_status` | enum_string | windows, macos, linux |\n| `defender.ip_addresses` | json | windows, macos, linux |\n| `defender.is_excluded` | boolean | windows, macos, linux |\n| `defender.is_potential_duplication` | boolean | windows, macos, linux |\n| `defender.last_external_ip_address` | ip | windows, macos, linux |\n| `defender.last_ip_address` | ip | windows, macos, linux |\n| `defender.last_seen_at` | datetime | windows, macos, linux |\n| `defender.machine_tags` | string_array | windows, macos, linux |\n| `defender.managed_by` | enum_string | windows, macos, linux |\n| `defender.managed_by_status` | enum_string | windows, macos, linux |\n| `defender.onboarding_status` | enum_string | windows, macos, linux |\n| `defender.os_architecture` | enum_string | windows, macos, linux |\n| `defender.os_build` | integer | windows, macos, linux |\n| `defender.os_platform` | enum_string | windows, macos, linux |\n| `defender.os_processor` | string | windows, macos, linux |\n| `defender.os_up_to_date` | boolean | macos |\n| `defender.rbac_group_id` | integer | windows, macos, linux |\n| `defender.rbac_group_name` | string | windows, macos, linux |\n| `defender.risk_score` | enum_string | windows, macos, linux |\n| `defender.version` | string | windows, macos, linux |\n| `defender.vm_cloud_provider` | string | windows, macos, linux |\n| `defender.vm_id` | string | windows, macos, linux |\n| `defender.vm_resource_id` | string | windows, macos, linux |\n| `defender.vm_subscription_id` | string | windows, macos, linux |\n\n### firezone fields\n\n| Field | Type | Platforms |\n| --- | --- | --- |\n| `firezone.device_serial` | string | windows, macos, linux, ios, android |\n| `firezone.device_uuid` | string | windows, macos, linux, ios, android |\n| `firezone.hostname` | string | windows, macos, linux, ios, android |\n| `firezone.identifier_for_vendor` | string | windows, macos, linux, ios, android |\n| `firezone.ipv4` | ipv4 | windows, macos, linux, ios, android |\n| `firezone.ipv6` | ipv6 | windows, macos, linux, ios, android |\n| `firezone.last_attested_at` | datetime | windows, macos, linux, ios, android |\n| `firezone.last_attested_cert_fingerprint` | string | windows, macos, linux, ios, android |\n| `firezone.last_attested_cert_serial` | string | windows, macos, linux, ios, android |\n| `firezone.last_attested_device_serial` | string | windows, macos, linux, ios, android |\n| `firezone.last_attested_device_uuid` | string | windows, macos, linux, ios, android |\n| `firezone.last_attested_mdm_device_id` | string | windows, macos, linux, ios, android |\n| `firezone.last_seen_remote_ip_location_city` | string | windows, macos, linux, ios, android |\n| `firezone.last_seen_user_agent` | string | windows, macos, linux, ios, android |\n| `firezone.last_seen_version` | version | windows, macos, linux, ios, android |\n| `firezone.name` | string | windows, macos, linux, ios, android |\n\n### intune fields\n\n| Field | Type | Platforms |\n| --- | --- | --- |\n| `intune.android_security_patch_level` | datetime | windows, macos, ios, android |\n| `intune.attestation_bit_locker_enabled` | boolean | windows |\n| `intune.attestation_boot_app_security_version` | version | windows |\n| `intune.attestation_boot_debugging` | boolean | windows |\n| `intune.attestation_boot_manager_security_version` | version | windows |\n| `intune.attestation_boot_manager_version` | version | windows |\n| `intune.attestation_boot_revision_list_info` | string | windows |\n| `intune.attestation_code_integrity` | boolean | windows |\n| `intune.attestation_code_integrity_check_version` | version | windows |\n| `intune.attestation_code_integrity_policy` | string | windows |\n| `intune.attestation_content_version` | version | windows |\n| `intune.attestation_data_execution_policy_enabled` | boolean | windows |\n| `intune.attestation_early_launch_anti_malware_driver_protection` | boolean | windows |\n| `intune.attestation_health_status_mismatch_info` | string | windows |\n| `intune.attestation_identity_key` | string | windows |\n| `intune.attestation_issued_at` | datetime | windows |\n| `intune.attestation_operating_system_kernel_debugging` | boolean | windows |\n| `intune.attestation_operating_system_rev_list_info` | string | windows |\n| `intune.attestation_pcr0` | string | windows |\n| `intune.attestation_pcr_hash_algorithm` | string | windows |\n| `intune.attestation_reset_count` | integer | windows |\n| `intune.attestation_restart_count` | integer | windows |\n| `intune.attestation_safe_mode` | boolean | windows |\n| `intune.attestation_secure_boot` | boolean | windows |\n| `intune.attestation_secure_boot_config_policy_fingerprint` | string | windows |\n| `intune.attestation_status` | enum_string | windows |\n| `intune.attestation_supported` | boolean | windows |\n| `intune.attestation_test_signing` | boolean | windows |\n| `intune.attestation_tpm_version` | version | windows |\n| `intune.attestation_virtual_secure_mode` | boolean | windows |\n| `intune.attestation_windows_pe` | boolean | windows |\n| `intune.compliance_grace_period_expiration_at` | datetime | windows, macos, ios, android |\n| `intune.compliance_state` | enum_string | windows, macos, ios, android |\n| `intune.config_manager_compliance_policy` | boolean | windows, macos, ios, android |\n| `intune.config_manager_device_configuration` | boolean | windows, macos, ios, android |\n| `intune.config_manager_inventory` | boolean | windows, macos, ios, android |\n| `intune.config_manager_modern_apps` | boolean | windows, macos, ios, android |\n| `intune.config_manager_resource_access` | boolean | windows, macos, ios, android |\n| `intune.config_manager_windows_update_for_business` | boolean | windows, macos, ios, android |\n| `intune.device_category_display_name` | string | windows, macos, ios, android |\n| `intune.device_enrollment_type` | enum_string | windows, macos, ios, android |\n| `intune.device_name` | string | windows, macos, ios, android |\n| `intune.device_registration_state` | enum_string | windows, macos, ios, android |\n| `intune.eas_activated` | boolean | windows, macos, ios, android |\n| `intune.eas_activated_at` | datetime | windows, macos, ios, android |\n| `intune.eas_device_id` | string | windows, macos, ios, android |\n| `intune.email_address` | string | windows, macos, ios, android |\n| `intune.enrolled` | boolean | windows, macos, ios, android |\n| `intune.enrolled_at` | datetime | windows, macos, ios, android |\n| `intune.enrollment_profile_name` | string | windows, macos, ios, android |\n| `intune.entra_device_id` | string | windows, macos, ios, android |\n| `intune.entra_registered` | boolean | windows, macos, ios, android |\n| `intune.ethernet_mac_address` | string | windows, macos, ios, android |\n| `intune.exchange_access_state` | enum_string | windows, macos, ios, android |\n| `intune.exchange_access_state_reason` | enum_string | windows, macos, ios, android |\n| `intune.exchange_last_successful_sync_at` | datetime | windows, macos, ios, android |\n| `intune.free_storage_space_bytes` | integer | windows, macos, ios, android |\n| `intune.iccid` | string | windows, macos, ios, android |\n| `intune.imei` | string | windows, macos, ios, android |\n| `intune.intune_id` | string | windows, macos, ios, android |\n| `intune.is_encrypted` | boolean | windows, macos, ios, android |\n| `intune.is_supervised` | boolean | macos, ios |\n| `intune.jail_broken` | boolean | ios, android |\n| `intune.last_sync_at` | datetime | windows, macos, ios, android |\n| `intune.managed_device_name` | string | windows, macos, ios, android |\n| `intune.managed_device_owner_type` | enum_string | windows, macos, ios, android |\n| `intune.management_agent` | enum_string | windows, macos, ios, android |\n| `intune.management_certificate_expires_at` | datetime | windows, macos, ios, android |\n| `intune.management_state` | enum_string | windows, macos, ios, android |\n| `intune.manufacturer` | string | windows, macos, ios, android |\n| `intune.meid` | string | windows, macos, ios, android |\n| `intune.model` | string | windows, macos, ios, android |\n| `intune.notes` | string | windows, macos, ios, android |\n| `intune.operating_system` | string | windows, macos, ios, android |\n| `intune.os_up_to_date` | boolean | windows, macos, ios, android |\n| `intune.os_version` | version | windows, macos, ios, android |\n| `intune.partner_reported_threat_state` | enum_string | windows, macos, ios, android |\n| `intune.phone_number` | string | windows, macos, ios, android |\n| `intune.physical_memory_bytes` | integer | windows, macos, ios, android |\n| `intune.require_user_enrollment_approval` | boolean | windows, macos, ios, android |\n| `intune.serial_number` | string | windows, macos, ios, android |\n| `intune.subscriber_carrier` | string | windows, macos, ios, android |\n| `intune.total_storage_space_bytes` | integer | windows, macos, ios, android |\n| `intune.udid` | string | windows, macos, ios, android |\n| `intune.user_display_name` | string | windows, macos, ios, android |\n| `intune.user_id` | string | windows, macos, ios, android |\n| `intune.user_principal_name` | string | windows, macos, ios, android |\n| `intune.wifi_mac_address` | string | windows, macos, ios, android |\n\n### iru fields\n\n| Field | Type | Platforms |\n| --- | --- | --- |\n| `iru.activation_lock_allowed_while_supervised` | boolean | macos, ios |\n| `iru.activation_lock_bypass_code_failed` | boolean | macos, ios |\n| `iru.activation_lock_collected_at` | datetime | macos, ios |\n| `iru.activation_lock_supported` | boolean | macos, ios |\n| `iru.agent_installed` | boolean | macos, ios |\n| `iru.agent_version` | version | macos, ios |\n| `iru.any_signed_os` | boolean | macos, ios |\n| `iru.apple_silicon` | boolean | macos, ios |\n| `iru.asset_tag` | string | macos, ios |\n| `iru.blueprint_id` | string | macos, ios |\n| `iru.blueprint_name` | string | macos, ios |\n| `iru.bootstrap_token_auth` | boolean | macos, ios |\n| `iru.bootstrap_token_escrowed` | boolean | macos, ios |\n| `iru.cellular_technology` | enum_string | macos, ios |\n| `iru.data_roaming` | boolean | macos, ios |\n| `iru.device_activation_lock_enabled` | boolean | macos, ios |\n| `iru.device_capacity_gb` | float | macos, ios |\n| `iru.device_family` | enum_string | macos, ios |\n| `iru.device_name` | string | macos, ios |\n| `iru.display_os_version` | version | macos, ios |\n| `iru.enrolled` | boolean | macos, ios |\n| `iru.external_boot_level` | enum_string | macos |\n| `iru.filevault_collected_at` | datetime | macos, ios |\n| `iru.filevault_enabled` | boolean | macos |\n| `iru.filevault_key_escrowed` | boolean | macos, ios |\n| `iru.filevault_key_rotation_scheduled_at` | datetime | macos, ios |\n| `iru.filevault_key_type` | enum_string | macos |\n| `iru.filevault_regeneration_needed` | boolean | macos, ios |\n| `iru.firewall_allow_signed_applications` | boolean | macos, ios |\n| `iru.firewall_block_all_incoming` | boolean | macos, ios |\n| `iru.firewall_collected_at` | datetime | macos, ios |\n| `iru.firewall_enabled` | boolean | macos |\n| `iru.firewall_logging` | boolean | macos, ios |\n| `iru.firewall_logging_option` | enum_string | macos |\n| `iru.firewall_stealth_mode` | boolean | macos, ios |\n| `iru.firewall_unloading` | boolean | macos, ios |\n| `iru.firewall_version` | version | macos |\n| `iru.first_enrolled_at` | datetime | macos, ios |\n| `iru.gatekeeper_collected_at` | datetime | macos, ios |\n| `iru.gatekeeper_enabled` | boolean | macos |\n| `iru.gatekeeper_opaque_version` | version | macos |\n| `iru.gatekeeper_trusted_developers` | boolean | macos, ios |\n| `iru.gatekeeper_version` | version | macos |\n| `iru.host_name` | string | macos, ios |\n| `iru.hotspot` | boolean | macos, ios |\n| `iru.inventory_collected_at` | datetime | macos, ios |\n| `iru.iru_id` | string | macos, ios |\n| `iru.is_missing` | boolean | macos, ios |\n| `iru.is_removed` | boolean | macos, ios |\n| `iru.kext_requires_bootstrap_token` | boolean | macos, ios |\n| `iru.last_check_in_at` | datetime | macos, ios |\n| `iru.last_enrolled_at` | datetime | macos, ios |\n| `iru.local_hostname` | string | macos, ios |\n| `iru.lost_mode_status` | enum_string | macos, ios |\n| `iru.malware_removal_tool_version` | version | macos |\n| `iru.mdm_enabled` | boolean | macos, ios |\n| `iru.mdm_manages_kext` | boolean | macos, ios |\n| `iru.model` | string | macos, ios |\n| `iru.model_identifier` | string | macos, ios |\n| `iru.model_name` | string | macos, ios |\n| `iru.os_build` | string | macos, ios |\n| `iru.os_name` | string | macos, ios |\n| `iru.os_up_to_date` | boolean | macos, ios |\n| `iru.os_version` | version | macos, ios |\n| `iru.platform` | enum_string | macos, ios |\n| `iru.secure_boot_level` | enum_string | macos |\n| `iru.serial_number` | string | macos, ios |\n| `iru.shared_ipad` | boolean | macos, ios |\n| `iru.sip_enabled` | boolean | macos |\n| `iru.software_update_requires_bootstrap_token` | boolean | macos, ios |\n| `iru.ssv_enabled` | boolean | macos |\n| `iru.startup_settings_collected_at` | datetime | macos, ios |\n| `iru.supplemental_build_version` | string | macos, ios |\n| `iru.supplemental_os_version_extra` | version | macos, ios |\n| `iru.tags` | string_array | macos, ios |\n| `iru.user_activation_lock_enabled` | boolean | macos, ios |\n| `iru.user_email` | string | macos, ios |\n| `iru.user_id` | string | macos, ios |\n| `iru.user_is_archived` | boolean | macos, ios |\n| `iru.user_manages_kext` | boolean | macos, ios |\n| `iru.user_name` | string | macos, ios |\n| `iru.xprotect_version` | version | macos |\n\n### santa fields\n\n| Field | Type | Platforms |\n| --- | --- | --- |\n| `santa.configured_client_mode` | enum_string | macos |\n| `santa.enrolled` | boolean | macos |\n| `santa.first_seen_at` | datetime | macos |\n| `santa.hostname` | string | macos |\n| `santa.last_preflight_at` | datetime | macos |\n| `santa.last_preflight_ip` | ip | macos |\n| `santa.last_seen_client_mode` | enum_string | macos |\n| `santa.last_sync_at` | datetime | macos |\n| `santa.machine_model` | string | macos |\n| `santa.os_build` | string | macos |\n| `santa.os_type` | enum_string | macos |\n| `santa.os_up_to_date` | boolean | macos |\n| `santa.os_version` | version | macos |\n| `santa.primary_user` | string | macos |\n| `santa.primary_user_groups` | string_array | macos |\n| `santa.rule_sync_at` | datetime | macos |\n| `santa.santa_id` | string | macos |\n| `santa.santa_version` | version | macos |\n| `santa.santanetd_version` | version | macos |\n| `santa.serial_number` | string | macos |\n| `santa.sip_status` | integer | macos |\n| `santa.tags` | string_array | macos |\n| `santa.temporary_admin_mode_ends_at` | datetime | macos |\n| `santa.temporary_admin_mode_user` | string | macos |\n| `santa.temporary_monitor_mode_ends_at` | datetime | macos |\n\n### sentinelone fields\n\n| Field | Type | Platforms |\n| --- | --- | --- |\n| `sentinelone.account_name` | string | windows, macos, linux |\n| `sentinelone.active_protection` | string_array | windows, macos, linux |\n| `sentinelone.active_threats` | integer | windows, macos, linux |\n| `sentinelone.ad_computer_distinguished_name` | string | windows, macos, linux |\n| `sentinelone.ad_computer_member_of` | string_array | windows, macos, linux |\n| `sentinelone.ad_last_user_distinguished_name` | string | windows, macos, linux |\n| `sentinelone.ad_last_user_member_of` | string_array | windows, macos, linux |\n| `sentinelone.ad_mail` | string | windows, macos, linux |\n| `sentinelone.ad_user_principal_name` | string | windows, macos, linux |\n| `sentinelone.agent_version` | version | windows, macos, linux |\n| `sentinelone.allow_remote_shell` | boolean | windows, macos, linux |\n| `sentinelone.apps_vulnerability_status` | enum_string | windows, macos, linux |\n| `sentinelone.cloud_providers` | json | windows, macos, linux |\n| `sentinelone.computer_name` | string | windows, macos, linux |\n| `sentinelone.console_migration_status` | enum_string | windows, macos, linux |\n| `sentinelone.core_count` | integer | windows, macos, linux |\n| `sentinelone.cpu_count` | integer | windows, macos, linux |\n| `sentinelone.cpu_id` | string | windows, macos, linux |\n| `sentinelone.detection_state` | enum_string | windows, macos, linux |\n| `sentinelone.domain` | string | windows, macos, linux |\n| `sentinelone.encrypted_applications` | boolean | windows, macos, linux |\n| `sentinelone.enrolled` | boolean | windows, macos, linux |\n| `sentinelone.external_id` | string | windows, macos, linux |\n| `sentinelone.external_ip` | ip | windows, macos, linux |\n| `sentinelone.firewall_enabled` | boolean | windows, macos, linux |\n| `sentinelone.first_full_mode_at` | datetime | windows, macos, linux |\n| `sentinelone.full_disk_scan_updated_at` | datetime | windows, macos, linux |\n| `sentinelone.group_id` | string | windows, macos, linux |\n| `sentinelone.group_ip` | string | windows, macos, linux |\n| `sentinelone.group_name` | string | windows, macos, linux |\n| `sentinelone.has_containerized_workload` | boolean | windows, macos, linux |\n| `sentinelone.in_remote_shell_session` | boolean | windows, macos, linux |\n| `sentinelone.infected` | boolean | windows, macos, linux |\n| `sentinelone.installer_type` | enum_string | windows, macos, linux |\n| `sentinelone.is_active` | boolean | windows, macos, linux |\n| `sentinelone.is_ad_connector` | boolean | windows, macos, linux |\n| `sentinelone.is_decommissioned` | boolean | windows, macos, linux |\n| `sentinelone.is_hyper_automate` | boolean | windows, macos, linux |\n| `sentinelone.is_pending_uninstall` | boolean | windows, macos, linux |\n| `sentinelone.is_uninstalled` | boolean | windows, macos, linux |\n| `sentinelone.is_up_to_date` | boolean | windows, macos, linux |\n| `sentinelone.last_active_at` | datetime | windows, macos, linux |\n| `sentinelone.last_ip_to_management` | ip | windows, macos, linux |\n| `sentinelone.last_logged_in_user_name` | string | windows, macos, linux |\n| `sentinelone.last_successful_scan_at` | datetime | windows, macos, linux |\n| `sentinelone.location_enabled` | boolean | windows, macos, linux |\n| `sentinelone.location_type` | enum_string | windows, macos, linux |\n| `sentinelone.locations` | json | windows, macos, linux |\n| `sentinelone.machine_sid` | string | windows, macos, linux |\n| `sentinelone.machine_type` | enum_string | windows, macos, linux |\n| `sentinelone.missing_permissions` | string_array | windows, macos, linux |\n| `sentinelone.mitigation_mode` | enum_string | windows, macos, linux |\n| `sentinelone.mitigation_mode_suspicious` | enum_string | windows, macos, linux |\n| `sentinelone.model_name` | string | windows, macos, linux |\n| `sentinelone.network_interfaces` | json | windows, macos, linux |\n| `sentinelone.network_quarantine_enabled` | boolean | windows, macos, linux |\n| `sentinelone.network_status` | enum_string | windows, macos, linux |\n| `sentinelone.operational_state` | enum_string | windows, macos, linux |\n| `sentinelone.operational_state_expires_at` | datetime | windows, macos, linux |\n| `sentinelone.os_arch` | enum_string | windows, macos, linux |\n| `sentinelone.os_name` | string | windows, macos, linux |\n| `sentinelone.os_revision` | version | windows, macos, linux |\n| `sentinelone.os_start_time` | datetime | windows, macos, linux |\n| `sentinelone.os_type` | enum_string | windows, macos, linux |\n| `sentinelone.os_up_to_date` | boolean | windows, macos |\n| `sentinelone.os_username` | string | windows, macos, linux |\n| `sentinelone.protected_containers_count` | integer | windows, macos, linux |\n| `sentinelone.protected_pods_count` | integer | windows, macos, linux |\n| `sentinelone.protected_tasks_count` | integer | windows, macos, linux |\n| `sentinelone.proxy_console` | boolean | windows, macos, linux |\n| `sentinelone.proxy_deep_visibility` | boolean | windows, macos, linux |\n| `sentinelone.proxy_method` | enum_string | windows, macos, linux |\n| `sentinelone.proxy_pac_file_usage` | boolean | windows, macos, linux |\n| `sentinelone.ranger_status` | enum_string | windows, macos, linux |\n| `sentinelone.ranger_version` | version | windows, macos, linux |\n| `sentinelone.registered_at` | datetime | windows, macos, linux |\n| `sentinelone.remote_profiling_state` | enum_string | windows, macos, linux |\n| `sentinelone.remote_profiling_state_expires_at` | datetime | windows, macos, linux |\n| `sentinelone.scan_aborted_at` | datetime | windows, macos, linux |\n| `sentinelone.scan_finished_at` | datetime | windows, macos, linux |\n| `sentinelone.scan_started_at` | datetime | windows, macos, linux |\n| `sentinelone.scan_status` | enum_string | windows, macos, linux |\n| `sentinelone.sentinelone_account_id` | string | windows, macos, linux |\n| `sentinelone.sentinelone_id` | string | windows, macos, linux |\n| `sentinelone.serial_number` | string | windows, macos, linux |\n| `sentinelone.site_id` | string | windows, macos, linux |\n| `sentinelone.site_name` | string | windows, macos, linux |\n| `sentinelone.storage_name` | string | windows, macos, linux |\n| `sentinelone.storage_type` | string | windows, macos, linux |\n| `sentinelone.tags` | json | windows, macos, linux |\n| `sentinelone.threat_reboot_required` | boolean | windows, macos, linux |\n| `sentinelone.total_memory` | integer | windows, macos, linux |\n| `sentinelone.user_actions_needed` | string_array | windows, macos, linux |\n| `sentinelone.uuid` | string | windows, macos, linux |\n\n### sophos fields\n\n| Field | Type | Platforms |\n| --- | --- | --- |\n| `sophos.assigned_products` | json | windows, macos, linux |\n| `sophos.associated_person_id` | string | windows, macos, linux |\n| `sophos.associated_person_name` | string | windows, macos, linux |\n| `sophos.associated_person_via_login` | string | windows, macos, linux |\n| `sophos.cloned` | boolean | windows, macos, linux |\n| `sophos.cloud_instance_id` | string | windows, macos, linux |\n| `sophos.cloud_provider` | enum_string | windows, macos, linux |\n| `sophos.device_software` | json | windows, macos, linux |\n| `sophos.encryption_overall_status` | enum_string | windows, macos, linux |\n| `sophos.encryption_volumes` | json | windows, macos, linux |\n| `sophos.enrolled` | boolean | windows, macos, linux |\n| `sophos.group_hierarchy` | json | windows, macos, linux |\n| `sophos.group_id` | string | windows, macos, linux |\n| `sophos.group_name` | string | windows, macos, linux |\n| `sophos.health_overall` | enum_string | windows, macos, linux |\n| `sophos.health_service_details` | json | windows, macos, linux |\n| `sophos.health_services_status` | enum_string | windows, macos, linux |\n| `sophos.health_threats_status` | enum_string | windows, macos, linux |\n| `sophos.hostname` | string | windows, macos, linux |\n| `sophos.ipv4_addresses` | string_array | windows, macos, linux |\n| `sophos.ipv6_addresses` | string_array | windows, macos, linux |\n| `sophos.isolation_admin_isolated` | boolean | windows, macos, linux |\n| `sophos.isolation_self_isolated` | boolean | windows, macos, linux |\n| `sophos.isolation_status` | enum_string | windows, macos, linux |\n| `sophos.last_agent_update_at` | datetime | windows, macos, linux |\n| `sophos.last_os_update_at` | datetime | windows, macos, linux |\n| `sophos.last_seen_at` | datetime | windows, macos, linux |\n| `sophos.lockdown_status` | enum_string | windows, macos, linux |\n| `sophos.mac_addresses` | string_array | windows, macos, linux |\n| `sophos.online` | boolean | windows, macos, linux |\n| `sophos.os_build` | integer | windows, macos, linux |\n| `sophos.os_is_server` | boolean | windows, macos, linux |\n| `sophos.os_major_version` | integer | windows, macos, linux |\n| `sophos.os_minor_version` | integer | windows, macos, linux |\n| `sophos.os_name` | string | windows, macos, linux |\n| `sophos.os_platform` | enum_string | windows, macos, linux |\n| `sophos.os_up_to_date` | boolean | macos |\n| `sophos.packages` | json | windows, macos, linux |\n| `sophos.serial_number` | string | windows, macos, linux |\n| `sophos.sophos_id` | string | windows, macos, linux |\n| `sophos.tags` | json | windows, macos, linux |\n| `sophos.tamper_protection_enabled` | boolean | windows, macos, linux |\n| `sophos.tamper_protection_supported` | boolean | windows, macos, linux |\n| `sophos.type` | enum_string | windows, macos, linux |",
  jsonSchemaExamples: [
    {
      and: [
        { field: 'intune.enrolled', op: 'is', value: true },
        { field: 'intune.compliance_state', op: 'is', rows: 'all', value: 'compliant' },
        { field: 'intune.last_sync_at', op: 'within_last', value: 'PT24H' },
        {
          or: [
            { field: 'firezone.last_seen_version', op: 'gte', value: '@latest' },
            { not: { field: 'firezone.hostname', op: 'starts_with', value: 'test-' } },
          ],
        },
      ],
    },
  ],
})

export type PolicyPostureNode = Schema.Schema.Type<typeof PolicyPostureNodeSchema>

type PolicyPostureAndType = { and: readonly Schema.Schema.Type<typeof PolicyPostureNodeSchema>[] }

export const PolicyPostureAndSchema: Schema.Codec<PolicyPostureAndType, unknown> =
  Schema.StructWithRest(
    Schema.Struct({
      and: Schema.Array(Schema.suspend(() => PolicyPostureNodeSchema)).check(
        Schema.isMinLength(1),
        Schema.isMaxLength(100),
      ),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  )
    .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['and'].includes(key))))
    .annotate({
      description: 'Every applicable child expression must hold. Contains no other keys.',
    })

export type PolicyPostureAnd = Schema.Schema.Type<typeof PolicyPostureAndSchema>

type PolicyPostureOrType = { or: readonly Schema.Schema.Type<typeof PolicyPostureNodeSchema>[] }

export const PolicyPostureOrSchema: Schema.Codec<PolicyPostureOrType, unknown> =
  Schema.StructWithRest(
    Schema.Struct({
      or: Schema.Array(Schema.suspend(() => PolicyPostureNodeSchema)).check(
        Schema.isMinLength(1),
        Schema.isMaxLength(100),
      ),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  )
    .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['or'].includes(key))))
    .annotate({
      description: 'At least one applicable child expression must hold. Contains no other keys.',
    })

export type PolicyPostureOr = Schema.Schema.Type<typeof PolicyPostureOrSchema>

type PolicyPostureNotType = { not: Schema.Schema.Type<typeof PolicyPostureNodeSchema> }

export const PolicyPostureNotSchema: Schema.Codec<PolicyPostureNotType, unknown> =
  Schema.StructWithRest(Schema.Struct({ not: Schema.suspend(() => PolicyPostureNodeSchema) }), [
    Schema.Record(Schema.String, Schema.Unknown),
  ])
    .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['not'].includes(key))))
    .annotate({ description: 'Negates one applicable expression. Contains no other keys.' })

export type PolicyPostureNot = Schema.Schema.Type<typeof PolicyPostureNotSchema>

export const PolicyCreateParamsSchema = Schema.Struct({
  conditions: Schema.optionalKey(
    Schema.Array(PolicyConditionSchema).annotate({
      description: 'Conditions that must be satisfied for the Policy to grant access',
      jsonSchemaExamples: [
        [{ operator: 'is_in', property: 'remote_ip_location_region', values: ['US', 'CA'] }],
      ],
    }),
  ),
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Policy Description',
      jsonSchemaExamples: ['Policy to allow something'],
    }),
  ),
  device_trust: Schema.Literals(['none', 'organization'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('none')))
    .annotate({
      description:
        "The certificate the Client must present on its current connection. `none` asks for none. `organization` asks for one that chains to one of the account's trust anchors, and returns 422 when the account has no trust anchors.",
      jsonSchemaExamples: ['none'],
    }),
  flow_log_uploads_enabled: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(true)),
  ).annotate({
    description:
      'Whether flow logs are reported for connections authorized by this Policy. Defaults to true. Always false for Internet Resource policies.',
    jsonSchemaExamples: [true],
  }),
  group_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Group ID',
    jsonSchemaExamples: ['88eae9ce-9179-48c6-8430-770e38dd4775'],
  }),
  is_disabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'Whether the Policy is disabled. A disabled Policy grants no access but is otherwise retained. Defaults to false.',
    jsonSchemaExamples: [false],
  }),
  postures: Schema.optionalKey(
    Schema.NullOr(Schema.Union([PolicyPostureNodeSchema, Schema.NullOr(Schema.Null)])).annotate({
      description:
        "Device posture expression required in addition to every entry in conditions. Omit or set to null for no posture requirement. A non-null expression requires the account's device_posture entitlement (Enterprise); otherwise returns HTTP 403. See PolicyPostureNode for fields, operators, platform behavior, and limits.",
      jsonSchemaExamples: [
        {
          and: [
            { field: 'intune.enrolled', op: 'is', value: true },
            { field: 'intune.compliance_state', op: 'is', rows: 'all', value: 'compliant' },
            { field: 'intune.last_sync_at', op: 'within_last', value: 'PT24H' },
            {
              or: [
                { field: 'firezone.last_seen_version', op: 'gte', value: '@latest' },
                { not: { field: 'firezone.hostname', op: 'starts_with', value: 'test-' } },
              ],
            },
          ],
        },
      ],
    }),
  ),
  require_attestation: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description:
      'Deprecated: use `device_trust`. `true` is `organization` and `false` is `none`. Ignored when `device_trust` is also given.',
    jsonSchemaExamples: [false],
    jsonSchemaDeprecated: true,
  }),
  resource_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Resource ID',
    jsonSchemaExamples: ['a9f60587-793c-46ae-8525-597f43ab2fb1'],
  }),
}).annotate({ description: 'Policy attributes accepted when creating a Policy' })

export type PolicyCreateParams = Schema.Schema.Type<typeof PolicyCreateParamsSchema>

export const StringListProviderComparisonSchema = Schema.StructWithRest(
  Schema.Struct({
    field: Schema.Literals([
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
    ]).annotate({ description: 'string field; see PolicyPostureNode for platform applicability' }),
    op: Schema.Literals(['is_in', 'is_not_in']),
    rows: Schema.Literals(['any', 'all'])
      .pipe(Schema.withDecodingDefault(Effect.succeed('any')))
      .annotate({
        description: 'Match any or every provider row; applies to this leaf independently',
      }),
    value: Schema.Array(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 1024, {
          expected: 'a string of at most 1024 characters',
        }),
      ),
    ).check(Schema.isMinLength(1), Schema.isMaxLength(100)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['field', 'op', 'rows', 'value'].includes(key)),
  ),
)

export type StringListProviderComparison = Schema.Schema.Type<
  typeof StringListProviderComparisonSchema
>

export const SantaDeviceSchema = Schema.Struct({
  account_id: Schema.String.check(Schema.isUUID()),
  configured_client_mode: Schema.NullOr(Schema.String),
  first_seen_at: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  hostname: Schema.NullOr(Schema.String),
  id: Schema.String.check(Schema.isUUID()),
  inserted_at: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  last_preflight_at: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  last_preflight_ip: Schema.NullOr(Schema.String),
  last_seen_client_mode: Schema.NullOr(Schema.String),
  last_sync_at: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  machine_model: Schema.NullOr(Schema.String),
  os_build: Schema.NullOr(Schema.String),
  os_type: Schema.NullOr(Schema.String),
  os_version: Schema.NullOr(Schema.String),
  posture_provider_id: Schema.String.check(Schema.isUUID()),
  primary_user: Schema.NullOr(Schema.String),
  primary_user_groups: Schema.NullOr(Schema.Array(Schema.String)),
  rule_sync_at: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  santa_id: Schema.String,
  santa_version: Schema.NullOr(Schema.String),
  santanetd_version: Schema.NullOr(Schema.String),
  serial_number: Schema.NullOr(Schema.String),
  sip_status: Schema.NullOr(Schema.Number.check(Schema.isInt())),
  synced_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  tags: Schema.NullOr(Schema.Array(Schema.String)),
  temporary_admin_mode_ends_at: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  temporary_admin_mode_user: Schema.NullOr(Schema.String),
  temporary_monitor_mode_ends_at: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  updated_at: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
}).annotate({ description: 'Santa host synced from North Pole Security Workshop' })

export type SantaDevice = Schema.Schema.Type<typeof SantaDeviceSchema>

export const IntunePostureProviderSchema = Schema.Struct({
  account_id: Schema.String.check(Schema.isUUID()),
  disabled_reason: Schema.NullOr(Schema.String),
  error_message: Schema.NullOr(Schema.String),
  errored_at: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  id: Schema.String.check(Schema.isUUID()),
  inserted_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  is_disabled: Schema.Boolean,
  is_verified: Schema.Boolean,
  name: Schema.String,
  synced_at: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  tenant_id: Schema.String,
  type: Schema.Literal('intune'),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
}).annotate({ description: 'Microsoft Intune posture provider' })

export type IntunePostureProvider = Schema.Schema.Type<typeof IntunePostureProviderSchema>

export const IntunePostureProviderListResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(IntunePostureProviderSchema)),
  metadata: Schema.optionalKey(PaginationMetadataSchema),
})

export type IntunePostureProviderListResponse = Schema.Schema.Type<
  typeof IntunePostureProviderListResponseSchema
>

export const DatetimeScalarProviderComparisonSchema = Schema.StructWithRest(
  Schema.Struct({
    field: Schema.Literals([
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
    ]).annotate({
      description: 'datetime field; see PolicyPostureNode for platform applicability',
    }),
    op: Schema.Literals(['before', 'after']),
    rows: Schema.Literals(['any', 'all'])
      .pipe(Schema.withDecodingDefault(Effect.succeed('any')))
      .annotate({
        description: 'Match any or every provider row; applies to this leaf independently',
      }),
    value: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      Schema.makeFilter((input) => [...input].length <= 1024, {
        expected: 'a string of at most 1024 characters',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['field', 'op', 'rows', 'value'].includes(key)),
  ),
)

export type DatetimeScalarProviderComparison = Schema.Schema.Type<
  typeof DatetimeScalarProviderComparisonSchema
>

export const SantaPostureProviderSchema = Schema.Struct({
  account_id: Schema.String.check(Schema.isUUID()),
  api_url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  disabled_reason: Schema.NullOr(Schema.String),
  error_message: Schema.NullOr(Schema.String),
  errored_at: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  id: Schema.String.check(Schema.isUUID()),
  inserted_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  is_disabled: Schema.Boolean,
  is_verified: Schema.Boolean,
  name: Schema.String,
  synced_at: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  type: Schema.Literal('santa'),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
}).annotate({ description: 'Santa posture provider backed by North Pole Security Workshop' })

export type SantaPostureProvider = Schema.Schema.Type<typeof SantaPostureProviderSchema>

export const VersionScalarProviderComparisonSchema = Schema.StructWithRest(
  Schema.Struct({
    field: Schema.Literals([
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
    ]).annotate({ description: 'version field; see PolicyPostureNode for platform applicability' }),
    op: Schema.Literals(['is', 'is_not', 'gt', 'gte', 'lt', 'lte']),
    rows: Schema.Literals(['any', 'all'])
      .pipe(Schema.withDecodingDefault(Effect.succeed('any')))
      .annotate({
        description: 'Match any or every provider row; applies to this leaf independently',
      }),
    value: Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 1024, {
        expected: 'a string of at most 1024 characters',
      }),
    ).annotate({
      description: 'Segment-wise version, or @latest for firezone.last_seen_version only',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['field', 'op', 'rows', 'value'].includes(key)),
  ),
)

export type VersionScalarProviderComparison = Schema.Schema.Type<
  typeof VersionScalarProviderComparisonSchema
>

export const BooleanScalarProviderComparisonSchema = Schema.StructWithRest(
  Schema.Struct({
    field: Schema.Literals([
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
    ]).annotate({ description: 'boolean field; see PolicyPostureNode for platform applicability' }),
    op: Schema.Literal('is'),
    rows: Schema.Literals(['any', 'all'])
      .pipe(Schema.withDecodingDefault(Effect.succeed('any')))
      .annotate({
        description: 'Match any or every provider row; applies to this leaf independently',
      }),
    value: Schema.Boolean,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['field', 'op', 'rows', 'value'].includes(key)),
  ),
)

export type BooleanScalarProviderComparison = Schema.Schema.Type<
  typeof BooleanScalarProviderComparisonSchema
>

export const StringArrayScalarProviderComparisonSchema = Schema.StructWithRest(
  Schema.Struct({
    field: Schema.Literals([
      'defender.machine_tags',
      'iru.tags',
      'santa.primary_user_groups',
      'santa.tags',
      'sentinelone.active_protection',
      'sentinelone.ad_computer_member_of',
      'sentinelone.ad_last_user_member_of',
      'sentinelone.missing_permissions',
      'sentinelone.user_actions_needed',
      'sophos.ipv4_addresses',
      'sophos.ipv6_addresses',
      'sophos.mac_addresses',
    ]).annotate({
      description: 'string_array field; see PolicyPostureNode for platform applicability',
    }),
    op: Schema.Literals(['contains', 'does_not_contain']),
    rows: Schema.Literals(['any', 'all'])
      .pipe(Schema.withDecodingDefault(Effect.succeed('any')))
      .annotate({
        description: 'Match any or every provider row; applies to this leaf independently',
      }),
    value: Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 1024, {
        expected: 'a string of at most 1024 characters',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['field', 'op', 'rows', 'value'].includes(key)),
  ),
)

export type StringArrayScalarProviderComparison = Schema.Schema.Type<
  typeof StringArrayScalarProviderComparisonSchema
>

export const OktaAuthProviderSchema = Schema.Struct({
  account_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Account ID',
    jsonSchemaExamples: ['5e6f7d8c-9b0a-1c2d-3e4f-5a6b7c8d9e0f'],
  }),
  client_id: Schema.String.annotate({
    description: 'Client ID',
    jsonSchemaExamples: ['0oa1b2c3d4e5EXAMPLE'],
  }),
  client_session_lifetime_secs: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
    description: 'Client session lifetime in seconds. Null when the account default applies.',
    jsonSchemaExamples: [604800],
  }),
  context: Schema.Literals(['clients_and_portal', 'clients_only', 'portal_only']).annotate({
    description: 'Context',
    jsonSchemaExamples: ['clients_and_portal'],
  }),
  id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Provider ID',
    jsonSchemaExamples: ['42a7f82f-831a-4a9d-8f17-c66c2bb6e205'],
  }),
  inserted_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Creation timestamp', jsonSchemaExamples: ['2025-01-01T00:00:00Z'] }),
  is_default: Schema.Boolean.annotate({
    description: 'Whether provider is default',
    jsonSchemaExamples: [false],
  }),
  is_disabled: Schema.Boolean.annotate({
    description: 'Whether provider is disabled',
    jsonSchemaExamples: [false],
  }),
  issuer: Schema.String.annotate({
    description: 'Issuer',
    jsonSchemaExamples: ['https://example.okta.com'],
  }),
  name: Schema.String.annotate({ description: 'Provider name', jsonSchemaExamples: ['Okta'] }),
  okta_domain: Schema.String.annotate({
    description: 'Okta domain',
    jsonSchemaExamples: ['example.okta.com'],
  }),
  portal_session_lifetime_secs: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
    description: 'Portal session lifetime in seconds. Null when the account default applies.',
    jsonSchemaExamples: [28800],
  }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Update timestamp', jsonSchemaExamples: ['2025-01-15T10:30:00Z'] }),
}).annotate({ description: 'Okta Auth Provider' })

export type OktaAuthProvider = Schema.Schema.Type<typeof OktaAuthProviderSchema>

export const GatewaySchema = Schema.Struct({
  gateway_token_id: Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
    description:
      'ID of the token this Gateway last connected with. Null until the Gateway connects for the first time.',
    jsonSchemaExamples: ['0642e09d-b3a2-47e4-9cd1-c2195faeeb67'],
  }),
  id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Gateway ID',
    jsonSchemaExamples: ['42a7f82f-831a-4a9d-8f17-c66c2bb6e205'],
  }),
  ipv4: Schema.String.annotate({
    description: 'Tunnel IPv4 address (see last_seen_remote_ip for the public IP)',
    jsonSchemaExamples: ['100.64.0.1'],
  }),
  ipv6: Schema.String.annotate({
    description: 'Tunnel IPv6 address (see last_seen_remote_ip for the public IP)',
    jsonSchemaExamples: ['fd00:2021:1111::1'],
  }),
  last_seen_at: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ).annotate({
    description: 'Timestamp of the latest connection',
    jsonSchemaExamples: ['2025-01-01T00:00:00Z'],
  }),
  last_seen_remote_ip: Schema.NullOr(Schema.String).annotate({
    description: 'Remote IP from the latest session',
    jsonSchemaExamples: ['198.51.100.10'],
  }),
  last_seen_remote_ip_location_city: Schema.NullOr(Schema.String).annotate({
    description: 'Remote IP city from the latest session',
    jsonSchemaExamples: ['San Francisco'],
  }),
  last_seen_remote_ip_location_lat: Schema.NullOr(Schema.Number).annotate({
    description: 'Remote IP latitude from the latest session',
    jsonSchemaExamples: [37.7749],
  }),
  last_seen_remote_ip_location_lon: Schema.NullOr(Schema.Number).annotate({
    description: 'Remote IP longitude from the latest session',
    jsonSchemaExamples: [-122.4194],
  }),
  last_seen_remote_ip_location_region: Schema.NullOr(Schema.String).annotate({
    description: 'Remote IP region from the latest session',
    jsonSchemaExamples: ['US-CA'],
  }),
  last_seen_user_agent: Schema.NullOr(Schema.String).annotate({
    description: 'User agent from the latest session',
    jsonSchemaExamples: ['Linux/6.1.0 connlib/1.5.0'],
  }),
  last_seen_version: Schema.NullOr(Schema.String).annotate({
    description: 'Gateway version from the latest session',
    jsonSchemaExamples: ['1.5.0'],
  }),
  name: Schema.String.annotate({
    description: 'Gateway Name',
    jsonSchemaExamples: ['vpc-us-east'],
  }),
  online: Schema.Boolean.annotate({
    description: 'Online status of Gateway',
    jsonSchemaExamples: [true],
  }),
  public_key: Schema.NullOr(Schema.String).annotate({
    description: 'WireGuard public key from the latest session',
    jsonSchemaExamples: ['WdKAyoA45xJllRUYnFhI5+Y4EjSTs50MzYYHfrIhVAc='],
  }),
  rotated_at: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ).annotate({
    description:
      'When the token identified by `gateway_token_id` was rotated out. Null in the normal case. When set, a replacement token has been minted and this one stays valid only until the Gateway connects with the replacement or 4 hours elapse from this timestamp, whichever comes first - so a non-null value means a rotation is pending and the Gateway has not picked it up yet.',
  }),
}).annotate({ description: 'Gateway' })

export type Gateway = Schema.Schema.Type<typeof GatewaySchema>

export const GatewayResponseSchema = Schema.Struct({
  data: Schema.optionalKey(GatewaySchema),
}).annotate({ description: 'Response schema for single Gateway' })

export type GatewayResponse = Schema.Schema.Type<typeof GatewayResponseSchema>

export const DeviceMembershipCriteriaSchema = Schema.Union([
  Schema.StructWithRest(
    Schema.Struct({
      device: Schema.StructWithRest(
        Schema.Struct({
          field: Schema.Literal('id'),
          op: Schema.Literal('in'),
          value: Schema.Array(Schema.String.check(Schema.isUUID())).annotate({
            description: 'Client IDs',
          }),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['field', 'op', 'value'].includes(key)),
        ),
      ),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  )
    .check(
      Schema.makeFilter((input) => Object.keys(input).every((key) => ['device'].includes(key))),
    )
    .annotate({
      description: 'Exactly the Clients named',
      jsonSchemaExamples: [
        {
          device: {
            field: 'id',
            op: 'in',
            value: ['7cb89288-1fb3-433e-a522-2d087e45988d', 'cc9f561a-444d-4083-ab38-0abc6cf2314c'],
          },
        },
      ],
    }),
  Schema.StructWithRest(
    Schema.Struct({
      device: Schema.StructWithRest(
        Schema.Struct({
          field: Schema.Literal('actor_id'),
          op: Schema.Literal('eq'),
          value: Schema.StructWithRest(Schema.Struct({ subject: Schema.Literal('actor_id') }), [
            Schema.Record(Schema.String, Schema.Unknown),
          ]).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['subject'].includes(key)),
            ),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['field', 'op', 'value'].includes(key)),
        ),
      ),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  )
    .check(
      Schema.makeFilter((input) => Object.keys(input).every((key) => ['device'].includes(key))),
    )
    .annotate({
      description: 'The Clients of the Actor asking for access',
      jsonSchemaExamples: [
        { device: { field: 'actor_id', op: 'eq', value: { subject: 'actor_id' } } },
      ],
    }),
  Schema.StructWithRest(
    Schema.Struct({
      device: Schema.StructWithRest(
        Schema.Struct({
          field: Schema.Literal('account_id'),
          op: Schema.Literal('eq'),
          value: Schema.StructWithRest(Schema.Struct({ subject: Schema.Literal('account_id') }), [
            Schema.Record(Schema.String, Schema.Unknown),
          ]).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['subject'].includes(key)),
            ),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['field', 'op', 'value'].includes(key)),
        ),
      ),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  )
    .check(
      Schema.makeFilter((input) => Object.keys(input).every((key) => ['device'].includes(key))),
    )
    .annotate({
      description: 'Every Client in the Account',
      jsonSchemaExamples: [
        { device: { field: 'account_id', op: 'eq', value: { subject: 'account_id' } } },
      ],
    }),
  Schema.StructWithRest(
    Schema.Struct({
      actor_group: Schema.StructWithRest(
        Schema.Struct({
          field: Schema.Literal('id'),
          op: Schema.Literal('eq'),
          value: Schema.String.check(Schema.isUUID()).annotate({ description: 'Group ID' }),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['field', 'op', 'value'].includes(key)),
        ),
      ),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  )
    .check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['actor_group'].includes(key)),
      ),
    )
    .annotate({
      description: 'The Clients of every Actor in one Group',
      jsonSchemaExamples: [
        { actor_group: { field: 'id', op: 'eq', value: 'b3a1c6e2-5f4d-4e7a-9c8b-1d2e3f4a5b6c' } },
      ],
    }),
]).annotate({
  description:
    'Who a `device_pool` Resource holds. Required for a device pool, absent for every\nother Resource type.\n\nThe object has exactly one key, naming where the field lives: `device` is the\nClient row itself, and `actor_group` is a group the Client\'s owner belongs to.\nThe value is one rule comparing a field against either a literal or an attribute\nof the Actor asking for access. More sources can be added later without changing\nthe rules already stored.\n\nThe four rules the API accepts, and who each one holds:\n\n    {"device": {"field": "id", "op": "in", "value": ["<client id>", ...]}}\n    {"device": {"field": "actor_id", "op": "eq", "value": {"subject": "actor_id"}}}\n    {"device": {"field": "account_id", "op": "eq", "value": {"subject": "account_id"}}}\n    {"actor_group": {"field": "id", "op": "eq", "value": "<group id>"}}\n\nIn order: exactly the Clients named, the asking Actor\'s own Clients, every Client\nin the Account, and the Clients of every Actor in one Group.\n\nEditing the list of Clients the first rule names drops the connections to the\nClients removed and leaves every other connection through the pool alone.\n\nEvery other change to this field is a breaking update, because any Client can move\nin or out of the pool: every active connection through the pool is dropped, and\nClients reconnect to the members they may still reach.\n\nClients older than the device-pool protocol only understand a pool that names its\nmembers, so they are sent the first rule and never the other three.\n',
  jsonSchemaExamples: [{ device: { field: 'actor_id', op: 'eq', value: { subject: 'actor_id' } } }],
})

export type DeviceMembershipCriteria = Schema.Schema.Type<typeof DeviceMembershipCriteriaSchema>

export const ResourceFilterSchema = Schema.Struct({
  ports: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Port numbers or ranges (e.g. `80` or `8000 - 9000`) the filter allows. Not applicable to `icmp`.',
      jsonSchemaExamples: [['80', '443', '8000 - 9000']],
    }),
  ),
  protocol: Schema.Literals(['tcp', 'udp', 'icmp']).annotate({
    description: 'Transport protocol the filter applies to',
    jsonSchemaExamples: ['tcp'],
  }),
}).annotate({
  description: 'Traffic filter restricting the protocols and ports the Resource exposes',
})

export type ResourceFilter = Schema.Schema.Type<typeof ResourceFilterSchema>

export const ResourceCreateRequestSchema = Schema.Struct({
  resource: Schema.Struct({
    address: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'Resource address. Required for `cidr`, `ip` and `dns`. `device_pool` and `internet` Resources ignore it.',
        jsonSchemaExamples: ['10.0.0.10'],
      }),
    ),
    address_description: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Resource address description',
        jsonSchemaExamples: ['Production Database'],
      }),
    ),
    device_membership_criteria: Schema.optionalKey(DeviceMembershipCriteriaSchema),
    filters: Schema.optionalKey(
      Schema.Array(ResourceFilterSchema).annotate({
        description: 'Traffic filters restricting the protocols and ports the Resource exposes',
        jsonSchemaExamples: [[{ ports: ['5432'], protocol: 'tcp' }]],
      }),
    ),
    ip_stack: Schema.optionalKey(
      Schema.NullOr(Schema.Literals(['ipv4_only', 'ipv6_only', 'dual'])).annotate({
        description: 'IP stack type. Only supported for DNS resources.',
      }),
    ),
    name: Schema.String.annotate({ description: 'Resource name', jsonSchemaExamples: ['Prod DB'] }),
    site_id: Schema.optionalKey(
      Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
        description:
          'Site to connect the Resource to. Required for all types except `device_pool`, which takes none. The Internet Site is reserved for the Internet Resource and cannot be used.',
        jsonSchemaExamples: ['0642e09d-b3a2-47e4-9cd1-c2195faeeb67'],
      }),
    ),
    type: Schema.Literals(['cidr', 'ip', 'dns', 'internet', 'device_pool']).annotate({
      description:
        'Resource type. `internet` is accepted only in the Internet Site. `device_pool` takes no `site_id` and no `address`.',
      jsonSchemaExamples: ['ip'],
    }),
  }),
}).annotate({
  description:
    'POST body for creating a Resource. `site_id` is required for every type except `device_pool`, which needs `device_membership_criteria` instead.',
})

export type ResourceCreateRequest = Schema.Schema.Type<typeof ResourceCreateRequestSchema>

export const ClientTokenWithSecretSchema = Schema.Struct({
  actor_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Actor ID',
    jsonSchemaExamples: ['43a7f82f-831a-4a9d-8f17-c66c2bb6e205'],
  }),
  expires_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Expiration', jsonSchemaExamples: ['2025-01-15T12:34:56.789Z'] }),
  id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Client Token ID',
    jsonSchemaExamples: ['42a7f82f-831a-4a9d-8f17-c66c2bb6e205'],
  }),
  inserted_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Creation timestamp',
    jsonSchemaExamples: ['2025-01-15T12:34:56.789Z'],
  }),
  token: Schema.String.annotate({
    description: 'Encoded token secret',
    jsonSchemaExamples: ['secret-token-here'],
  }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Update timestamp', jsonSchemaExamples: ['2025-01-15T12:34:56.789Z'] }),
}).annotate({
  description:
    'Client Token as returned when it is created, including the encoded secret. The secret is shown once and cannot be retrieved later.',
})

export type ClientTokenWithSecret = Schema.Schema.Type<typeof ClientTokenWithSecretSchema>

export const ClientTokenCreateResponseSchema = Schema.Struct({
  data: Schema.optionalKey(ClientTokenWithSecretSchema),
}).annotate({ description: 'Response schema for a new Client Token' })

export type ClientTokenCreateResponse = Schema.Schema.Type<typeof ClientTokenCreateResponseSchema>

export const PostureFieldSchema = Schema.Struct({
  field: Schema.String.annotate({
    description: "Value for a leaf's `field`, as `<provider>.<attribute>`",
    jsonSchemaExamples: ['intune.compliance_state'],
  }),
  operators: Schema.Array(
    Schema.Literals([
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
    ]),
  ).annotate({
    description: "Values for a leaf's `op` that this field accepts",
    jsonSchemaExamples: [['is', 'is_not', 'exists', 'does_not_exist']],
  }),
  platforms: Schema.Array(
    Schema.Literals(['windows', 'macos', 'linux', 'ios', 'android']),
  ).annotate({
    description:
      "Platforms the field applies to. A leaf on this field is skipped when the device's provider records place it on any other platform.",
    jsonSchemaExamples: [['windows', 'macos', 'ios', 'android']],
  }),
  provider: Schema.Literals([
    'firezone',
    'intune',
    'iru',
    'defender',
    'santa',
    'sentinelone',
    'sophos',
  ]).annotate({ description: 'Provider the field comes from', jsonSchemaExamples: ['intune'] }),
  rows_supported: Schema.Boolean.annotate({
    description:
      'Whether a leaf on this field accepts `rows`. False for `firezone` fields, which describe exactly one connecting device.',
    jsonSchemaExamples: [true],
  }),
  type: Schema.Literals([
    'string',
    'enum_string',
    'boolean',
    'integer',
    'float',
    'version',
    'datetime',
    'ip',
    'ipv4',
    'ipv6',
    'string_array',
    'json',
  ]).annotate({
    description: 'Type of the field, which decides the operators and the value',
    jsonSchemaExamples: ['enum_string'],
  }),
}).annotate({ description: "A field a Policy's `postures` expression can test" })

export type PostureField = Schema.Schema.Type<typeof PostureFieldSchema>

export const DefenderPostureProviderSchema = Schema.Struct({
  account_id: Schema.String.check(Schema.isUUID()),
  disabled_reason: Schema.NullOr(Schema.String),
  error_message: Schema.NullOr(Schema.String),
  errored_at: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  id: Schema.String.check(Schema.isUUID()),
  inserted_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  is_disabled: Schema.Boolean,
  is_verified: Schema.Boolean,
  name: Schema.String,
  synced_at: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  tenant_id: Schema.String,
  type: Schema.Literal('defender'),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
}).annotate({ description: 'Microsoft Defender for Endpoint posture provider' })

export type DefenderPostureProvider = Schema.Schema.Type<typeof DefenderPostureProviderSchema>

export const GatewayCreateSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Gateway Name. Randomly generated when omitted.',
      jsonSchemaExamples: ['vpc-us-east'],
    }),
  ),
}).annotate({ description: 'Create schema for a single Gateway' })

export type GatewayCreate = Schema.Schema.Type<typeof GatewayCreateSchema>

export const GatewayCreateRequestSchema = Schema.Struct({
  gateway: Schema.optionalKey(GatewayCreateSchema),
  issue_token: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description:
      "Whether to mint the Gateway's token and return it in the response. Requires the `gateway_tokens:write` scope when true.\n",
  }),
}).annotate({ description: 'Request body for provisioning a Gateway' })

export type GatewayCreateRequest = Schema.Schema.Type<typeof GatewayCreateRequestSchema>

export const ClientTokenSchema = Schema.Struct({
  actor_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Actor ID',
    jsonSchemaExamples: ['43a7f82f-831a-4a9d-8f17-c66c2bb6e205'],
  }),
  expires_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Expiration', jsonSchemaExamples: ['2025-01-15T12:34:56.789Z'] }),
  id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Client Token ID',
    jsonSchemaExamples: ['42a7f82f-831a-4a9d-8f17-c66c2bb6e205'],
  }),
  inserted_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Creation timestamp',
    jsonSchemaExamples: ['2025-01-15T12:34:56.789Z'],
  }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Update timestamp', jsonSchemaExamples: ['2025-01-15T12:34:56.789Z'] }),
}).annotate({ description: 'Client Token metadata' })

export type ClientToken = Schema.Schema.Type<typeof ClientTokenSchema>

export const EntraAuthProviderSchema = Schema.Struct({
  account_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Account ID',
    jsonSchemaExamples: ['5e6f7d8c-9b0a-1c2d-3e4f-5a6b7c8d9e0f'],
  }),
  client_session_lifetime_secs: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
    description: 'Client session lifetime in seconds. Null when the account default applies.',
    jsonSchemaExamples: [604800],
  }),
  context: Schema.Literals(['clients_and_portal', 'clients_only', 'portal_only']).annotate({
    description: 'Context',
    jsonSchemaExamples: ['clients_and_portal'],
  }),
  email_claim: Schema.Literals(['email', 'upn', 'preferred_username']).annotate({
    description: 'OIDC claim to use as email',
    jsonSchemaExamples: ['upn'],
  }),
  id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Provider ID',
    jsonSchemaExamples: ['42a7f82f-831a-4a9d-8f17-c66c2bb6e205'],
  }),
  inserted_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Creation timestamp', jsonSchemaExamples: ['2025-01-01T00:00:00Z'] }),
  is_default: Schema.Boolean.annotate({
    description: 'Whether provider is default',
    jsonSchemaExamples: [false],
  }),
  is_disabled: Schema.Boolean.annotate({
    description: 'Whether provider is disabled',
    jsonSchemaExamples: [false],
  }),
  name: Schema.String.annotate({ description: 'Provider name', jsonSchemaExamples: ['Entra'] }),
  portal_session_lifetime_secs: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
    description: 'Portal session lifetime in seconds. Null when the account default applies.',
    jsonSchemaExamples: [28800],
  }),
  sign_in_tenant_id: Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
    description:
      'Verified tenant ID whose sign-in endpoint users authenticate through, so that B2B guest users of that tenant can sign in. Null when users authenticate through their home tenant.',
    jsonSchemaExamples: ['12345678-1234-1234-1234-123456789012'],
    readOnly: true,
  }),
  tenant_ids: Schema.Array(Schema.String.check(Schema.isUUID()))
    .check(Schema.isMinLength(1), Schema.isUnique())
    .annotate({
      description: 'Verified Entra tenant IDs allowed to authenticate through this provider',
      jsonSchemaExamples: [['12345678-1234-1234-1234-123456789012']],
      readOnly: true,
    }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Update timestamp', jsonSchemaExamples: ['2025-01-15T10:30:00Z'] }),
}).annotate({ description: 'Entra Auth Provider' })

export type EntraAuthProvider = Schema.Schema.Type<typeof EntraAuthProviderSchema>

export const StringArrayListProviderComparisonSchema = Schema.StructWithRest(
  Schema.Struct({
    field: Schema.Literals([
      'defender.machine_tags',
      'iru.tags',
      'santa.primary_user_groups',
      'santa.tags',
      'sentinelone.active_protection',
      'sentinelone.ad_computer_member_of',
      'sentinelone.ad_last_user_member_of',
      'sentinelone.missing_permissions',
      'sentinelone.user_actions_needed',
      'sophos.ipv4_addresses',
      'sophos.ipv6_addresses',
      'sophos.mac_addresses',
    ]).annotate({
      description: 'string_array field; see PolicyPostureNode for platform applicability',
    }),
    op: Schema.Literals(['contains_any_of', 'contains_all_of']),
    rows: Schema.Literals(['any', 'all'])
      .pipe(Schema.withDecodingDefault(Effect.succeed('any')))
      .annotate({
        description: 'Match any or every provider row; applies to this leaf independently',
      }),
    value: Schema.Array(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 1024, {
          expected: 'a string of at most 1024 characters',
        }),
      ),
    ).check(Schema.isMinLength(1), Schema.isMaxLength(100)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['field', 'op', 'rows', 'value'].includes(key)),
  ),
)

export type StringArrayListProviderComparison = Schema.Schema.Type<
  typeof StringArrayListProviderComparisonSchema
>

export const StringNoValueProviderComparisonSchema = Schema.StructWithRest(
  Schema.Struct({
    field: Schema.Literals([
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
    ]).annotate({ description: 'string field; see PolicyPostureNode for platform applicability' }),
    op: Schema.Literals(['exists', 'does_not_exist']),
    rows: Schema.Literals(['any', 'all'])
      .pipe(Schema.withDecodingDefault(Effect.succeed('any')))
      .annotate({
        description: 'Match any or every provider row; applies to this leaf independently',
      }),
    value: Schema.optionalKey(
      Schema.NullOr(Schema.Null).annotate({
        description: 'Omit value or use null for this operator',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['field', 'op', 'rows', 'value'].includes(key)),
  ),
)

export type StringNoValueProviderComparison = Schema.Schema.Type<
  typeof StringNoValueProviderComparisonSchema
>

export const EntraAuthProviderResponseSchema = Schema.Struct({
  data: Schema.optionalKey(EntraAuthProviderSchema),
}).annotate({ description: 'Response schema for single Entra Auth Provider' })

export type EntraAuthProviderResponse = Schema.Schema.Type<typeof EntraAuthProviderResponseSchema>

export const ClientTokenCreateSchema = Schema.Struct({
  expires_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Expiration', jsonSchemaExamples: ['2025-01-15T12:34:56.789Z'] }),
}).annotate({ description: 'Client Token attributes' })

export type ClientTokenCreate = Schema.Schema.Type<typeof ClientTokenCreateSchema>

export const ClientTokenRequestSchema = Schema.Struct({
  client_token: ClientTokenCreateSchema,
}).annotate({ description: 'POST body for creating a Client Token' })

export type ClientTokenRequest = Schema.Schema.Type<typeof ClientTokenRequestSchema>

export const DatetimeNoValueDeviceComparisonSchema = Schema.StructWithRest(
  Schema.Struct({
    field: Schema.Literal('firezone.last_attested_at').annotate({
      description: 'datetime field; see PolicyPostureNode for platform applicability',
    }),
    op: Schema.Literals(['exists', 'does_not_exist']),
    value: Schema.optionalKey(
      Schema.NullOr(Schema.Null).annotate({
        description: 'Omit value or use null for this operator',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['field', 'op', 'value'].includes(key)),
  ),
)

export type DatetimeNoValueDeviceComparison = Schema.Schema.Type<
  typeof DatetimeNoValueDeviceComparisonSchema
>

export const ExternalIdentitySchema = Schema.Struct({
  account_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Account ID',
    jsonSchemaExamples: ['5e6f7d8c-9b0a-1c2d-3e4f-5a6b7c8d9e0f'],
  }),
  actor_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Actor ID',
    jsonSchemaExamples: ['cdfa97e6-cca1-41db-8fc7-864daedb46df'],
  }),
  directory_id: Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
    description: 'Directory UUID reference',
    jsonSchemaExamples: ['9f8e7d6c-5b4a-3c2b-1a0e-9f8e7d6c5b4a'],
  }),
  email: Schema.String.annotate({
    description: 'Email address, falling back to the IdP identifier when unset',
    jsonSchemaExamples: ['john.doe@example.com'],
  }),
  family_name: Schema.NullOr(Schema.String).annotate({
    description: 'Family name',
    jsonSchemaExamples: ['Doe'],
  }),
  firezone_avatar_url: Schema.NullOr(Schema.String).annotate({
    description: 'Firezone-hosted avatar URL',
    jsonSchemaExamples: ['https://avatars.firezone.dev/u/2551705710219359.png'],
  }),
  given_name: Schema.NullOr(Schema.String).annotate({
    description: 'Given name',
    jsonSchemaExamples: ['John'],
  }),
  id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'External Identity ID',
    jsonSchemaExamples: ['42a7f82f-831a-4a9d-8f17-c66c2bb6e205'],
  }),
  idp_id: Schema.String.annotate({
    description: 'IDP-specific identifier for this identity',
    jsonSchemaExamples: ['2551705710219359'],
  }),
  inserted_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Creation timestamp', jsonSchemaExamples: ['2025-01-01T00:00:00Z'] }),
  issuer: Schema.String.annotate({
    description:
      "Identity issuer URL (e.g., 'https://accounts.google.com', 'https://company.okta.com')",
    jsonSchemaExamples: ['https://accounts.google.com'],
  }),
  middle_name: Schema.NullOr(Schema.String).annotate({ description: 'Middle name' }),
  name: Schema.NullOr(Schema.String).annotate({
    description: 'Full name',
    jsonSchemaExamples: ['John Doe'],
  }),
  nickname: Schema.NullOr(Schema.String).annotate({ description: 'Nickname' }),
  picture: Schema.NullOr(Schema.String).annotate({
    description:
      'Profile picture URL, from the identity provider at sign-in or else from directory sync',
    jsonSchemaExamples: ['https://example.com/avatar.jpg'],
  }),
  preferred_username: Schema.NullOr(Schema.String).annotate({
    description: 'Preferred username',
    jsonSchemaExamples: ['jdoe'],
  }),
  profile: Schema.NullOr(Schema.String).annotate({ description: 'Profile URL' }),
  synced_at: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ).annotate({ description: 'Last sync timestamp', jsonSchemaExamples: ['2025-01-15T10:30:00Z'] }),
}).annotate({ description: 'External Identity' })

export type ExternalIdentity = Schema.Schema.Type<typeof ExternalIdentitySchema>

export const IntuneDeviceResponseSchema = Schema.Struct({
  data: Schema.optionalKey(IntuneDeviceSchema),
})

export type IntuneDeviceResponse = Schema.Schema.Type<typeof IntuneDeviceResponseSchema>

export const ClientPutSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'Client Name',
    jsonSchemaExamples: ["John's Macbook Air"],
  }),
  slug: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'DNS label the Client is reached at under `firezone.network`, unique within the Account. One to 63 lowercase letters, digits or hyphens, starting and ending with a letter or digit. Left as it is when omitted.',
      jsonSchemaExamples: ['johns-macbook-air'],
    }),
  ),
}).annotate({ description: 'Put schema for updating a single Client' })

export type ClientPut = Schema.Schema.Type<typeof ClientPutSchema>

export const ClientPutRequestSchema = Schema.Struct({ client: ClientPutSchema }).annotate({
  description: 'PUT body for updating a Client',
})

export type ClientPutRequest = Schema.Schema.Type<typeof ClientPutRequestSchema>

export const OktaDirectorySchema = Schema.Struct({
  account_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Account ID',
    jsonSchemaExamples: ['5e6f7d8c-9b0a-1c2d-3e4f-5a6b7c8d9e0f'],
  }),
  client_id: Schema.String.annotate({
    description: 'Client ID',
    jsonSchemaExamples: ['0oa1b2c3d4e5EXAMPLE'],
  }),
  disabled_reason: Schema.NullOr(Schema.String).annotate({ description: 'Reason for disabling' }),
  error_message: Schema.NullOr(Schema.String).annotate({ description: 'Last error message' }),
  errored_at: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ).annotate({ description: 'Last error timestamp' }),
  id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Directory ID',
    jsonSchemaExamples: ['42a7f82f-831a-4a9d-8f17-c66c2bb6e205'],
  }),
  inserted_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Creation timestamp', jsonSchemaExamples: ['2025-01-01T00:00:00Z'] }),
  is_disabled: Schema.Boolean.annotate({
    description: 'Whether directory is disabled',
    jsonSchemaExamples: [false],
  }),
  kid: Schema.String.annotate({ description: 'Key ID', jsonSchemaExamples: ['kid-2f8a1c9e'] }),
  name: Schema.String.annotate({ description: 'Directory name', jsonSchemaExamples: ['Okta'] }),
  okta_domain: Schema.String.annotate({
    description: 'Okta domain',
    jsonSchemaExamples: ['example.okta.com'],
  }),
  synced_at: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ).annotate({ description: 'Last sync timestamp', jsonSchemaExamples: ['2025-01-15T10:30:00Z'] }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Update timestamp', jsonSchemaExamples: ['2025-01-15T10:30:00Z'] }),
}).annotate({ description: 'Okta Directory' })

export type OktaDirectory = Schema.Schema.Type<typeof OktaDirectorySchema>

export const OktaDirectoryResponseSchema = Schema.Struct({
  data: Schema.optionalKey(OktaDirectorySchema),
}).annotate({ description: 'Response schema for single Okta Directory' })

export type OktaDirectoryResponse = Schema.Schema.Type<typeof OktaDirectoryResponseSchema>

export const GatewaySessionSubjectSchema = Schema.Struct({
  gateway_id: Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
    description: 'Identifier of the Gateway the session was established from.',
  }),
  ip: Schema.NullOr(Schema.String).annotate({ description: 'IP address the session came from.' }),
  ip_city: Schema.NullOr(Schema.String).annotate({
    description: 'Geo-located city for `ip`, if known.',
  }),
  ip_lat: Schema.NullOr(Schema.Number).annotate({
    description: 'Geo-located latitude for `ip`, if known.',
  }),
  ip_lon: Schema.NullOr(Schema.Number).annotate({
    description: 'Geo-located longitude for `ip`, if known.',
  }),
  ip_region: Schema.NullOr(Schema.String).annotate({
    description: 'Geo-located region for `ip`, if known.',
  }),
  token_id: Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
    description: 'Identifier of the Gateway token the session was established with.',
  }),
  user_agent: Schema.NullOr(Schema.String).annotate({
    description: 'User agent reported by the Gateway.',
  }),
}).annotate({
  description:
    'Subject of a session created by a Gateway (`context: "gateway"`).\n\nA Gateway authenticates with a token rather than as an actor, so no actor\nfields are recorded.\n',
})

export type GatewaySessionSubject = Schema.Schema.Type<typeof GatewaySessionSubjectSchema>

export const GatewayTokenSchema = Schema.Struct({
  id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Gateway Token ID',
    jsonSchemaExamples: ['42a7f82f-831a-4a9d-8f17-c66c2bb6e205'],
  }),
  token: Schema.String.annotate({
    description: 'Gateway Token',
    jsonSchemaExamples: ['secret-token-here'],
  }),
}).annotate({ description: 'Gateway Token' })

export type GatewayToken = Schema.Schema.Type<typeof GatewayTokenSchema>

export const GatewayTokenResponseSchema = Schema.Struct({
  data: Schema.optionalKey(GatewayTokenSchema),
}).annotate({ description: 'Response schema for a new Gateway Token' })

export type GatewayTokenResponse = Schema.Schema.Type<typeof GatewayTokenResponseSchema>

export const GatewayUpdateSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'Gateway Name',
    jsonSchemaExamples: ['vpc-us-east'],
  }),
}).annotate({ description: 'Update schema for a single Gateway' })

export type GatewayUpdate = Schema.Schema.Type<typeof GatewayUpdateSchema>

export const GatewayUpdateRequestSchema = Schema.Struct({ gateway: GatewayUpdateSchema }).annotate({
  description: 'Request body for updating a Gateway',
})

export type GatewayUpdateRequest = Schema.Schema.Type<typeof GatewayUpdateRequestSchema>

export const SophosPostureProviderSchema = Schema.Struct({
  account_id: Schema.String.check(Schema.isUUID()),
  client_id: Schema.String,
  data_region_url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  disabled_reason: Schema.NullOr(Schema.String),
  error_message: Schema.NullOr(Schema.String),
  errored_at: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  id: Schema.String.check(Schema.isUUID()),
  inserted_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  is_disabled: Schema.Boolean,
  is_verified: Schema.Boolean,
  name: Schema.String,
  synced_at: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  tenant_id: Schema.String,
  type: Schema.Literal('sophos'),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
}).annotate({ description: 'Sophos XDR posture provider' })

export type SophosPostureProvider = Schema.Schema.Type<typeof SophosPostureProviderSchema>

export const GroupCreateRequestSchema = Schema.Struct({
  group: Schema.Struct({
    name: Schema.String.annotate({
      description: 'Group Name',
      jsonSchemaExamples: ['Engineering'],
    }),
  }),
}).annotate({ description: 'POST body for creating a Group' })

export type GroupCreateRequest = Schema.Schema.Type<typeof GroupCreateRequestSchema>

export const SubjectSchema = Schema.NullOr(
  Schema.Struct({
    actor_email: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Email address of the actor, if any.',
        jsonSchemaExamples: ['admin@example.com'],
      }),
    ),
    actor_id: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({
        description: 'Identifier of the actor that initiated the action.',
        jsonSchemaExamples: ['84e7f82f-831a-4a9d-8f17-c66c2bb6e205'],
      }),
    ),
    actor_name: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Display name of the actor.',
        jsonSchemaExamples: ['Admin User'],
      }),
    ),
    actor_type: Schema.optionalKey(
      Schema.Literals([
        'account_user',
        'account_admin_user',
        'service_account',
        'api_client',
      ]).annotate({
        description: 'Type of the actor.',
        jsonSchemaExamples: ['account_admin_user'],
      }),
    ),
    attested_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'When the device last attested, snapshotted for this subject. Does not imply the current connection attested. Omitted when absent.',
      }),
    ),
    attested_cert_fingerprint: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Certificate fingerprint from the device's last attestation. Omitted when absent.",
      }),
    ),
    attested_cert_issuer: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Base64-encoded DER X.509 issuer Name from the device's last attestation. Omitted when absent.",
      }),
    ),
    attested_cert_serial: Schema.optionalKey(
      Schema.String.annotate({
        description: "Certificate serial from the device's last attestation. Omitted when absent.",
      }),
    ),
    attested_device_serial: Schema.optionalKey(
      Schema.String.annotate({
        description: "Device serial from the device's last attestation. Omitted when absent.",
      }),
    ),
    attested_device_uuid: Schema.optionalKey(
      Schema.String.annotate({
        description: "Device UUID from the device's last attestation. Omitted when absent.",
      }),
    ),
    attested_mdm_device_id: Schema.optionalKey(
      Schema.String.annotate({
        description: "MDM device ID from the device's last attestation. Omitted when absent.",
      }),
    ),
    auth_provider_id: Schema.optionalKey(
      Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
        description: 'Identifier of the authentication provider that authenticated the actor.',
        jsonSchemaExamples: ['98776234-1234-5678-9012-345678901234'],
      }),
    ),
    ip: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'IP address the action originated from.',
        jsonSchemaExamples: ['1.2.3.4'],
      }),
    ),
    ip_city: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Geo-located city for `ip`, if known.',
        jsonSchemaExamples: ['San Francisco'],
      }),
    ),
    ip_lat: Schema.optionalKey(
      Schema.NullOr(Schema.Number).annotate({
        description: 'Geo-located latitude for `ip`, if known.',
        jsonSchemaExamples: [37.7749],
      }),
    ),
    ip_lon: Schema.optionalKey(
      Schema.NullOr(Schema.Number).annotate({
        description: 'Geo-located longitude for `ip`, if known.',
        jsonSchemaExamples: [-122.4194],
      }),
    ),
    ip_region: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Geo-located region for `ip`, if known.',
        jsonSchemaExamples: ['California'],
      }),
    ),
    user_agent: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'User agent of the client that initiated the action.',
        jsonSchemaExamples: ['Mozilla/5.0'],
      }),
    ),
  }),
).annotate({
  description:
    'Identifies the actor and request context that initiated an action.\n\nUsed to describe the principal behind an audit log entry, an authorized\nflow, or any other event surfaced through the API. May be `null` when\nthe action originated outside the context of a Firezone session.\n',
})

export type Subject = Schema.Schema.Type<typeof SubjectSchema>

export const ChangeLogSchema = Schema.Struct({
  after: Schema.NullOr(Schema.Unknown).annotate({
    description:
      'The state of the object after the change. `null` for `delete`\nevents. Sensitive fields such as tokens, secrets, and password\nhashes are replaced with the literal string `"[redacted]"`.\n',
    jsonSchemaExamples: [{ name: 'Jane Smith' }],
  }),
  before: Schema.NullOr(Schema.Unknown).annotate({
    description:
      'The state of the object before the change. `null` for `insert`\nevents. Sensitive fields such as tokens, secrets, and password\nhashes are replaced with the literal string `"[redacted]"`.\n',
    jsonSchemaExamples: [{ name: 'Jane Doe' }],
  }),
  log_id: Schema.String.annotate({
    description:
      'Opaque identifier for the audit log entry. A 24-character lowercase\nhexadecimal string starting with `c`, lexicographically sortable\nwithin an account and aligned with the order changes were committed.\n',
    jsonSchemaExamples: ['c00060db0c2c8eb400000000'],
  }),
  object: Schema.String.annotate({
    description: 'The kind of object that was changed.',
    jsonSchemaExamples: ['actors'],
  }),
  operation: Schema.Literals(['insert', 'update', 'delete']).annotate({
    description: 'The kind of change that was applied.',
    jsonSchemaExamples: ['update'],
  }),
  subject: SubjectSchema,
  timestamp: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'RFC 3339 timestamp identifying when the change was committed.',
    jsonSchemaExamples: ['2026-05-26T12:34:56.789Z'],
  }),
  type: Schema.Literal('change').annotate({ jsonSchemaExamples: ['change'] }),
}).annotate({
  description:
    'A single entry from the account audit log.\n\nEach entry records one create, update, or delete event against an\naccount-scoped object.\n',
})

export type ChangeLog = Schema.Schema.Type<typeof ChangeLogSchema>

export const ClientSessionSubjectSchema = Schema.Struct({
  actor_email: Schema.NullOr(Schema.String).annotate({
    description: 'Email address of the actor, if any.',
    jsonSchemaExamples: ['admin@example.com'],
  }),
  actor_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Identifier of the actor that initiated the action.',
    jsonSchemaExamples: ['84e7f82f-831a-4a9d-8f17-c66c2bb6e205'],
  }),
  actor_name: Schema.String.annotate({
    description: 'Display name of the actor.',
    jsonSchemaExamples: ['Admin User'],
  }),
  actor_type: Schema.Literals([
    'account_user',
    'account_admin_user',
    'service_account',
    'api_client',
  ]).annotate({ description: 'Type of the actor.', jsonSchemaExamples: ['account_admin_user'] }),
  attested_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'When the device last attested, snapshotted for this subject. Does not imply the current connection attested. Omitted when absent.',
    }),
  ),
  attested_cert_fingerprint: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Certificate fingerprint from the device's last attestation. Omitted when absent.",
    }),
  ),
  attested_cert_issuer: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Base64-encoded DER X.509 issuer Name from the device's last attestation. Omitted when absent.",
    }),
  ),
  attested_cert_serial: Schema.optionalKey(
    Schema.String.annotate({
      description: "Certificate serial from the device's last attestation. Omitted when absent.",
    }),
  ),
  attested_device_serial: Schema.optionalKey(
    Schema.String.annotate({
      description: "Device serial from the device's last attestation. Omitted when absent.",
    }),
  ),
  attested_device_uuid: Schema.optionalKey(
    Schema.String.annotate({
      description: "Device UUID from the device's last attestation. Omitted when absent.",
    }),
  ),
  attested_mdm_device_id: Schema.optionalKey(
    Schema.String.annotate({
      description: "MDM device ID from the device's last attestation. Omitted when absent.",
    }),
  ),
  auth_provider_id: Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
    description: 'Identifier of the authentication provider that authenticated the actor.',
    jsonSchemaExamples: ['98776234-1234-5678-9012-345678901234'],
  }),
  device_id: Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
    description: 'Identifier of the Client the session was established from.',
  }),
  ip: Schema.NullOr(Schema.String).annotate({
    description: 'IP address the action originated from.',
    jsonSchemaExamples: ['1.2.3.4'],
  }),
  ip_city: Schema.NullOr(Schema.String).annotate({
    description: 'Geo-located city for `ip`, if known.',
    jsonSchemaExamples: ['San Francisco'],
  }),
  ip_lat: Schema.NullOr(Schema.Number).annotate({
    description: 'Geo-located latitude for `ip`, if known.',
    jsonSchemaExamples: [37.7749],
  }),
  ip_lon: Schema.NullOr(Schema.Number).annotate({
    description: 'Geo-located longitude for `ip`, if known.',
    jsonSchemaExamples: [-122.4194],
  }),
  ip_region: Schema.NullOr(Schema.String).annotate({
    description: 'Geo-located region for `ip`, if known.',
    jsonSchemaExamples: ['California'],
  }),
  token_id: Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
    description: 'Identifier of the Client token the session was established with.',
  }),
  user_agent: Schema.NullOr(Schema.String).annotate({
    description: 'User agent of the client that initiated the action.',
    jsonSchemaExamples: ['Mozilla/5.0'],
  }),
}).annotate({
  description:
    'Subject of a session created by a Client (`context: "client"`).\n\nA `Subject` plus the Client and token the session was established with.\n',
})

export type ClientSessionSubject = Schema.Schema.Type<typeof ClientSessionSubjectSchema>

export const SessionLogSchema = Schema.Struct({
  context: Schema.Literals(['client', 'gateway', 'portal']).annotate({
    description: 'The kind of session that was created.',
    jsonSchemaExamples: ['client'],
  }),
  log_id: Schema.String.annotate({
    description:
      'Opaque identifier for the Session Log entry. A 24-character\nlowercase hexadecimal string starting with `5`.\n',
    jsonSchemaExamples: ['500060db0c2c8eb400000000'],
  }),
  subject: Schema.Union([
    ClientSessionSubjectSchema,
    GatewaySessionSubjectSchema,
    SubjectSchema,
  ]).annotate({
    description:
      'Who established the session and from where. The shape depends on\n`context`:\n\n- `client`: a `ClientSessionSubject`, the actor plus the Client and\n  token the session was established with.\n- `gateway`: a `GatewaySessionSubject`, the Gateway and its token. A\n  Gateway authenticates as itself, so no actor fields are recorded.\n- `portal`: a plain `Subject`.\n',
    jsonSchemaExamples: [
      {
        actor_email: 'admin@example.com',
        actor_id: '84e7f82f-831a-4a9d-8f17-c66c2bb6e205',
        actor_name: 'Admin User',
        actor_type: 'account_admin_user',
        auth_provider_id: '98776234-1234-5678-9012-345678901234',
        device_id: '11e7f82f-831a-4a9d-8f17-c66c2bb6e205',
        ip: '189.172.73.1',
        ip_city: 'Mexico City',
        ip_lat: 19.4326,
        ip_lon: -99.1332,
        ip_region: 'MX',
        token_id: '22e7f82f-831a-4a9d-8f17-c66c2bb6e205',
        user_agent: 'Linux/6.5.0 connlib/1.5.1',
      },
    ],
  }),
  timestamp: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'RFC 3339 timestamp identifying when the session was created.',
    jsonSchemaExamples: ['2026-05-26T12:34:56.789Z'],
  }),
  type: Schema.Literal('session').annotate({ jsonSchemaExamples: ['session'] }),
}).annotate({
  description:
    'A single Session Log entry, recording one Client, Gateway, or Portal\nsession that was created, along with the auth context it was created\nwith.\n',
})

export type SessionLog = Schema.Schema.Type<typeof SessionLogSchema>

export const FlowLogSchema = Schema.Struct({
  log_id: Schema.String.annotate({
    description:
      'Opaque identifier for the Flow Log entry. A 24-character lowercase\nhexadecimal string starting with `f`.\n',
    jsonSchemaExamples: ['f00060db0c2c8eb400000000'],
  }),
  initiator_device_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'ID of the Client that opened the flow. Always a Client.',
    jsonSchemaExamples: ['11e7f82f-831a-4a9d-8f17-c66c2bb6e205'],
  }),
  last_packet: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ).annotate({
    description: 'When the last packet was seen. Null while the flow is open.',
    jsonSchemaExamples: ['2026-05-26T12:33:58.000Z'],
  }),
  inner_dst_ip: Schema.String.annotate({
    description: 'Tunnel IP of the responder, on both entries of the flow.',
    jsonSchemaExamples: ['10.0.0.5'],
  }),
  initiator_auth_provider_id: Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
    description: 'ID of the Auth Provider the initiating Client authenticated with.\n',
    jsonSchemaExamples: ['7b2c1e40-9f3a-4d21-8c5e-1a2b3c4d5e6f'],
  }),
  initiator_device_uuid: Schema.NullOr(Schema.String).annotate({
    description: 'Device UUID reported by the initiating Client.',
    jsonSchemaExamples: ['0C4A8D24-FA9F-4E56-9B57-40D0D46A245E'],
  }),
  flow_end: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ).annotate({
    description: 'RFC 3339 timestamp of when the flow ended. Null while the flow is open.',
    jsonSchemaExamples: ['2026-05-26T12:34:00.000Z'],
  }),
  initiator_device_identifier_for_vendor: Schema.NullOr(Schema.String).annotate({
    description: 'Vendor identifier reported by the initiating Client.',
  }),
  policy_authorization_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'ID of the Policy Authorization that permitted the flow.',
    jsonSchemaExamples: ['6fa1d58f-0289-42e6-a3ba-7edfa46ee2d5'],
  }),
  tx_bytes: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
    description:
      'Bytes sent initiator-to-responder, as counted by the reporting side. Null while the flow is open.',
    jsonSchemaExamples: [20480],
  }),
  initiator_client_version: Schema.NullOr(Schema.String).annotate({
    description: 'Firezone Client version reported by the initiating Client.',
    jsonSchemaExamples: ['1.5.1'],
  }),
  type: Schema.Literal('flow').annotate({ jsonSchemaExamples: ['flow'] }),
  rx_packets: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
    description:
      'Packets sent responder-to-initiator, as counted by the reporting side. Null while the flow is open.',
    jsonSchemaExamples: [100],
  }),
  initiator_device_os_name: Schema.NullOr(Schema.String).annotate({
    description: 'Operating system reported by the initiating Client.',
    jsonSchemaExamples: ['macOS'],
  }),
  timestamp: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'RFC 3339 timestamp identifying when the flow was ingested.',
    jsonSchemaExamples: ['2026-05-26T12:34:56.789Z'],
  }),
  role: Schema.Literals(['initiator', 'responder']).annotate({
    description:
      'Which of the two endpoints reported this entry: `initiator` means\n`initiator_device_id` wrote it, `responder` means\n`responder_device_id` did. Gateways always report `responder`;\n  Clients report either role.\n',
    jsonSchemaExamples: ['responder'],
  }),
  tx_packets: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
    description:
      'Packets sent initiator-to-responder, as counted by the reporting side. Null while the flow is open.',
    jsonSchemaExamples: [80],
  }),
  inner_dst_port: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [443] }),
  initiator_device_firebase_installation_id: Schema.NullOr(Schema.String).annotate({
    description: 'Firebase installation ID reported by the initiating Client.',
  }),
  inner_src_ip: Schema.String.annotate({
    description: 'Tunnel IP of the initiator, on both entries of the flow.',
    jsonSchemaExamples: ['100.64.0.1'],
  }),
  responder_device_id: Schema.String.check(Schema.isUUID()).annotate({
    description:
      'ID of the device the flow was opened to: the Gateway serving the\nResource, or the receiving Client for device-to-device flows.\n',
    jsonSchemaExamples: ['9d3a1c40-5f2b-4c8e-9a71-0b6d4e2f8c13'],
  }),
  initiator_actor_email: Schema.NullOr(Schema.String).annotate({
    jsonSchemaExamples: ['user@example.com'],
  }),
  protocol: Schema.Literals(['tcp', 'udp']).annotate({
    description: 'Transport protocol of the flow.',
    jsonSchemaExamples: ['tcp'],
  }),
  authorization_expires_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'When the Policy Authorization expires.',
    jsonSchemaExamples: ['2026-05-26T20:29:00.000Z'],
  }),
  outers: Schema.NullOr(
    Schema.Array(
      Schema.Struct({
        dst_ip: Schema.String,
        dst_port: Schema.Number.check(Schema.isInt()),
        path_activated_at: Schema.optionalKey(
          Schema.NullOr(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ).annotate({ description: 'RFC 3339 timestamp of when the path was selected.' }),
        ),
        src_ip: Schema.optionalKey(Schema.NullOr(Schema.String)),
        src_port: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
      }),
    ).check(Schema.isMinLength(1)),
  ).annotate({
    description:
      'Outer network paths in observation order. Null while the flow is open;\nthe close report replaces it with the complete array. Source IP and\nport must either both be populated or both be absent/null. The two\nentries of a flow can disagree whenever NAT or a relay sits between\nthe peers.\n',
    jsonSchemaExamples: [
      [{ dst_ip: '198.51.100.5', dst_port: 51820, src_ip: '203.0.113.10', src_port: 51820 }],
    ],
  }),
  resource_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'ID of the Resource accessed.',
    jsonSchemaExamples: ['44e7f82f-831a-4a9d-8f17-c66c2bb6e205'],
  }),
  inner_src_port: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [54321] }),
  rx_bytes: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
    description:
      'Bytes sent responder-to-initiator, as counted by the reporting side. Null while the flow is open.',
    jsonSchemaExamples: [102400],
  }),
  authorized_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'When access to the Resource was authorized.',
    jsonSchemaExamples: ['2026-05-26T12:29:00.000Z'],
  }),
  flow_start: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'RFC 3339 timestamp of when the flow began. The `begin`/`end`\nwindow matches flows whose [`flow_start`, `flow_end`) range\noverlaps it.\n',
    jsonSchemaExamples: ['2026-05-26T12:30:00.000Z'],
  }),
  initiator_device_os_version: Schema.NullOr(Schema.String).annotate({
    description: 'Operating system version reported by the initiating Client.',
    jsonSchemaExamples: ['15.5'],
  }),
  inner_domain: Schema.NullOr(Schema.String).annotate({
    description: 'Domain name for flows to DNS Resources.',
    jsonSchemaExamples: ['gitlab.company.com'],
  }),
  initiator_actor_id: Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
    description:
      "ID of the Actor who opened the flow. This is always the initiating\nClient's Actor. A Gateway has no Actor, and for device-to-device\nflows the receiving Client's own Actor is not recorded here.\n",
    jsonSchemaExamples: ['84e7f82f-831a-4a9d-8f17-c66c2bb6e205'],
  }),
  initiator_actor_name: Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['John Doe'] }),
  resource_address: Schema.NullOr(Schema.String).annotate({
    description: 'Resource address, when the Resource type has one.',
    jsonSchemaExamples: ['gitlab.company.com'],
  }),
  initiator_device_serial: Schema.NullOr(Schema.String).annotate({
    description: 'Device serial number reported by the initiating Client.',
    jsonSchemaExamples: ['C02ABC123'],
  }),
  resource_name: Schema.String.annotate({ jsonSchemaExamples: ['GitLab'] }),
  policy_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'ID of the Policy that permitted the flow.',
    jsonSchemaExamples: ['46f997d1-77c8-4936-8655-8f050dffbfa4'],
  }),
}).annotate({
  description:
    'A single Flow Log entry, recording one network flow as accounted by one\nof its two endpoints.\n\nBoth endpoints of a flow report it independently, so a flow yields up to\ntwo entries that differ only in `role` and in the counters each side\nobserved. Every other field is oriented from the initiator regardless of\nwhich side reported the entry: `inner_src_*` is always the initiator,\n`inner_dst_*` always the responder, and `tx_*` always counts\ninitiator-to-responder traffic. `outers` records each outer network path\nin the order it was observed. Comparing the two entries of a flow is how\nreported traffic is cross-checked.\n',
})

export type FlowLog = Schema.Schema.Type<typeof FlowLogSchema>

export const APIRequestLogSchema = Schema.Struct({
  actor_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'ID of the actor making the API or MCP request.',
    jsonSchemaExamples: ['84e7f82f-831a-4a9d-8f17-c66c2bb6e205'],
  }),
  api_token_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'ID of the API token or MCP OAuth access token used.',
    jsonSchemaExamples: ['44e7f82f-831a-4a9d-8f17-c66c2bb6e205'],
  }),
  content_length: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
    description: 'Value of the Content-Length request header, when present.',
  }),
  ip: Schema.String.annotate({ jsonSchemaExamples: ['189.172.73.1'] }),
  ip_city: Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['Mexico City'] }),
  ip_lat: Schema.NullOr(Schema.Number).annotate({ jsonSchemaExamples: [19.4326] }),
  ip_lon: Schema.NullOr(Schema.Number).annotate({ jsonSchemaExamples: [-99.1332] }),
  ip_region: Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['MX'] }),
  log_id: Schema.String.annotate({
    description:
      'Opaque identifier for the API Request Log entry. A 24-character\nlowercase hexadecimal string starting with `a`.\n',
    jsonSchemaExamples: ['a00060db0c2c8eb400000000'],
  }),
  mcp: Schema.NullOr(Schema.Unknown).annotate({
    description:
      'MCP execution metadata, null for REST requests. tool_name is the\nrequested tool, not proof of execution. outcome is received, rejected,\nignored, protocol_response, dispatched, succeeded, or failed. A\ndispatched outcome without completion has an unknown result. method\nand path identify the dispatched REST operation; rest_status is its\nstatus and http_status is the outer response status. No arguments or\nresponse bodies are logged. A succeeded result means the REST handler\nreturned 2xx, not necessarily that it changed data.\n',
  }),
  method: Schema.String.annotate({
    description: 'HTTP request method.',
    jsonSchemaExamples: ['GET'],
  }),
  path: Schema.String.annotate({
    description: 'HTTP request path.',
    jsonSchemaExamples: ['/clients'],
  }),
  request_id: Schema.String.annotate({
    description: 'Request ID assigned by the server, for correlating with server logs.',
    jsonSchemaExamples: ['GBKkV1jUWuW2sJoAACkB'],
  }),
  timestamp: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'RFC 3339 timestamp identifying when the request was received.',
    jsonSchemaExamples: ['2026-05-26T12:34:56.789Z'],
  }),
  type: Schema.Literal('api_request').annotate({ jsonSchemaExamples: ['api_request'] }),
  user_agent: Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['curl/8.7.1'] }),
}).annotate({
  description: 'A single API Request Log entry, recording one authenticated REST API\nrequest.\n',
})

export type APIRequestLog = Schema.Schema.Type<typeof APIRequestLogSchema>

export const LogSchema = Schema.Union([
  ChangeLogSchema,
  SessionLogSchema,
  FlowLogSchema,
  APIRequestLogSchema,
]).annotate({
  description:
    'A single Log entry. The `type` field identifies the log stream the\nentry belongs to, which is also encoded in the first character of its\n`log_id` (`c` change, `5` session, `f` flow, `a` api_request).\n',
})

export type Log = Schema.Schema.Type<typeof LogSchema>

export const DeletedClientTokenResponseSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Struct({
      id: Schema.String.check(Schema.isUUID()).annotate({
        description: 'Client Token ID',
        jsonSchemaExamples: ['42a7f82f-831a-4a9d-8f17-c66c2bb6e205'],
      }),
    }),
  ),
}).annotate({ description: 'Response schema for a deleted Client Token' })

export type DeletedClientTokenResponse = Schema.Schema.Type<typeof DeletedClientTokenResponseSchema>

export const EnumStringScalarProviderComparisonSchema = Schema.StructWithRest(
  Schema.Struct({
    field: Schema.Literals([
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
    ]).annotate({
      description: 'enum_string field; see PolicyPostureNode for platform applicability',
    }),
    op: Schema.Literals([
      'is',
      'is_not',
      'contains',
      'does_not_contain',
      'starts_with',
      'ends_with',
    ]),
    rows: Schema.Literals(['any', 'all'])
      .pipe(Schema.withDecodingDefault(Effect.succeed('any')))
      .annotate({
        description: 'Match any or every provider row; applies to this leaf independently',
      }),
    value: Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 1024, {
        expected: 'a string of at most 1024 characters',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['field', 'op', 'rows', 'value'].includes(key)),
  ),
)

export type EnumStringScalarProviderComparison = Schema.Schema.Type<
  typeof EnumStringScalarProviderComparisonSchema
>

export const FlowLogIngestRecordSchema = Schema.Union([
  Schema.Unknown.annotate({
    description:
      'An open report may include paths known so far, but omits its end time and counters.',
  }),
  Schema.Unknown.annotate({
    description: 'A close report includes outer paths, its end time, and all counters.',
  }),
]).annotate({
  description:
    "One flow-log record reported by connlib. Attribution is supplied by the\nrequest's ingest token rather than by each record.\n",
})

export type FlowLogIngestRecord = Schema.Schema.Type<typeof FlowLogIngestRecordSchema>

export const SiteSchema = Schema.Struct({
  id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Site ID',
    jsonSchemaExamples: ['42a7f82f-831a-4a9d-8f17-c66c2bb6e205'],
  }),
  name: Schema.String.annotate({ description: 'Site Name', jsonSchemaExamples: ['vpc-us-east'] }),
}).annotate({ description: 'Site' })

export type Site = Schema.Schema.Type<typeof SiteSchema>

export const SiteResponseSchema = Schema.Struct({ data: Schema.optionalKey(SiteSchema) }).annotate({
  description: 'Response schema for single Site',
})

export type SiteResponse = Schema.Schema.Type<typeof SiteResponseSchema>

export const ClientTokenListResponseSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Array(ClientTokenSchema).annotate({
      description: 'Client Token metadata',
      jsonSchemaExamples: [
        [
          {
            actor_id: '43a7f82f-831a-4a9d-8f17-c66c2bb6e205',
            expires_at: '2025-01-15T12:34:56.789Z',
            id: '42a7f82f-831a-4a9d-8f17-c66c2bb6e205',
            inserted_at: '2025-01-15T12:34:56.789Z',
            updated_at: '2025-01-15T12:34:56.789Z',
          },
        ],
      ],
    }),
  ),
  metadata: Schema.optionalKey(PaginationMetadataSchema),
}).annotate({ description: 'Response schema for multiple Client Tokens' })

export type ClientTokenListResponse = Schema.Schema.Type<typeof ClientTokenListResponseSchema>

export const IntunePostureProviderUpdateRequestSchema = Schema.Struct({
  intune_posture_provider: Schema.StructWithRest(
    Schema.Struct({
      is_disabled: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Whether the provider is disabled. A provider can be enabled only while it is verified.',
          jsonSchemaExamples: [false],
        }),
      ),
      name: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 255, {
            expected: 'a string of at most 255 characters',
          }),
        ).annotate({
          description: "Name shown to admins, unique across the account's posture providers",
          jsonSchemaExamples: ['Microsoft Intune'],
        }),
      ),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['is_disabled', 'name'].includes(key)),
    ),
  ),
}).annotate({
  description:
    'PUT/PATCH body for updating an Intune posture provider. All fields are optional; omitted fields keep their current value.',
})

export type IntunePostureProviderUpdateRequest = Schema.Schema.Type<
  typeof IntunePostureProviderUpdateRequestSchema
>

export const IruPostureProviderListResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(IruPostureProviderSchema)),
  metadata: Schema.optionalKey(PaginationMetadataSchema),
})

export type IruPostureProviderListResponse = Schema.Schema.Type<
  typeof IruPostureProviderListResponseSchema
>

export const EnumStringListProviderComparisonSchema = Schema.StructWithRest(
  Schema.Struct({
    field: Schema.Literals([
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
    ]).annotate({
      description: 'enum_string field; see PolicyPostureNode for platform applicability',
    }),
    op: Schema.Literals(['is_in', 'is_not_in']),
    rows: Schema.Literals(['any', 'all'])
      .pipe(Schema.withDecodingDefault(Effect.succeed('any')))
      .annotate({
        description: 'Match any or every provider row; applies to this leaf independently',
      }),
    value: Schema.Array(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 1024, {
          expected: 'a string of at most 1024 characters',
        }),
      ),
    ).check(Schema.isMinLength(1), Schema.isMaxLength(100)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['field', 'op', 'rows', 'value'].includes(key)),
  ),
)

export type EnumStringListProviderComparison = Schema.Schema.Type<
  typeof EnumStringListProviderComparisonSchema
>

export const IruPostureProviderUpdateRequestSchema = Schema.Struct({
  iru_posture_provider: Schema.StructWithRest(
    Schema.Struct({
      is_disabled: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Whether the provider is disabled. A provider can be enabled only while it is verified.',
          jsonSchemaExamples: [false],
        }),
      ),
      name: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 255, {
            expected: 'a string of at most 255 characters',
          }),
        ).annotate({
          description: "Name shown to admins, unique across the account's posture providers",
          jsonSchemaExamples: ['Iru'],
        }),
      ),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['is_disabled', 'name'].includes(key)),
    ),
  ),
}).annotate({
  description:
    'PUT/PATCH body for updating an Iru posture provider. All fields are optional; omitted fields keep their current value.',
})

export type IruPostureProviderUpdateRequest = Schema.Schema.Type<
  typeof IruPostureProviderUpdateRequestSchema
>

export const PolicySchema = Schema.Struct({
  conditions: Schema.Array(PolicyConditionSchema).annotate({
    description: 'Conditions that must be satisfied for the Policy to grant access',
    jsonSchemaExamples: [
      [{ operator: 'is_in', property: 'remote_ip_location_region', values: ['US', 'CA'] }],
    ],
  }),
  description: Schema.NullOr(Schema.String).annotate({
    description: 'Policy Description',
    jsonSchemaExamples: ['Policy to allow something'],
  }),
  device_trust: Schema.Literals(['none', 'organization']).annotate({
    description: 'The certificate the Client must present on its current connection',
    jsonSchemaExamples: ['none'],
  }),
  flow_log_uploads_enabled: Schema.Boolean.annotate({
    description: 'Whether flow logs are reported for connections authorized by this Policy',
    jsonSchemaExamples: [true],
  }),
  group_id: Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
    description:
      'Group ID. Null if the Group was deleted during directory sync; it is relinked automatically if the Group reappears on a subsequent sync.',
    jsonSchemaExamples: ['88eae9ce-9179-48c6-8430-770e38dd4775'],
  }),
  id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Policy ID',
    jsonSchemaExamples: ['42a7f82f-831a-4a9d-8f17-c66c2bb6e205'],
  }),
  is_disabled: Schema.Boolean.annotate({
    description:
      'Whether the Policy is disabled. A disabled Policy grants no access but is otherwise retained.',
    jsonSchemaExamples: [false],
  }),
  postures: Schema.NullOr(
    Schema.Union([PolicyPostureNodeSchema, Schema.NullOr(Schema.Null)]),
  ).annotate({
    description:
      'The stored device posture expression, or null when none is required. The connecting device must satisfy this expression and every entry in conditions. Returned on create, update, show, and list, including after an account downgrade.',
    jsonSchemaExamples: [
      {
        and: [
          { field: 'intune.enrolled', op: 'is', value: true },
          { field: 'intune.compliance_state', op: 'is', rows: 'all', value: 'compliant' },
          { field: 'intune.last_sync_at', op: 'within_last', value: 'PT24H' },
          {
            or: [
              { field: 'firezone.last_seen_version', op: 'gte', value: '@latest' },
              { not: { field: 'firezone.hostname', op: 'starts_with', value: 'test-' } },
            ],
          },
        ],
      },
    ],
  }),
  require_attestation: Schema.Boolean.annotate({
    description: 'Deprecated: use `device_trust`. True when `device_trust` is `organization`.',
    jsonSchemaExamples: [false],
    jsonSchemaDeprecated: true,
  }),
  resource_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Resource ID',
    jsonSchemaExamples: ['a9f60587-793c-46ae-8525-597f43ab2fb1'],
  }),
}).annotate({ description: 'Policy' })

export type Policy = Schema.Schema.Type<typeof PolicySchema>

export const PolicyResponseSchema = Schema.Struct({
  data: Schema.optionalKey(PolicySchema),
}).annotate({ description: 'Response schema for single Policy' })

export type PolicyResponse = Schema.Schema.Type<typeof PolicyResponseSchema>

export const DeletedClientTokensResponseSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Struct({
      deleted_count: Schema.Number.check(Schema.isInt()).annotate({
        description: 'Number of tokens that were deleted',
        jsonSchemaExamples: [3],
      }),
    }),
  ),
}).annotate({ description: 'Response schema for deleted Client Tokens' })

export type DeletedClientTokensResponse = Schema.Schema.Type<
  typeof DeletedClientTokensResponseSchema
>

export const GroupListResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(GroupSchema).annotate({ description: 'Group details' })),
  metadata: Schema.optionalKey(PaginationMetadataSchema),
}).annotate({ description: 'Response schema for multiple Groups' })

export type GroupListResponse = Schema.Schema.Type<typeof GroupListResponseSchema>

export const IntunePostureProviderResponseSchema = Schema.Struct({
  data: Schema.optionalKey(IntunePostureProviderSchema),
})

export type IntunePostureProviderResponse = Schema.Schema.Type<
  typeof IntunePostureProviderResponseSchema
>

export const OktaAuthProviderListResponseSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Array(OktaAuthProviderSchema).annotate({ description: 'Okta Auth Provider details' }),
  ),
  metadata: Schema.optionalKey(PaginationMetadataSchema),
}).annotate({ description: 'Response schema for multiple Okta Auth Providers' })

export type OktaAuthProviderListResponse = Schema.Schema.Type<
  typeof OktaAuthProviderListResponseSchema
>

export const DeletedGatewayTokenResponseSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Struct({
      id: Schema.String.check(Schema.isUUID()).annotate({
        description: 'Gateway Token ID',
        jsonSchemaExamples: ['42a7f82f-831a-4a9d-8f17-c66c2bb6e205'],
      }),
    }),
  ),
}).annotate({ description: 'Response schema for a deleted Gateway Token' })

export type DeletedGatewayTokenResponse = Schema.Schema.Type<
  typeof DeletedGatewayTokenResponseSchema
>

export const VersionNoValueDeviceComparisonSchema = Schema.StructWithRest(
  Schema.Struct({
    field: Schema.Literal('firezone.last_seen_version').annotate({
      description: 'version field; see PolicyPostureNode for platform applicability',
    }),
    op: Schema.Literals(['exists', 'does_not_exist']),
    value: Schema.optionalKey(
      Schema.NullOr(Schema.Null).annotate({
        description: 'Omit value or use null for this operator',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['field', 'op', 'value'].includes(key)),
  ),
)

export type VersionNoValueDeviceComparison = Schema.Schema.Type<
  typeof VersionNoValueDeviceComparisonSchema
>

export const EntraAuthProviderListResponseSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Array(EntraAuthProviderSchema).annotate({ description: 'Entra Auth Provider details' }),
  ),
  metadata: Schema.optionalKey(PaginationMetadataSchema),
}).annotate({ description: 'Response schema for multiple Entra Auth Providers' })

export type EntraAuthProviderListResponse = Schema.Schema.Type<
  typeof EntraAuthProviderListResponseSchema
>

export const MembershipSchema = Schema.Struct({
  email: Schema.NullOr(Schema.String).annotate({
    description: 'Actor Email',
    jsonSchemaExamples: ['john.doe@example.com'],
  }),
  id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Actor ID',
    jsonSchemaExamples: ['7cb89288-1fb3-433e-a522-2d087e45988d'],
  }),
  name: Schema.String.annotate({ description: 'Actor Name', jsonSchemaExamples: ['John Doe'] }),
  type: Schema.Literals([
    'account_admin_user',
    'account_user',
    'api_client',
    'service_account',
  ]).annotate({ description: 'Actor Type', jsonSchemaExamples: ['account_user'] }),
}).annotate({ description: 'Membership' })

export type Membership = Schema.Schema.Type<typeof MembershipSchema>

export const OIDCAuthProviderSchema = Schema.Struct({
  account_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Account ID',
    jsonSchemaExamples: ['5e6f7d8c-9b0a-1c2d-3e4f-5a6b7c8d9e0f'],
  }),
  client_id: Schema.String.annotate({
    description: 'Client ID',
    jsonSchemaExamples: ['my-client-id'],
  }),
  client_session_lifetime_secs: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
    description: 'Client session lifetime in seconds. Null when the account default applies.',
    jsonSchemaExamples: [604800],
  }),
  context: Schema.Literals(['clients_and_portal', 'clients_only', 'portal_only']).annotate({
    description: 'Context',
    jsonSchemaExamples: ['clients_and_portal'],
  }),
  discovery_document_uri: Schema.String.annotate({
    description: 'Discovery document URI',
    jsonSchemaExamples: ['https://idp.example.com/.well-known/openid-configuration'],
  }),
  email_verification_method: Schema.Literals(['none', 'claim', 'proof']).annotate({
    description: 'How sign-in verifies the email claim',
    jsonSchemaExamples: ['claim'],
  }),
  id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Provider ID',
    jsonSchemaExamples: ['42a7f82f-831a-4a9d-8f17-c66c2bb6e205'],
  }),
  inserted_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Creation timestamp', jsonSchemaExamples: ['2025-01-01T00:00:00Z'] }),
  is_default: Schema.Boolean.annotate({
    description: 'Whether provider is default',
    jsonSchemaExamples: [false],
  }),
  is_disabled: Schema.Boolean.annotate({
    description: 'Whether provider is disabled',
    jsonSchemaExamples: [false],
  }),
  issuer: Schema.String.annotate({
    description: 'Issuer',
    jsonSchemaExamples: ['https://idp.example.com'],
  }),
  name: Schema.String.annotate({
    description: 'Provider name',
    jsonSchemaExamples: ['OIDC Provider'],
  }),
  portal_session_lifetime_secs: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
    description: 'Portal session lifetime in seconds. Null when the account default applies.',
    jsonSchemaExamples: [28800],
  }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Update timestamp', jsonSchemaExamples: ['2025-01-15T10:30:00Z'] }),
}).annotate({ description: 'OIDC Auth Provider' })

export type OIDCAuthProvider = Schema.Schema.Type<typeof OIDCAuthProviderSchema>

export const DefenderDeviceSchema = Schema.Struct({
  last_seen_at: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  machine_tags: Schema.NullOr(Schema.Array(Schema.String)),
  managed_by: Schema.NullOr(Schema.String),
  vm_resource_id: Schema.NullOr(Schema.String),
  updated_at: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  os_platform: Schema.NullOr(Schema.String),
  synced_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  last_ip_address: Schema.NullOr(Schema.String),
  device_value: Schema.NullOr(Schema.String),
  inserted_at: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  os_architecture: Schema.NullOr(Schema.String),
  rbac_group_name: Schema.NullOr(Schema.String),
  exposure_level: Schema.NullOr(Schema.String),
  defender_id: Schema.String,
  entra_joined: Schema.NullOr(Schema.Boolean),
  exclusion_reason: Schema.NullOr(Schema.String),
  vm_id: Schema.NullOr(Schema.String),
  vm_cloud_provider: Schema.NullOr(Schema.String),
  os_processor: Schema.NullOr(Schema.String),
  account_id: Schema.String.check(Schema.isUUID()),
  entra_device_id: Schema.NullOr(Schema.String),
  os_build: Schema.NullOr(Schema.Number.check(Schema.isInt())),
  managed_by_status: Schema.NullOr(Schema.String),
  is_excluded: Schema.NullOr(Schema.Boolean),
  vm_subscription_id: Schema.NullOr(Schema.String),
  last_external_ip_address: Schema.NullOr(Schema.String),
  health_status: Schema.NullOr(Schema.String),
  risk_score: Schema.NullOr(Schema.String),
  is_potential_duplication: Schema.NullOr(Schema.Boolean),
  agent_version: Schema.NullOr(Schema.String),
  rbac_group_id: Schema.NullOr(Schema.Number.check(Schema.isInt())),
  version: Schema.NullOr(Schema.String),
  ip_addresses: Schema.NullOr(Schema.Array(Schema.Struct({}))),
  onboarding_status: Schema.NullOr(Schema.String),
  computer_dns_name: Schema.NullOr(Schema.String),
  first_seen_at: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  posture_provider_id: Schema.String.check(Schema.isUUID()),
}).annotate({ description: 'Device synced from Microsoft Defender for Endpoint' })

export type DefenderDevice = Schema.Schema.Type<typeof DefenderDeviceSchema>

export const DefenderDeviceListResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(DefenderDeviceSchema)),
  metadata: Schema.optionalKey(PaginationMetadataSchema),
})

export type DefenderDeviceListResponse = Schema.Schema.Type<typeof DefenderDeviceListResponseSchema>

export const ExternalIdentityListResponseSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Array(ExternalIdentitySchema).annotate({ description: 'External Identity details' }),
  ),
  metadata: Schema.optionalKey(PaginationMetadataSchema),
}).annotate({ description: 'Response schema for multiple External Identities' })

export type ExternalIdentityListResponse = Schema.Schema.Type<
  typeof ExternalIdentityListResponseSchema
>

export const ClientSchema = Schema.Struct({
  actor_id: Schema.String.check(Schema.isUUID()).annotate({
    description:
      'ID of the Actor who connected from this Client most recently. `00000000-0000-0000-0000-000000000000` when none of its Actors remain.',
    jsonSchemaExamples: ['6ecc106b-75c1-48a5-846c-14782180c1ff'],
  }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Client creation timestamp',
    jsonSchemaExamples: ['2025-01-01T00:00:00Z'],
  }),
  device_serial: Schema.NullOr(Schema.String).annotate({
    description: 'Device manufacturer serial number (unavailable for mobile devices)',
    jsonSchemaExamples: ['GCCFX0DBQ6L5'],
  }),
  device_uuid: Schema.NullOr(Schema.String).annotate({
    description: 'Device manufacturer UUID (unavailable for mobile devices)',
    jsonSchemaExamples: ['7A461FF9-0BE2-64A9-A418-539D9A21827B'],
  }),
  firebase_installation_id: Schema.NullOr(Schema.String).annotate({
    description: 'Firebase installation ID (Android only)',
  }),
  firezone_id: Schema.NullOr(Schema.String).annotate({
    description:
      "Identifier the Client reports for itself. Null for a Client whose identity comes from an MDM-issued certificate, since a self-reported value could otherwise be used to claim another Client's record.",
    jsonSchemaExamples: ['b5bb9d8014a0f9b1d61e21e796d78dccdf1352f23cd32812f4850b878ae4944c'],
  }),
  hostname: Schema.NullOr(Schema.String).annotate({
    description: 'Client hostname',
    jsonSchemaExamples: ['johns-macbook.example.com'],
  }),
  id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Client ID',
    jsonSchemaExamples: ['42a7f82f-831a-4a9d-8f17-c66c2bb6e205'],
  }),
  identifier_for_vendor: Schema.NullOr(Schema.String).annotate({
    description: 'App installation ID (iOS only)',
  }),
  ipv4: Schema.String.annotate({
    description: 'Tunnel IPv4 Address of Client',
    jsonSchemaExamples: ['100.64.0.1'],
  }),
  ipv6: Schema.String.annotate({
    description: 'Tunnel IPv6 Address of Client',
    jsonSchemaExamples: ['fd00:2021:1111::1'],
  }),
  last_attested_at: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ).annotate({
    description: 'When the device last proved possession of an MDM-provisioned client certificate',
    jsonSchemaExamples: ['2025-01-01T00:00:00Z'],
    readOnly: true,
  }),
  last_attested_cert_fingerprint: Schema.NullOr(Schema.String).annotate({
    description: 'SHA-256 fingerprint of the client certificate used for device verification',
    jsonSchemaExamples: ['9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08'],
    readOnly: true,
  }),
  last_attested_cert_serial: Schema.NullOr(Schema.String).annotate({
    description: 'Serial number of the client certificate used for device verification',
    jsonSchemaExamples: ['4A:2F:00:8C:11:03:9E:5B'],
    readOnly: true,
  }),
  last_attested_device_serial: Schema.NullOr(Schema.String).annotate({
    description: 'Device serial number attested by an MDM-provisioned client certificate',
    jsonSchemaExamples: ['GCCFX0DBQ6L5'],
    readOnly: true,
  }),
  last_attested_device_uuid: Schema.NullOr(Schema.String).annotate({
    description: 'Device UUID attested by an MDM-provisioned client certificate',
    jsonSchemaExamples: ['7A461FF9-0BE2-64A9-A418-539D9A21827B'],
    readOnly: true,
  }),
  last_attested_mdm_device_id: Schema.NullOr(Schema.String).annotate({
    description: 'MDM device ID attested by an MDM-provisioned client certificate',
    jsonSchemaExamples: ['5f2e7b7a-9d54-4bd2-9d4f-8f6c2a01f9d3'],
    readOnly: true,
  }),
  last_seen_at: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ).annotate({
    description:
      'When the latest connection started. It is not updated while the Client stays connected, so check `online` too. Every Client has connected at least once, when it was created. Null when the Client has not connected since this field started to be recorded in February 2026.',
    jsonSchemaExamples: ['2025-01-01T00:00:00Z'],
  }),
  last_seen_remote_ip: Schema.NullOr(Schema.String).annotate({
    description: 'Remote IP from the latest session',
    jsonSchemaExamples: ['203.0.113.10'],
  }),
  last_seen_remote_ip_location_city: Schema.NullOr(Schema.String).annotate({
    description: 'Remote IP city from the latest session',
    jsonSchemaExamples: ['New York'],
  }),
  last_seen_remote_ip_location_lat: Schema.NullOr(Schema.Number).annotate({
    description: 'Remote IP latitude from the latest session',
    jsonSchemaExamples: [40.7128],
  }),
  last_seen_remote_ip_location_lon: Schema.NullOr(Schema.Number).annotate({
    description: 'Remote IP longitude from the latest session',
    jsonSchemaExamples: [-74.006],
  }),
  last_seen_remote_ip_location_region: Schema.NullOr(Schema.String).annotate({
    description: 'Remote IP region from the latest session',
    jsonSchemaExamples: ['US'],
  }),
  last_seen_user_agent: Schema.NullOr(Schema.String).annotate({
    description: 'User agent from the latest session',
    jsonSchemaExamples: ['macOS/14.0 apple-client/1.5.0'],
  }),
  last_seen_version: Schema.NullOr(Schema.String).annotate({
    description: 'Client version from the latest session',
    jsonSchemaExamples: ['1.5.0'],
  }),
  name: Schema.String.annotate({
    description: 'Client Name',
    jsonSchemaExamples: ["John's Macbook Air"],
  }),
  online: Schema.Boolean.annotate({
    description: 'Online status of Client',
    jsonSchemaExamples: [true],
  }),
  public_key: Schema.NullOr(Schema.String).annotate({
    description: 'WireGuard public key from the latest session',
    jsonSchemaExamples: ['WdKAyoA45xJllRUYnFhI5+Y4EjSTs50MzYYHfrIhVAc='],
  }),
  slug: Schema.NullOr(Schema.String).annotate({
    description:
      'DNS label the Client is reached at under `firezone.network`, unique within the Account. Null until the Client connects once.',
    jsonSchemaExamples: ['johns-macbook-air'],
  }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Client update timestamp',
    jsonSchemaExamples: ['2025-01-01T00:00:00Z'],
  }),
  verified_at: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ).annotate({
    description: 'Client verification timestamp',
    jsonSchemaExamples: ['2025-01-01T00:00:00Z'],
  }),
}).annotate({ description: 'Client' })

export type Client = Schema.Schema.Type<typeof ClientSchema>

export const ClientsResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(ClientSchema).annotate({ description: 'Clients details' })),
  metadata: Schema.optionalKey(PaginationMetadataSchema),
}).annotate({ description: 'Response schema for multiple Clients' })

export type ClientsResponse = Schema.Schema.Type<typeof ClientsResponseSchema>

export const GoogleDirectoryListResponseSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Array(GoogleDirectorySchema).annotate({ description: 'Google Directory details' }),
  ),
  metadata: Schema.optionalKey(PaginationMetadataSchema),
}).annotate({ description: 'Response schema for multiple Google Directories' })

export type GoogleDirectoryListResponse = Schema.Schema.Type<
  typeof GoogleDirectoryListResponseSchema
>

export const GatewaysResponseSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Array(GatewaySchema).annotate({ description: 'Gateways details' }),
  ),
  metadata: Schema.optionalKey(PaginationMetadataSchema),
}).annotate({ description: 'Response schema for multiple Gateways' })

export type GatewaysResponse = Schema.Schema.Type<typeof GatewaysResponseSchema>

export const PolicyCreateRequestSchema = Schema.Struct({
  policy: PolicyCreateParamsSchema,
}).annotate({ description: 'POST body for creating a Policy' })

export type PolicyCreateRequest = Schema.Schema.Type<typeof PolicyCreateRequestSchema>

export const ResourceSchema = Schema.Struct({
  address: Schema.NullOr(Schema.String).annotate({
    description: 'Resource address. Null for `device_pool` Resources.',
    jsonSchemaExamples: ['10.0.0.10'],
  }),
  address_description: Schema.NullOr(Schema.String).annotate({
    description: 'Resource address description',
    jsonSchemaExamples: ['Production Database'],
  }),
  device_membership_criteria: Schema.optionalKey(DeviceMembershipCriteriaSchema),
  filters: Schema.Array(ResourceFilterSchema).annotate({
    description: 'Traffic filters restricting the protocols and ports the Resource exposes',
    jsonSchemaExamples: [[{ ports: ['5432'], protocol: 'tcp' }]],
  }),
  id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Resource ID',
    jsonSchemaExamples: ['42a7f82f-831a-4a9d-8f17-c66c2bb6e205'],
  }),
  ip_stack: Schema.optionalKey(
    Schema.Literals(['ipv4_only', 'ipv6_only', 'dual']).annotate({
      description: 'IP stack type. Only supported for DNS resources.',
    }),
  ),
  name: Schema.String.annotate({ description: 'Resource name', jsonSchemaExamples: ['Prod DB'] }),
  site_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Site to connect the Resource to. Required for all types except device pools.',
      jsonSchemaExamples: ['0642e09d-b3a2-47e4-9cd1-c2195faeeb67'],
    }),
  ),
  type: Schema.Literals(['cidr', 'ip', 'dns', 'internet', 'device_pool']).annotate({
    description:
      'Resource type. A `device_pool` has no `address` and no `site_id`; who it holds is `device_membership_criteria`.',
    jsonSchemaExamples: ['ip'],
  }),
}).annotate({ description: 'Resource' })

export type Resource = Schema.Schema.Type<typeof ResourceSchema>

export const ResourceResponseSchema = Schema.Struct({
  data: Schema.optionalKey(ResourceSchema),
}).annotate({ description: 'Response schema for single Resource' })

export type ResourceResponse = Schema.Schema.Type<typeof ResourceResponseSchema>

export const VersionNoValueProviderComparisonSchema = Schema.StructWithRest(
  Schema.Struct({
    field: Schema.Literals([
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
    ]).annotate({ description: 'version field; see PolicyPostureNode for platform applicability' }),
    op: Schema.Literals(['exists', 'does_not_exist']),
    rows: Schema.Literals(['any', 'all'])
      .pipe(Schema.withDecodingDefault(Effect.succeed('any')))
      .annotate({
        description: 'Match any or every provider row; applies to this leaf independently',
      }),
    value: Schema.optionalKey(
      Schema.NullOr(Schema.Null).annotate({
        description: 'Omit value or use null for this operator',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['field', 'op', 'rows', 'value'].includes(key)),
  ),
)

export type VersionNoValueProviderComparison = Schema.Schema.Type<
  typeof VersionNoValueProviderComparisonSchema
>

export const ExternalIdentityResponseSchema = Schema.Struct({
  data: Schema.optionalKey(ExternalIdentitySchema),
}).annotate({ description: 'Response schema for single External Identity' })

export type ExternalIdentityResponse = Schema.Schema.Type<typeof ExternalIdentityResponseSchema>

export const SantaDeviceResponseSchema = Schema.Struct({
  data: Schema.optionalKey(SantaDeviceSchema),
})

export type SantaDeviceResponse = Schema.Schema.Type<typeof SantaDeviceResponseSchema>

export const SentinelOnePostureProviderUpdateRequestSchema = Schema.Struct({
  sentinelone_posture_provider: Schema.StructWithRest(
    Schema.Struct({
      is_disabled: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Whether the provider is disabled. A provider can be enabled only while it is verified.',
          jsonSchemaExamples: [false],
        }),
      ),
      name: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 255, {
            expected: 'a string of at most 255 characters',
          }),
        ).annotate({
          description: "Name shown to admins, unique across the account's posture providers",
          jsonSchemaExamples: ['SentinelOne'],
        }),
      ),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['is_disabled', 'name'].includes(key)),
    ),
  ),
}).annotate({
  description:
    'PUT/PATCH body for updating a SentinelOne posture provider. All fields are optional; omitted fields keep their current value.',
})

export type SentinelOnePostureProviderUpdateRequest = Schema.Schema.Type<
  typeof SentinelOnePostureProviderUpdateRequestSchema
>

export const OktaDirectoryListResponseSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Array(OktaDirectorySchema).annotate({ description: 'Okta Directory details' }),
  ),
  metadata: Schema.optionalKey(PaginationMetadataSchema),
}).annotate({ description: 'Response schema for multiple Okta Directories' })

export type OktaDirectoryListResponse = Schema.Schema.Type<typeof OktaDirectoryListResponseSchema>

export const SophosDeviceSchema = Schema.Struct({
  mac_addresses: Schema.NullOr(Schema.Array(Schema.String)),
  os_name: Schema.NullOr(Schema.String),
  last_seen_at: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  tamper_protection_supported: Schema.NullOr(Schema.Boolean),
  last_agent_update_at: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  os_minor_version: Schema.NullOr(Schema.Number.check(Schema.isInt())),
  associated_person_via_login: Schema.NullOr(Schema.String),
  updated_at: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  os_platform: Schema.NullOr(Schema.String),
  synced_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  inserted_at: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  ipv6_addresses: Schema.NullOr(Schema.Array(Schema.String)),
  sophos_tenant_id: Schema.NullOr(Schema.String),
  group_id: Schema.NullOr(Schema.String),
  group_name: Schema.NullOr(Schema.String),
  tags: Schema.NullOr(Schema.Array(Schema.Struct({}))),
  serial_number: Schema.NullOr(Schema.String),
  isolation_admin_isolated: Schema.NullOr(Schema.Boolean),
  group_hierarchy: Schema.NullOr(Schema.Array(Schema.Struct({}))),
  health_threats_status: Schema.NullOr(Schema.String),
  account_id: Schema.String.check(Schema.isUUID()),
  encryption_volumes: Schema.NullOr(Schema.Array(Schema.Struct({}))),
  type: Schema.NullOr(Schema.String),
  cloud_instance_id: Schema.NullOr(Schema.String),
  associated_person_id: Schema.NullOr(Schema.String),
  last_os_update_at: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  encryption_overall_status: Schema.NullOr(Schema.String),
  associated_person_name: Schema.NullOr(Schema.String),
  health_overall: Schema.NullOr(Schema.String),
  assigned_products: Schema.NullOr(Schema.Array(Schema.Struct({}))),
  cloud_provider: Schema.NullOr(Schema.String),
  packages: Schema.NullOr(Schema.Unknown),
  os_build: Schema.NullOr(Schema.Number.check(Schema.isInt())),
  os_is_server: Schema.NullOr(Schema.Boolean),
  health_services_status: Schema.NullOr(Schema.String),
  isolation_status: Schema.NullOr(Schema.String),
  device_software: Schema.NullOr(Schema.Unknown),
  cloned: Schema.NullOr(Schema.Boolean),
  lockdown_status: Schema.NullOr(Schema.String),
  ipv4_addresses: Schema.NullOr(Schema.Array(Schema.String)),
  health_service_details: Schema.NullOr(Schema.Array(Schema.Struct({}))),
  tamper_protection_enabled: Schema.NullOr(Schema.Boolean),
  online: Schema.NullOr(Schema.Boolean),
  sophos_id: Schema.String,
  isolation_self_isolated: Schema.NullOr(Schema.Boolean),
  os_major_version: Schema.NullOr(Schema.Number.check(Schema.isInt())),
  posture_provider_id: Schema.String.check(Schema.isUUID()),
  hostname: Schema.NullOr(Schema.String),
}).annotate({ description: 'Endpoint synced from Sophos Central' })

export type SophosDevice = Schema.Schema.Type<typeof SophosDeviceSchema>

export const DefenderPostureProviderResponseSchema = Schema.Struct({
  data: Schema.optionalKey(DefenderPostureProviderSchema),
})

export type DefenderPostureProviderResponse = Schema.Schema.Type<
  typeof DefenderPostureProviderResponseSchema
>

export const SentinelOnePostureProviderSchema = Schema.Struct({
  account_id: Schema.String.check(Schema.isUUID()),
  disabled_reason: Schema.NullOr(Schema.String),
  error_message: Schema.NullOr(Schema.String),
  errored_at: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  id: Schema.String.check(Schema.isUUID()),
  inserted_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  is_disabled: Schema.Boolean,
  is_verified: Schema.Boolean,
  management_url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  name: Schema.String,
  synced_at: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  type: Schema.Literal('sentinelone'),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
}).annotate({ description: 'SentinelOne posture provider' })

export type SentinelOnePostureProvider = Schema.Schema.Type<typeof SentinelOnePostureProviderSchema>

export const SentinelOnePostureProviderResponseSchema = Schema.Struct({
  data: Schema.optionalKey(SentinelOnePostureProviderSchema),
})

export type SentinelOnePostureProviderResponse = Schema.Schema.Type<
  typeof SentinelOnePostureProviderResponseSchema
>

export const OktaAuthProviderResponseSchema = Schema.Struct({
  data: Schema.optionalKey(OktaAuthProviderSchema),
}).annotate({ description: 'Response schema for single Okta Auth Provider' })

export type OktaAuthProviderResponse = Schema.Schema.Type<typeof OktaAuthProviderResponseSchema>

export const SophosPostureProviderResponseSchema = Schema.Struct({
  data: Schema.optionalKey(SophosPostureProviderSchema),
})

export type SophosPostureProviderResponse = Schema.Schema.Type<
  typeof SophosPostureProviderResponseSchema
>

export const StringArrayNoValueProviderComparisonSchema = Schema.StructWithRest(
  Schema.Struct({
    field: Schema.Literals([
      'defender.machine_tags',
      'iru.tags',
      'santa.primary_user_groups',
      'santa.tags',
      'sentinelone.active_protection',
      'sentinelone.ad_computer_member_of',
      'sentinelone.ad_last_user_member_of',
      'sentinelone.missing_permissions',
      'sentinelone.user_actions_needed',
      'sophos.ipv4_addresses',
      'sophos.ipv6_addresses',
      'sophos.mac_addresses',
    ]).annotate({
      description: 'string_array field; see PolicyPostureNode for platform applicability',
    }),
    op: Schema.Literals(['is_empty', 'is_not_empty', 'exists', 'does_not_exist']),
    rows: Schema.Literals(['any', 'all'])
      .pipe(Schema.withDecodingDefault(Effect.succeed('any')))
      .annotate({
        description: 'Match any or every provider row; applies to this leaf independently',
      }),
    value: Schema.optionalKey(
      Schema.NullOr(Schema.Null).annotate({
        description: 'Omit value or use null for this operator',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['field', 'op', 'rows', 'value'].includes(key)),
  ),
)

export type StringArrayNoValueProviderComparison = Schema.Schema.Type<
  typeof StringArrayNoValueProviderComparisonSchema
>

export const IruPostureProviderResponseSchema = Schema.Struct({
  data: Schema.optionalKey(IruPostureProviderSchema),
})

export type IruPostureProviderResponse = Schema.Schema.Type<typeof IruPostureProviderResponseSchema>

export const GatewayProvisionResponseSchema = Schema.Struct({
  data: Schema.optionalKey(
    (() => {
      const M0 = GatewaySchema
      const M1 = Schema.Struct({
        token: Schema.optionalKey(
          Schema.String.annotate({
            description: 'One-time Gateway token secret. Omitted when `issue_token` is false.',
          }),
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
    })(),
  ),
}).annotate({
  description:
    'Response schema for a newly provisioned Gateway. Includes the one-time token secret - it is not shown again - unless the request set `issue_token` to false.\n',
})

export type GatewayProvisionResponse = Schema.Schema.Type<typeof GatewayProvisionResponseSchema>

export const StringScalarProviderComparisonSchema = Schema.StructWithRest(
  Schema.Struct({
    field: Schema.Literals([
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
    ]).annotate({ description: 'string field; see PolicyPostureNode for platform applicability' }),
    op: Schema.Literals([
      'is',
      'is_not',
      'contains',
      'does_not_contain',
      'starts_with',
      'ends_with',
    ]),
    rows: Schema.Literals(['any', 'all'])
      .pipe(Schema.withDecodingDefault(Effect.succeed('any')))
      .annotate({
        description: 'Match any or every provider row; applies to this leaf independently',
      }),
    value: Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 1024, {
        expected: 'a string of at most 1024 characters',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['field', 'op', 'rows', 'value'].includes(key)),
  ),
)

export type StringScalarProviderComparison = Schema.Schema.Type<
  typeof StringScalarProviderComparisonSchema
>

export const X509AuthProviderSchema = Schema.Struct({
  account_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Account ID',
    jsonSchemaExamples: ['5e6f7d8c-9b0a-1c2d-3e4f-5a6b7c8d9e0f'],
  }),
  context: Schema.Literal('clients_only').annotate({
    description: 'Context',
    jsonSchemaExamples: ['clients_only'],
  }),
  id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Provider ID',
    jsonSchemaExamples: ['42a7f82f-831a-4a9d-8f17-c66c2bb6e205'],
  }),
  inserted_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Creation timestamp', jsonSchemaExamples: ['2025-01-01T00:00:00Z'] }),
  is_disabled: Schema.Boolean.annotate({
    description: 'Whether provider is disabled',
    jsonSchemaExamples: [true],
  }),
  name: Schema.String.annotate({ description: 'Provider name', jsonSchemaExamples: ['X.509'] }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Update timestamp', jsonSchemaExamples: ['2025-01-15T10:30:00Z'] }),
}).annotate({ description: 'X.509 Auth Provider' })

export type X509AuthProvider = Schema.Schema.Type<typeof X509AuthProviderSchema>

export const ActorsResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(ActorSchema).annotate({ description: 'Actors details' })),
  metadata: Schema.optionalKey(PaginationMetadataSchema),
}).annotate({ description: 'Response schema for multiple Actors' })

export type ActorsResponse = Schema.Schema.Type<typeof ActorsResponseSchema>

export const GoogleAuthProviderResponseSchema = Schema.Struct({
  data: Schema.optionalKey(GoogleAuthProviderSchema),
}).annotate({ description: 'Response schema for single Google Auth Provider' })

export type GoogleAuthProviderResponse = Schema.Schema.Type<typeof GoogleAuthProviderResponseSchema>

export const ActorUpdateRequestSchema = Schema.Struct({
  actor: Schema.Struct({
    allow_email_otp_sign_in: Schema.Boolean.pipe(
      Schema.withDecodingDefault(Effect.succeed(false)),
    ).annotate({ description: 'Allow Email OTP Sign In', jsonSchemaExamples: [false] }),
    email: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Actor Email. Optional for service accounts.',
        jsonSchemaExamples: ['joe.user@example.com'],
      }),
    ),
    is_disabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
      description:
        "Whether the Actor is disabled. Setting this to `true` immediately revokes the Actor's active Client tokens and portal sessions. An Actor cannot disable itself.",
      jsonSchemaExamples: [false],
    }),
    name: Schema.optionalKey(
      Schema.String.annotate({ description: 'Actor Name', jsonSchemaExamples: ['Joe User'] }),
    ),
    type: Schema.optionalKey(
      Schema.Literals(['account_user', 'service_account']).annotate({
        description: 'Actor Type. Users can only be promoted to admin in the portal.',
        jsonSchemaExamples: ['account_user'],
      }),
    ),
  }),
}).annotate({
  description:
    'PATCH/PUT body for updating an Actor. All fields are optional; omitted fields keep their current value.',
})

export type ActorUpdateRequest = Schema.Schema.Type<typeof ActorUpdateRequestSchema>

export const FloatScalarProviderComparisonSchema = Schema.StructWithRest(
  Schema.Struct({
    field: Schema.Literal('iru.device_capacity_gb').annotate({
      description: 'float field; see PolicyPostureNode for platform applicability',
    }),
    op: Schema.Literals(['eq', 'ne', 'gt', 'gte', 'lt', 'lte']),
    rows: Schema.Literals(['any', 'all'])
      .pipe(Schema.withDecodingDefault(Effect.succeed('any')))
      .annotate({
        description: 'Match any or every provider row; applies to this leaf independently',
      }),
    value: Schema.Number,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['field', 'op', 'rows', 'value'].includes(key)),
  ),
)

export type FloatScalarProviderComparison = Schema.Schema.Type<
  typeof FloatScalarProviderComparisonSchema
>

export const StringScalarDeviceComparisonSchema = Schema.StructWithRest(
  Schema.Struct({
    field: Schema.Literals([
      'firezone.device_serial',
      'firezone.device_uuid',
      'firezone.hostname',
      'firezone.identifier_for_vendor',
      'firezone.last_attested_cert_fingerprint',
      'firezone.last_attested_cert_serial',
      'firezone.last_attested_device_serial',
      'firezone.last_attested_device_uuid',
      'firezone.last_attested_mdm_device_id',
      'firezone.last_seen_remote_ip_location_city',
      'firezone.last_seen_user_agent',
      'firezone.name',
    ]).annotate({ description: 'string field; see PolicyPostureNode for platform applicability' }),
    op: Schema.Literals([
      'is',
      'is_not',
      'contains',
      'does_not_contain',
      'starts_with',
      'ends_with',
    ]),
    value: Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 1024, {
        expected: 'a string of at most 1024 characters',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['field', 'op', 'value'].includes(key)),
  ),
)

export type StringScalarDeviceComparison = Schema.Schema.Type<
  typeof StringScalarDeviceComparisonSchema
>

export const MembershipResponseSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Struct({
      actor_ids: Schema.optionalKey(
        Schema.Array(
          Schema.String.check(Schema.isUUID()).annotate({ description: 'Actor ID' }),
        ).annotate({
          description: 'Actor IDs',
          jsonSchemaExamples: [
            ['4ddfa557-7dfc-484f-894c-2024ec3fe9f7', '89d22f71-939d-442d-b148-897b730adfb4'],
          ],
        }),
      ),
    }).annotate({ description: 'Memberships' }),
  ),
}).annotate({ description: 'Response schema for Membership Updates' })

export type MembershipResponse = Schema.Schema.Type<typeof MembershipResponseSchema>

export const IpNoValueProviderComparisonSchema = Schema.StructWithRest(
  Schema.Struct({
    field: Schema.Literals([
      'defender.last_external_ip_address',
      'defender.last_ip_address',
      'santa.last_preflight_ip',
      'sentinelone.external_ip',
      'sentinelone.last_ip_to_management',
    ]).annotate({ description: 'ip field; see PolicyPostureNode for platform applicability' }),
    op: Schema.Literals(['exists', 'does_not_exist']),
    rows: Schema.Literals(['any', 'all'])
      .pipe(Schema.withDecodingDefault(Effect.succeed('any')))
      .annotate({
        description: 'Match any or every provider row; applies to this leaf independently',
      }),
    value: Schema.optionalKey(
      Schema.NullOr(Schema.Null).annotate({
        description: 'Omit value or use null for this operator',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['field', 'op', 'rows', 'value'].includes(key)),
  ),
)

export type IpNoValueProviderComparison = Schema.Schema.Type<
  typeof IpNoValueProviderComparisonSchema
>

export const DatetimeNoValueProviderComparisonSchema = Schema.StructWithRest(
  Schema.Struct({
    field: Schema.Literals([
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
    ]).annotate({
      description: 'datetime field; see PolicyPostureNode for platform applicability',
    }),
    op: Schema.Literals(['exists', 'does_not_exist']),
    rows: Schema.Literals(['any', 'all'])
      .pipe(Schema.withDecodingDefault(Effect.succeed('any')))
      .annotate({
        description: 'Match any or every provider row; applies to this leaf independently',
      }),
    value: Schema.optionalKey(
      Schema.NullOr(Schema.Null).annotate({
        description: 'Omit value or use null for this operator',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['field', 'op', 'rows', 'value'].includes(key)),
  ),
)

export type DatetimeNoValueProviderComparison = Schema.Schema.Type<
  typeof DatetimeNoValueProviderComparisonSchema
>

export const MembershipListResponseSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Array(MembershipSchema).annotate({ description: 'Membership details' }),
  ),
  metadata: Schema.optionalKey(PaginationMetadataSchema),
}).annotate({ description: 'Response schema for Memberships' })

export type MembershipListResponse = Schema.Schema.Type<typeof MembershipListResponseSchema>

export const DeletedGatewayTokensResponseSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Struct({
      deleted_count: Schema.Number.check(Schema.isInt()).annotate({
        description: 'Number of tokens that were deleted',
        jsonSchemaExamples: [5],
      }),
    }),
  ),
}).annotate({ description: 'Response schema for deleted Gateway Tokens' })

export type DeletedGatewayTokensResponse = Schema.Schema.Type<
  typeof DeletedGatewayTokensResponseSchema
>

export const PolicyUpdateParamsSchema = Schema.Struct({
  conditions: Schema.optionalKey(
    Schema.Array(PolicyConditionSchema).annotate({
      description: 'Conditions that must be satisfied for the Policy to grant access',
      jsonSchemaExamples: [
        [{ operator: 'is_in_cidr', property: 'remote_ip', values: ['10.0.0.0/8'] }],
      ],
    }),
  ),
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Policy Description',
      jsonSchemaExamples: ['Updated description'],
    }),
  ),
  device_trust: Schema.optionalKey(
    Schema.Literals(['none', 'organization']).annotate({
      description:
        "The certificate the Client must present on its current connection. `none` asks for none. `organization` asks for one that chains to one of the account's trust anchors, and returns 422 when the account has no trust anchors.",
    }),
  ),
  flow_log_uploads_enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether flow logs are reported for connections authorized by this Policy. Always false for Internet Resource policies.',
    }),
  ),
  group_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({ description: 'Group ID' }),
  ),
  is_disabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'Whether the Policy is disabled. A disabled Policy grants no access but is otherwise retained.',
    jsonSchemaExamples: [false],
  }),
  postures: Schema.optionalKey(
    Schema.NullOr(Schema.Union([PolicyPostureNodeSchema, Schema.NullOr(Schema.Null)])).annotate({
      description:
        "Replaces the entire device posture expression; it is not merged. Omit to preserve existing postures, or set to null to remove them. A non-null expression requires the account's device_posture entitlement (Enterprise); otherwise returns HTTP 403. Clearing postures remains allowed after downgrade. Conditions and postures must both hold. Changing postures revokes this policy's active authorizations and interrupts affected connections until they are reauthorized. See PolicyPostureNode for fields, operators, platform behavior, and limits.",
      jsonSchemaExamples: [
        {
          and: [
            { field: 'intune.enrolled', op: 'is', value: true },
            { field: 'intune.compliance_state', op: 'is', rows: 'all', value: 'compliant' },
            { field: 'intune.last_sync_at', op: 'within_last', value: 'PT24H' },
            {
              or: [
                { field: 'firezone.last_seen_version', op: 'gte', value: '@latest' },
                { not: { field: 'firezone.hostname', op: 'starts_with', value: 'test-' } },
              ],
            },
          ],
        },
      ],
    }),
  ),
  require_attestation: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Deprecated: use `device_trust`. `true` is `organization` and `false` is `none`. Ignored when `device_trust` is also given.',
      jsonSchemaDeprecated: true,
    }),
  ),
  resource_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({ description: 'Resource ID' }),
  ),
}).annotate({
  description:
    'Policy attributes accepted when updating a Policy. All fields are optional; omitted fields keep their current value.',
})

export type PolicyUpdateParams = Schema.Schema.Type<typeof PolicyUpdateParamsSchema>

export const ClientTokenShowResponseSchema = Schema.Struct({
  data: Schema.optionalKey(ClientTokenSchema),
}).annotate({ description: 'Response schema for Client Token metadata' })

export type ClientTokenShowResponse = Schema.Schema.Type<typeof ClientTokenShowResponseSchema>

export const DatetimeScalarDeviceComparisonSchema = Schema.StructWithRest(
  Schema.Struct({
    field: Schema.Literal('firezone.last_attested_at').annotate({
      description: 'datetime field; see PolicyPostureNode for platform applicability',
    }),
    op: Schema.Literals(['before', 'after']),
    value: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      Schema.makeFilter((input) => [...input].length <= 1024, {
        expected: 'a string of at most 1024 characters',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['field', 'op', 'value'].includes(key)),
  ),
)

export type DatetimeScalarDeviceComparison = Schema.Schema.Type<
  typeof DatetimeScalarDeviceComparisonSchema
>

export const X509AuthProviderResponseSchema = Schema.Struct({
  data: Schema.optionalKey(X509AuthProviderSchema),
}).annotate({ description: 'Response schema for a single X.509 Auth Provider' })

export type X509AuthProviderResponse = Schema.Schema.Type<typeof X509AuthProviderResponseSchema>

export const DefenderPostureProviderListResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(DefenderPostureProviderSchema)),
  metadata: Schema.optionalKey(PaginationMetadataSchema),
})

export type DefenderPostureProviderListResponse = Schema.Schema.Type<
  typeof DefenderPostureProviderListResponseSchema
>

export const DeviceMembershipListedDevicesSchema = Schema.StructWithRest(
  Schema.Struct({
    device: Schema.StructWithRest(
      Schema.Struct({
        field: Schema.Literal('id'),
        op: Schema.Literal('in'),
        value: Schema.Array(Schema.String.check(Schema.isUUID())).annotate({
          description: 'Client IDs',
        }),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['field', 'op', 'value'].includes(key)),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['device'].includes(key))))
  .annotate({
    description: 'Exactly the Clients named',
    jsonSchemaExamples: [
      {
        device: {
          field: 'id',
          op: 'in',
          value: ['7cb89288-1fb3-433e-a522-2d087e45988d', 'cc9f561a-444d-4083-ab38-0abc6cf2314c'],
        },
      },
    ],
  })

export type DeviceMembershipListedDevices = Schema.Schema.Type<
  typeof DeviceMembershipListedDevicesSchema
>

export const LogsResponseSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Array(LogSchema).annotate({
      description: 'Log entries for the requested window.',
      jsonSchemaExamples: [
        [
          {
            after: { name: 'Jane Smith' },
            before: { name: 'Jane Doe' },
            log_id: 'c00060db0c2c8eb400000000',
            object: 'actors',
            operation: 'update',
            subject: null,
            timestamp: '2026-05-26T12:34:56.789Z',
            type: 'change',
          },
        ],
      ],
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: 'Pagination metadata',
      jsonSchemaExamples: [{ count: 1, limit: 50, next_page: null, prev_page: null }],
    }),
  ),
}).annotate({
  description:
    'Response schema for a page of Log entries.\n\nEntries are returned most recent first. Each page contains at most 100\nentries (50 by default); use the `metadata.next_page` cursor to fetch\nthe following page.\n',
})

export type LogsResponse = Schema.Schema.Type<typeof LogsResponseSchema>

export const EnumStringNoValueProviderComparisonSchema = Schema.StructWithRest(
  Schema.Struct({
    field: Schema.Literals([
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
    ]).annotate({
      description: 'enum_string field; see PolicyPostureNode for platform applicability',
    }),
    op: Schema.Literals(['exists', 'does_not_exist']),
    rows: Schema.Literals(['any', 'all'])
      .pipe(Schema.withDecodingDefault(Effect.succeed('any')))
      .annotate({
        description: 'Match any or every provider row; applies to this leaf independently',
      }),
    value: Schema.optionalKey(
      Schema.NullOr(Schema.Null).annotate({
        description: 'Omit value or use null for this operator',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['field', 'op', 'rows', 'value'].includes(key)),
  ),
)

export type EnumStringNoValueProviderComparison = Schema.Schema.Type<
  typeof EnumStringNoValueProviderComparisonSchema
>

export const SentinelOnePostureProviderListResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(SentinelOnePostureProviderSchema)),
  metadata: Schema.optionalKey(PaginationMetadataSchema),
})

export type SentinelOnePostureProviderListResponse = Schema.Schema.Type<
  typeof SentinelOnePostureProviderListResponseSchema
>

export const PoolMemberResponseSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Struct({
      device_ids: Schema.optionalKey(
        Schema.Array(
          Schema.String.check(Schema.isUUID()).annotate({ description: 'Client ID' }),
        ).annotate({
          description: 'Client IDs currently in the pool',
          jsonSchemaExamples: [
            ['4ddfa557-7dfc-484f-894c-2024ec3fe9f7', '89d22f71-939d-442d-b148-897b730adfb4'],
          ],
        }),
      ),
    }).annotate({ description: 'Pool members' }),
  ),
}).annotate({ description: 'Response schema for Pool Member updates' })

export type PoolMemberResponse = Schema.Schema.Type<typeof PoolMemberResponseSchema>

export const SantaDeviceListResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(SantaDeviceSchema)),
  metadata: Schema.optionalKey(PaginationMetadataSchema),
})

export type SantaDeviceListResponse = Schema.Schema.Type<typeof SantaDeviceListResponseSchema>

export const SophosDeviceResponseSchema = Schema.Struct({
  data: Schema.optionalKey(SophosDeviceSchema),
})

export type SophosDeviceResponse = Schema.Schema.Type<typeof SophosDeviceResponseSchema>

export const SophosPostureProviderListResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(SophosPostureProviderSchema)),
  metadata: Schema.optionalKey(PaginationMetadataSchema),
})

export type SophosPostureProviderListResponse = Schema.Schema.Type<
  typeof SophosPostureProviderListResponseSchema
>

export const StringRegexDeviceComparisonSchema = Schema.StructWithRest(
  Schema.Struct({
    field: Schema.Literals([
      'firezone.device_serial',
      'firezone.device_uuid',
      'firezone.hostname',
      'firezone.identifier_for_vendor',
      'firezone.last_attested_cert_fingerprint',
      'firezone.last_attested_cert_serial',
      'firezone.last_attested_device_serial',
      'firezone.last_attested_device_uuid',
      'firezone.last_attested_mdm_device_id',
      'firezone.last_seen_remote_ip_location_city',
      'firezone.last_seen_user_agent',
      'firezone.name',
    ]).annotate({ description: 'string field; see PolicyPostureNode for platform applicability' }),
    op: Schema.Literals(['matches', 'does_not_match']),
    value: Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 256, {
        expected: 'a string of at most 256 characters',
      }),
    ).annotate({ description: 'Regular expression; at most 256 bytes' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['field', 'op', 'value'].includes(key)),
  ),
)

export type StringRegexDeviceComparison = Schema.Schema.Type<
  typeof StringRegexDeviceComparisonSchema
>

export const DefenderDeviceResponseSchema = Schema.Struct({
  data: Schema.optionalKey(DefenderDeviceSchema),
})

export type DefenderDeviceResponse = Schema.Schema.Type<typeof DefenderDeviceResponseSchema>

export const EmailOTPAuthProviderSchema = Schema.Struct({
  account_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Account ID',
    jsonSchemaExamples: ['5e6f7d8c-9b0a-1c2d-3e4f-5a6b7c8d9e0f'],
  }),
  client_session_lifetime_secs: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
    description: 'Client session lifetime in seconds. Null when the account default applies.',
    jsonSchemaExamples: [604800],
  }),
  context: Schema.Literals(['clients_and_portal', 'clients_only', 'portal_only']).annotate({
    description: 'Context',
    jsonSchemaExamples: ['clients_and_portal'],
  }),
  id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Provider ID',
    jsonSchemaExamples: ['42a7f82f-831a-4a9d-8f17-c66c2bb6e205'],
  }),
  inserted_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Creation timestamp', jsonSchemaExamples: ['2025-01-01T00:00:00Z'] }),
  is_disabled: Schema.Boolean.annotate({
    description: 'Whether provider is disabled',
    jsonSchemaExamples: [false],
  }),
  issuer: Schema.String.annotate({ description: 'Issuer', jsonSchemaExamples: ['firezone'] }),
  name: Schema.String.annotate({ description: 'Provider name', jsonSchemaExamples: ['Email OTP'] }),
  portal_session_lifetime_secs: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
    description: 'Portal session lifetime in seconds. Null when the account default applies.',
    jsonSchemaExamples: [28800],
  }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Update timestamp', jsonSchemaExamples: ['2025-01-15T10:30:00Z'] }),
}).annotate({ description: 'Email OTP Auth Provider' })

export type EmailOTPAuthProvider = Schema.Schema.Type<typeof EmailOTPAuthProviderSchema>

export const EmailOTPAuthProviderResponseSchema = Schema.Struct({
  data: Schema.optionalKey(EmailOTPAuthProviderSchema),
}).annotate({ description: 'Response schema for single Email OTP Auth Provider' })

export type EmailOTPAuthProviderResponse = Schema.Schema.Type<
  typeof EmailOTPAuthProviderResponseSchema
>

export const EntraDirectoryListResponseSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Array(EntraDirectorySchema).annotate({ description: 'Entra Directory details' }),
  ),
  metadata: Schema.optionalKey(PaginationMetadataSchema),
}).annotate({ description: 'Response schema for multiple Entra Directories' })

export type EntraDirectoryListResponse = Schema.Schema.Type<typeof EntraDirectoryListResponseSchema>

export const PolicyUpdateRequestSchema = Schema.Struct({
  policy: PolicyUpdateParamsSchema,
}).annotate({ description: 'PUT/PATCH body for updating a Policy' })

export type PolicyUpdateRequest = Schema.Schema.Type<typeof PolicyUpdateRequestSchema>

type ValidationErrorsType = {
  [key: string]: readonly string[] | readonly ValidationErrorsType[] | ValidationErrorsType
}

export const ValidationErrorsSchema: Schema.Codec<ValidationErrorsType, unknown> = Schema.Record(
  Schema.String,
  Schema.Union([
    Schema.Array(Schema.String),
    Schema.Array(Schema.suspend(() => ValidationErrorsSchema)),
    Schema.suspend(() => ValidationErrorsSchema),
  ]),
).annotate({
  description:
    'Map of field name to its errors: a list of messages, or the errors of a nested object or list of objects under the same shape.',
  jsonSchemaExamples: [{ name: ["can't be blank"] }],
})

export type ValidationErrors = Schema.Schema.Type<typeof ValidationErrorsSchema>

export const OIDCAuthProviderListResponseSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Array(OIDCAuthProviderSchema).annotate({ description: 'OIDC Auth Provider details' }),
  ),
  metadata: Schema.optionalKey(PaginationMetadataSchema),
}).annotate({ description: 'Response schema for multiple OIDC Auth Providers' })

export type OIDCAuthProviderListResponse = Schema.Schema.Type<
  typeof OIDCAuthProviderListResponseSchema
>

export const PoolMemberPutRequestSchema = Schema.Struct({
  pool_members: Schema.Array(
    Schema.Struct({
      device_id: Schema.String.check(Schema.isUUID()).annotate({ description: 'Client ID' }),
    }),
  ).annotate({
    jsonSchemaExamples: [
      [
        { device_id: '7cb89288-1fb3-433e-a522-2d087e45988d' },
        { device_id: 'cc9f561a-444d-4083-ab38-0abc6cf2314c' },
      ],
    ],
  }),
}).annotate({
  description:
    "PUT body replacing the pool's entire membership. Any Client not named\nhere is removed from the pool.\n",
  jsonSchemaDeprecated: true,
})

export type PoolMemberPutRequest = Schema.Schema.Type<typeof PoolMemberPutRequestSchema>

export const SiteIDSchema = Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
  description:
    'Site to connect the Resource to. Required for all types except `device_pool`, which takes none. The Internet Site is reserved for the Internet Resource and cannot be used.',
  jsonSchemaExamples: ['0642e09d-b3a2-47e4-9cd1-c2195faeeb67'],
})

export type SiteID = Schema.Schema.Type<typeof SiteIDSchema>

export const StringNoValueDeviceComparisonSchema = Schema.StructWithRest(
  Schema.Struct({
    field: Schema.Literals([
      'firezone.device_serial',
      'firezone.device_uuid',
      'firezone.hostname',
      'firezone.identifier_for_vendor',
      'firezone.last_attested_cert_fingerprint',
      'firezone.last_attested_cert_serial',
      'firezone.last_attested_device_serial',
      'firezone.last_attested_device_uuid',
      'firezone.last_attested_mdm_device_id',
      'firezone.last_seen_remote_ip_location_city',
      'firezone.last_seen_user_agent',
      'firezone.name',
    ]).annotate({ description: 'string field; see PolicyPostureNode for platform applicability' }),
    op: Schema.Literals(['exists', 'does_not_exist']),
    value: Schema.optionalKey(
      Schema.NullOr(Schema.Null).annotate({
        description: 'Omit value or use null for this operator',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['field', 'op', 'value'].includes(key)),
  ),
)

export type StringNoValueDeviceComparison = Schema.Schema.Type<
  typeof StringNoValueDeviceComparisonSchema
>

export const JsonNoValueProviderComparisonSchema = Schema.StructWithRest(
  Schema.Struct({
    field: Schema.Literals([
      'defender.ip_addresses',
      'sentinelone.cloud_providers',
      'sentinelone.locations',
      'sentinelone.network_interfaces',
      'sentinelone.tags',
      'sophos.assigned_products',
      'sophos.device_software',
      'sophos.encryption_volumes',
      'sophos.group_hierarchy',
      'sophos.health_service_details',
      'sophos.packages',
      'sophos.tags',
    ]).annotate({ description: 'json field; see PolicyPostureNode for platform applicability' }),
    op: Schema.Literals(['is_empty', 'is_not_empty', 'exists', 'does_not_exist']),
    rows: Schema.Literals(['any', 'all'])
      .pipe(Schema.withDecodingDefault(Effect.succeed('any')))
      .annotate({
        description: 'Match any or every provider row; applies to this leaf independently',
      }),
    value: Schema.optionalKey(
      Schema.NullOr(Schema.Null).annotate({
        description: 'Omit value or use null for this operator',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['field', 'op', 'rows', 'value'].includes(key)),
  ),
)

export type JsonNoValueProviderComparison = Schema.Schema.Type<
  typeof JsonNoValueProviderComparisonSchema
>

export const ProblemDetailsSchema = Schema.Struct({
  detail: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Human-readable explanation specific to this occurrence of the problem.',
      jsonSchemaExamples: ['The requested resource could not be found.'],
    }),
  ),
  status: Schema.Number.check(Schema.isInt()).annotate({
    description: 'HTTP status code.',
    jsonSchemaExamples: [404],
  }),
  title: Schema.String.annotate({
    description: 'Short, human-readable summary of the problem type (the HTTP status phrase).',
    jsonSchemaExamples: ['Not Found'],
  }),
  type: Schema.String.annotate({
    description: 'URI identifying the problem type. Always "about:blank" for now.',
    jsonSchemaExamples: ['about:blank'],
  }),
}).annotate({ description: 'RFC 9457 (Problem Details for HTTP APIs) error response.' })

export type ProblemDetails = Schema.Schema.Type<typeof ProblemDetailsSchema>

export const DatetimeDurationDeviceComparisonSchema = Schema.StructWithRest(
  Schema.Struct({
    field: Schema.Literal('firezone.last_attested_at').annotate({
      description: 'datetime field; see PolicyPostureNode for platform applicability',
    }),
    op: Schema.Literals(['within_last', 'not_within_last']),
    value: Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 1024, {
        expected: 'a string of at most 1024 characters',
      }),
    ).annotate({ description: 'Positive ISO 8601 duration, such as PT24H or P30D' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['field', 'op', 'value'].includes(key)),
  ),
)

export type DatetimeDurationDeviceComparison = Schema.Schema.Type<
  typeof DatetimeDurationDeviceComparisonSchema
>

export const SantaPostureProviderListResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(SantaPostureProviderSchema)),
  metadata: Schema.optionalKey(PaginationMetadataSchema),
})

export type SantaPostureProviderListResponse = Schema.Schema.Type<
  typeof SantaPostureProviderListResponseSchema
>

export const ResourceUpdateRequestSchema = Schema.Struct({
  resource: Schema.Struct({
    address: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'Resource address. Required for `cidr`, `ip` and `dns`. `device_pool` and `internet` Resources ignore it.',
        jsonSchemaExamples: ['10.0.0.10'],
      }),
    ),
    address_description: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Resource address description',
        jsonSchemaExamples: ['Production Database'],
      }),
    ),
    device_membership_criteria: Schema.optionalKey(DeviceMembershipCriteriaSchema),
    filters: Schema.optionalKey(
      Schema.Array(ResourceFilterSchema).annotate({
        description: 'Traffic filters restricting the protocols and ports the Resource exposes',
        jsonSchemaExamples: [[{ ports: ['5432'], protocol: 'tcp' }]],
      }),
    ),
    ip_stack: Schema.optionalKey(
      Schema.NullOr(Schema.Literals(['ipv4_only', 'ipv6_only', 'dual'])).annotate({
        description: 'IP stack type. Only supported for DNS resources.',
      }),
    ),
    name: Schema.optionalKey(
      Schema.String.annotate({ description: 'Resource name', jsonSchemaExamples: ['Prod DB'] }),
    ),
    site_id: Schema.optionalKey(
      Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
        description:
          'Site to connect the Resource to. Required for all types except `device_pool`, which takes none. The Internet Site is reserved for the Internet Resource and cannot be used.',
        jsonSchemaExamples: ['0642e09d-b3a2-47e4-9cd1-c2195faeeb67'],
      }),
    ),
    type: Schema.optionalKey(
      Schema.Literals(['cidr', 'ip', 'dns', 'internet', 'device_pool']).annotate({
        description:
          'Resource type. `internet` is accepted only in the Internet Site. `device_pool` takes no `site_id` and no `address`.',
        jsonSchemaExamples: ['ip'],
      }),
    ),
  }),
}).annotate({
  description:
    'PATCH/PUT body for updating a Resource. All fields are optional; omitted fields keep their current value.',
})

export type ResourceUpdateRequest = Schema.Schema.Type<typeof ResourceUpdateRequestSchema>

export const ActorCreateRequestSchema = Schema.Struct({
  actor: Schema.Struct({
    allow_email_otp_sign_in: Schema.Boolean.pipe(
      Schema.withDecodingDefault(Effect.succeed(false)),
    ).annotate({ description: 'Allow Email OTP Sign In', jsonSchemaExamples: [false] }),
    email: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Actor Email. Optional for service accounts.',
        jsonSchemaExamples: ['joe.user@example.com'],
      }),
    ),
    name: Schema.String.annotate({ description: 'Actor Name', jsonSchemaExamples: ['Joe User'] }),
    type: Schema.Literals(['account_user', 'service_account']).annotate({
      description: 'Actor Type. Admins can only be created in the portal.',
      jsonSchemaExamples: ['account_user'],
    }),
  }),
}).annotate({ description: 'POST body for creating an Actor' })

export type ActorCreateRequest = Schema.Schema.Type<typeof ActorCreateRequestSchema>

export const Ipv4ListDeviceComparisonSchema = Schema.StructWithRest(
  Schema.Struct({
    field: Schema.Literal('firezone.ipv4').annotate({
      description: 'ipv4 field; see PolicyPostureNode for platform applicability',
    }),
    op: Schema.Literals(['is_in_cidr', 'is_not_in_cidr']),
    value: Schema.Array(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 1024, {
          expected: 'a string of at most 1024 characters',
        }),
      ),
    ).check(Schema.isMinLength(1), Schema.isMaxLength(100)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['field', 'op', 'value'].includes(key)),
  ),
)

export type Ipv4ListDeviceComparison = Schema.Schema.Type<typeof Ipv4ListDeviceComparisonSchema>

export const SantaPostureProviderUpdateRequestSchema = Schema.Struct({
  santa_posture_provider: Schema.StructWithRest(
    Schema.Struct({
      is_disabled: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Whether the provider is disabled. A provider can be enabled only while it is verified.',
          jsonSchemaExamples: [false],
        }),
      ),
      name: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 255, {
            expected: 'a string of at most 255 characters',
          }),
        ).annotate({
          description: "Name shown to admins, unique across the account's posture providers",
          jsonSchemaExamples: ['Santa'],
        }),
      ),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['is_disabled', 'name'].includes(key)),
    ),
  ),
}).annotate({
  description:
    'PUT/PATCH body for updating a Santa posture provider. All fields are optional; omitted fields keep their current value.',
})

export type SantaPostureProviderUpdateRequest = Schema.Schema.Type<
  typeof SantaPostureProviderUpdateRequestSchema
>

export const MembershipPatchRequestSchema = Schema.Struct({
  memberships: Schema.Struct({
    add: Schema.optionalKey(
      Schema.Array(
        Schema.String.check(Schema.isUUID()).annotate({ description: 'Actor ID' }),
      ).annotate({
        description: 'Array of Actor IDs',
        jsonSchemaExamples: [['4ddfa557-7dfc-484f-894c-2024ec3fe9f7']],
      }),
    ),
    remove: Schema.optionalKey(
      Schema.Array(
        Schema.String.check(Schema.isUUID()).annotate({ description: 'Actor ID' }),
      ).annotate({
        description: 'Array of Actor IDs',
        jsonSchemaExamples: [['89d22f71-939d-442d-b148-897b730adfb4']],
      }),
    ),
  }),
}).annotate({ description: 'PATCH body for updating Memberships' })

export type MembershipPatchRequest = Schema.Schema.Type<typeof MembershipPatchRequestSchema>

export const LogResponseSchema = Schema.Struct({ data: Schema.optionalKey(LogSchema) }).annotate({
  description: 'Response schema for a single Log entry.',
})

export type LogResponse = Schema.Schema.Type<typeof LogResponseSchema>

export const SantaPostureProviderResponseSchema = Schema.Struct({
  data: Schema.optionalKey(SantaPostureProviderSchema),
})

export type SantaPostureProviderResponse = Schema.Schema.Type<
  typeof SantaPostureProviderResponseSchema
>

export const EnumStringRegexProviderComparisonSchema = Schema.StructWithRest(
  Schema.Struct({
    field: Schema.Literals([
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
    ]).annotate({
      description: 'enum_string field; see PolicyPostureNode for platform applicability',
    }),
    op: Schema.Literals(['matches', 'does_not_match']),
    rows: Schema.Literals(['any', 'all'])
      .pipe(Schema.withDecodingDefault(Effect.succeed('any')))
      .annotate({
        description: 'Match any or every provider row; applies to this leaf independently',
      }),
    value: Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 256, {
        expected: 'a string of at most 256 characters',
      }),
    ).annotate({ description: 'Regular expression; at most 256 bytes' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['field', 'op', 'rows', 'value'].includes(key)),
  ),
)

export type EnumStringRegexProviderComparison = Schema.Schema.Type<
  typeof EnumStringRegexProviderComparisonSchema
>

export const ClientResponseSchema = Schema.Struct({
  data: Schema.optionalKey(ClientSchema),
}).annotate({ description: 'Response schema for single Client' })

export type ClientResponse = Schema.Schema.Type<typeof ClientResponseSchema>

export const DefenderPostureProviderUpdateRequestSchema = Schema.Struct({
  defender_posture_provider: Schema.StructWithRest(
    Schema.Struct({
      is_disabled: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Whether the provider is disabled. A provider can be enabled only while it is verified.',
          jsonSchemaExamples: [false],
        }),
      ),
      name: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 255, {
            expected: 'a string of at most 255 characters',
          }),
        ).annotate({
          description: "Name shown to admins, unique across the account's posture providers",
          jsonSchemaExamples: ['Microsoft Defender for Endpoint'],
        }),
      ),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['is_disabled', 'name'].includes(key)),
    ),
  ),
}).annotate({
  description:
    'PUT/PATCH body for updating a Defender posture provider. All fields are optional; omitted fields keep their current value.',
})

export type DefenderPostureProviderUpdateRequest = Schema.Schema.Type<
  typeof DefenderPostureProviderUpdateRequestSchema
>

export const DatetimeDurationProviderComparisonSchema = Schema.StructWithRest(
  Schema.Struct({
    field: Schema.Literals([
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
    ]).annotate({
      description: 'datetime field; see PolicyPostureNode for platform applicability',
    }),
    op: Schema.Literals(['within_last', 'not_within_last']),
    rows: Schema.Literals(['any', 'all'])
      .pipe(Schema.withDecodingDefault(Effect.succeed('any')))
      .annotate({
        description: 'Match any or every provider row; applies to this leaf independently',
      }),
    value: Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 1024, {
        expected: 'a string of at most 1024 characters',
      }),
    ).annotate({ description: 'Positive ISO 8601 duration, such as PT24H or P30D' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['field', 'op', 'rows', 'value'].includes(key)),
  ),
)

export type DatetimeDurationProviderComparison = Schema.Schema.Type<
  typeof DatetimeDurationProviderComparisonSchema
>

export const PoolMemberSchema = Schema.Struct({
  id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Client ID',
    jsonSchemaExamples: ['7cb89288-1fb3-433e-a522-2d087e45988d'],
  }),
  last_seen_at: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ).annotate({
    description: 'Last time the Client was seen',
    jsonSchemaExamples: ['2024-01-15T10:30:00Z'],
  }),
  name: Schema.String.annotate({ description: 'Client Name', jsonSchemaExamples: ['jane-laptop'] }),
}).annotate({
  description: 'A Client a device pool Resource names as a member',
  jsonSchemaDeprecated: true,
})

export type PoolMember = Schema.Schema.Type<typeof PoolMemberSchema>

export const IntegerScalarProviderComparisonSchema = Schema.StructWithRest(
  Schema.Struct({
    field: Schema.Literals([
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
    ]).annotate({ description: 'integer field; see PolicyPostureNode for platform applicability' }),
    op: Schema.Literals(['eq', 'ne', 'gt', 'gte', 'lt', 'lte']),
    rows: Schema.Literals(['any', 'all'])
      .pipe(Schema.withDecodingDefault(Effect.succeed('any')))
      .annotate({
        description: 'Match any or every provider row; applies to this leaf independently',
      }),
    value: Schema.Number.check(Schema.isInt()),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['field', 'op', 'rows', 'value'].includes(key)),
  ),
)

export type IntegerScalarProviderComparison = Schema.Schema.Type<
  typeof IntegerScalarProviderComparisonSchema
>

export const AccountLimitSchema = Schema.Struct({
  available: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Remaining available count',
  }),
  total: Schema.Number.check(Schema.isInt()).annotate({ description: 'Total allowed count' }),
  used: Schema.Number.check(Schema.isInt()).annotate({ description: 'Current usage count' }),
}).annotate({ description: 'Account limit with usage information' })

export type AccountLimit = Schema.Schema.Type<typeof AccountLimitSchema>

export const AccountLimitsSchema = Schema.Struct({
  account_admin_users: Schema.optionalKey(AccountLimitSchema),
  adhoc_service_accounts: Schema.optionalKey(AccountLimitSchema),
  monthly_active_users: Schema.optionalKey(AccountLimitSchema),
  service_accounts: Schema.optionalKey(AccountLimitSchema),
  sites: Schema.optionalKey(AccountLimitSchema),
  users: Schema.optionalKey(AccountLimitSchema),
}).annotate({ description: 'Account limits and usage information' })

export type AccountLimits = Schema.Schema.Type<typeof AccountLimitsSchema>

export const AccountSchema = Schema.Struct({
  id: Schema.String.check(Schema.isUUID()).annotate({ description: 'Account ID' }),
  key: Schema.String.check(
    Schema.makeFilter((input) => [...input].length === 6, { expected: 'a string of 6 characters' }),
  ).annotate({ description: '6-character account key' }),
  legal_name: Schema.String.annotate({ description: 'Account legal name' }),
  limits: AccountLimitsSchema,
  name: Schema.String.annotate({ description: 'Account name' }),
  slug: Schema.String.annotate({ description: 'Account slug' }),
}).annotate({ description: 'Account schema' })

export type Account = Schema.Schema.Type<typeof AccountSchema>

export const AccountResponseSchema = Schema.Struct({ data: AccountSchema }).annotate({
  description: 'Response schema for Account',
})

export type AccountResponse = Schema.Schema.Type<typeof AccountResponseSchema>

export const IntegerNoValueProviderComparisonSchema = Schema.StructWithRest(
  Schema.Struct({
    field: Schema.Literals([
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
    ]).annotate({ description: 'integer field; see PolicyPostureNode for platform applicability' }),
    op: Schema.Literals(['exists', 'does_not_exist']),
    rows: Schema.Literals(['any', 'all'])
      .pipe(Schema.withDecodingDefault(Effect.succeed('any')))
      .annotate({
        description: 'Match any or every provider row; applies to this leaf independently',
      }),
    value: Schema.optionalKey(
      Schema.NullOr(Schema.Null).annotate({
        description: 'Omit value or use null for this operator',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['field', 'op', 'rows', 'value'].includes(key)),
  ),
)

export type IntegerNoValueProviderComparison = Schema.Schema.Type<
  typeof IntegerNoValueProviderComparisonSchema
>

export const DeviceMembershipOwnDevicesSchema = Schema.StructWithRest(
  Schema.Struct({
    device: Schema.StructWithRest(
      Schema.Struct({
        field: Schema.Literal('actor_id'),
        op: Schema.Literal('eq'),
        value: Schema.StructWithRest(Schema.Struct({ subject: Schema.Literal('actor_id') }), [
          Schema.Record(Schema.String, Schema.Unknown),
        ]).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['subject'].includes(key)),
          ),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['field', 'op', 'value'].includes(key)),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['device'].includes(key))))
  .annotate({
    description: 'The Clients of the Actor asking for access',
    jsonSchemaExamples: [
      { device: { field: 'actor_id', op: 'eq', value: { subject: 'actor_id' } } },
    ],
  })

export type DeviceMembershipOwnDevices = Schema.Schema.Type<typeof DeviceMembershipOwnDevicesSchema>

export const ValidationProblemDetailsSchema = Schema.Struct({
  detail: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['The request body failed validation.'] }),
  ),
  status: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [422] }),
  title: Schema.String.annotate({ jsonSchemaExamples: ['Unprocessable Content'] }),
  type: Schema.String.annotate({ jsonSchemaExamples: ['about:blank'] }),
  validation_errors: Schema.optionalKey(ValidationErrorsSchema),
}).annotate({
  description:
    'RFC 9457 error response for request validation failures. The `validation_errors` member maps each invalid field to a list of human-readable messages. Errors on nested objects and on the items of a list are reported under the same shape, keyed by field name or list index. It is omitted when the failure is not attributable to individual fields.',
})

export type ValidationProblemDetails = Schema.Schema.Type<typeof ValidationProblemDetailsSchema>

export const SophosPostureProviderUpdateRequestSchema = Schema.Struct({
  sophos_posture_provider: Schema.StructWithRest(
    Schema.Struct({
      is_disabled: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Whether the provider is disabled. A provider can be enabled only while it is verified.',
          jsonSchemaExamples: [false],
        }),
      ),
      name: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 255, {
            expected: 'a string of at most 255 characters',
          }),
        ).annotate({
          description: "Name shown to admins, unique across the account's posture providers",
          jsonSchemaExamples: ['Sophos XDR'],
        }),
      ),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['is_disabled', 'name'].includes(key)),
    ),
  ),
}).annotate({
  description:
    'PUT/PATCH body for updating a Sophos posture provider. All fields are optional; omitted fields keep their current value.',
})

export type SophosPostureProviderUpdateRequest = Schema.Schema.Type<
  typeof SophosPostureProviderUpdateRequestSchema
>

export const SentinelOneDeviceListResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(SentinelOneDeviceSchema)),
  metadata: Schema.optionalKey(PaginationMetadataSchema),
})

export type SentinelOneDeviceListResponse = Schema.Schema.Type<
  typeof SentinelOneDeviceListResponseSchema
>

export const GroupUpdateRequestSchema = Schema.Struct({
  group: Schema.Struct({
    name: Schema.optionalKey(
      Schema.String.annotate({ description: 'Group Name', jsonSchemaExamples: ['Engineering'] }),
    ),
  }),
}).annotate({
  description:
    'PATCH/PUT body for updating a Group. All fields are optional; omitted fields keep their current value.',
})

export type GroupUpdateRequest = Schema.Schema.Type<typeof GroupUpdateRequestSchema>

export const GitHubAuthProviderSchema = Schema.Struct({
  account_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Account ID',
    jsonSchemaExamples: ['5e6f7d8c-9b0a-1c2d-3e4f-5a6b7c8d9e0f'],
  }),
  client_session_lifetime_secs: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
    description: 'Client session lifetime in seconds. Null when the account default applies.',
    jsonSchemaExamples: [604800],
  }),
  context: Schema.Literals(['clients_and_portal', 'clients_only', 'portal_only']).annotate({
    description: 'Context',
    jsonSchemaExamples: ['clients_and_portal'],
  }),
  email_verification_method: Schema.Literals(['none', 'proof']).annotate({
    description:
      'How a GitHub identity is first linked to an existing user by email: proof emails a one-time code first, none links on a GitHub-verified email',
    jsonSchemaExamples: ['proof'],
  }),
  id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Provider ID',
    jsonSchemaExamples: ['42a7f82f-831a-4a9d-8f17-c66c2bb6e205'],
  }),
  inserted_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Creation timestamp', jsonSchemaExamples: ['2025-01-01T00:00:00Z'] }),
  is_default: Schema.Boolean.annotate({
    description: 'Whether provider is default',
    jsonSchemaExamples: [true],
  }),
  is_disabled: Schema.Boolean.annotate({
    description: 'Whether provider is disabled',
    jsonSchemaExamples: [false],
  }),
  issuer: Schema.String.annotate({
    description: 'Issuer',
    jsonSchemaExamples: ['https://github.com/login/oauth'],
  }),
  name: Schema.String.annotate({ description: 'Provider name', jsonSchemaExamples: ['GitHub'] }),
  portal_session_lifetime_secs: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
    description: 'Portal session lifetime in seconds. Null when the account default applies.',
    jsonSchemaExamples: [28800],
  }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Update timestamp', jsonSchemaExamples: ['2025-01-15T10:30:00Z'] }),
}).annotate({ description: 'GitHub Auth Provider' })

export type GitHubAuthProvider = Schema.Schema.Type<typeof GitHubAuthProviderSchema>

export const GitHubAuthProviderResponseSchema = Schema.Struct({
  data: Schema.optionalKey(GitHubAuthProviderSchema),
}).annotate({ description: 'Response schema for single GitHub Auth Provider' })

export type GitHubAuthProviderResponse = Schema.Schema.Type<typeof GitHubAuthProviderResponseSchema>

export const PoolMemberListResponseSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Array(PoolMemberSchema).annotate({ description: 'Pool member details' }),
  ),
  metadata: Schema.optionalKey(PaginationMetadataSchema),
}).annotate({ description: 'Response schema for Pool Members' })

export type PoolMemberListResponse = Schema.Schema.Type<typeof PoolMemberListResponseSchema>

export const SophosDeviceListResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(SophosDeviceSchema)),
  metadata: Schema.optionalKey(PaginationMetadataSchema),
})

export type SophosDeviceListResponse = Schema.Schema.Type<typeof SophosDeviceListResponseSchema>

export const VersionScalarDeviceComparisonSchema = Schema.StructWithRest(
  Schema.Struct({
    field: Schema.Literal('firezone.last_seen_version').annotate({
      description: 'version field; see PolicyPostureNode for platform applicability',
    }),
    op: Schema.Literals(['is', 'is_not', 'gt', 'gte', 'lt', 'lte']),
    value: Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 1024, {
        expected: 'a string of at most 1024 characters',
      }),
    ).annotate({
      description: 'Segment-wise version, or @latest for firezone.last_seen_version only',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['field', 'op', 'value'].includes(key)),
  ),
)

export type VersionScalarDeviceComparison = Schema.Schema.Type<
  typeof VersionScalarDeviceComparisonSchema
>

export const SiteUpdateRequestSchema = Schema.Struct({
  site: Schema.Struct({
    name: Schema.optionalKey(
      Schema.String.annotate({ description: 'Site Name', jsonSchemaExamples: ['vpc-us-east'] }),
    ),
  }),
}).annotate({
  description:
    'PATCH/PUT body for updating a Site. All fields are optional; omitted fields keep their current value.',
})

export type SiteUpdateRequest = Schema.Schema.Type<typeof SiteUpdateRequestSchema>

export const PoolMemberPatchRequestSchema = Schema.Struct({
  pool_members: Schema.Struct({
    add: Schema.optionalKey(
      Schema.Array(
        Schema.String.check(Schema.isUUID()).annotate({ description: 'Client ID' }),
      ).annotate({
        description: 'Client IDs to add to the pool',
        jsonSchemaExamples: [['7cb89288-1fb3-433e-a522-2d087e45988d']],
      }),
    ),
    remove: Schema.optionalKey(
      Schema.Array(
        Schema.String.check(Schema.isUUID()).annotate({ description: 'Client ID' }),
      ).annotate({
        description: 'Client IDs to remove from the pool',
        jsonSchemaExamples: [['cc9f561a-444d-4083-ab38-0abc6cf2314c']],
      }),
    ),
  }),
}).annotate({
  description:
    'PATCH body for adding and removing individual pool members. Both\noperations are idempotent, and `remove` is applied before `add`, so a\nClient named in both ends up in the pool.\n',
  jsonSchemaDeprecated: true,
})

export type PoolMemberPatchRequest = Schema.Schema.Type<typeof PoolMemberPatchRequestSchema>

export const SiteListResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(SiteSchema).annotate({ description: 'Site details' })),
  metadata: Schema.optionalKey(PaginationMetadataSchema),
}).annotate({ description: 'Response schema for multiple Sites' })

export type SiteListResponse = Schema.Schema.Type<typeof SiteListResponseSchema>

export const PolicyListResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(PolicySchema).annotate({ description: 'Policy details' })),
  metadata: Schema.optionalKey(PaginationMetadataSchema),
}).annotate({ description: 'Response schema for multiple Policies' })

export type PolicyListResponse = Schema.Schema.Type<typeof PolicyListResponseSchema>

export const EmailOTPAuthProviderListResponseSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Array(EmailOTPAuthProviderSchema).annotate({
      description: 'Email OTP Auth Provider details',
    }),
  ),
  metadata: Schema.optionalKey(PaginationMetadataSchema),
}).annotate({ description: 'Response schema for multiple Email OTP Auth Providers' })

export type EmailOTPAuthProviderListResponse = Schema.Schema.Type<
  typeof EmailOTPAuthProviderListResponseSchema
>

export const FloatNoValueProviderComparisonSchema = Schema.StructWithRest(
  Schema.Struct({
    field: Schema.Literal('iru.device_capacity_gb').annotate({
      description: 'float field; see PolicyPostureNode for platform applicability',
    }),
    op: Schema.Literals(['exists', 'does_not_exist']),
    rows: Schema.Literals(['any', 'all'])
      .pipe(Schema.withDecodingDefault(Effect.succeed('any')))
      .annotate({
        description: 'Match any or every provider row; applies to this leaf independently',
      }),
    value: Schema.optionalKey(
      Schema.NullOr(Schema.Null).annotate({
        description: 'Omit value or use null for this operator',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['field', 'op', 'rows', 'value'].includes(key)),
  ),
)

export type FloatNoValueProviderComparison = Schema.Schema.Type<
  typeof FloatNoValueProviderComparisonSchema
>

export const SiteCreateRequestSchema = Schema.Struct({
  site: Schema.Struct({
    name: Schema.String.annotate({ description: 'Site Name', jsonSchemaExamples: ['vpc-us-east'] }),
  }),
}).annotate({ description: 'POST body for creating a Site' })

export type SiteCreateRequest = Schema.Schema.Type<typeof SiteCreateRequestSchema>

export const ResourceListResponseSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Array(ResourceSchema).annotate({ description: 'Resource details' }),
  ),
  metadata: Schema.optionalKey(PaginationMetadataSchema),
}).annotate({ description: 'Response schema for multiple Resources' })

export type ResourceListResponse = Schema.Schema.Type<typeof ResourceListResponseSchema>

export const StringListDeviceComparisonSchema = Schema.StructWithRest(
  Schema.Struct({
    field: Schema.Literals([
      'firezone.device_serial',
      'firezone.device_uuid',
      'firezone.hostname',
      'firezone.identifier_for_vendor',
      'firezone.last_attested_cert_fingerprint',
      'firezone.last_attested_cert_serial',
      'firezone.last_attested_device_serial',
      'firezone.last_attested_device_uuid',
      'firezone.last_attested_mdm_device_id',
      'firezone.last_seen_remote_ip_location_city',
      'firezone.last_seen_user_agent',
      'firezone.name',
    ]).annotate({ description: 'string field; see PolicyPostureNode for platform applicability' }),
    op: Schema.Literals(['is_in', 'is_not_in']),
    value: Schema.Array(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 1024, {
          expected: 'a string of at most 1024 characters',
        }),
      ),
    ).check(Schema.isMinLength(1), Schema.isMaxLength(100)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['field', 'op', 'value'].includes(key)),
  ),
)

export type StringListDeviceComparison = Schema.Schema.Type<typeof StringListDeviceComparisonSchema>

export const StringRegexProviderComparisonSchema = Schema.StructWithRest(
  Schema.Struct({
    field: Schema.Literals([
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
    ]).annotate({ description: 'string field; see PolicyPostureNode for platform applicability' }),
    op: Schema.Literals(['matches', 'does_not_match']),
    rows: Schema.Literals(['any', 'all'])
      .pipe(Schema.withDecodingDefault(Effect.succeed('any')))
      .annotate({
        description: 'Match any or every provider row; applies to this leaf independently',
      }),
    value: Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 256, {
        expected: 'a string of at most 256 characters',
      }),
    ).annotate({ description: 'Regular expression; at most 256 bytes' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['field', 'op', 'rows', 'value'].includes(key)),
  ),
)

export type StringRegexProviderComparison = Schema.Schema.Type<
  typeof StringRegexProviderComparisonSchema
>

export const Ipv6ListDeviceComparisonSchema = Schema.StructWithRest(
  Schema.Struct({
    field: Schema.Literal('firezone.ipv6').annotate({
      description: 'ipv6 field; see PolicyPostureNode for platform applicability',
    }),
    op: Schema.Literals(['is_in_cidr', 'is_not_in_cidr']),
    value: Schema.Array(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 1024, {
          expected: 'a string of at most 1024 characters',
        }),
      ),
    ).check(Schema.isMinLength(1), Schema.isMaxLength(100)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['field', 'op', 'value'].includes(key)),
  ),
)

export type Ipv6ListDeviceComparison = Schema.Schema.Type<typeof Ipv6ListDeviceComparisonSchema>

export const PostureFieldListResponseSchema = Schema.Struct({
  data: Schema.Array(PostureFieldSchema).annotate({ description: 'Posture Fields' }),
}).annotate({ description: 'Response schema for every Posture Field' })

export type PostureFieldListResponse = Schema.Schema.Type<typeof PostureFieldListResponseSchema>

export const FlowLogIngestRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    flow_logs: Schema.Array(FlowLogIngestRecordSchema).check(Schema.isMaxLength(10000)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['flow_logs'].includes(key))),
  )
  .annotate({ description: 'A batch of flow-log records for one policy authorization.' })

export type FlowLogIngestRequest = Schema.Schema.Type<typeof FlowLogIngestRequestSchema>

export const IruDeviceResponseSchema = Schema.Struct({ data: Schema.optionalKey(IruDeviceSchema) })

export type IruDeviceResponse = Schema.Schema.Type<typeof IruDeviceResponseSchema>

export const OIDCAuthProviderResponseSchema = Schema.Struct({
  data: Schema.optionalKey(OIDCAuthProviderSchema),
}).annotate({ description: 'Response schema for single OIDC Auth Provider' })

export type OIDCAuthProviderResponse = Schema.Schema.Type<typeof OIDCAuthProviderResponseSchema>

export const GitHubAuthProviderListResponseSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Array(GitHubAuthProviderSchema).annotate({
      description: 'GitHub Auth Provider details',
    }),
  ),
  metadata: Schema.optionalKey(PaginationMetadataSchema),
}).annotate({ description: 'Response schema for multiple GitHub Auth Providers' })

export type GitHubAuthProviderListResponse = Schema.Schema.Type<
  typeof GitHubAuthProviderListResponseSchema
>

export const AuthorizationSecurityScheme = { scheme: 'bearer', type: 'http' }

export const getGroupsHandler = defineHandler({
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100)),
      ),
      page_cursor: Schema.optionalKey(Schema.String),
      name: Schema.optionalKey(Schema.String),
      directory_id: Schema.optionalKey(Schema.String),
      entity_type: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GroupListResponseSchema),
})

export const postGroupsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(GroupCreateRequestSchema),
  response: Schema.toStandardSchemaV1(GroupResponseSchema),
})

export const getGroupsGroupIdMembershipsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ group_id: Schema.String })),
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100)),
      ),
      page_cursor: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(MembershipListResponseSchema),
})

export const putGroupsGroupIdMembershipsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ group_id: Schema.String })),
  json: Schema.toStandardSchemaV1(MembershipPutRequestSchema),
  response: Schema.toStandardSchemaV1(MembershipResponseSchema),
})

export const patchGroupsGroupIdMembershipsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ group_id: Schema.String })),
  json: Schema.toStandardSchemaV1(MembershipPatchRequestSchema),
  response: Schema.toStandardSchemaV1(MembershipResponseSchema),
})

export const getGroupsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(GroupResponseSchema),
})

export const putGroupsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(GroupUpdateRequestSchema),
  response: Schema.toStandardSchemaV1(GroupResponseSchema),
})

export const deleteGroupsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(GroupResponseSchema),
})

export const patchGroupsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(GroupUpdateRequestSchema),
  response: Schema.toStandardSchemaV1(GroupResponseSchema),
})

export const getActorsActorIdExternalIdentitiesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ actor_id: Schema.String })),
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100)),
      ),
      page_cursor: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ExternalIdentityListResponseSchema),
})

export const getActorsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(ActorResponseSchema),
})

export const putActorsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(ActorUpdateRequestSchema),
  response: Schema.toStandardSchemaV1(ActorResponseSchema),
})

export const deleteActorsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(ActorResponseSchema),
})

export const patchActorsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(ActorUpdateRequestSchema),
  response: Schema.toStandardSchemaV1(ActorResponseSchema),
})

export const getActorsActorIdClientTokensHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ actor_id: Schema.String })),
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100)),
      ),
      page_cursor: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ClientTokenListResponseSchema),
})

export const postActorsActorIdClientTokensHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ actor_id: Schema.String })),
  json: Schema.toStandardSchemaV1(ClientTokenRequestSchema),
  response: Schema.toStandardSchemaV1(ClientTokenCreateResponseSchema),
})

export const deleteActorsActorIdClientTokensHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ actor_id: Schema.String })),
  response: Schema.toStandardSchemaV1(DeletedClientTokensResponseSchema),
})

export const getActorsActorIdClientTokensIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ actor_id: Schema.String, id: Schema.String })),
  response: Schema.toStandardSchemaV1(ClientTokenShowResponseSchema),
})

export const deleteActorsActorIdClientTokensIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ actor_id: Schema.String, id: Schema.String })),
  response: Schema.toStandardSchemaV1(DeletedClientTokenResponseSchema),
})

export const getActorsActorIdExternalIdentitiesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ actor_id: Schema.String, id: Schema.String })),
  response: Schema.toStandardSchemaV1(ExternalIdentityResponseSchema),
})

export const deleteActorsActorIdExternalIdentitiesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ actor_id: Schema.String, id: Schema.String })),
  response: Schema.toStandardSchemaV1(ExternalIdentityResponseSchema),
})

export const getActorsHandler = defineHandler({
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100)),
      ),
      page_cursor: Schema.optionalKey(Schema.String),
      name: Schema.optionalKey(Schema.String),
      email: Schema.optionalKey(Schema.String),
      type: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ActorsResponseSchema),
})

export const postActorsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ActorCreateRequestSchema),
  response: Schema.toStandardSchemaV1(ActorResponseSchema),
})

export const getClientsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(ClientResponseSchema),
})

export const putClientsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(ClientPutRequestSchema),
  response: Schema.toStandardSchemaV1(ClientResponseSchema),
})

export const deleteClientsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(ClientResponseSchema),
})

export const patchClientsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(ClientPutRequestSchema),
  response: Schema.toStandardSchemaV1(ClientResponseSchema),
})

export const putClientsIdVerifyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(ClientResponseSchema),
})

export const putClientsIdUnverifyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(ClientResponseSchema),
})

export const getClientsHandler = defineHandler({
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100)),
      ),
      page_cursor: Schema.optionalKey(Schema.String),
      name: Schema.optionalKey(Schema.String),
      firezone_id: Schema.optionalKey(Schema.String),
      actor_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      online: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      last_seen_before: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      last_seen_after: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      client_type: Schema.optionalKey(Schema.Literals(['headless', 'gui', 'apple', 'android'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(ClientsResponseSchema),
})

export const getSitesSiteIdGatewaysIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String, id: Schema.String })),
  response: Schema.toStandardSchemaV1(GatewayResponseSchema),
})

export const putSitesSiteIdGatewaysIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String, id: Schema.String })),
  json: Schema.toStandardSchemaV1(GatewayUpdateRequestSchema),
  response: Schema.toStandardSchemaV1(GatewayResponseSchema),
})

export const deleteSitesSiteIdGatewaysIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String, id: Schema.String })),
  response: Schema.toStandardSchemaV1(GatewayResponseSchema),
})

export const patchSitesSiteIdGatewaysIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String, id: Schema.String })),
  json: Schema.toStandardSchemaV1(GatewayUpdateRequestSchema),
  response: Schema.toStandardSchemaV1(GatewayResponseSchema),
})

export const deleteSitesSiteIdGatewayTokensIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String, id: Schema.String })),
  response: Schema.toStandardSchemaV1(DeletedGatewayTokenResponseSchema),
})

export const getSitesHandler = defineHandler({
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100)),
      ),
      page_cursor: Schema.optionalKey(Schema.String),
      name: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(SiteListResponseSchema),
})

export const postSitesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(SiteCreateRequestSchema),
  response: Schema.toStandardSchemaV1(SiteResponseSchema),
})

export const getSitesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(SiteResponseSchema),
})

export const putSitesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(SiteUpdateRequestSchema),
  response: Schema.toStandardSchemaV1(SiteResponseSchema),
})

export const deleteSitesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(SiteResponseSchema),
})

export const patchSitesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(SiteUpdateRequestSchema),
  response: Schema.toStandardSchemaV1(SiteResponseSchema),
})

export const postSitesSiteIdGatewayTokensHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String })),
  response: Schema.toStandardSchemaV1(GatewayTokenResponseSchema),
})

export const deleteSitesSiteIdGatewayTokensHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String })),
  response: Schema.toStandardSchemaV1(DeletedGatewayTokensResponseSchema),
})

export const getSitesSiteIdGatewaysHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String })),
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100)),
      ),
      page_cursor: Schema.optionalKey(Schema.String),
      name: Schema.optionalKey(Schema.String),
      ipv4: Schema.optionalKey(Schema.String),
      ipv6: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GatewaysResponseSchema),
})

export const postSitesSiteIdGatewaysHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String })),
  json: Schema.toStandardSchemaV1(GatewayCreateRequestSchema),
  response: Schema.toStandardSchemaV1(GatewayProvisionResponseSchema),
})

export const postSitesSiteIdGatewaysGatewayIdTokenRotateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ site_id: Schema.String, gateway_id: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(GatewayTokenResponseSchema),
})

export const postSitesSiteIdGatewaysGatewayIdTokenHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ site_id: Schema.String, gateway_id: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(GatewayTokenResponseSchema),
})

export const getSantaPostureProvidersHandler = defineHandler({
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100)),
      ),
      page_cursor: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(SantaPostureProviderListResponseSchema),
})

export const getSantaPostureProvidersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(SantaPostureProviderResponseSchema),
})

export const putSantaPostureProvidersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(SantaPostureProviderUpdateRequestSchema),
  response: Schema.toStandardSchemaV1(SantaPostureProviderResponseSchema),
})

export const deleteSantaPostureProvidersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(SantaPostureProviderResponseSchema),
})

export const patchSantaPostureProvidersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(SantaPostureProviderUpdateRequestSchema),
  response: Schema.toStandardSchemaV1(SantaPostureProviderResponseSchema),
})

export const getGithubAuthProvidersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(GitHubAuthProviderResponseSchema),
})

export const getGithubAuthProvidersHandler = defineHandler({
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100)),
      ),
      page_cursor: Schema.optionalKey(Schema.String),
      name: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GitHubAuthProviderListResponseSchema),
})

export const getPostureFieldsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      provider: Schema.optionalKey(
        Schema.Literals([
          'firezone',
          'intune',
          'iru',
          'defender',
          'santa',
          'sentinelone',
          'sophos',
        ]),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PostureFieldListResponseSchema),
})

export const getOidcAuthProvidersHandler = defineHandler({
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100)),
      ),
      page_cursor: Schema.optionalKey(Schema.String),
      name: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(OIDCAuthProviderListResponseSchema),
})

export const getOidcAuthProvidersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(OIDCAuthProviderResponseSchema),
})

export const getSentinelonePostureProvidersHandler = defineHandler({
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100)),
      ),
      page_cursor: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(SentinelOnePostureProviderListResponseSchema),
})

export const getSentinelonePostureProvidersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(SentinelOnePostureProviderResponseSchema),
})

export const putSentinelonePostureProvidersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(SentinelOnePostureProviderUpdateRequestSchema),
  response: Schema.toStandardSchemaV1(SentinelOnePostureProviderResponseSchema),
})

export const deleteSentinelonePostureProvidersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(SentinelOnePostureProviderResponseSchema),
})

export const patchSentinelonePostureProvidersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(SentinelOnePostureProviderUpdateRequestSchema),
  response: Schema.toStandardSchemaV1(SentinelOnePostureProviderResponseSchema),
})

export const getEmailOtpAuthProvidersHandler = defineHandler({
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100)),
      ),
      page_cursor: Schema.optionalKey(Schema.String),
      name: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(EmailOTPAuthProviderListResponseSchema),
})

export const getEmailOtpAuthProvidersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(EmailOTPAuthProviderResponseSchema),
})

export const getEntraAuthProvidersHandler = defineHandler({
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100)),
      ),
      page_cursor: Schema.optionalKey(Schema.String),
      name: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(EntraAuthProviderListResponseSchema),
})

export const getEntraAuthProvidersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(EntraAuthProviderResponseSchema),
})

export const getIruPostureProvidersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(IruPostureProviderResponseSchema),
})

export const putIruPostureProvidersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(IruPostureProviderUpdateRequestSchema),
  response: Schema.toStandardSchemaV1(IruPostureProviderResponseSchema),
})

export const deleteIruPostureProvidersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(IruPostureProviderResponseSchema),
})

export const patchIruPostureProvidersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(IruPostureProviderUpdateRequestSchema),
  response: Schema.toStandardSchemaV1(IruPostureProviderResponseSchema),
})

export const getIruPostureProvidersHandler = defineHandler({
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100)),
      ),
      page_cursor: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(IruPostureProviderListResponseSchema),
})

export const getGoogleAuthProvidersHandler = defineHandler({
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100)),
      ),
      page_cursor: Schema.optionalKey(Schema.String),
      name: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleAuthProviderListResponseSchema),
})

export const getGoogleAuthProvidersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(GoogleAuthProviderResponseSchema),
})

export const getPoliciesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(PolicyResponseSchema),
})

export const putPoliciesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(PolicyUpdateRequestSchema),
  response: Schema.toStandardSchemaV1(PolicyResponseSchema),
})

export const deletePoliciesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(PolicyResponseSchema),
})

export const patchPoliciesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(PolicyUpdateRequestSchema),
  response: Schema.toStandardSchemaV1(PolicyResponseSchema),
})

export const getPoliciesHandler = defineHandler({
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100)),
      ),
      page_cursor: Schema.optionalKey(Schema.String),
      group_id: Schema.optionalKey(Schema.String),
      resource_id: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(PolicyListResponseSchema),
})

export const postPoliciesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(PolicyCreateRequestSchema),
  response: Schema.toStandardSchemaV1(PolicyResponseSchema),
})

export const getIntunePostureProvidersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(IntunePostureProviderResponseSchema),
})

export const putIntunePostureProvidersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(IntunePostureProviderUpdateRequestSchema),
  response: Schema.toStandardSchemaV1(IntunePostureProviderResponseSchema),
})

export const deleteIntunePostureProvidersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(IntunePostureProviderResponseSchema),
})

export const patchIntunePostureProvidersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(IntunePostureProviderUpdateRequestSchema),
  response: Schema.toStandardSchemaV1(IntunePostureProviderResponseSchema),
})

export const getIntunePostureProvidersHandler = defineHandler({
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100)),
      ),
      page_cursor: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(IntunePostureProviderListResponseSchema),
})

export const getX509AuthProviderHandler = defineHandler({
  response: Schema.toStandardSchemaV1(X509AuthProviderResponseSchema),
})

export const getResourcesHandler = defineHandler({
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100)),
      ),
      page_cursor: Schema.optionalKey(Schema.String),
      name: Schema.optionalKey(Schema.String),
      type: Schema.optionalKey(Schema.String),
      site_id: Schema.optionalKey(Schema.String),
      address: Schema.optionalKey(Schema.String),
      ip_stack: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ResourceListResponseSchema),
})

export const postResourcesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ResourceCreateRequestSchema),
  response: Schema.toStandardSchemaV1(ResourceResponseSchema),
})

export const getResourcesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(ResourceResponseSchema),
})

export const putResourcesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(ResourceUpdateRequestSchema),
  response: Schema.toStandardSchemaV1(ResourceResponseSchema),
})

export const deleteResourcesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(ResourceResponseSchema),
})

export const patchResourcesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(ResourceUpdateRequestSchema),
  response: Schema.toStandardSchemaV1(ResourceResponseSchema),
})

export const getResourcesResourceIdPoolMembersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ resource_id: Schema.String })),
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100)),
      ),
      page_cursor: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(PoolMemberListResponseSchema),
})

export const putResourcesResourceIdPoolMembersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ resource_id: Schema.String })),
  json: Schema.toStandardSchemaV1(PoolMemberPutRequestSchema),
  response: Schema.toStandardSchemaV1(PoolMemberResponseSchema),
})

export const patchResourcesResourceIdPoolMembersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ resource_id: Schema.String })),
  json: Schema.toStandardSchemaV1(PoolMemberPatchRequestSchema),
  response: Schema.toStandardSchemaV1(PoolMemberResponseSchema),
})

export const getSentineloneDevicesHandler = defineHandler({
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100)),
      ),
      page_cursor: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(SentinelOneDeviceListResponseSchema),
})

export const getSentineloneDevicesSentineloneAgentHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ sentinelone_agent: Schema.String })),
  response: Schema.toStandardSchemaV1(SentinelOneDeviceResponseSchema),
})

export const getOktaAuthProvidersHandler = defineHandler({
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100)),
      ),
      page_cursor: Schema.optionalKey(Schema.String),
      name: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(OktaAuthProviderListResponseSchema),
})

export const getOktaAuthProvidersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(OktaAuthProviderResponseSchema),
})

export const getIntuneDevicesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(IntuneDeviceResponseSchema),
})

export const getIntuneDevicesHandler = defineHandler({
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100)),
      ),
      page_cursor: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(IntuneDeviceListResponseSchema),
})

export const getSophosPostureProvidersHandler = defineHandler({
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100)),
      ),
      page_cursor: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(SophosPostureProviderListResponseSchema),
})

export const getSophosPostureProvidersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(SophosPostureProviderResponseSchema),
})

export const putSophosPostureProvidersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(SophosPostureProviderUpdateRequestSchema),
  response: Schema.toStandardSchemaV1(SophosPostureProviderResponseSchema),
})

export const deleteSophosPostureProvidersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(SophosPostureProviderResponseSchema),
})

export const patchSophosPostureProvidersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(SophosPostureProviderUpdateRequestSchema),
  response: Schema.toStandardSchemaV1(SophosPostureProviderResponseSchema),
})

export const getDefenderPostureProvidersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(DefenderPostureProviderResponseSchema),
})

export const putDefenderPostureProvidersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(DefenderPostureProviderUpdateRequestSchema),
  response: Schema.toStandardSchemaV1(DefenderPostureProviderResponseSchema),
})

export const deleteDefenderPostureProvidersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(DefenderPostureProviderResponseSchema),
})

export const patchDefenderPostureProvidersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(DefenderPostureProviderUpdateRequestSchema),
  response: Schema.toStandardSchemaV1(DefenderPostureProviderResponseSchema),
})

export const getDefenderPostureProvidersHandler = defineHandler({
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100)),
      ),
      page_cursor: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(DefenderPostureProviderListResponseSchema),
})

export const getGoogleDirectoriesHandler = defineHandler({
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100)),
      ),
      page_cursor: Schema.optionalKey(Schema.String),
      name: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleDirectoryListResponseSchema),
})

export const getGoogleDirectoriesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(GoogleDirectoryResponseSchema),
})

export const getSantaDevicesHandler = defineHandler({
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100)),
      ),
      page_cursor: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(SantaDeviceListResponseSchema),
})

export const getSantaDevicesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(SantaDeviceResponseSchema),
})

export const getEntraDirectoriesHandler = defineHandler({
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100)),
      ),
      page_cursor: Schema.optionalKey(Schema.String),
      name: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(EntraDirectoryListResponseSchema),
})

export const getEntraDirectoriesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(EntraDirectoryResponseSchema),
})

export const getAccountHandler = defineHandler({
  response: Schema.toStandardSchemaV1(AccountResponseSchema),
})

export const getSophosDevicesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(SophosDeviceResponseSchema),
})

export const getSophosDevicesHandler = defineHandler({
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100)),
      ),
      page_cursor: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(SophosDeviceListResponseSchema),
})

export const getIruDevicesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(IruDeviceResponseSchema),
})

export const getIruDevicesHandler = defineHandler({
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100)),
      ),
      page_cursor: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(IruDeviceListResponseSchema),
})

export const getOktaDirectoriesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(OktaDirectoryResponseSchema),
})

export const getOktaDirectoriesHandler = defineHandler({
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100)),
      ),
      page_cursor: Schema.optionalKey(Schema.String),
      name: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(OktaDirectoryListResponseSchema),
})

export const getLogsLogIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ log_id: Schema.String })),
  response: Schema.toStandardSchemaV1(LogResponseSchema),
})

export const getLogsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      type: Schema.String,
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100)),
      ),
      page_cursor: Schema.optionalKey(Schema.String),
      begin: Schema.optionalKey(Schema.String),
      end: Schema.optionalKey(Schema.String),
      actor_id: Schema.optionalKey(Schema.String),
      actor_email: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(LogsResponseSchema),
})

export const getDefenderDevicesHandler = defineHandler({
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100)),
      ),
      page_cursor: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(DefenderDeviceListResponseSchema),
})

export const getDefenderDevicesDefenderDeviceHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ defender_device: Schema.String })),
  response: Schema.toStandardSchemaV1(DefenderDeviceResponseSchema),
})
