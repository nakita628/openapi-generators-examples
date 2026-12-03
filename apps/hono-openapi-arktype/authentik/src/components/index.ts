import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const ThemedUrlsSchema = type({ 'light?': 'string | null', 'dark?': 'string | null' })
  .describe('Themed URLs - maps theme names to URLs for light and dark themes')
  .configure({ ref: 'ThemedUrls' })

export type ThemedUrls = typeof ThemedUrlsSchema.infer

export const ContextualFlowInfoLayoutEnumSchema = type(
  "'stacked' | 'content_left' | 'content_right' | 'sidebar_left' | 'sidebar_right' | 'sidebar_left_frame_background' | 'sidebar_right_frame_background'",
).configure({ ref: 'ContextualFlowInfoLayoutEnum' })

export type ContextualFlowInfoLayoutEnum = typeof ContextualFlowInfoLayoutEnumSchema.infer

export const FlowMessageLevelEnumSchema = type(
  "'debug' | 'info' | 'success' | 'warning' | 'error'",
).configure({ ref: 'FlowMessageLevelEnum' })

export type FlowMessageLevelEnum = typeof FlowMessageLevelEnumSchema.infer

export const FlowMessageSchema = type({ level: FlowMessageLevelEnumSchema, message: 'string' })
  .describe('Serializer for a django.contrib.messages message')
  .configure({ ref: 'FlowMessage' })

export type FlowMessage = typeof FlowMessageSchema.infer

export const ContextualFlowInfoSchema = type({
  'title?': 'string',
  'background?': 'string',
  'background_themed_urls?': type(ThemedUrlsSchema).or('null'),
  cancel_url: 'string',
  layout: ContextualFlowInfoLayoutEnumSchema,
  'messages?': type(FlowMessageSchema).array(),
  'continuous_login_hold?': 'boolean',
})
  .describe('Contextual flow information for a challenge')
  .configure({ ref: 'ContextualFlowInfo' })

export type ContextualFlowInfo = typeof ContextualFlowInfoSchema.infer

export const ErrorDetailSchema = type({ string: 'string', code: 'string' })
  .describe("Serializer for rest_framework's error messages")
  .configure({ ref: 'ErrorDetail' })

export type ErrorDetail = typeof ErrorDetailSchema.infer

export const AccessDeniedChallengeSchema = type({
  'flow_info?': ContextualFlowInfoSchema,
  'component?': 'string',
  'response_errors?': type({ '[string]': type(ErrorDetailSchema).array() }),
  pending_user: 'string',
  pending_user_avatar: 'string',
  'error_message?': 'string',
})
  .describe("Challenge when a flow's active stage calls `stage_invalid()`.")
  .configure({ ref: 'AccessDeniedChallenge' })

export type AccessDeniedChallenge = typeof AccessDeniedChallengeSchema.infer

export const FlowDesignationEnumSchema = type(
  "'authentication' | 'authorization' | 'invalidation' | 'enrollment' | 'unenrollment' | 'recovery' | 'stage_configuration'",
).configure({ ref: 'FlowDesignationEnum' })

export type FlowDesignationEnum = typeof FlowDesignationEnumSchema.infer

export const PolicyEngineModeSchema = type("'all' | 'any'").configure({ ref: 'PolicyEngineMode' })

export type PolicyEngineMode = typeof PolicyEngineModeSchema.infer

export const FlowLayoutEnumSchema = type(
  "'stacked' | 'content_left' | 'content_right' | 'sidebar_left' | 'sidebar_right' | 'sidebar_left_frame_background' | 'sidebar_right_frame_background'",
).configure({ ref: 'FlowLayoutEnum' })

export type FlowLayoutEnum = typeof FlowLayoutEnumSchema.infer

export const DeniedActionEnumSchema = type("'message_continue' | 'message' | 'continue'").configure(
  { ref: 'DeniedActionEnum' },
)

export type DeniedActionEnum = typeof DeniedActionEnumSchema.infer

export const FlowSetSchema = type({
  pk: 'string.uuid',
  policybindingmodel_ptr_id: 'string.uuid',
  name: 'string',
  slug: type('string')
    .and(/^[-a-zA-Z0-9_]+$/)
    .describe('Visible in the URL.'),
  title: type('string').describe('Shown as the Title in Flow pages.'),
  designation: FlowDesignationEnumSchema.describe(
    'Decides what this Flow is used for. For example, the Authentication flow is redirect to when an un-authenticated user visits authentik.',
  ),
  background_url: type('string').describe('Get the URL to the background image'),
  'policy_engine_mode?': PolicyEngineModeSchema,
  'compatibility_mode?': type('boolean').describe(
    'Enable compatibility mode, increases compatibility with password managers on mobile devices.',
  ),
  export_url: type('string').describe('Get export URL for flow'),
  'layout?': FlowLayoutEnumSchema,
  'denied_action?': DeniedActionEnumSchema.describe(
    'Configure what should happen when a flow denies access to a user.',
  ),
})
  .describe('Stripped down flow serializer')
  .configure({ ref: 'FlowSet' })

export type FlowSet = typeof FlowSetSchema.infer

export const AccountLockdownStageSchema = type({
  pk: 'string.uuid',
  name: 'string',
  component: type('string').describe('Get object type so that we know how to edit the object'),
  verbose_name: type('string').describe("Return object's verbose_name"),
  verbose_name_plural: type('string').describe("Return object's plural verbose_name"),
  meta_model_name: type('string').describe('Return internal model name'),
  flow_set: type(FlowSetSchema).array(),
  'deactivate_user?': type('boolean').describe(
    'Deactivate the user account (set is_active to False)',
  ),
  'set_unusable_password?': type('boolean').describe('Set an unusable password for the user'),
  'delete_sessions?': type('boolean').describe('Delete all active sessions for the user'),
  'revoke_tokens?': type('boolean').describe(
    'Revoke all tokens for the user (API, app password, recovery, verification, OAuth)',
  ),
  'self_service_completion_flow?': type('string.uuid | null').describe(
    "Flow to redirect users to after self-service lockdown. This flow should not require authentication since the user's session is deleted.",
  ),
})
  .describe('AccountLockdownStage Serializer')
  .configure({ ref: 'AccountLockdownStage' })

export type AccountLockdownStage = typeof AccountLockdownStageSchema.infer

export const AccountLockdownStageRequestSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'deactivate_user?': type('boolean').describe(
    'Deactivate the user account (set is_active to False)',
  ),
  'set_unusable_password?': type('boolean').describe('Set an unusable password for the user'),
  'delete_sessions?': type('boolean').describe('Delete all active sessions for the user'),
  'revoke_tokens?': type('boolean').describe(
    'Revoke all tokens for the user (API, app password, recovery, verification, OAuth)',
  ),
  'self_service_completion_flow?': type('string.uuid | null').describe(
    "Flow to redirect users to after self-service lockdown. This flow should not require authentication since the user's session is deleted.",
  ),
})
  .describe('AccountLockdownStage Serializer')
  .configure({ ref: 'AccountLockdownStageRequest' })

export type AccountLockdownStageRequest = typeof AccountLockdownStageRequestSchema.infer

export const ActivityBasisEnumSchema = type("'last_login' | 'successful_events'").configure({
  ref: 'ActivityBasisEnum',
})

export type ActivityBasisEnum = typeof ActivityBasisEnumSchema.infer

export const PartialUserSchema = type({
  pk: 'number.integer',
  username: type('string')
    .and(/^[\w.@+-]+$/)
    .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'))
    .describe('Required. 150 characters or fewer. Letters, digits and @/./+/-/_ only.'),
  name: type('string').describe("User's display name."),
  'is_active?': type('boolean').describe(
    'Designates whether this user should be treated as active. Unselect this instead of deleting accounts.',
  ),
  'last_login?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'email?': type('string.email').narrow(
    (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
  ),
  'attributes?': type({ '[string]': 'unknown' }),
  uid: 'string',
})
  .describe('Partial User Serializer, does not include child relations.')
  .configure({ ref: 'PartialUser' })

export type PartialUser = typeof PartialUserSchema.infer

export const PolicyBehaviorEnumSchema = type("'mirror' | 'copy' | 'none'").configure({
  ref: 'PolicyBehaviorEnum',
})

export type PolicyBehaviorEnum = typeof PolicyBehaviorEnumSchema.infer

export const AgentSchema = type({
  pk: 'number.integer',
  username: type('string')
    .and(/^[\w.@+-]+$/)
    .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'))
    .describe('Required. 150 characters or fewer. Letters, digits and @/./+/-/_ only.'),
  name: type('string').describe("User's display name."),
  'is_active?': type('boolean').describe(
    'Designates whether this user should be treated as active. Unselect this instead of deleting accounts.',
  ),
  'last_login?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'email?': type('string.email').narrow(
    (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
  ),
  'attributes?': type({ '[string]': 'unknown' }),
  uid: 'string',
  uuid: 'string.uuid',
  'expiring?': 'boolean',
  'expires?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  parent: PartialUserSchema,
  policy_behavior: PolicyBehaviorEnumSchema,
  token_identifier: type('string | null').describe(
    "Identifier of the agent's API token, so its key can be retrieved/copied later.",
  ),
})
  .describe(
    'Mixin to validate that a valid enterprise license\nexists before allowing to save the object',
  )
  .configure({ ref: 'Agent' })

export type Agent = typeof AgentSchema.infer

export const AgentAuthenticationResponseSchema = type({ url: 'string' })
  .describe("Base serializer class which doesn't implement create/update methods")
  .configure({ ref: 'AgentAuthenticationResponse' })

export type AgentAuthenticationResponse = typeof AgentAuthenticationResponseSchema.infer

export const ErrorReportingConfigSchema = type({
  enabled: 'boolean',
  sentry_dsn: 'string',
  environment: 'string',
  send_pii: 'boolean',
  traces_sample_rate: 'number',
})
  .describe('Config for error reporting')
  .configure({ ref: 'ErrorReportingConfig' })

export type ErrorReportingConfig = typeof ErrorReportingConfigSchema.infer

export const CapabilitiesEnumSchema = type(
  "'can_save_media' | 'can_save_reports' | 'can_geo_ip' | 'can_asn' | 'can_impersonate' | 'can_debug' | 'is_enterprise' | 'can_request' | 'can_agent_self_service'",
).configure({ ref: 'CapabilitiesEnum' })

export type CapabilitiesEnum = typeof CapabilitiesEnumSchema.infer

export const ConfigSchema = type({
  error_reporting: ErrorReportingConfigSchema,
  capabilities: type(CapabilitiesEnumSchema).array(),
  cache_timeout: 'number.integer',
  cache_timeout_flows: 'number.integer',
  cache_timeout_policies: 'number.integer',
  cache_timeout_brands: 'number.integer',
  cache_timeout_system_settings: 'number.integer',
})
  .describe('Serialize authentik Config into DRF Object')
  .configure({ ref: 'Config' })

export type Config = typeof ConfigSchema.infer

export const LicenseStatusEnumSchema = type(
  "'unlicensed' | 'valid' | 'expired' | 'expiry_soon' | 'limit_exceeded_admin' | 'limit_exceeded_user' | 'read_only'",
).configure({ ref: 'LicenseStatusEnum' })

export type LicenseStatusEnum = typeof LicenseStatusEnumSchema.infer

export const AgentConfigSchema = type({
  device_id: 'string',
  refresh_interval: 'number.integer',
  authorization_flow: 'string | null',
  jwks_auth: type({ '[string]': 'unknown' }),
  jwks_challenge: type(type({ '[string]': 'unknown' })).or('null'),
  nss_uid_offset: 'number.integer',
  nss_gid_offset: 'number.integer',
  auth_terminate_session_on_expiry: 'boolean',
  system_config: ConfigSchema,
  license_status: type(LicenseStatusEnumSchema).or('null'),
})
  .describe("Base serializer class which doesn't implement create/update methods")
  .configure({ ref: 'AgentConfig' })

export type AgentConfig = typeof AgentConfigSchema.infer

export const AgentConnectorSchema = type({
  'connector_uuid?': 'string.uuid',
  name: 'string',
  'enabled?': 'boolean',
  component: type('string').describe('Get object component so that we know how to edit the object'),
  verbose_name: type('string').describe("Return object's verbose_name"),
  verbose_name_plural: type('string').describe("Return object's plural verbose_name"),
  meta_model_name: type('string').describe('Return internal model name'),
  'snapshot_expiry?': 'string',
  'auth_session_duration?': 'string',
  'auth_terminate_session_on_expiry?': 'boolean',
  'refresh_interval?': 'string',
  'authorization_flow?': 'string.uuid | null',
  'nss_uid_offset?': 'number.integer >= 0 & number.integer <= 2147483647',
  'nss_gid_offset?': 'number.integer >= 0 & number.integer <= 2147483647',
  'challenge_key?': 'string.uuid | null',
  'challenge_idle_timeout?': 'string',
  'challenge_trigger_check_in?': 'boolean',
  'jwt_federation_providers?': 'number.integer[]',
}).configure({ ref: 'AgentConnector' })

export type AgentConnector = typeof AgentConnectorSchema.infer

export const AgentConnectorRequestSchema = type({
  'connector_uuid?': 'string.uuid',
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'enabled?': 'boolean',
  'snapshot_expiry?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'auth_session_duration?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'auth_terminate_session_on_expiry?': 'boolean',
  'refresh_interval?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'authorization_flow?': 'string.uuid | null',
  'nss_uid_offset?': 'number.integer >= 0 & number.integer <= 2147483647',
  'nss_gid_offset?': 'number.integer >= 0 & number.integer <= 2147483647',
  'challenge_key?': 'string.uuid | null',
  'challenge_idle_timeout?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'challenge_trigger_check_in?': 'boolean',
  'jwt_federation_providers?': 'number.integer[]',
}).configure({ ref: 'AgentConnectorRequest' })

export type AgentConnectorRequest = typeof AgentConnectorRequestSchema.infer

export const AgentCreateRequestSchema = type({
  'parent?': 'number.integer | null',
  'label?': 'string',
  'expiring?': 'boolean',
  'expires?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'policy_behavior?': PolicyBehaviorEnumSchema,
})
  .describe("Base serializer class which doesn't implement create/update methods")
  .configure({ ref: 'AgentCreateRequest' })

export type AgentCreateRequest = typeof AgentCreateRequestSchema.infer

export const AgentCreatedSchema = type({ agent: AgentSchema, token: 'string' })
  .describe('Response returned once when an agent is created, carrying the one-time API token.')
  .configure({ ref: 'AgentCreated' })

export type AgentCreated = typeof AgentCreatedSchema.infer

export const AgentGrantRequestCreateRequestSchema = type({ pbms: 'string.uuid[]' })
  .describe(
    "Body for an agent requesting access for itself. Deliberately narrower than\n`GrantRequestCreateSerializer`: an agent may not pick its own expiry, which is\nderived from the granting rules and capped by the agent's own lifetime.",
  )
  .configure({ ref: 'AgentGrantRequestCreateRequest' })

export type AgentGrantRequestCreateRequest = typeof AgentGrantRequestCreateRequestSchema.infer

export const RequestStatusSchema = type("'created' | 'approved' | 'denied' | 'revoked'").configure({
  ref: 'RequestStatus',
})

export type RequestStatus = typeof RequestStatusSchema.infer

export const ProviderSchema = type({
  pk: 'number.integer',
  name: 'string',
  'authentication_flow?': type('string.uuid | null').describe(
    'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
  ),
  'authorization_flow?': type('string.uuid | null').describe(
    'Flow used when authorizing this provider.',
  ),
  'invalidation_flow?': type('string.uuid | null').describe(
    'Flow used ending the session from a provider.',
  ),
  'property_mappings?': 'string.uuid[]',
  component: type('string').describe('Get object component so that we know how to edit the object'),
  assigned_application_slug: type('string | null').describe(
    'Internal application name, used in URLs.',
  ),
  assigned_application_name: type('string | null').describe("Application's display Name."),
  assigned_backchannel_application_slug: type('string | null').describe(
    'Internal application name, used in URLs.',
  ),
  assigned_backchannel_application_name: type('string | null').describe(
    "Application's display Name.",
  ),
  verbose_name: type('string').describe("Return object's verbose_name"),
  verbose_name_plural: type('string').describe("Return object's plural verbose_name"),
  meta_model_name: type('string').describe('Return internal model name'),
})
  .describe('Provider Serializer')
  .configure({ ref: 'Provider' })

export type Provider = typeof ProviderSchema.infer

export const ApplicationSchema = type({
  pk: 'string.uuid',
  pbm_uuid: 'string.uuid',
  name: type('string').describe("Application's display Name."),
  slug: type('string')
    .and(/^[-a-zA-Z0-9_]+$/)
    .describe('Internal application name, used in URLs.'),
  'provider?': 'number.integer | null',
  provider_obj: type(ProviderSchema).or('null'),
  'backchannel_providers?': 'number.integer[]',
  backchannel_providers_obj: type(ProviderSchema).array(),
  launch_url: type('string | null').describe(
    'Format the launch URL for the user given as `for_user` in the context, or else the\nrequesting user',
  ),
  'open_in_new_tab?': type('boolean').describe('Open launch URL in a new browser tab or window.'),
  'meta_launch_url?': 'string.url',
  'meta_icon?': 'string',
  meta_icon_url: type('string | null').describe('Get the URL to the App Icon image'),
  meta_icon_themed_urls: type(ThemedUrlsSchema).or('null'),
  'meta_description?': 'string',
  'meta_publisher?': 'string',
  'policy_engine_mode?': PolicyEngineModeSchema,
  'group?': 'string',
  'meta_hide?': type('boolean').describe(
    "Hide this application from the user's My applications page.",
  ),
})
  .describe('Application Serializer')
  .configure({ ref: 'Application' })

export type Application = typeof ApplicationSchema.infer

export const RequestableTargetSchema = type({
  verbose_name: type('string').describe("Return object's verbose_name"),
  verbose_name_plural: type('string').describe("Return object's plural verbose_name"),
  meta_model_name: type('string').describe('Return internal model name'),
  pbm_uuid: 'string',
  label: 'string',
  parent: type(ApplicationSchema).or('null'),
})
  .describe(
    'Generic representation of a single request target: whatever was actually\nrequested (an Application, an Application Entitlement, ...), always paired with the\nparent it belongs to, so the UI/audit trail has that context even when the\nrequest itself was scoped narrower than the whole app.',
  )
  .configure({ ref: 'RequestableTarget' })

export type RequestableTarget = typeof RequestableTargetSchema.infer

export const GrantRequestSchema = type({
  created: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  created_by: PartialUserSchema,
  'requester_data?': type({ '[string]': 'unknown' }),
  'fulfiller_data?': type({ '[string]': 'unknown' }),
  revoked_by: type(PartialUserSchema).or('null'),
  agent_owner: type(PartialUserSchema).or('null'),
  is_active: 'boolean',
  'expires?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  status: RequestStatusSchema,
  targets: 'string.uuid[]',
  target_objs: type(RequestableTargetSchema).array(),
  'uuid?': 'string.uuid',
})
  .describe(
    'Mixin to validate that a valid enterprise license\nexists before allowing to save the object',
  )
  .configure({ ref: 'GrantRequest' })

export type GrantRequest = typeof GrantRequestSchema.infer

export const AgentGrantRequestCreatedSchema = type({
  grant_request: GrantRequestSchema,
  fulfill_url: 'string',
})
  .describe(
    "Response to an agent's access request: the request it created, plus the URL to hand to\nthe human it acts for. An agent has no browser, so it cannot run the approval itself --\n`fulfill_url` is what its owner opens to approve or deny.",
  )
  .configure({ ref: 'AgentGrantRequestCreated' })

export type AgentGrantRequestCreated = typeof AgentGrantRequestCreatedSchema.infer

export const AgentPSSODeviceRegistrationRequestSchema = type({
  device_signing_key: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  device_encryption_key: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  sign_key_id: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  enc_key_id: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
})
  .describe('Register Apple device via Platform SSO')
  .configure({ ref: 'AgentPSSODeviceRegistrationRequest' })

export type AgentPSSODeviceRegistrationRequest =
  typeof AgentPSSODeviceRegistrationRequestSchema.infer

export const AgentPSSODeviceRegistrationResponseSchema = type({
  client_id: 'string',
  issuer: 'string',
  token_endpoint: 'string',
  jwks_endpoint: 'string',
  audience: 'string',
  nonce_endpoint: 'string',
  authorization_endpoint: 'string',
})
  .describe('authentik settings for Platform SSO tokens')
  .configure({ ref: 'AgentPSSODeviceRegistrationResponse' })

export type AgentPSSODeviceRegistrationResponse =
  typeof AgentPSSODeviceRegistrationResponseSchema.infer

export const AgentPSSODeviceStateUserSchema = type({ username: 'string', enclave_key_id: 'string' })
  .describe('A user currently registered for Platform SSO on this device')
  .configure({ ref: 'AgentPSSODeviceStateUser' })

export type AgentPSSODeviceStateUser = typeof AgentPSSODeviceStateUserSchema.infer

export const AgentPSSODeviceStateSchema = type({
  device_registered: 'boolean',
  sign_key_id: 'string',
  enc_key_id: 'string',
  users: type(AgentPSSODeviceStateUserSchema).array(),
})
  .describe(
    "What authentik currently has stored for this device's Platform SSO\nregistration, so the client can detect drift and repair it",
  )
  .configure({ ref: 'AgentPSSODeviceState' })

export type AgentPSSODeviceState = typeof AgentPSSODeviceStateSchema.infer

export const AgentPSSOUserRegistrationRequestSchema = type({
  user_auth: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  user_secure_enclave_key: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  enclave_key_id: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
})
  .describe('Register Apple device user via Platform SSO')
  .configure({ ref: 'AgentPSSOUserRegistrationRequest' })

export type AgentPSSOUserRegistrationRequest = typeof AgentPSSOUserRegistrationRequestSchema.infer

export const AgentRequestSchema = type({
  username: type('string')
    .and(/^[\w.@+-]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'))
    .describe('Required. 150 characters or fewer. Letters, digits and @/./+/-/_ only.'),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe("User's display name."),
  'is_active?': type('boolean').describe(
    'Designates whether this user should be treated as active. Unselect this instead of deleting accounts.',
  ),
  'last_login?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'email?': type('string.email').narrow(
    (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
  ),
  'attributes?': type({ '[string]': 'unknown' }),
  'expiring?': 'boolean',
  'expires?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
})
  .describe(
    'Mixin to validate that a valid enterprise license\nexists before allowing to save the object',
  )
  .configure({ ref: 'AgentRequest' })

export type AgentRequest = typeof AgentRequestSchema.infer

export const AgentTokenResponseSchema = type({ token: 'string', 'expires_in?': 'number.integer' })
  .describe("Base serializer class which doesn't implement create/update methods")
  .configure({ ref: 'AgentTokenResponse' })

export type AgentTokenResponse = typeof AgentTokenResponseSchema.infer

export const AlgEnumSchema = type(
  "'rsa' | 'ecdsa' | 'ed25519' | 'ed448' | 'mldsa44' | 'mldsa65' | 'mldsa87'",
).configure({ ref: 'AlgEnum' })

export type AlgEnum = typeof AlgEnumSchema.infer

export const AppSchema = type({ name: 'string', label: 'string' })
  .describe('Serialize Application info')
  .configure({ ref: 'App' })

export type App = typeof AppSchema.infer

export const AppEnumSchema = type
  .enumerated(
    'authentik.commands',
    'authentik.tasks',
    'authentik.admin',
    'authentik.api',
    'authentik.core',
    'authentik.crypto',
    'authentik.endpoints',
    'authentik.endpoints.connectors.agent',
    'authentik.enterprise',
    'authentik.events',
    'authentik.admin.files',
    'authentik.flows',
    'authentik.outposts',
    'authentik.policies.dummy',
    'authentik.policies.event_matcher',
    'authentik.policies.expiry',
    'authentik.policies.expression',
    'authentik.policies.geoip',
    'authentik.policies.password',
    'authentik.policies.reputation',
    'authentik.policies',
    'authentik.providers.ldap',
    'authentik.providers.oauth2',
    'authentik.providers.proxy',
    'authentik.providers.rac',
    'authentik.providers.radius',
    'authentik.providers.saml',
    'authentik.providers.scim',
    'authentik.rbac',
    'authentik.recovery',
    'authentik.sources.kerberos',
    'authentik.sources.ldap',
    'authentik.sources.oauth',
    'authentik.sources.plex',
    'authentik.sources.saml',
    'authentik.sources.scim',
    'authentik.sources.telegram',
    'authentik.stages.authenticator',
    'authentik.stages.authenticator_duo',
    'authentik.stages.authenticator_email',
    'authentik.stages.authenticator_sms',
    'authentik.stages.authenticator_static',
    'authentik.stages.authenticator_totp',
    'authentik.stages.authenticator_validate',
    'authentik.stages.authenticator_webauthn',
    'authentik.stages.captcha',
    'authentik.stages.consent',
    'authentik.stages.deny',
    'authentik.stages.dummy',
    'authentik.stages.email',
    'authentik.stages.identification',
    'authentik.stages.invitation',
    'authentik.stages.password',
    'authentik.stages.prompt',
    'authentik.stages.redirect',
    'authentik.stages.user_delete',
    'authentik.stages.user_login',
    'authentik.stages.user_logout',
    'authentik.stages.user_write',
    'authentik.tasks.schedules',
    'authentik.tenants',
    'authentik.brands',
    'authentik.blueprints',
    'authentik.enterprise.agents',
    'authentik.enterprise.audit',
    'authentik.enterprise.endpoints.connectors.agent',
    'authentik.enterprise.endpoints.connectors.fleet',
    'authentik.enterprise.endpoints.connectors.google_chrome',
    'authentik.enterprise.endpoints.connectors.microsoft_intune',
    'authentik.enterprise.lifecycle',
    'authentik.enterprise.policies.unique_password',
    'authentik.enterprise.providers.google_workspace',
    'authentik.enterprise.providers.microsoft_entra',
    'authentik.enterprise.providers.radius',
    'authentik.enterprise.providers.scim',
    'authentik.enterprise.providers.ssf',
    'authentik.enterprise.providers.ws_federation',
    'authentik.enterprise.reports',
    'authentik.enterprise.requests',
    'authentik.enterprise.stages.account_lockdown',
    'authentik.enterprise.stages.authenticator_endpoint_gdtc',
    'authentik.enterprise.stages.mtls',
    'authentik.enterprise.stages.source',
  )
  .configure({ ref: 'AppEnum' })

export type AppEnum = typeof AppEnumSchema.infer

export const AppleChallengeResponseRequestSchema = type({
  'component?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
})
  .describe('Pseudo class for apple response')
  .configure({ ref: 'AppleChallengeResponseRequest' })

export type AppleChallengeResponseRequest = typeof AppleChallengeResponseRequestSchema.infer

export const AppleIndependentSecureEnclaveSchema = type({
  'uuid?': 'string.uuid',
  user: type('number.integer').describe('The user that this device belongs to.'),
  apple_secure_enclave_key: 'string',
  apple_enclave_key_id: 'string',
  device_type: 'string',
}).configure({ ref: 'AppleIndependentSecureEnclave' })

export type AppleIndependentSecureEnclave = typeof AppleIndependentSecureEnclaveSchema.infer

export const AppleIndependentSecureEnclaveRequestSchema = type({
  'uuid?': 'string.uuid',
  user: type('number.integer').describe('The user that this device belongs to.'),
  apple_secure_enclave_key: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  apple_enclave_key_id: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  device_type: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
}).configure({ ref: 'AppleIndependentSecureEnclaveRequest' })

export type AppleIndependentSecureEnclaveRequest =
  typeof AppleIndependentSecureEnclaveRequestSchema.infer

export const AppleLoginChallengeSchema = type({
  'flow_info?': ContextualFlowInfoSchema,
  'component?': 'string',
  'response_errors?': type({ '[string]': type(ErrorDetailSchema).array() }),
  client_id: 'string',
  scope: 'string',
  redirect_uri: 'string',
  state: 'string',
})
  .describe('Special challenge for apple-native authentication flow, which happens on the client.')
  .configure({ ref: 'AppleLoginChallenge' })

export type AppleLoginChallenge = typeof AppleLoginChallengeSchema.infer

export const ApplicationEntitlementSchema = type({
  pbm_uuid: 'string.uuid',
  name: 'string',
  app: 'string.uuid',
  app_name: type('string').describe("Application's display Name."),
  app_slug: type('string').describe('Internal application name, used in URLs.'),
  'attributes?': type({ '[string]': 'unknown' }),
})
  .describe('ApplicationEntitlement Serializer')
  .configure({ ref: 'ApplicationEntitlement' })

export type ApplicationEntitlement = typeof ApplicationEntitlementSchema.infer

export const ApplicationEntitlementRequestSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  app: 'string.uuid',
  'attributes?': type({ '[string]': 'unknown' }),
})
  .describe('ApplicationEntitlement Serializer')
  .configure({ ref: 'ApplicationEntitlementRequest' })

export type ApplicationEntitlementRequest = typeof ApplicationEntitlementRequestSchema.infer

export const ApplicationRequestSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe("Application's display Name."),
  slug: type('string')
    .and(/^[-a-zA-Z0-9_]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Internal application name, used in URLs.'),
  'provider?': 'number.integer | null',
  'backchannel_providers?': 'number.integer[]',
  'open_in_new_tab?': type('boolean').describe('Open launch URL in a new browser tab or window.'),
  'meta_launch_url?': 'string.url',
  'meta_icon?': 'string',
  'meta_description?': 'string',
  'meta_publisher?': 'string',
  'policy_engine_mode?': PolicyEngineModeSchema,
  'group?': 'string',
  'meta_hide?': type('boolean').describe(
    "Hide this application from the user's My applications page.",
  ),
})
  .describe('Application Serializer')
  .configure({ ref: 'ApplicationRequest' })

export type ApplicationRequest = typeof ApplicationRequestSchema.infer

export const AuthTypeEnumSchema = type("'basic' | 'bearer'").configure({ ref: 'AuthTypeEnum' })

export type AuthTypeEnum = typeof AuthTypeEnumSchema.infer

export const AuthenticatedSessionSchema = type({
  'uuid?': 'string.uuid',
  current: type('boolean').describe('Check if session is currently active session'),
  user_agent: type({
    device: type({ brand: 'string | null', family: 'string', model: 'string | null' }).describe(
      'User agent device',
    ),
    os: type({
      family: 'string',
      major: 'string | null',
      minor: 'string | null',
      patch: 'string | null',
      patch_minor: 'string | null',
    }).describe('User agent os'),
    user_agent: type({
      family: 'string',
      major: 'string',
      minor: 'string',
      patch: 'string',
    }).describe('User agent browser'),
    string: 'string',
  }).describe('Get parsed user agent'),
  geo_ip: type(
    type({
      continent: 'string | null',
      country: 'string | null',
      lat: 'number | null',
      long: 'number | null',
      city: 'string',
    }),
  )
    .or('null')
    .describe('Get GeoIP Data'),
  asn: type(
    type({ asn: 'number.integer | null', as_org: 'string | null', network: 'string | null' }),
  )
    .or('null')
    .describe('Get ASN Data'),
  user: 'number.integer',
  last_ip: 'string',
  last_user_agent: 'string',
  last_used: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  expires: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})
  .describe('AuthenticatedSession Serializer')
  .configure({ ref: 'AuthenticatedSession' })

export type AuthenticatedSession = typeof AuthenticatedSessionSchema.infer

export const AuthenticationEnumSchema = type(
  "'none' | 'require_authenticated' | 'require_unauthenticated' | 'require_superuser' | 'require_redirect' | 'require_outpost' | 'require_token'",
).configure({ ref: 'AuthenticationEnum' })

export type AuthenticationEnum = typeof AuthenticationEnumSchema.infer

export const AuthenticatorAttachmentEnumSchema = type("'platform' | 'cross-platform'").configure({
  ref: 'AuthenticatorAttachmentEnum',
})

export type AuthenticatorAttachmentEnum = typeof AuthenticatorAttachmentEnumSchema.infer

export const AuthenticatorDuoChallengeSchema = type({
  'flow_info?': ContextualFlowInfoSchema,
  'component?': 'string',
  'response_errors?': type({ '[string]': type(ErrorDetailSchema).array() }),
  pending_user: 'string',
  pending_user_avatar: 'string',
  activation_barcode: 'string',
  activation_code: 'string',
  stage_uuid: 'string',
})
  .describe('Duo Challenge')
  .configure({ ref: 'AuthenticatorDuoChallenge' })

export type AuthenticatorDuoChallenge = typeof AuthenticatorDuoChallengeSchema.infer

export const AuthenticatorDuoChallengeResponseRequestSchema = type({
  'component?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
})
  .describe('Pseudo class for duo response')
  .configure({ ref: 'AuthenticatorDuoChallengeResponseRequest' })

export type AuthenticatorDuoChallengeResponseRequest =
  typeof AuthenticatorDuoChallengeResponseRequestSchema.infer

export const AuthenticatorDuoStageSchema = type({
  pk: 'string.uuid',
  name: 'string',
  component: type('string').describe('Get object type so that we know how to edit the object'),
  verbose_name: type('string').describe("Return object's verbose_name"),
  verbose_name_plural: type('string').describe("Return object's plural verbose_name"),
  meta_model_name: type('string').describe('Return internal model name'),
  flow_set: type(FlowSetSchema).array(),
  'configure_flow?': type('string.uuid | null').describe(
    'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
  ),
  'friendly_name?': 'string',
  client_id: 'string',
  api_hostname: 'string',
  'admin_integration_key?': 'string',
})
  .describe('AuthenticatorDuoStage Serializer')
  .configure({ ref: 'AuthenticatorDuoStage' })

export type AuthenticatorDuoStage = typeof AuthenticatorDuoStageSchema.infer

export const AuthenticatorDuoStageDeviceImportResponseSchema = type({
  count: 'number.integer',
  error: 'string',
}).configure({ ref: 'AuthenticatorDuoStageDeviceImportResponse' })

export type AuthenticatorDuoStageDeviceImportResponse =
  typeof AuthenticatorDuoStageDeviceImportResponseSchema.infer

export const AuthenticatorDuoStageManualDeviceImportRequestSchema = type({
  duo_user_id: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  username: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
}).configure({ ref: 'AuthenticatorDuoStageManualDeviceImportRequest' })

export type AuthenticatorDuoStageManualDeviceImportRequest =
  typeof AuthenticatorDuoStageManualDeviceImportRequestSchema.infer

export const AuthenticatorDuoStageRequestSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'configure_flow?': type('string.uuid | null').describe(
    'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
  ),
  'friendly_name?': 'string',
  client_id: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  client_secret: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  api_hostname: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'admin_integration_key?': 'string',
  'admin_secret_key?': 'string',
})
  .describe('AuthenticatorDuoStage Serializer')
  .configure({ ref: 'AuthenticatorDuoStageRequest' })

export type AuthenticatorDuoStageRequest = typeof AuthenticatorDuoStageRequestSchema.infer

export const AuthenticatorEmailChallengeSchema = type({
  'flow_info?': ContextualFlowInfoSchema,
  'component?': 'string',
  'response_errors?': type({ '[string]': type(ErrorDetailSchema).array() }),
  pending_user: 'string',
  pending_user_avatar: 'string',
  'email?': 'string | null',
  'email_required?': 'boolean',
})
  .describe('Authenticator Email Setup challenge')
  .configure({ ref: 'AuthenticatorEmailChallenge' })

export type AuthenticatorEmailChallenge = typeof AuthenticatorEmailChallengeSchema.infer

export const AuthenticatorEmailChallengeResponseRequestSchema = type({
  'component?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'code?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'email?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
})
  .describe('Authenticator Email Challenge response, device is set by get_response_instance')
  .configure({ ref: 'AuthenticatorEmailChallengeResponseRequest' })

export type AuthenticatorEmailChallengeResponseRequest =
  typeof AuthenticatorEmailChallengeResponseRequestSchema.infer

export const AuthenticatorEmailStageSchema = type({
  pk: 'string.uuid',
  name: 'string',
  component: type('string').describe('Get object type so that we know how to edit the object'),
  verbose_name: type('string').describe("Return object's verbose_name"),
  verbose_name_plural: type('string').describe("Return object's plural verbose_name"),
  meta_model_name: type('string').describe('Return internal model name'),
  flow_set: type(FlowSetSchema).array(),
  'configure_flow?': type('string.uuid | null').describe(
    'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
  ),
  'friendly_name?': 'string',
  'use_global_settings?': type('boolean').describe(
    'When enabled, global Email connection settings will be used and connection settings below will be ignored.',
  ),
  'host?': 'string',
  'port?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'username?': 'string',
  'use_tls?': 'boolean',
  'use_ssl?': 'boolean',
  'timeout?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'from_address?': type('string.email').narrow(
    (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
  ),
  'subject?': 'string',
  'token_expiry?': type('string').describe(
    'Time the token sent is valid (Format: hours=3,minutes=17,seconds=300).',
  ),
  'template?': 'string',
})
  .describe('AuthenticatorEmailStage Serializer')
  .configure({ ref: 'AuthenticatorEmailStage' })

export type AuthenticatorEmailStage = typeof AuthenticatorEmailStageSchema.infer

export const AuthenticatorEmailStageRequestSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'configure_flow?': type('string.uuid | null').describe(
    'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
  ),
  'friendly_name?': 'string',
  'use_global_settings?': type('boolean').describe(
    'When enabled, global Email connection settings will be used and connection settings below will be ignored.',
  ),
  'host?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'port?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'username?': 'string',
  'password?': 'string',
  'use_tls?': 'boolean',
  'use_ssl?': 'boolean',
  'timeout?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'from_address?': type('string.email')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters')),
  'subject?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'token_expiry?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Time the token sent is valid (Format: hours=3,minutes=17,seconds=300).'),
  'template?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
})
  .describe('AuthenticatorEmailStage Serializer')
  .configure({ ref: 'AuthenticatorEmailStageRequest' })

export type AuthenticatorEmailStageRequest = typeof AuthenticatorEmailStageRequestSchema.infer

export const AuthenticatorEndpointGDTCStageSchema = type({
  pk: 'string.uuid',
  name: 'string',
  component: type('string').describe('Get object type so that we know how to edit the object'),
  verbose_name: type('string').describe("Return object's verbose_name"),
  verbose_name_plural: type('string').describe("Return object's plural verbose_name"),
  meta_model_name: type('string').describe('Return internal model name'),
  flow_set: type(FlowSetSchema).array(),
  'configure_flow?': type('string.uuid | null').describe(
    'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
  ),
  'friendly_name?': 'string',
  credentials: type({ '[string]': 'unknown' }),
})
  .describe('AuthenticatorEndpointGDTCStage Serializer')
  .configure({ ref: 'AuthenticatorEndpointGDTCStage' })

export type AuthenticatorEndpointGDTCStage = typeof AuthenticatorEndpointGDTCStageSchema.infer

export const AuthenticatorEndpointGDTCStageRequestSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'configure_flow?': type('string.uuid | null').describe(
    'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
  ),
  'friendly_name?': 'string',
  credentials: type({ '[string]': 'unknown' }),
})
  .describe('AuthenticatorEndpointGDTCStage Serializer')
  .configure({ ref: 'AuthenticatorEndpointGDTCStageRequest' })

export type AuthenticatorEndpointGDTCStageRequest =
  typeof AuthenticatorEndpointGDTCStageRequestSchema.infer

export const AuthenticatorSMSChallengeSchema = type({
  'flow_info?': ContextualFlowInfoSchema,
  'component?': 'string',
  'response_errors?': type({ '[string]': type(ErrorDetailSchema).array() }),
  pending_user: 'string',
  pending_user_avatar: 'string',
  'phone_number_required?': 'boolean',
})
  .describe('SMS Setup challenge')
  .configure({ ref: 'AuthenticatorSMSChallenge' })

export type AuthenticatorSMSChallenge = typeof AuthenticatorSMSChallengeSchema.infer

export const AuthenticatorSMSChallengeResponseRequestSchema = type({
  'component?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'code?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'phone_number?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
})
  .describe('SMS Challenge response, device is set by get_response_instance')
  .configure({ ref: 'AuthenticatorSMSChallengeResponseRequest' })

export type AuthenticatorSMSChallengeResponseRequest =
  typeof AuthenticatorSMSChallengeResponseRequestSchema.infer

export const ProviderEnumSchema = type("'twilio' | 'generic'").configure({ ref: 'ProviderEnum' })

export type ProviderEnum = typeof ProviderEnumSchema.infer

export const AuthenticatorSMSStageSchema = type({
  pk: 'string.uuid',
  name: 'string',
  component: type('string').describe('Get object type so that we know how to edit the object'),
  verbose_name: type('string').describe("Return object's verbose_name"),
  verbose_name_plural: type('string').describe("Return object's plural verbose_name"),
  meta_model_name: type('string').describe('Return internal model name'),
  flow_set: type(FlowSetSchema).array(),
  'configure_flow?': type('string.uuid | null').describe(
    'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
  ),
  'friendly_name?': 'string',
  provider: ProviderEnumSchema,
  from_number: 'string',
  account_sid: 'string',
  'auth_type?': AuthTypeEnumSchema,
  'verify_only?': type('boolean').describe(
    'When enabled, the Phone number is only used during enrollment to verify the users authenticity. Only a hash of the phone number is saved to ensure it is not reused in the future.',
  ),
  'mapping?': type('string.uuid | null').describe(
    'Optionally modify the payload being sent to custom providers.',
  ),
})
  .describe('AuthenticatorSMSStage Serializer')
  .configure({ ref: 'AuthenticatorSMSStage' })

export type AuthenticatorSMSStage = typeof AuthenticatorSMSStageSchema.infer

export const AuthenticatorSMSStageRequestSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'configure_flow?': type('string.uuid | null').describe(
    'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
  ),
  'friendly_name?': 'string',
  provider: ProviderEnumSchema,
  from_number: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  account_sid: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  auth: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'auth_password?': 'string',
  'auth_type?': AuthTypeEnumSchema,
  'verify_only?': type('boolean').describe(
    'When enabled, the Phone number is only used during enrollment to verify the users authenticity. Only a hash of the phone number is saved to ensure it is not reused in the future.',
  ),
  'mapping?': type('string.uuid | null').describe(
    'Optionally modify the payload being sent to custom providers.',
  ),
})
  .describe('AuthenticatorSMSStage Serializer')
  .configure({ ref: 'AuthenticatorSMSStageRequest' })

export type AuthenticatorSMSStageRequest = typeof AuthenticatorSMSStageRequestSchema.infer

export const AuthenticatorStaticChallengeSchema = type({
  'flow_info?': ContextualFlowInfoSchema,
  'component?': 'string',
  'response_errors?': type({ '[string]': type(ErrorDetailSchema).array() }),
  pending_user: 'string',
  pending_user_avatar: 'string',
  codes: 'string[]',
})
  .describe('Static authenticator challenge')
  .configure({ ref: 'AuthenticatorStaticChallenge' })

export type AuthenticatorStaticChallenge = typeof AuthenticatorStaticChallengeSchema.infer

export const AuthenticatorStaticChallengeResponseRequestSchema = type({
  'component?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
})
  .describe('Pseudo class for static response')
  .configure({ ref: 'AuthenticatorStaticChallengeResponseRequest' })

export type AuthenticatorStaticChallengeResponseRequest =
  typeof AuthenticatorStaticChallengeResponseRequestSchema.infer

export const AuthenticatorStaticStageSchema = type({
  pk: 'string.uuid',
  name: 'string',
  component: type('string').describe('Get object type so that we know how to edit the object'),
  verbose_name: type('string').describe("Return object's verbose_name"),
  verbose_name_plural: type('string').describe("Return object's plural verbose_name"),
  meta_model_name: type('string').describe('Return internal model name'),
  flow_set: type(FlowSetSchema).array(),
  'configure_flow?': type('string.uuid | null').describe(
    'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
  ),
  'friendly_name?': 'string',
  'token_count?': 'number.integer >= 0 & number.integer <= 2147483647',
  'token_length?': 'number.integer >= 0 & number.integer <= 100',
})
  .describe('AuthenticatorStaticStage Serializer')
  .configure({ ref: 'AuthenticatorStaticStage' })

export type AuthenticatorStaticStage = typeof AuthenticatorStaticStageSchema.infer

export const AuthenticatorStaticStageRequestSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'configure_flow?': type('string.uuid | null').describe(
    'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
  ),
  'friendly_name?': 'string',
  'token_count?': 'number.integer >= 0 & number.integer <= 2147483647',
  'token_length?': 'number.integer >= 0 & number.integer <= 100',
})
  .describe('AuthenticatorStaticStage Serializer')
  .configure({ ref: 'AuthenticatorStaticStageRequest' })

export type AuthenticatorStaticStageRequest = typeof AuthenticatorStaticStageRequestSchema.infer

export const AuthenticatorTOTPChallengeSchema = type({
  'flow_info?': ContextualFlowInfoSchema,
  'component?': 'string',
  'response_errors?': type({ '[string]': type(ErrorDetailSchema).array() }),
  pending_user: 'string',
  pending_user_avatar: 'string',
  config_url: 'string',
})
  .describe('TOTP Setup challenge')
  .configure({ ref: 'AuthenticatorTOTPChallenge' })

export type AuthenticatorTOTPChallenge = typeof AuthenticatorTOTPChallengeSchema.infer

export const AuthenticatorTOTPChallengeResponseRequestSchema = type({
  'component?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  code: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
})
  .describe('TOTP Challenge response, device is set by get_response_instance')
  .configure({ ref: 'AuthenticatorTOTPChallengeResponseRequest' })

export type AuthenticatorTOTPChallengeResponseRequest =
  typeof AuthenticatorTOTPChallengeResponseRequestSchema.infer

export const DigitsEnumSchema = type("'6' | '8'").configure({ ref: 'DigitsEnum' })

export type DigitsEnum = typeof DigitsEnumSchema.infer

export const AuthenticatorTOTPStageSchema = type({
  pk: 'string.uuid',
  name: 'string',
  component: type('string').describe('Get object type so that we know how to edit the object'),
  verbose_name: type('string').describe("Return object's verbose_name"),
  verbose_name_plural: type('string').describe("Return object's plural verbose_name"),
  meta_model_name: type('string').describe('Return internal model name'),
  flow_set: type(FlowSetSchema).array(),
  'configure_flow?': type('string.uuid | null').describe(
    'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
  ),
  'friendly_name?': 'string',
  digits: DigitsEnumSchema,
})
  .describe('AuthenticatorTOTPStage Serializer')
  .configure({ ref: 'AuthenticatorTOTPStage' })

export type AuthenticatorTOTPStage = typeof AuthenticatorTOTPStageSchema.infer

export const AuthenticatorTOTPStageRequestSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'configure_flow?': type('string.uuid | null').describe(
    'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
  ),
  'friendly_name?': 'string',
  digits: DigitsEnumSchema,
})
  .describe('AuthenticatorTOTPStage Serializer')
  .configure({ ref: 'AuthenticatorTOTPStageRequest' })

export type AuthenticatorTOTPStageRequest = typeof AuthenticatorTOTPStageRequestSchema.infer

export const NotConfiguredActionEnumSchema = type("'skip' | 'deny' | 'configure'").configure({
  ref: 'NotConfiguredActionEnum',
})

export type NotConfiguredActionEnum = typeof NotConfiguredActionEnumSchema.infer

export const DeviceClassesEnumSchema = type(
  "'static' | 'totp' | 'webauthn' | 'duo' | 'sms' | 'email'",
).configure({ ref: 'DeviceClassesEnum' })

export type DeviceClassesEnum = typeof DeviceClassesEnumSchema.infer

export const UserVerificationEnumSchema = type(
  "'required' | 'preferred' | 'discouraged'",
).configure({ ref: 'UserVerificationEnum' })

export type UserVerificationEnum = typeof UserVerificationEnumSchema.infer

export const WebAuthnHintEnumSchema = type("'security-key' | 'client-device' | 'hybrid'").configure(
  { ref: 'WebAuthnHintEnum' },
)

export type WebAuthnHintEnum = typeof WebAuthnHintEnumSchema.infer

export const WebAuthnDeviceTypeSchema = type({ aaguid: 'string.uuid', description: 'string' })
  .describe('WebAuthnDeviceType Serializer')
  .configure({ ref: 'WebAuthnDeviceType' })

export type WebAuthnDeviceType = typeof WebAuthnDeviceTypeSchema.infer

export const AuthenticatorValidateStageSchema = type({
  pk: 'string.uuid',
  name: 'string',
  component: type('string').describe('Get object type so that we know how to edit the object'),
  verbose_name: type('string').describe("Return object's verbose_name"),
  verbose_name_plural: type('string').describe("Return object's plural verbose_name"),
  meta_model_name: type('string').describe('Return internal model name'),
  flow_set: type(FlowSetSchema).array(),
  'not_configured_action?': NotConfiguredActionEnumSchema,
  'device_classes?': type(DeviceClassesEnumSchema)
    .array()
    .describe('Device classes which can be used to authenticate'),
  'configuration_stages?': type('string.uuid[]').describe(
    "Stages used to configure Authenticator when user doesn't have any compatible devices. After this configuration Stage passes, the user is not prompted again.",
  ),
  'last_auth_threshold?': type('string').describe(
    "If any of the user's device has been used within this threshold, this stage will be skipped",
  ),
  'webauthn_user_verification?': UserVerificationEnumSchema.describe(
    'Enforce user verification for WebAuthn devices.',
  ),
  'webauthn_hints?': type(WebAuthnHintEnumSchema).array(),
  'webauthn_additional_accepted_origins?': type('string[]').describe(
    'Additional trusted origins for WebAuthn authentication. Matched exactly.',
  ),
  'webauthn_allowed_device_types?': 'string.uuid[]',
  webauthn_allowed_device_types_obj: type(WebAuthnDeviceTypeSchema).array(),
  'email_otp_throttling_factor?': 'number',
  'sms_otp_throttling_factor?': 'number',
  'totp_otp_throttling_factor?': 'number',
  'static_otp_throttling_factor?': 'number',
})
  .describe('AuthenticatorValidateStage Serializer')
  .configure({ ref: 'AuthenticatorValidateStage' })

export type AuthenticatorValidateStage = typeof AuthenticatorValidateStageSchema.infer

export const AuthenticatorValidateStageRequestSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'not_configured_action?': NotConfiguredActionEnumSchema,
  'device_classes?': type(DeviceClassesEnumSchema)
    .array()
    .describe('Device classes which can be used to authenticate'),
  'configuration_stages?': type('string.uuid[]').describe(
    "Stages used to configure Authenticator when user doesn't have any compatible devices. After this configuration Stage passes, the user is not prompted again.",
  ),
  'last_auth_threshold?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      "If any of the user's device has been used within this threshold, this stage will be skipped",
    ),
  'webauthn_user_verification?': UserVerificationEnumSchema.describe(
    'Enforce user verification for WebAuthn devices.',
  ),
  'webauthn_hints?': type(WebAuthnHintEnumSchema).array(),
  'webauthn_additional_accepted_origins?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  )
    .array()
    .describe('Additional trusted origins for WebAuthn authentication. Matched exactly.'),
  'webauthn_allowed_device_types?': 'string.uuid[]',
  'email_otp_throttling_factor?': 'number',
  'sms_otp_throttling_factor?': 'number',
  'totp_otp_throttling_factor?': 'number',
  'static_otp_throttling_factor?': 'number',
})
  .describe('AuthenticatorValidateStage Serializer')
  .configure({ ref: 'AuthenticatorValidateStageRequest' })

export type AuthenticatorValidateStageRequest = typeof AuthenticatorValidateStageRequestSchema.infer

export const DeviceChallengeSchema = type({
  device_class: DeviceClassesEnumSchema,
  device_uid: 'string',
  challenge: type({ '[string]': 'unknown' }),
  last_used: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
})
  .describe('Single device challenge')
  .configure({ ref: 'DeviceChallenge' })

export type DeviceChallenge = typeof DeviceChallengeSchema.infer

export const SelectableStageSchema = type({
  pk: 'string.uuid',
  name: 'string',
  verbose_name: 'string',
  meta_model_name: 'string',
})
  .describe('Serializer for stages which can be selected by users')
  .configure({ ref: 'SelectableStage' })

export type SelectableStage = typeof SelectableStageSchema.infer

export const AuthenticatorValidationChallengeSchema = type({
  'flow_info?': ContextualFlowInfoSchema,
  'component?': 'string',
  'response_errors?': type({ '[string]': type(ErrorDetailSchema).array() }),
  pending_user: 'string',
  pending_user_avatar: 'string',
  device_challenges: type(DeviceChallengeSchema).array(),
  configuration_stages: type(SelectableStageSchema).array(),
})
  .describe('Authenticator challenge')
  .configure({ ref: 'AuthenticatorValidationChallenge' })

export type AuthenticatorValidationChallenge = typeof AuthenticatorValidationChallengeSchema.infer

export const DeviceChallengeRequestSchema = type({
  device_class: DeviceClassesEnumSchema,
  device_uid: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  challenge: type({ '[string]': 'unknown' }),
  last_used: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
})
  .describe('Single device challenge')
  .configure({ ref: 'DeviceChallengeRequest' })

export type DeviceChallengeRequest = typeof DeviceChallengeRequestSchema.infer

export const AuthenticatorValidationChallengeResponseRequestSchema = type({
  'component?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'selected_challenge?': DeviceChallengeRequestSchema,
  'selected_stage?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'code?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'webauthn?': type({ '[string]': 'unknown' }),
  'duo?': 'number.integer',
})
  .describe('Challenge used for Code-based and WebAuthn authenticators')
  .configure({ ref: 'AuthenticatorValidationChallengeResponseRequest' })

export type AuthenticatorValidationChallengeResponseRequest =
  typeof AuthenticatorValidationChallengeResponseRequestSchema.infer

export const AuthenticatorWebAuthnChallengeSchema = type({
  'flow_info?': ContextualFlowInfoSchema,
  'component?': 'string',
  'response_errors?': type({ '[string]': type(ErrorDetailSchema).array() }),
  pending_user: 'string',
  pending_user_avatar: 'string',
  registration: type({ '[string]': 'unknown' }),
})
  .describe('WebAuthn Challenge')
  .configure({ ref: 'AuthenticatorWebAuthnChallenge' })

export type AuthenticatorWebAuthnChallenge = typeof AuthenticatorWebAuthnChallengeSchema.infer

export const AuthenticatorWebAuthnChallengeResponseRequestSchema = type({
  'component?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  response: type({ '[string]': 'unknown' }),
})
  .describe('WebAuthn Challenge response')
  .configure({ ref: 'AuthenticatorWebAuthnChallengeResponseRequest' })

export type AuthenticatorWebAuthnChallengeResponseRequest =
  typeof AuthenticatorWebAuthnChallengeResponseRequestSchema.infer

export const AuthenticatorWebAuthnStageSchema = type({
  pk: 'string.uuid',
  name: 'string',
  component: type('string').describe('Get object type so that we know how to edit the object'),
  verbose_name: type('string').describe("Return object's verbose_name"),
  verbose_name_plural: type('string').describe("Return object's plural verbose_name"),
  meta_model_name: type('string').describe('Return internal model name'),
  flow_set: type(FlowSetSchema).array(),
  'configure_flow?': type('string.uuid | null').describe(
    'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
  ),
  'friendly_name?': 'string',
  'user_verification?': UserVerificationEnumSchema,
  'authenticator_attachment?': type(AuthenticatorAttachmentEnumSchema).or('null'),
  'resident_key_requirement?': UserVerificationEnumSchema,
  'hints?': type(WebAuthnHintEnumSchema).array(),
  'additional_accepted_origins?': type('string[]').describe(
    'Additional trusted origins for WebAuthn registration. Matched exactly.',
  ),
  'device_type_restrictions?': 'string.uuid[]',
  device_type_restrictions_obj: type(WebAuthnDeviceTypeSchema).array(),
  'max_attempts?': 'number.integer >= 0 & number.integer <= 2147483647',
})
  .describe('AuthenticatorWebAuthnStage Serializer')
  .configure({ ref: 'AuthenticatorWebAuthnStage' })

export type AuthenticatorWebAuthnStage = typeof AuthenticatorWebAuthnStageSchema.infer

export const AuthenticatorWebAuthnStageRequestSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'configure_flow?': type('string.uuid | null').describe(
    'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
  ),
  'friendly_name?': 'string',
  'user_verification?': UserVerificationEnumSchema,
  'authenticator_attachment?': type(AuthenticatorAttachmentEnumSchema).or('null'),
  'resident_key_requirement?': UserVerificationEnumSchema,
  'hints?': type(WebAuthnHintEnumSchema).array(),
  'additional_accepted_origins?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  )
    .array()
    .describe('Additional trusted origins for WebAuthn registration. Matched exactly.'),
  'device_type_restrictions?': 'string.uuid[]',
  'max_attempts?': 'number.integer >= 0 & number.integer <= 2147483647',
})
  .describe('AuthenticatorWebAuthnStage Serializer')
  .configure({ ref: 'AuthenticatorWebAuthnStageRequest' })

export type AuthenticatorWebAuthnStageRequest = typeof AuthenticatorWebAuthnStageRequestSchema.infer

export const AuthorizationCodeAuthMethodEnumSchema = type("'basic_auth' | 'post_body'").configure({
  ref: 'AuthorizationCodeAuthMethodEnum',
})

export type AuthorizationCodeAuthMethodEnum = typeof AuthorizationCodeAuthMethodEnumSchema.infer

export const AutoSubmitChallengeResponseRequestSchema = type({
  'component?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
})
  .describe('Pseudo class for autosubmit response')
  .configure({ ref: 'AutoSubmitChallengeResponseRequest' })

export type AutoSubmitChallengeResponseRequest =
  typeof AutoSubmitChallengeResponseRequestSchema.infer

export const AutocompleteSchema = type({ '[string]': 'unknown' }).configure({ ref: 'Autocomplete' })

export type Autocomplete = typeof AutocompleteSchema.infer

export const AutosubmitChallengeSchema = type({
  'flow_info?': ContextualFlowInfoSchema,
  'component?': 'string',
  'response_errors?': type({ '[string]': type(ErrorDetailSchema).array() }),
  url: 'string',
  attrs: type({ '[string]': 'string' }),
  'title?': 'string',
})
  .describe('Autosubmit challenge used to send and navigate a POST request')
  .configure({ ref: 'AutosubmitChallenge' })

export type AutosubmitChallenge = typeof AutosubmitChallengeSchema.infer

export const BackendsEnumSchema = type(
  "'authentik.core.auth.InbuiltBackend' | 'authentik.core.auth.TokenBackend' | 'authentik.sources.ldap.auth.LDAPBackend' | 'authentik.sources.kerberos.auth.KerberosBackend'",
).configure({ ref: 'BackendsEnum' })

export type BackendsEnum = typeof BackendsEnumSchema.infer

export const BindingTypeEnumSchema = type("'REDIRECT' | 'POST' | 'POST_AUTO'").configure({
  ref: 'BindingTypeEnum',
})

export type BindingTypeEnum = typeof BindingTypeEnumSchema.infer

export const MetadataSchema = type({ name: 'string', labels: type({ '[string]': 'unknown' }) })
  .describe('Serializer for blueprint metadata')
  .configure({ ref: 'Metadata' })

export type Metadata = typeof MetadataSchema.infer

export const BlueprintFileSchema = type({
  path: 'string',
  last_m: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  hash: 'string',
  meta: MetadataSchema,
}).configure({ ref: 'BlueprintFile' })

export type BlueprintFile = typeof BlueprintFileSchema.infer

export const LogLevelEnumSchema = type(
  "'critical' | 'exception' | 'error' | 'warn' | 'warning' | 'info' | 'debug' | 'notset'",
).configure({ ref: 'LogLevelEnum' })

export type LogLevelEnum = typeof LogLevelEnumSchema.infer

export const LogEventSchema = type({
  timestamp: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  log_level: LogLevelEnumSchema,
  logger: 'string',
  event: 'string',
  attributes: type({ '[string]': 'unknown' }),
})
  .describe('Single log message with all context logged.')
  .configure({ ref: 'LogEvent' })

export type LogEvent = typeof LogEventSchema.infer

export const BlueprintImportResultSchema = type({
  logs: type(LogEventSchema).array(),
  success: 'boolean',
  imported: 'boolean',
})
  .describe('Logs of an attempted blueprint import')
  .configure({ ref: 'BlueprintImportResult' })

export type BlueprintImportResult = typeof BlueprintImportResultSchema.infer

export const BlueprintInstanceStatusEnumSchema = type(
  "'successful' | 'warning' | 'error' | 'orphaned' | 'unknown'",
).configure({ ref: 'BlueprintInstanceStatusEnum' })

export type BlueprintInstanceStatusEnum = typeof BlueprintInstanceStatusEnumSchema.infer

export const BlueprintInstanceSchema = type({
  pk: 'string.uuid',
  name: 'string',
  'path?': 'string',
  'context?': type({ '[string]': 'unknown' }),
  last_applied: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  last_applied_hash: 'string',
  status: BlueprintInstanceStatusEnumSchema,
  'enabled?': 'boolean',
  managed_models: 'string[]',
  metadata: type({ '[string]': 'unknown' }),
  'content?': 'string',
})
  .describe('Info about a single blueprint instance file')
  .configure({ ref: 'BlueprintInstance' })

export type BlueprintInstance = typeof BlueprintInstanceSchema.infer

export const BlueprintInstanceRequestSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'path?': 'string',
  'context?': type({ '[string]': 'unknown' }),
  'enabled?': 'boolean',
  'content?': 'string',
})
  .describe('Info about a single blueprint instance file')
  .configure({ ref: 'BlueprintInstanceRequest' })

export type BlueprintInstanceRequest = typeof BlueprintInstanceRequestSchema.infer

export const BlueprintUploadRequestSchema = type({
  'file?': 'File',
  'path?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'context?': 'string',
})
  .describe('Serializer to upload file')
  .configure({ ref: 'BlueprintUploadRequest' })

export type BlueprintUploadRequest = typeof BlueprintUploadRequestSchema.infer

export const BrandSchema = type({
  brand_uuid: 'string.uuid',
  domain: type('string').describe(
    'Domain that activates this brand. Can be a superset, i.e. `a.b` for `aa.b` and `ba.b`',
  ),
  'default?': 'boolean',
  'branding_title?': 'string',
  'branding_logo?': 'string',
  'branding_favicon?': 'string',
  'branding_custom_css?': 'string',
  'branding_default_flow_background?': 'string',
  'branding_map_tiles?': type('string').describe(
    'URL template for the vector tile source used by the events map. Supports XYZ templates with {z}, {x} and {y} placeholders, or pmtiles:// archive URLs. When empty, the frontend uses the bundled hexworld basemap. This value is part of the brand information served to unauthenticated clients; do not embed API keys or other credentials in it.',
  ),
  'flow_authentication?': 'string.uuid | null',
  'flow_user_switch?': 'string.uuid | null',
  'flow_invalidation?': 'string.uuid | null',
  'flow_recovery?': 'string.uuid | null',
  'flow_unenrollment?': 'string.uuid | null',
  'flow_user_settings?': 'string.uuid | null',
  'flow_device_code?': 'string.uuid | null',
  'flow_lockdown?': 'string.uuid | null',
  'flow_request?': 'string.uuid | null',
  'default_application?': type('string.uuid | null').describe(
    'When set, external users will be redirected to this application after authenticating.',
  ),
  'web_certificate?': type('string.uuid | null').describe(
    'Web Certificate used by the authentik Core webserver.',
  ),
  'client_certificates?': type('string.uuid[]').describe(
    'Certificates used for client authentication.',
  ),
  'attributes?': type({ '[string]': 'unknown' }),
})
  .describe('Brand Serializer')
  .configure({ ref: 'Brand' })

export type Brand = typeof BrandSchema.infer

export const BrandRequestSchema = type({
  domain: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      'Domain that activates this brand. Can be a superset, i.e. `a.b` for `aa.b` and `ba.b`',
    ),
  'default?': 'boolean',
  'branding_title?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'branding_logo?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'branding_favicon?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'branding_custom_css?': 'string',
  'branding_default_flow_background?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'branding_map_tiles?': type('string').describe(
    'URL template for the vector tile source used by the events map. Supports XYZ templates with {z}, {x} and {y} placeholders, or pmtiles:// archive URLs. When empty, the frontend uses the bundled hexworld basemap. This value is part of the brand information served to unauthenticated clients; do not embed API keys or other credentials in it.',
  ),
  'flow_authentication?': 'string.uuid | null',
  'flow_user_switch?': 'string.uuid | null',
  'flow_invalidation?': 'string.uuid | null',
  'flow_recovery?': 'string.uuid | null',
  'flow_unenrollment?': 'string.uuid | null',
  'flow_user_settings?': 'string.uuid | null',
  'flow_device_code?': 'string.uuid | null',
  'flow_lockdown?': 'string.uuid | null',
  'flow_request?': 'string.uuid | null',
  'default_application?': type('string.uuid | null').describe(
    'When set, external users will be redirected to this application after authenticating.',
  ),
  'web_certificate?': type('string.uuid | null').describe(
    'Web Certificate used by the authentik Core webserver.',
  ),
  'client_certificates?': type('string.uuid[]').describe(
    'Certificates used for client authentication.',
  ),
  'attributes?': type({ '[string]': 'unknown' }),
})
  .describe('Brand Serializer')
  .configure({ ref: 'BrandRequest' })

export type BrandRequest = typeof BrandRequestSchema.infer

export const BulkDeleteSessionResponseSchema = type({ deleted: 'number.integer' }).configure({
  ref: 'BulkDeleteSessionResponse',
})

export type BulkDeleteSessionResponse = typeof BulkDeleteSessionResponseSchema.infer

export const CacheSchema = type({ count: 'number.integer' })
  .describe('Generic cache stats for an object')
  .configure({ ref: 'Cache' })

export type Cache = typeof CacheSchema.infer

export const CaptchaChallengeSchema = type({
  'flow_info?': ContextualFlowInfoSchema,
  'component?': 'string',
  'response_errors?': type({ '[string]': type(ErrorDetailSchema).array() }),
  pending_user: 'string',
  pending_user_avatar: 'string',
  site_key: 'string',
  js_url: 'string',
  interactive: 'boolean',
})
  .describe('Site public key')
  .configure({ ref: 'CaptchaChallenge' })

export type CaptchaChallenge = typeof CaptchaChallengeSchema.infer

export const CaptchaChallengeResponseRequestSchema = type({
  'component?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  token: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
})
  .describe('Validate captcha token')
  .configure({ ref: 'CaptchaChallengeResponseRequest' })

export type CaptchaChallengeResponseRequest = typeof CaptchaChallengeResponseRequestSchema.infer

export const RequestContentTypeEnumSchema = type(
  "'application/x-www-form-urlencoded' | 'application/json'",
).configure({ ref: 'RequestContentTypeEnum' })

export type RequestContentTypeEnum = typeof RequestContentTypeEnumSchema.infer

export const CaptchaStageSchema = type({
  pk: 'string.uuid',
  name: 'string',
  component: type('string').describe('Get object type so that we know how to edit the object'),
  verbose_name: type('string').describe("Return object's verbose_name"),
  verbose_name_plural: type('string').describe("Return object's plural verbose_name"),
  meta_model_name: type('string').describe('Return internal model name'),
  flow_set: type(FlowSetSchema).array(),
  public_key: type('string').describe('Public key, acquired your captcha Provider.'),
  'js_url?': 'string',
  'api_url?': 'string',
  'request_content_type?': RequestContentTypeEnumSchema,
  'interactive?': 'boolean',
  'score_min_threshold?': 'number',
  'score_max_threshold?': 'number',
  'error_on_invalid_score?': type('boolean').describe(
    'When enabled and the received captcha score is outside of the given threshold, the stage will show an error message. When not enabled, the flow will continue, but the data from the captcha will be available in the context for policy decisions',
  ),
})
  .describe('CaptchaStage Serializer')
  .configure({ ref: 'CaptchaStage' })

export type CaptchaStage = typeof CaptchaStageSchema.infer

export const CaptchaStageRequestSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  public_key: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Public key, acquired your captcha Provider.'),
  private_key: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Private key, acquired your captcha Provider.'),
  'js_url?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'api_url?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'request_content_type?': RequestContentTypeEnumSchema,
  'interactive?': 'boolean',
  'score_min_threshold?': 'number',
  'score_max_threshold?': 'number',
  'error_on_invalid_score?': type('boolean').describe(
    'When enabled and the received captcha score is outside of the given threshold, the stage will show an error message. When not enabled, the flow will continue, but the data from the captcha will be available in the context for policy decisions',
  ),
})
  .describe('CaptchaStage Serializer')
  .configure({ ref: 'CaptchaStageRequest' })

export type CaptchaStageRequest = typeof CaptchaStageRequestSchema.infer

export const CertAttributeEnumSchema = type("'subject' | 'common_name' | 'email'").configure({
  ref: 'CertAttributeEnum',
})

export type CertAttributeEnum = typeof CertAttributeEnumSchema.infer

export const CertificateDataSchema = type({ data: 'string' })
  .describe("Get CertificateKeyPair's data")
  .configure({ ref: 'CertificateData' })

export type CertificateData = typeof CertificateDataSchema.infer

export const CertificateGenerationRequestSchema = type({
  common_name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'subject_alt_name?': 'string',
  validity_days: 'number.integer',
  'alg?': AlgEnumSchema,
})
  .describe('Certificate generation parameters')
  .configure({ ref: 'CertificateGenerationRequest' })

export type CertificateGenerationRequest = typeof CertificateGenerationRequestSchema.infer

export const CertificateKeyPairKeyTypeEnumSchema = type(
  "'rsa' | 'ec' | 'dsa' | 'ed25519' | 'ed448' | 'mldsa44' | 'mldsa65' | 'mldsa87'",
).configure({ ref: 'CertificateKeyPairKeyTypeEnum' })

export type CertificateKeyPairKeyTypeEnum = typeof CertificateKeyPairKeyTypeEnumSchema.infer

export const CertificateKeyPairSchema = type({
  pk: 'string.uuid',
  name: 'string',
  fingerprint_sha256: type('string | null').describe('SHA256 fingerprint of the certificate'),
  fingerprint_sha1: type('string | null').describe('SHA1 fingerprint of the certificate'),
  cert_expiry: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Certificate expiry date'),
  cert_subject: type('string | null').describe('Certificate subject as RFC4514 string'),
  private_key_available: type('boolean').describe(
    'Show if this keypair has a private key configured or not',
  ),
  key_type: type(CertificateKeyPairKeyTypeEnumSchema)
    .or('null')
    .describe("Key algorithm type detected from the certificate's public key"),
  certificate_download_url: type('string').describe('Get URL to download certificate'),
  private_key_download_url: type('string').describe('Get URL to download private key'),
  managed: type('string | null').describe(
    'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
  ),
})
  .describe('CertificateKeyPair Serializer')
  .configure({ ref: 'CertificateKeyPair' })

export type CertificateKeyPair = typeof CertificateKeyPairSchema.infer

export const CertificateKeyPairRequestSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  certificate_data: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('PEM-encoded Certificate data'),
  'key_data?': type('string').describe(
    'Optional Private Key. If this is set, you can use this keypair for encryption.',
  ),
})
  .describe('CertificateKeyPair Serializer')
  .configure({ ref: 'CertificateKeyPairRequest' })

export type CertificateKeyPairRequest = typeof CertificateKeyPairRequestSchema.infer

export const ConsentPermissionSchema = type({ name: 'string', id: 'string' })
  .describe('Permission used for consent')
  .configure({ ref: 'ConsentPermission' })

export type ConsentPermission = typeof ConsentPermissionSchema.infer

export const ConsentChallengeSchema = type({
  'flow_info?': ContextualFlowInfoSchema,
  'component?': 'string',
  'response_errors?': type({ '[string]': type(ErrorDetailSchema).array() }),
  pending_user: 'string',
  pending_user_avatar: 'string',
  'header_text?': 'string',
  permissions: type(ConsentPermissionSchema).array(),
  additional_permissions: type(ConsentPermissionSchema).array(),
  token: 'string',
})
  .describe('Challenge info for consent screens')
  .configure({ ref: 'ConsentChallenge' })

export type ConsentChallenge = typeof ConsentChallengeSchema.infer

export const DummyChallengeSchema = type({
  'flow_info?': ContextualFlowInfoSchema,
  'component?': 'string',
  'response_errors?': type({ '[string]': type(ErrorDetailSchema).array() }),
  name: 'string',
})
  .describe('Dummy challenge')
  .configure({ ref: 'DummyChallenge' })

export type DummyChallenge = typeof DummyChallengeSchema.infer

export const EmailChallengeSchema = type({
  'flow_info?': ContextualFlowInfoSchema,
  'component?': 'string',
  'response_errors?': type({ '[string]': type(ErrorDetailSchema).array() }),
})
  .describe('Email challenge')
  .configure({ ref: 'EmailChallenge' })

export type EmailChallenge = typeof EmailChallengeSchema.infer

export const EndpointAgentChallengeSchema = type({
  'flow_info?': ContextualFlowInfoSchema,
  'component?': 'string',
  'response_errors?': type({ '[string]': type(ErrorDetailSchema).array() }),
  challenge: 'string',
  challenge_idle_timeout: 'number.integer',
})
  .describe('Signed challenge for authentik agent to respond to')
  .configure({ ref: 'EndpointAgentChallenge' })

export type EndpointAgentChallenge = typeof EndpointAgentChallengeSchema.infer

export const FlowErrorChallengeSchema = type({
  'flow_info?': ContextualFlowInfoSchema,
  'component?': 'string',
  'response_errors?': type({ '[string]': type(ErrorDetailSchema).array() }),
  request_id: 'string',
  'error?': 'string',
  'traceback?': 'string',
})
  .describe(
    'Challenge class when an unhandled error occurs during a stage. Normal users\nare shown an error message, superusers are shown a full stacktrace.',
  )
  .configure({ ref: 'FlowErrorChallenge' })

export type FlowErrorChallenge = typeof FlowErrorChallengeSchema.infer

export const FrameChallengeSchema = type({
  'flow_info?': ContextualFlowInfoSchema,
  'component?': 'string',
  'response_errors?': type({ '[string]': type(ErrorDetailSchema).array() }),
  url: 'string',
  'loading_overlay?': 'boolean',
  loading_text: 'string',
})
  .describe('Challenge type to render a frame')
  .configure({ ref: 'FrameChallenge' })

export type FrameChallenge = typeof FrameChallengeSchema.infer

export const RedirectChallengeSchema = type({
  'flow_info?': ContextualFlowInfoSchema,
  'component?': 'string',
  'response_errors?': type({ '[string]': type(ErrorDetailSchema).array() }),
  to: 'string',
  'final_redirect?': 'boolean',
  'continuous_login_hold?': 'boolean',
})
  .describe('Challenge type to redirect the client')
  .configure({ ref: 'RedirectChallenge' })

export type RedirectChallenge = typeof RedirectChallengeSchema.infer

export const PlexAuthenticationChallengeSchema = type({
  'flow_info?': ContextualFlowInfoSchema,
  'component?': 'string',
  'response_errors?': type({ '[string]': type(ErrorDetailSchema).array() }),
  client_id: 'string',
  slug: 'string',
})
  .describe('Challenge shown to the user in identification stage')
  .configure({ ref: 'PlexAuthenticationChallenge' })

export type PlexAuthenticationChallenge = typeof PlexAuthenticationChallengeSchema.infer

export const TelegramLoginChallengeSchema = type({
  'flow_info?': ContextualFlowInfoSchema,
  'component?': 'string',
  'response_errors?': type({ '[string]': type(ErrorDetailSchema).array() }),
  bot_username: type('string').describe('Telegram bot username'),
  request_message_access: 'boolean',
})
  .describe('Base login challenge for Identification stage')
  .configure({ ref: 'TelegramLoginChallenge' })

export type TelegramLoginChallenge = typeof TelegramLoginChallengeSchema.infer

export const LoginChallengeTypesSchema = type(
  type(
    type(type(RedirectChallengeSchema).and({ component: "'xak-flow-redirect'" })).or(
      type(AppleLoginChallengeSchema).and({ component: "'ak-source-oauth-apple'" }),
    ),
  ).or(type(PlexAuthenticationChallengeSchema).and({ component: "'ak-source-plex'" })),
)
  .or(type(TelegramLoginChallengeSchema).and({ component: "'ak-source-telegram'" }))
  .configure({ ref: 'LoginChallengeTypes' })

export type LoginChallengeTypes = typeof LoginChallengeTypesSchema.infer

export const LoginSourceSchema = type({
  name: 'string',
  'icon_url?': 'string | null',
  'icon_themed_urls?': type(ThemedUrlsSchema).or('null'),
  'promoted?': 'boolean',
  challenge: LoginChallengeTypesSchema,
})
  .describe('Serializer for Login buttons of sources')
  .configure({ ref: 'LoginSource' })

export type LoginSource = typeof LoginSourceSchema.infer

export const IdentificationChallengeSchema = type({
  'flow_info?': ContextualFlowInfoSchema,
  'component?': 'string',
  'response_errors?': type({ '[string]': type(ErrorDetailSchema).array() }),
  user_fields: 'string[] | null',
  'pending_user_identifier?': 'string | null',
  password_fields: 'boolean',
  'allow_show_password?': 'boolean',
  'application_pre?': 'string',
  'application_pre_launch?': 'string',
  flow_designation: FlowDesignationEnumSchema,
  'captcha_stage?': type(CaptchaChallengeSchema).or('null'),
  'enroll_url?': 'string',
  'recovery_url?': 'string',
  'passwordless_url?': 'string',
  primary_action: 'string',
  'sources?': type(LoginSourceSchema).array(),
  show_source_labels: 'boolean',
  'enable_remember_me?': 'boolean',
  'passkey_challenge?': type(type({ '[string]': 'unknown' })).or('null'),
})
  .describe('Identification challenges with all UI elements')
  .configure({ ref: 'IdentificationChallenge' })

export type IdentificationChallenge = typeof IdentificationChallengeSchema.infer

export const LogoutURLSchema = type({
  url: 'string',
  'provider_name?': 'string | null',
  'binding?': 'string | null',
  'saml_request?': 'string | null',
  'saml_response?': 'string | null',
  'saml_relay_state?': 'string | null',
})
  .describe('Data for a single logout URL')
  .configure({ ref: 'LogoutURL' })

export type LogoutURL = typeof LogoutURLSchema.infer

export const IframeLogoutChallengeSchema = type({
  'flow_info?': ContextualFlowInfoSchema,
  'component?': 'string',
  'response_errors?': type({ '[string]': type(ErrorDetailSchema).array() }),
  'logout_urls?': type(LogoutURLSchema).array(),
})
  .describe('Challenge for iframe logout')
  .configure({ ref: 'IframeLogoutChallenge' })

export type IframeLogoutChallenge = typeof IframeLogoutChallengeSchema.infer

export const SAMLBindingsEnumSchema = type("'redirect' | 'post'").configure({
  ref: 'SAMLBindingsEnum',
})

export type SAMLBindingsEnum = typeof SAMLBindingsEnumSchema.infer

export const NativeLogoutChallengeSchema = type({
  'flow_info?': ContextualFlowInfoSchema,
  'component?': 'string',
  'response_errors?': type({ '[string]': type(ErrorDetailSchema).array() }),
  'provider_name?': 'string',
  'is_complete?': 'boolean',
  'post_url?': 'string',
  'redirect_url?': 'string',
  'saml_binding?': SAMLBindingsEnumSchema,
  'saml_request?': 'string',
  'saml_response?': 'string',
  'saml_relay_state?': 'string',
})
  .describe('Challenge for native browser logout')
  .configure({ ref: 'NativeLogoutChallenge' })

export type NativeLogoutChallenge = typeof NativeLogoutChallengeSchema.infer

export const OAuthDeviceCodeChallengeSchema = type({
  'flow_info?': ContextualFlowInfoSchema,
  'component?': 'string',
  'response_errors?': type({ '[string]': type(ErrorDetailSchema).array() }),
})
  .describe('OAuth Device code challenge')
  .configure({ ref: 'OAuthDeviceCodeChallenge' })

export type OAuthDeviceCodeChallenge = typeof OAuthDeviceCodeChallengeSchema.infer

export const OAuthDeviceCodeFinishChallengeSchema = type({
  'flow_info?': ContextualFlowInfoSchema,
  'component?': 'string',
  'response_errors?': type({ '[string]': type(ErrorDetailSchema).array() }),
})
  .describe('Final challenge after user enters their code')
  .configure({ ref: 'OAuthDeviceCodeFinishChallenge' })

export type OAuthDeviceCodeFinishChallenge = typeof OAuthDeviceCodeFinishChallengeSchema.infer

export const PasswordChallengeSchema = type({
  'flow_info?': ContextualFlowInfoSchema,
  'component?': 'string',
  'response_errors?': type({ '[string]': type(ErrorDetailSchema).array() }),
  pending_user: 'string',
  pending_user_avatar: 'string',
  'recovery_url?': 'string',
  'allow_show_password?': 'boolean',
})
  .describe('Password challenge UI fields')
  .configure({ ref: 'PasswordChallenge' })

export type PasswordChallenge = typeof PasswordChallengeSchema.infer

export const PromptTypeEnumSchema = type
  .enumerated(
    'text',
    'text_area',
    'text_read_only',
    'text_area_read_only',
    'username',
    'email',
    'password',
    'password_viewable',
    'number',
    'checkbox',
    'radio-button-group',
    'dropdown',
    'date',
    'date-time',
    'file',
    'separator',
    'hidden',
    'static',
    'alert_info',
    'alert_warning',
    'alert_danger',
    'ak-locale',
  )
  .configure({ ref: 'PromptTypeEnum' })

export type PromptTypeEnum = typeof PromptTypeEnumSchema.infer

export const PromptChoiceSchema = type({ value: 'string', label: 'string' })
  .describe('Serializer for a single Choice field')
  .configure({ ref: 'PromptChoice' })

export type PromptChoice = typeof PromptChoiceSchema.infer

export const StagePromptSchema = type({
  field_key: 'string',
  label: 'string',
  type: PromptTypeEnumSchema,
  required: 'boolean',
  placeholder: 'string',
  initial_value: 'string',
  order: 'number.integer',
  sub_text: 'string',
  choices: type(type(PromptChoiceSchema).array()).or('null'),
})
  .describe('Serializer for a single Prompt field')
  .configure({ ref: 'StagePrompt' })

export type StagePrompt = typeof StagePromptSchema.infer

export const PromptChallengeSchema = type({
  'flow_info?': ContextualFlowInfoSchema,
  'component?': 'string',
  'response_errors?': type({ '[string]': type(ErrorDetailSchema).array() }),
  fields: type(StagePromptSchema).array(),
})
  .describe('Initial challenge being sent, define fields')
  .configure({ ref: 'PromptChallenge' })

export type PromptChallenge = typeof PromptChallengeSchema.infer

export const SessionEndChallengeSchema = type({
  'flow_info?': ContextualFlowInfoSchema,
  'component?': 'string',
  'response_errors?': type({ '[string]': type(ErrorDetailSchema).array() }),
  pending_user: 'string',
  pending_user_avatar: 'string',
  'application_name?': 'string',
  'application_launch_url?': 'string',
  'invalidation_flow_url?': 'string',
  'overview_url?': 'string',
  brand_name: 'string',
})
  .describe('Challenge for ending a session')
  .configure({ ref: 'SessionEndChallenge' })

export type SessionEndChallenge = typeof SessionEndChallengeSchema.infer

export const ShellChallengeSchema = type({
  'flow_info?': ContextualFlowInfoSchema,
  'component?': 'string',
  'response_errors?': type({ '[string]': type(ErrorDetailSchema).array() }),
  body: 'string',
})
  .describe('challenge type to render HTML as-is')
  .configure({ ref: 'ShellChallenge' })

export type ShellChallenge = typeof ShellChallengeSchema.infer

export const UserLoginChallengeSchema = type({
  'flow_info?': ContextualFlowInfoSchema,
  'component?': 'string',
  'response_errors?': type({ '[string]': type(ErrorDetailSchema).array() }),
  pending_user: 'string',
  pending_user_avatar: 'string',
})
  .describe('Empty challenge')
  .configure({ ref: 'UserLoginChallenge' })

export type UserLoginChallenge = typeof UserLoginChallengeSchema.infer

export const ChallengeTypesSchema = type(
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
                                                          type(AccessDeniedChallengeSchema).and({
                                                            component: "'ak-stage-access-denied'",
                                                          }),
                                                        ).or(
                                                          type(AppleLoginChallengeSchema).and({
                                                            component: "'ak-source-oauth-apple'",
                                                          }),
                                                        ),
                                                      ).or(
                                                        type(AuthenticatorDuoChallengeSchema).and({
                                                          component: "'ak-stage-authenticator-duo'",
                                                        }),
                                                      ),
                                                    ).or(
                                                      type(AuthenticatorEmailChallengeSchema).and({
                                                        component: "'ak-stage-authenticator-email'",
                                                      }),
                                                    ),
                                                  ).or(
                                                    type(AuthenticatorSMSChallengeSchema).and({
                                                      component: "'ak-stage-authenticator-sms'",
                                                    }),
                                                  ),
                                                ).or(
                                                  type(AuthenticatorStaticChallengeSchema).and({
                                                    component: "'ak-stage-authenticator-static'",
                                                  }),
                                                ),
                                              ).or(
                                                type(AuthenticatorTOTPChallengeSchema).and({
                                                  component: "'ak-stage-authenticator-totp'",
                                                }),
                                              ),
                                            ).or(
                                              type(AuthenticatorValidationChallengeSchema).and({
                                                component: "'ak-stage-authenticator-validate'",
                                              }),
                                            ),
                                          ).or(
                                            type(AuthenticatorWebAuthnChallengeSchema).and({
                                              component: "'ak-stage-authenticator-webauthn'",
                                            }),
                                          ),
                                        ).or(
                                          type(AutosubmitChallengeSchema).and({
                                            component: "'ak-stage-autosubmit'",
                                          }),
                                        ),
                                      ).or(
                                        type(CaptchaChallengeSchema).and({
                                          component: "'ak-stage-captcha'",
                                        }),
                                      ),
                                    ).or(
                                      type(ConsentChallengeSchema).and({
                                        component: "'ak-stage-consent'",
                                      }),
                                    ),
                                  ).or(
                                    type(DummyChallengeSchema).and({
                                      component: "'ak-stage-dummy'",
                                    }),
                                  ),
                                ).or(
                                  type(EmailChallengeSchema).and({ component: "'ak-stage-email'" }),
                                ),
                              ).or(
                                type(EndpointAgentChallengeSchema).and({
                                  component: "'ak-stage-endpoint-agent'",
                                }),
                              ),
                            ).or(
                              type(FlowErrorChallengeSchema).and({
                                component: "'ak-stage-flow-error'",
                              }),
                            ),
                          ).or(type(FrameChallengeSchema).and({ component: "'xak-flow-frame'" })),
                        ).or(
                          type(IdentificationChallengeSchema).and({
                            component: "'ak-stage-identification'",
                          }),
                        ),
                      ).or(
                        type(IframeLogoutChallengeSchema).and({
                          component: "'ak-provider-iframe-logout'",
                        }),
                      ),
                    ).or(
                      type(NativeLogoutChallengeSchema).and({
                        component: "'ak-provider-saml-native-logout'",
                      }),
                    ),
                  ).or(
                    type(OAuthDeviceCodeChallengeSchema).and({
                      component: "'ak-provider-oauth2-device-code'",
                    }),
                  ),
                ).or(
                  type(OAuthDeviceCodeFinishChallengeSchema).and({
                    component: "'ak-provider-oauth2-device-code-finish'",
                  }),
                ),
              ).or(type(PasswordChallengeSchema).and({ component: "'ak-stage-password'" })),
            ).or(type(PlexAuthenticationChallengeSchema).and({ component: "'ak-source-plex'" })),
          ).or(type(PromptChallengeSchema).and({ component: "'ak-stage-prompt'" })),
        ).or(type(RedirectChallengeSchema).and({ component: "'xak-flow-redirect'" })),
      ).or(type(SessionEndChallengeSchema).and({ component: "'ak-stage-session-end'" })),
    ).or(type(ShellChallengeSchema).and({ component: "'xak-flow-shell'" })),
  ).or(type(TelegramLoginChallengeSchema).and({ component: "'ak-source-telegram'" })),
)
  .or(type(UserLoginChallengeSchema).and({ component: "'ak-stage-user-login'" }))
  .configure({ ref: 'ChallengeTypes' })

export type ChallengeTypes = typeof ChallengeTypesSchema.infer

export const ClientTypeEnumSchema = type("'confidential' | 'public'").configure({
  ref: 'ClientTypeEnum',
})

export type ClientTypeEnum = typeof ClientTypeEnumSchema.infer

export const CompatibilityModeEnumSchema = type(
  "'default' | 'aws' | 'slack' | 'sfdc' | 'gitlab' | 'webex' | 'vcenter'",
).configure({ ref: 'CompatibilityModeEnum' })

export type CompatibilityModeEnum = typeof CompatibilityModeEnumSchema.infer

export const RACProviderAuthModeEnumSchema = type("'static' | 'prompt'").configure({
  ref: 'RACProviderAuthModeEnum',
})

export type RACProviderAuthModeEnum = typeof RACProviderAuthModeEnumSchema.infer

export const RACProviderSchema = type({
  pk: 'number.integer',
  name: 'string',
  'authentication_flow?': type('string.uuid | null').describe(
    'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
  ),
  authorization_flow: type('string.uuid').describe('Flow used when authorizing this provider.'),
  'property_mappings?': 'string.uuid[]',
  component: type('string').describe('Get object component so that we know how to edit the object'),
  assigned_application_slug: type('string | null').describe(
    'Internal application name, used in URLs.',
  ),
  assigned_application_name: type('string | null').describe("Application's display Name."),
  assigned_backchannel_application_slug: type('string | null').describe(
    'Internal application name, used in URLs.',
  ),
  assigned_backchannel_application_name: type('string | null').describe(
    "Application's display Name.",
  ),
  verbose_name: type('string').describe("Return object's verbose_name"),
  verbose_name_plural: type('string').describe("Return object's plural verbose_name"),
  meta_model_name: type('string').describe('Return internal model name'),
  'settings?': type({ '[string]': 'unknown' }),
  outpost_set: 'string[]',
  'access_group?': type('string.uuid | null').describe(
    'Only devices in this access group can be accessed through this provider. When left empty, every device the user has access to can be accessed.',
  ),
  'maximum_connections?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'Maximum concurrent connections to a single device. Can be set to -1 to disable the limit.',
  ),
  'auth_mode?': RACProviderAuthModeEnumSchema,
  'connection_expiry?': type('string').describe(
    'Determines how long a session lasts. Default of 0 means that the sessions lasts until the browser is closed. (Format: hours=-1;minutes=-2;seconds=-3)',
  ),
  'delete_token_on_disconnect?': type('boolean').describe(
    'When set to true, connection tokens will be deleted upon disconnect.',
  ),
})
  .describe('RACProvider Serializer')
  .configure({ ref: 'RACProvider' })

export type RACProvider = typeof RACProviderSchema.infer

export const ConnectionTokenSchema = type({
  'pk?': 'string.uuid',
  provider: 'number.integer',
  provider_obj: RACProviderSchema,
  device: 'string.uuid',
  device_name: 'string',
  user: PartialUserSchema,
})
  .describe('ConnectionToken Serializer')
  .configure({ ref: 'ConnectionToken' })

export type ConnectionToken = typeof ConnectionTokenSchema.infer

export const ConnectionTokenRequestSchema = type({
  'pk?': 'string.uuid',
  provider: 'number.integer',
  device: 'string.uuid',
})
  .describe('ConnectionToken Serializer')
  .configure({ ref: 'ConnectionTokenRequest' })

export type ConnectionTokenRequest = typeof ConnectionTokenRequestSchema.infer

export const ConnectorSchema = type({
  'connector_uuid?': 'string.uuid',
  name: 'string',
  'enabled?': 'boolean',
  component: type('string').describe('Get object component so that we know how to edit the object'),
  verbose_name: type('string').describe("Return object's verbose_name"),
  verbose_name_plural: type('string').describe("Return object's plural verbose_name"),
  meta_model_name: type('string').describe('Return internal model name'),
}).configure({ ref: 'Connector' })

export type Connector = typeof ConnectorSchema.infer

export const ConsentChallengeResponseRequestSchema = type({
  'component?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  token: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
})
  .describe('Consent challenge response, any valid response request is valid')
  .configure({ ref: 'ConsentChallengeResponseRequest' })

export type ConsentChallengeResponseRequest = typeof ConsentChallengeResponseRequestSchema.infer

export const ConsentModeEnumSchema = type("'always_require' | 'permanent' | 'expiring'").configure({
  ref: 'ConsentModeEnum',
})

export type ConsentModeEnum = typeof ConsentModeEnumSchema.infer

export const ConsentStageSchema = type({
  pk: 'string.uuid',
  name: 'string',
  component: type('string').describe('Get object type so that we know how to edit the object'),
  verbose_name: type('string').describe("Return object's verbose_name"),
  verbose_name_plural: type('string').describe("Return object's plural verbose_name"),
  meta_model_name: type('string').describe('Return internal model name'),
  flow_set: type(FlowSetSchema).array(),
  'mode?': ConsentModeEnumSchema,
  'consent_expire_in?': type('string').describe(
    'Offset after which consent expires. (Format: hours=1;minutes=2;seconds=3).',
  ),
})
  .describe('ConsentStage Serializer')
  .configure({ ref: 'ConsentStage' })

export type ConsentStage = typeof ConsentStageSchema.infer

export const ConsentStageRequestSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'mode?': ConsentModeEnumSchema,
  'consent_expire_in?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Offset after which consent expires. (Format: hours=1;minutes=2;seconds=3).'),
})
  .describe('ConsentStage Serializer')
  .configure({ ref: 'ConsentStageRequest' })

export type ConsentStageRequest = typeof ConsentStageRequestSchema.infer

export const ContentTypeSchema = type({
  id: 'number.integer',
  app_label: 'string',
  model: 'string',
  verbose_name_plural: 'string',
  fully_qualified_model: 'string',
}).configure({ ref: 'ContentType' })

export type ContentType = typeof ContentTypeSchema.infer

export const ContentTypeEnumSchema = type(
  "'authentik_core.application' | 'authentik_core.group' | 'authentik_rbac.role'",
).configure({ ref: 'ContentTypeEnum' })

export type ContentTypeEnum = typeof ContentTypeEnumSchema.infer

export const CountryCodeEnumSchema = type
  .enumerated(
    'AF',
    'AX',
    'AL',
    'DZ',
    'AS',
    'AD',
    'AO',
    'AI',
    'AQ',
    'AG',
    'AR',
    'AM',
    'AW',
    'AU',
    'AT',
    'AZ',
    'BS',
    'BH',
    'BD',
    'BB',
    'BY',
    'BE',
    'BZ',
    'BJ',
    'BM',
    'BT',
    'BO',
    'BQ',
    'BA',
    'BW',
    'BV',
    'BR',
    'IO',
    'BN',
    'BG',
    'BF',
    'BI',
    'CV',
    'KH',
    'CM',
    'CA',
    'KY',
    'CF',
    'TD',
    'CL',
    'CN',
    'CX',
    'CC',
    'CO',
    'KM',
    'CG',
    'CK',
    'CR',
    'CI',
    'HR',
    'CU',
    'CW',
    'CY',
    'CZ',
    'CD',
    'DK',
    'DJ',
    'DM',
    'DO',
    'EC',
    'EG',
    'SV',
    'GQ',
    'ER',
    'EE',
    'SZ',
    'ET',
    'FK',
    'FO',
    'FJ',
    'FI',
    'FR',
    'GF',
    'PF',
    'TF',
    'GA',
    'GM',
    'GE',
    'DE',
    'GH',
    'GI',
    'GR',
    'GL',
    'GD',
    'GP',
    'GU',
    'GT',
    'GG',
    'GN',
    'GW',
    'GY',
    'HT',
    'HM',
    'HN',
    'HK',
    'HU',
    'IS',
    'IN',
    'ID',
    'IR',
    'IQ',
    'IE',
    'IM',
    'IL',
    'IT',
    'JM',
    'JP',
    'JE',
    'JO',
    'KZ',
    'KE',
    'KI',
    'KW',
    'KG',
    'LA',
    'LV',
    'LB',
    'LS',
    'LR',
    'LY',
    'LI',
    'LT',
    'LU',
    'MO',
    'MG',
    'MW',
    'MY',
    'MV',
    'ML',
    'MT',
    'MH',
    'MQ',
    'MR',
    'MU',
    'YT',
    'MX',
    'FM',
    'MD',
    'MC',
    'MN',
    'ME',
    'MS',
    'MA',
    'MZ',
    'MM',
    'NA',
    'NR',
    'NP',
    'NL',
    'NC',
    'NZ',
    'NI',
    'NE',
    'NG',
    'NU',
    'NF',
    'KP',
    'MK',
    'MP',
    'NO',
    'OM',
    'PK',
    'PW',
    'PS',
    'PA',
    'PG',
    'PY',
    'PE',
    'PH',
    'PN',
    'PL',
    'PT',
    'PR',
    'QA',
    'RE',
    'RO',
    'RU',
    'RW',
    'BL',
    'SH',
    'KN',
    'LC',
    'MF',
    'PM',
    'VC',
    'WS',
    'SM',
    'ST',
    'SA',
    'SN',
    'RS',
    'SC',
    'SL',
    'SG',
    'SX',
    'SK',
    'SI',
    'SB',
    'SO',
    'ZA',
    'GS',
    'KR',
    'SS',
    'ES',
    'LK',
    'SD',
    'SR',
    'SJ',
    'SE',
    'CH',
    'SY',
    'TW',
    'TJ',
    'TZ',
    'TH',
    'TL',
    'TG',
    'TK',
    'TO',
    'TT',
    'TN',
    'TR',
    'TM',
    'TC',
    'TV',
    'UG',
    'UA',
    'AE',
    'GB',
    'UM',
    'US',
    'UY',
    'UZ',
    'VU',
    'VA',
    'VE',
    'VN',
    'VG',
    'VI',
    'WF',
    'EH',
    'YE',
    'ZM',
    'ZW',
  )
  .configure({ ref: 'CountryCodeEnum' })

export type CountryCodeEnum = typeof CountryCodeEnumSchema.infer

export const FooterLinkSchema = type({ href: 'string | null', name: 'string' })
  .describe('Links returned in Config API')
  .configure({ ref: 'FooterLink' })

export type FooterLink = typeof FooterLinkSchema.infer

export const UiThemeEnumSchema = type("'automatic' | 'light' | 'dark'").configure({
  ref: 'UiThemeEnum',
})

export type UiThemeEnum = typeof UiThemeEnumSchema.infer

export const CurrentBrandSchema = type({
  matched_domain: 'string',
  branding_title: 'string',
  branding_logo: 'string',
  branding_logo_themed_urls: type(ThemedUrlsSchema).or('null'),
  branding_favicon: 'string',
  branding_favicon_themed_urls: type(ThemedUrlsSchema).or('null'),
  branding_custom_css: 'string',
  branding_map_tiles: 'string',
  ui_footer_links: type(FooterLinkSchema).array(),
  ui_theme: UiThemeEnumSchema,
  'flow_authentication?': 'string',
  'flow_user_switch?': 'string',
  'flow_invalidation?': 'string',
  'flow_recovery?': 'string',
  'flow_unenrollment?': 'string',
  'flow_user_settings?': 'string',
  'flow_device_code?': 'string',
  'flow_lockdown?': 'string',
  'flow_request?': 'string',
  default_locale: 'string',
  flags: type({
    flows_continuous_login: type('boolean').describe(
      'Upon successful authentication, re-start authentication in other open tabs.',
    ),
  }),
})
  .describe('Partial brand information for styling')
  .configure({ ref: 'CurrentBrand' })

export type CurrentBrand = typeof CurrentBrandSchema.infer

export const CustomPermissionSchema = type({
  pk: 'number.integer',
  codename: type('string').narrow(
    (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
  ),
  name: type('string').narrow(
    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
  ),
  model: 'string',
  permission: 'string',
}).configure({ ref: 'CustomPermission' })

export type CustomPermission = typeof CustomPermissionSchema.infer

export const CustomPermissionRequestSchema = type({
  codename: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
  model: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
}).configure({ ref: 'CustomPermissionRequest' })

export type CustomPermissionRequest = typeof CustomPermissionRequestSchema.infer

export const DataExportSchema = type({
  id: 'string.uuid',
  requested_by: PartialUserSchema,
  requested_on: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  content_type: ContentTypeSchema,
  query_params: type({ '[string]': 'unknown' }),
  file_url: 'string',
  completed: 'boolean',
})
  .describe(
    'Mixin to validate that a valid enterprise license\nexists before allowing to save the object',
  )
  .configure({ ref: 'DataExport' })

export type DataExport = typeof DataExportSchema.infer

export const DeliveryMethodEnumSchema = type(
  "'https://schemas.openid.net/secevent/risc/delivery-method/push' | 'https://schemas.openid.net/secevent/risc/delivery-method/poll' | 'urn:ietf:rfc:8935' | 'urn:ietf:rfc:8936'",
).configure({ ref: 'DeliveryMethodEnum' })

export type DeliveryMethodEnum = typeof DeliveryMethodEnumSchema.infer

export const DenyStageSchema = type({
  pk: 'string.uuid',
  name: 'string',
  component: type('string').describe('Get object type so that we know how to edit the object'),
  verbose_name: type('string').describe("Return object's verbose_name"),
  verbose_name_plural: type('string').describe("Return object's plural verbose_name"),
  meta_model_name: type('string').describe('Return internal model name'),
  flow_set: type(FlowSetSchema).array(),
  'deny_message?': 'string',
})
  .describe('DenyStage Serializer')
  .configure({ ref: 'DenyStage' })

export type DenyStage = typeof DenyStageSchema.infer

export const DenyStageRequestSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'deny_message?': 'string',
})
  .describe('DenyStage Serializer')
  .configure({ ref: 'DenyStageRequest' })

export type DenyStageRequest = typeof DenyStageRequestSchema.infer

export const DetailedCountrySchema = type({
  code: CountryCodeEnumSchema,
  name: 'string',
}).configure({ ref: 'DetailedCountry' })

export type DetailedCountry = typeof DetailedCountrySchema.infer

export const DeviceSchema = type({
  verbose_name: type('string').describe("Return object's verbose_name"),
  verbose_name_plural: type('string').describe("Return object's plural verbose_name"),
  meta_model_name: type('string').describe('Return internal model name'),
  pk: 'string',
  name: 'string',
  type: type('string').describe('Get type of device'),
  confirmed: 'boolean',
  created: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  last_updated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  last_used: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  extra_description: type('string | null').describe('Get extra description'),
  external_id: type('string | null').describe('Get external Device ID'),
})
  .describe('Serializer for authenticator devices')
  .configure({ ref: 'Device' })

export type Device = typeof DeviceSchema.infer

export const DeviceAccessGroupSchema = type({
  pbm_uuid: 'string.uuid',
  name: 'string',
  'attributes?': type({ '[string]': 'unknown' }),
}).configure({ ref: 'DeviceAccessGroup' })

export type DeviceAccessGroup = typeof DeviceAccessGroupSchema.infer

export const DeviceAccessGroupRequestSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'attributes?': type({ '[string]': 'unknown' }),
}).configure({ ref: 'DeviceAccessGroupRequest' })

export type DeviceAccessGroupRequest = typeof DeviceAccessGroupRequestSchema.infer

export const DeviceFactsOSFamilySchema = type(
  "'linux' | 'unix' | 'bsd' | 'windows' | 'mac_os' | 'android' | 'i_os' | 'other'",
).configure({ ref: 'DeviceFactsOSFamily' })

export type DeviceFactsOSFamily = typeof DeviceFactsOSFamilySchema.infer

export const OperatingSystemSchema = type({
  family: DeviceFactsOSFamilySchema,
  'name?': type('string').describe("Operating System name, such as 'Server 2022' or 'Ubuntu'"),
  'version?': type('string').describe(
    'Operating System version, must always be the version number but may contain build name',
  ),
  'arch?': 'string',
})
  .describe(
    'For example:\n{"family":"linux","name":"Ubuntu","version":"24.04.3 LTS (Noble Numbat)","arch":"amd64"}\n{"family": "windows","name":"Server 2022 Datacenter","version":"10.0.20348.4405","arch":"amd64"}\n{"family": "windows","name":"Server 2022 Datacenter","version":"10.0.20348.4405","arch":"amd64"}\n{"family": "mac_os", "name": "", "version": "26.2", "arch": "arm64"}',
  )
  .configure({ ref: 'OperatingSystem' })

export type OperatingSystem = typeof OperatingSystemSchema.infer

export const DiskSchema = type({
  name: 'string',
  mountpoint: 'string',
  'label?': 'string',
  'capacity_total_bytes?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'capacity_used_bytes?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'encryption_enabled?': 'boolean',
}).configure({ ref: 'Disk' })

export type Disk = typeof DiskSchema.infer

export const NetworkInterfaceSchema = type({
  name: 'string',
  hardware_address: 'string',
  'ip_addresses?': 'string[]',
  'dns_servers?': 'string[]',
}).configure({ ref: 'NetworkInterface' })

export type NetworkInterface = typeof NetworkInterfaceSchema.infer

export const NetworkSchema = type({
  hostname: 'string',
  'firewall_enabled?': 'boolean',
  interfaces: type(NetworkInterfaceSchema).array(),
  'gateway?': 'string',
}).configure({ ref: 'Network' })

export type Network = typeof NetworkSchema.infer

export const HardwareSchema = type({
  'model?': 'string',
  'manufacturer?': 'string',
  serial: 'string',
  'cpu_name?': 'string',
  'cpu_count?': 'number.integer',
  'memory_bytes?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
}).configure({ ref: 'Hardware' })

export type Hardware = typeof HardwareSchema.infer

export const SoftwareSchema = type({
  name: 'string',
  'version?': 'string',
  source: 'string',
  'path?': 'string',
}).configure({ ref: 'Software' })

export type Software = typeof SoftwareSchema.infer

export const ProcessSchema = type({
  id: 'number.integer',
  name: 'string',
  'user?': 'string',
}).configure({ ref: 'Process' })

export type Process = typeof ProcessSchema.infer

export const DeviceUserSchema = type({
  id: 'string',
  'username?': 'string',
  'name?': 'string',
  'home?': 'string',
}).configure({ ref: 'DeviceUser' })

export type DeviceUser = typeof DeviceUserSchema.infer

export const DeviceGroupSchema = type({ id: 'string', 'name?': 'string' }).configure({
  ref: 'DeviceGroup',
})

export type DeviceGroup = typeof DeviceGroupSchema.infer

export const DeviceFactsSchema = type({
  'os?': type(OperatingSystemSchema).or('null'),
  'disks?': type(type(DiskSchema).array()).or('null'),
  'network?': type(NetworkSchema).or('null'),
  'hardware?': type(HardwareSchema).or('null'),
  'software?': type(type(SoftwareSchema).array()).or('null'),
  'processes?': type(type(ProcessSchema).array()).or('null'),
  'users?': type(type(DeviceUserSchema).array()).or('null'),
  'groups?': type(type(DeviceGroupSchema).array()).or('null'),
  'vendor?': type({ '[string]': 'unknown' }),
}).configure({ ref: 'DeviceFacts' })

export type DeviceFacts = typeof DeviceFactsSchema.infer

export const VendorEnumSchema = type(
  "'goauthentik.io/@merged' | 'goauthentik.io/platform' | 'fleetdm.com' | 'chrome.google.com' | 'intune.microsoft.com'",
).configure({ ref: 'VendorEnum' })

export type VendorEnum = typeof VendorEnumSchema.infer

export const DeviceFactSnapshotSchema = type({
  data: DeviceFactsSchema,
  connection: 'string.uuid',
  created: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  expires: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  vendor: VendorEnumSchema,
}).configure({ ref: 'DeviceFactSnapshot' })

export type DeviceFactSnapshot = typeof DeviceFactSnapshotSchema.infer

export const DeviceConnectionSchema = type({
  device: 'string.uuid',
  connector: 'string.uuid',
  connector_obj: ConnectorSchema,
  latest_snapshot: type(DeviceFactSnapshotSchema).or('null'),
}).configure({ ref: 'DeviceConnection' })

export type DeviceConnection = typeof DeviceConnectionSchema.infer

export const OperatingSystemRequestSchema = type({
  family: DeviceFactsOSFamilySchema,
  'name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe("Operating System name, such as 'Server 2022' or 'Ubuntu'"),
  'version?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      'Operating System version, must always be the version number but may contain build name',
    ),
  'arch?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
})
  .describe(
    'For example:\n{"family":"linux","name":"Ubuntu","version":"24.04.3 LTS (Noble Numbat)","arch":"amd64"}\n{"family": "windows","name":"Server 2022 Datacenter","version":"10.0.20348.4405","arch":"amd64"}\n{"family": "windows","name":"Server 2022 Datacenter","version":"10.0.20348.4405","arch":"amd64"}\n{"family": "mac_os", "name": "", "version": "26.2", "arch": "arm64"}',
  )
  .configure({ ref: 'OperatingSystemRequest' })

export type OperatingSystemRequest = typeof OperatingSystemRequestSchema.infer

export const DiskRequestSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  mountpoint: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'label?': 'string',
  'capacity_total_bytes?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'capacity_used_bytes?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'encryption_enabled?': 'boolean',
}).configure({ ref: 'DiskRequest' })

export type DiskRequest = typeof DiskRequestSchema.infer

export const NetworkInterfaceRequestSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  hardware_address: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'ip_addresses?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  ).array(),
  'dns_servers?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  ).array(),
}).configure({ ref: 'NetworkInterfaceRequest' })

export type NetworkInterfaceRequest = typeof NetworkInterfaceRequestSchema.infer

export const NetworkRequestSchema = type({
  hostname: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'firewall_enabled?': 'boolean',
  interfaces: type(NetworkInterfaceRequestSchema).array(),
  'gateway?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
}).configure({ ref: 'NetworkRequest' })

export type NetworkRequest = typeof NetworkRequestSchema.infer

export const HardwareRequestSchema = type({
  'model?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'manufacturer?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  serial: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'cpu_name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'cpu_count?': 'number.integer',
  'memory_bytes?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
}).configure({ ref: 'HardwareRequest' })

export type HardwareRequest = typeof HardwareRequestSchema.infer

export const SoftwareRequestSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'version?': 'string',
  source: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'path?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
}).configure({ ref: 'SoftwareRequest' })

export type SoftwareRequest = typeof SoftwareRequestSchema.infer

export const ProcessRequestSchema = type({
  id: 'number.integer',
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'user?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
}).configure({ ref: 'ProcessRequest' })

export type ProcessRequest = typeof ProcessRequestSchema.infer

export const DeviceUserRequestSchema = type({
  id: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'username?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'home?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
}).configure({ ref: 'DeviceUserRequest' })

export type DeviceUserRequest = typeof DeviceUserRequestSchema.infer

export const DeviceGroupRequestSchema = type({
  id: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
}).configure({ ref: 'DeviceGroupRequest' })

export type DeviceGroupRequest = typeof DeviceGroupRequestSchema.infer

export const DeviceFactsRequestSchema = type({
  'os?': type(OperatingSystemRequestSchema).or('null'),
  'disks?': type(type(DiskRequestSchema).array()).or('null'),
  'network?': type(NetworkRequestSchema).or('null'),
  'hardware?': type(HardwareRequestSchema).or('null'),
  'software?': type(type(SoftwareRequestSchema).array()).or('null'),
  'processes?': type(type(ProcessRequestSchema).array()).or('null'),
  'users?': type(type(DeviceUserRequestSchema).array()).or('null'),
  'groups?': type(type(DeviceGroupRequestSchema).array()).or('null'),
  'vendor?': type({ '[string]': 'unknown' }),
}).configure({ ref: 'DeviceFactsRequest' })

export type DeviceFactsRequest = typeof DeviceFactsRequestSchema.infer

export const DeviceSummarySchema = type({
  total_count: 'number.integer',
  unreachable_count: 'number.integer',
  outdated_agent_count: 'number.integer',
})
  .describe('Summary of registered devices')
  .configure({ ref: 'DeviceSummary' })

export type DeviceSummary = typeof DeviceSummarySchema.infer

export const PolicySchema = type({
  pk: 'string.uuid',
  name: 'string',
  'execution_logging?': type('boolean').describe(
    'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
  ),
  component: type('string').describe('Get object component so that we know how to edit the object'),
  verbose_name: type('string').describe("Return object's verbose_name"),
  verbose_name_plural: type('string').describe("Return object's plural verbose_name"),
  meta_model_name: type('string').describe('Return internal model name'),
  bound_to: type('number.integer').describe('Return objects policy is bound to'),
  last_updated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  created: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})
  .describe('Policy Serializer')
  .configure({ ref: 'Policy' })

export type Policy = typeof PolicySchema.infer

export const PartialGroupSchema = type({
  pk: 'string.uuid',
  num_pk: type('number.integer').describe('Get a numerical, int32 ID for the group'),
  name: 'string',
  'is_superuser?': type('boolean').describe('Users added to this group will be superusers.'),
  'attributes?': type({ '[string]': 'unknown' }),
})
  .describe('Partial Group Serializer, does not include child relations.')
  .configure({ ref: 'PartialGroup' })

export type PartialGroup = typeof PartialGroupSchema.infer

export const DeviceUserBindingSchema = type({
  pk: 'string.uuid',
  'policy?': 'string.uuid | null',
  'group?': 'string.uuid | null',
  'user?': 'number.integer | null',
  policy_obj: type(PolicySchema).or('null'),
  group_obj: type(PartialGroupSchema).or('null'),
  user_obj: type(PartialUserSchema).or('null'),
  target: 'string.uuid',
  'negate?': type('boolean').describe(
    'Negates the outcome of the policy. Messages are unaffected.',
  ),
  'enabled?': 'boolean',
  'dry_run?': type('boolean').describe('Execute the policy but ignore its result.'),
  order: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'timeout?': type('number.integer >= 0 & number.integer <= 2147483647').describe(
    'Timeout after which Policy execution is terminated.',
  ),
  'failure_result?': type('boolean').describe('Result if the Policy execution fails.'),
  expires: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  expiring: 'boolean',
  'is_primary?': 'boolean',
  connector: 'string.uuid | null',
  connector_obj: ConnectorSchema,
})
  .describe('PolicyBinding Serializer')
  .configure({ ref: 'DeviceUserBinding' })

export type DeviceUserBinding = typeof DeviceUserBindingSchema.infer

export const DeviceUserBindingRequestSchema = type({
  'policy?': 'string.uuid | null',
  'group?': 'string.uuid | null',
  'user?': 'number.integer | null',
  target: 'string.uuid',
  'negate?': type('boolean').describe(
    'Negates the outcome of the policy. Messages are unaffected.',
  ),
  'enabled?': 'boolean',
  'dry_run?': type('boolean').describe('Execute the policy but ignore its result.'),
  order: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'timeout?': type('number.integer >= 0 & number.integer <= 2147483647').describe(
    'Timeout after which Policy execution is terminated.',
  ),
  'failure_result?': type('boolean').describe('Result if the Policy execution fails.'),
  'is_primary?': 'boolean',
})
  .describe('PolicyBinding Serializer')
  .configure({ ref: 'DeviceUserBindingRequest' })

export type DeviceUserBindingRequest = typeof DeviceUserBindingRequestSchema.infer

export const DiagramEdgeTypeEnumSchema = type(
  "'proceed' | 'binding' | 'policy-passed' | 'policy-denied' | 'requirement-fulfilled' | 'requirement-unfulfilled'",
).configure({ ref: 'DiagramEdgeTypeEnum' })

export type DiagramEdgeTypeEnum = typeof DiagramEdgeTypeEnumSchema.infer

export const DiagramEdgeSchema = type({
  origin: 'string',
  target: 'string',
  type: DiagramEdgeTypeEnumSchema,
})
  .describe("Base serializer class which doesn't implement create/update methods")
  .configure({ ref: 'DiagramEdge' })

export type DiagramEdge = typeof DiagramEdgeSchema.infer

export const DiagramNodeTypeEnumSchema = type(
  "'flow-start' | 'pre-flow-policies' | 'authentication-requirement' | 'stage' | 'policy' | 'flow-end'",
).configure({ ref: 'DiagramNodeTypeEnum' })

export type DiagramNodeTypeEnum = typeof DiagramNodeTypeEnumSchema.infer

export const DiagramNodeSchema = type({
  identifier: 'string',
  type: DiagramNodeTypeEnumSchema,
  name: 'string',
  verbose_name: 'string',
  model: 'string',
  pk: 'string',
  component: 'string',
  binding_model: 'string',
  binding_pk: 'string',
  binding_order: 'number.integer | null',
})
  .describe("Base serializer class which doesn't implement create/update methods")
  .configure({ ref: 'DiagramNode' })

export type DiagramNode = typeof DiagramNodeSchema.infer

export const DigestAlgorithmEnumSchema = type(
  "'http://www.w3.org/2000/09/xmldsig#sha1' | 'http://www.w3.org/2001/04/xmlenc#sha256' | 'http://www.w3.org/2001/04/xmldsig-more#sha384' | 'http://www.w3.org/2001/04/xmlenc#sha512'",
).configure({ ref: 'DigestAlgorithmEnum' })

export type DigestAlgorithmEnum = typeof DigestAlgorithmEnumSchema.infer

export const DockerServiceConnectionSchema = type({
  pk: 'string.uuid',
  name: 'string',
  'local?': type('boolean').describe(
    'If enabled, use the local connection. Required Docker socket/Kubernetes Integration',
  ),
  component: 'string',
  verbose_name: type('string').describe("Return object's verbose_name"),
  verbose_name_plural: type('string').describe("Return object's plural verbose_name"),
  meta_model_name: type('string').describe('Return internal model name'),
  url: type('string').describe(
    "Can be in the format of 'unix://<path>' when connecting to a local docker daemon, or 'https://<hostname>:2376' when connecting to a remote system.",
  ),
  'tls_verification?': type('string.uuid | null').describe(
    "CA which the endpoint's Certificate is verified against. Can be left empty for no validation.",
  ),
  'tls_authentication?': type('string.uuid | null').describe(
    'Certificate/Key used for authentication. Can be left empty for no authentication.',
  ),
})
  .describe('DockerServiceConnection Serializer')
  .configure({ ref: 'DockerServiceConnection' })

export type DockerServiceConnection = typeof DockerServiceConnectionSchema.infer

export const DockerServiceConnectionRequestSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'local?': type('boolean').describe(
    'If enabled, use the local connection. Required Docker socket/Kubernetes Integration',
  ),
  url: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      "Can be in the format of 'unix://<path>' when connecting to a local docker daemon, or 'https://<hostname>:2376' when connecting to a remote system.",
    ),
  'tls_verification?': type('string.uuid | null').describe(
    "CA which the endpoint's Certificate is verified against. Can be left empty for no validation.",
  ),
  'tls_authentication?': type('string.uuid | null').describe(
    'Certificate/Key used for authentication. Can be left empty for no authentication.',
  ),
})
  .describe('DockerServiceConnection Serializer')
  .configure({ ref: 'DockerServiceConnectionRequest' })

export type DockerServiceConnectionRequest = typeof DockerServiceConnectionRequestSchema.infer

export const DummyChallengeResponseRequestSchema = type({
  'component?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
})
  .describe('Dummy challenge response')
  .configure({ ref: 'DummyChallengeResponseRequest' })

export type DummyChallengeResponseRequest = typeof DummyChallengeResponseRequestSchema.infer

export const DummyPolicySchema = type({
  pk: 'string.uuid',
  name: 'string',
  'execution_logging?': type('boolean').describe(
    'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
  ),
  component: type('string').describe('Get object component so that we know how to edit the object'),
  verbose_name: type('string').describe("Return object's verbose_name"),
  verbose_name_plural: type('string').describe("Return object's plural verbose_name"),
  meta_model_name: type('string').describe('Return internal model name'),
  bound_to: type('number.integer').describe('Return objects policy is bound to'),
  last_updated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  created: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'result?': 'boolean',
  'wait_min?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'wait_max?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
})
  .describe('Dummy Policy Serializer')
  .configure({ ref: 'DummyPolicy' })

export type DummyPolicy = typeof DummyPolicySchema.infer

export const DummyPolicyRequestSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'execution_logging?': type('boolean').describe(
    'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
  ),
  'result?': 'boolean',
  'wait_min?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'wait_max?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
})
  .describe('Dummy Policy Serializer')
  .configure({ ref: 'DummyPolicyRequest' })

export type DummyPolicyRequest = typeof DummyPolicyRequestSchema.infer

export const DummyStageSchema = type({
  pk: 'string.uuid',
  name: 'string',
  component: type('string').describe('Get object type so that we know how to edit the object'),
  verbose_name: type('string').describe("Return object's verbose_name"),
  verbose_name_plural: type('string').describe("Return object's plural verbose_name"),
  meta_model_name: type('string').describe('Return internal model name'),
  flow_set: type(FlowSetSchema).array(),
  'throw_error?': 'boolean',
})
  .describe('DummyStage Serializer')
  .configure({ ref: 'DummyStage' })

export type DummyStage = typeof DummyStageSchema.infer

export const DummyStageRequestSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'throw_error?': 'boolean',
})
  .describe('DummyStage Serializer')
  .configure({ ref: 'DummyStageRequest' })

export type DummyStageRequest = typeof DummyStageRequestSchema.infer

export const DuoDeviceSchema = type({
  pk: 'number.integer',
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('The human-readable name of this device.'),
  user: PartialUserSchema,
})
  .describe('Serializer for Duo authenticator devices')
  .configure({ ref: 'DuoDevice' })

export type DuoDevice = typeof DuoDeviceSchema.infer

export const DuoResponseEnumSchema = type("'success' | 'waiting' | 'invalid'").configure({
  ref: 'DuoResponseEnum',
})

export type DuoResponseEnum = typeof DuoResponseEnumSchema.infer

export const DuoDeviceEnrollmentStatusSchema = type({
  duo_response: DuoResponseEnumSchema,
}).configure({ ref: 'DuoDeviceEnrollmentStatus' })

export type DuoDeviceEnrollmentStatus = typeof DuoDeviceEnrollmentStatusSchema.infer

export const DuoDeviceRequestSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('The human-readable name of this device.'),
})
  .describe('Serializer for Duo authenticator devices')
  .configure({ ref: 'DuoDeviceRequest' })

export type DuoDeviceRequest = typeof DuoDeviceRequestSchema.infer

export const EmailChallengeResponseRequestSchema = type({
  'component?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
})
  .describe(
    'Email challenge resposen. No fields. This challenge is\nalways declared invalid to give the user a chance to retry',
  )
  .configure({ ref: 'EmailChallengeResponseRequest' })

export type EmailChallengeResponseRequest = typeof EmailChallengeResponseRequestSchema.infer

export const EmailDeviceSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('The human-readable name of this device.'),
  pk: 'number.integer',
  email: 'string.email',
  user: PartialUserSchema,
})
  .describe('Serializer for email authenticator devices')
  .configure({ ref: 'EmailDevice' })

export type EmailDevice = typeof EmailDeviceSchema.infer

export const EmailDeviceRequestSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('The human-readable name of this device.'),
})
  .describe('Serializer for email authenticator devices')
  .configure({ ref: 'EmailDeviceRequest' })

export type EmailDeviceRequest = typeof EmailDeviceRequestSchema.infer

export const EmailStageSchema = type({
  pk: 'string.uuid',
  name: 'string',
  component: type('string').describe('Get object type so that we know how to edit the object'),
  verbose_name: type('string').describe("Return object's verbose_name"),
  verbose_name_plural: type('string').describe("Return object's plural verbose_name"),
  meta_model_name: type('string').describe('Return internal model name'),
  flow_set: type(FlowSetSchema).array(),
  'use_global_settings?': type('boolean').describe(
    'When enabled, global Email connection settings will be used and connection settings below will be ignored.',
  ),
  'host?': 'string',
  'port?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'username?': 'string',
  'use_tls?': 'boolean',
  'use_ssl?': 'boolean',
  'timeout?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'from_address?': type('string.email').narrow(
    (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
  ),
  'token_expiry?': type('string').describe(
    'Time the token sent is valid (Format: hours=3,minutes=17,seconds=300).',
  ),
  'subject?': 'string',
  'template?': 'string',
  'activate_user_on_success?': type('boolean').describe('Activate users upon completion of stage.'),
  'recovery_max_attempts?': 'number.integer >= 0 & number.integer <= 2147483647',
  'recovery_cache_timeout?': type('string').describe(
    'The time window used to count recent account recovery attempts. If the number of attempts exceed recovery_max_attempts within this period, further attempts will be rate-limited. (Format: hours=1;minutes=2;seconds=3).',
  ),
})
  .describe('EmailStage Serializer')
  .configure({ ref: 'EmailStage' })

export type EmailStage = typeof EmailStageSchema.infer

export const EmailStageRequestSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'use_global_settings?': type('boolean').describe(
    'When enabled, global Email connection settings will be used and connection settings below will be ignored.',
  ),
  'host?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'port?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'username?': 'string',
  'password?': 'string',
  'use_tls?': 'boolean',
  'use_ssl?': 'boolean',
  'timeout?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'from_address?': type('string.email')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters')),
  'token_expiry?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Time the token sent is valid (Format: hours=3,minutes=17,seconds=300).'),
  'subject?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'template?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'activate_user_on_success?': type('boolean').describe('Activate users upon completion of stage.'),
  'recovery_max_attempts?': 'number.integer >= 0 & number.integer <= 2147483647',
  'recovery_cache_timeout?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      'The time window used to count recent account recovery attempts. If the number of attempts exceed recovery_max_attempts within this period, further attempts will be rate-limited. (Format: hours=1;minutes=2;seconds=3).',
    ),
})
  .describe('EmailStage Serializer')
  .configure({ ref: 'EmailStageRequest' })

export type EmailStageRequest = typeof EmailStageRequestSchema.infer

export const EncryptionAlgorithmEnumSchema = type(
  "'http://www.w3.org/2001/04/xmlenc#aes128-cbc' | 'http://www.w3.org/2001/04/xmlenc#aes256-cbc' | 'http://www.w3.org/2009/xmlenc11#aes128-gcm' | 'http://www.w3.org/2009/xmlenc11#aes256-gcm'",
).configure({ ref: 'EncryptionAlgorithmEnum' })

export type EncryptionAlgorithmEnum = typeof EncryptionAlgorithmEnumSchema.infer

export const EndpointSchema = type({ id: 'string', functions: 'string[]' })
  .describe("Base serializer class which doesn't implement create/update methods")
  .configure({ ref: 'Endpoint' })

export type Endpoint = typeof EndpointSchema.infer

export const EndpointAgentChallengeResponseRequestSchema = type({
  'component?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'response?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  ).or('null'),
})
  .describe('Response to signed challenge')
  .configure({ ref: 'EndpointAgentChallengeResponseRequest' })

export type EndpointAgentChallengeResponseRequest =
  typeof EndpointAgentChallengeResponseRequestSchema.infer

export const ProtocolEnumSchema = type("'rdp' | 'vnc' | 'ssh'").configure({ ref: 'ProtocolEnum' })

export type ProtocolEnum = typeof ProtocolEnumSchema.infer

export const RACConnectionOverrideSchema = type({
  host: type('string').describe('Hostname/IP to connect to. Optionally specify the port.'),
  protocol: ProtocolEnumSchema,
})
  .describe('RACConnectionOverride Serializer')
  .configure({ ref: 'RACConnectionOverride' })

export type RACConnectionOverride = typeof RACConnectionOverrideSchema.infer

export const EndpointDeviceSchema = type({
  'device_uuid?': 'string.uuid',
  pbm_uuid: 'string.uuid',
  name: 'string',
  'access_group?': 'string.uuid | null',
  'access_group_obj?': DeviceAccessGroupSchema,
  'expiring?': 'boolean',
  'expires?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  facts: type(DeviceFactSnapshotSchema).or('null'),
  'attributes?': type({ '[string]': 'unknown' }),
  primary_binding_obj: type(DeviceUserBindingSchema).or('null'),
  rac: type(RACConnectionOverrideSchema).or('null'),
}).configure({ ref: 'EndpointDevice' })

export type EndpointDevice = typeof EndpointDeviceSchema.infer

export const EndpointDeviceDetailsSchema = type({
  'device_uuid?': 'string.uuid',
  pbm_uuid: 'string.uuid',
  name: 'string',
  'access_group?': 'string.uuid | null',
  'access_group_obj?': DeviceAccessGroupSchema,
  'expiring?': 'boolean',
  'expires?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  facts: type(DeviceFactSnapshotSchema).or('null'),
  'attributes?': type({ '[string]': 'unknown' }),
  primary_binding_obj: type(DeviceUserBindingSchema).or('null'),
  rac: type(RACConnectionOverrideSchema).or('null'),
  connections_obj: type(DeviceConnectionSchema).array(),
  policies: 'string.uuid[]',
  connections: 'string.uuid[]',
}).configure({ ref: 'EndpointDeviceDetails' })

export type EndpointDeviceDetails = typeof EndpointDeviceDetailsSchema.infer

export const RACConnectionOverrideRequestSchema = type({
  host: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Hostname/IP to connect to. Optionally specify the port.'),
  protocol: ProtocolEnumSchema,
})
  .describe('RACConnectionOverride Serializer')
  .configure({ ref: 'RACConnectionOverrideRequest' })

export type RACConnectionOverrideRequest = typeof RACConnectionOverrideRequestSchema.infer

export const EndpointDeviceRequestSchema = type({
  'device_uuid?': 'string.uuid',
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'access_group?': 'string.uuid | null',
  'access_group_obj?': DeviceAccessGroupRequestSchema,
  'expiring?': 'boolean',
  'expires?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'attributes?': type({ '[string]': 'unknown' }),
  rac: type(RACConnectionOverrideRequestSchema).or('null'),
}).configure({ ref: 'EndpointDeviceRequest' })

export type EndpointDeviceRequest = typeof EndpointDeviceRequestSchema.infer

export const StageModeEnumSchema = type("'optional' | 'required'").configure({
  ref: 'StageModeEnum',
})

export type StageModeEnum = typeof StageModeEnumSchema.infer

export const EndpointStageSchema = type({
  pk: 'string.uuid',
  name: 'string',
  component: type('string').describe('Get object type so that we know how to edit the object'),
  verbose_name: type('string').describe("Return object's verbose_name"),
  verbose_name_plural: type('string').describe("Return object's plural verbose_name"),
  meta_model_name: type('string').describe('Return internal model name'),
  flow_set: type(FlowSetSchema).array(),
  connector: 'string.uuid',
  connector_obj: ConnectorSchema,
  'mode?': StageModeEnumSchema,
})
  .describe('EndpointStage Serializer')
  .configure({ ref: 'EndpointStage' })

export type EndpointStage = typeof EndpointStageSchema.infer

export const EndpointStageRequestSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  connector: 'string.uuid',
  'mode?': StageModeEnumSchema,
})
  .describe('EndpointStage Serializer')
  .configure({ ref: 'EndpointStageRequest' })

export type EndpointStageRequest = typeof EndpointStageRequestSchema.infer

export const EnrollRequestSchema = type({
  device_serial: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  device_name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
})
  .describe("Base serializer class which doesn't implement create/update methods")
  .configure({ ref: 'EnrollRequest' })

export type EnrollRequest = typeof EnrollRequestSchema.infer

export const EnrollmentTokenSchema = type({
  token_uuid: 'string.uuid',
  'device_group?': 'string.uuid | null',
  device_group_obj: type(DeviceAccessGroupSchema).or('null'),
  connector: 'string.uuid',
  name: 'string',
  'expiring?': 'boolean',
  'expires?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
}).configure({ ref: 'EnrollmentToken' })

export type EnrollmentToken = typeof EnrollmentTokenSchema.infer

export const EnrollmentTokenRequestSchema = type({
  'device_group?': 'string.uuid | null',
  connector: 'string.uuid',
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'expiring?': 'boolean',
  'expires?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
}).configure({ ref: 'EnrollmentTokenRequest' })

export type EnrollmentTokenRequest = typeof EnrollmentTokenRequestSchema.infer

export const EventActionsSchema = type
  .enumerated(
    'login',
    'login_failed',
    'logout',
    'user_write',
    'user_offboarded',
    'user_expiration_warning',
    'suspicious_request',
    'password_set',
    'authenticator_locked',
    'authenticator_unlocked',
    'required_action_completed',
    'secret_view',
    'secret_rotate',
    'invitation_used',
    'authorize_application',
    'source_linked',
    'impersonation_started',
    'impersonation_ended',
    'flow_execution',
    'policy_execution',
    'policy_exception',
    'property_mapping_exception',
    'system_task_execution',
    'system_task_exception',
    'system_exception',
    'configuration_error',
    'configuration_warning',
    'model_created',
    'model_updated',
    'model_deleted',
    'email_sent',
    'update_available',
    'export_ready',
    'review_initiated',
    'review_overdue',
    'review_attested',
    'review_completed',
    'access_request_created',
    'access_request_approved',
    'access_request_denied',
    'access_request_revoked',
    'custom_',
  )
  .configure({ ref: 'EventActions' })

export type EventActions = typeof EventActionsSchema.infer

export const EventSchema = type({
  pk: 'string.uuid',
  'user?': type({ '[string]': 'unknown' }),
  action: EventActionsSchema,
  app: 'string',
  'context?': type({ '[string]': 'unknown' }),
  'client_ip?': 'string | null',
  created: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'expires?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'brand?': type({ '[string]': 'unknown' }),
})
  .describe('Event Serializer')
  .configure({ ref: 'Event' })

export type Event = typeof EventSchema.infer

export const ModelEnumSchema = type
  .enumerated(
    'authentik_core.group',
    'authentik_core.user',
    'authentik_core.application',
    'authentik_core.applicationentitlement',
    'authentik_core.token',
    'authentik_core.objectattribute',
    'authentik_core.actor',
    'authentik_crypto.certificatekeypair',
    'authentik_endpoints.deviceuserbinding',
    'authentik_endpoints.deviceaccessgroup',
    'authentik_endpoints.endpointstage',
    'authentik_endpoints_connectors_agent.agentconnector',
    'authentik_endpoints_connectors_agent.agentdeviceuserbinding',
    'authentik_endpoints_connectors_agent.enrollmenttoken',
    'authentik_enterprise.license',
    'authentik_events.event',
    'authentik_events.notificationtransport',
    'authentik_events.notification',
    'authentik_events.notificationrule',
    'authentik_events.notificationwebhookmapping',
    'authentik_flows.flow',
    'authentik_flows.flowstagebinding',
    'authentik_outposts.dockerserviceconnection',
    'authentik_outposts.kubernetesserviceconnection',
    'authentik_outposts.outpost',
    'authentik_policies_dummy.dummypolicy',
    'authentik_policies_event_matcher.eventmatcherpolicy',
    'authentik_policies_expiry.passwordexpirypolicy',
    'authentik_policies_expression.expressionpolicy',
    'authentik_policies_geoip.geoippolicy',
    'authentik_policies_password.passwordpolicy',
    'authentik_policies_reputation.reputationpolicy',
    'authentik_policies.policybinding',
    'authentik_providers_ldap.ldapprovider',
    'authentik_providers_oauth2.scopemapping',
    'authentik_providers_oauth2.oauth2provider',
    'authentik_providers_oauth2.oauth2dynamicclientregistration',
    'authentik_providers_proxy.proxyprovider',
    'authentik_providers_rac.racprovider',
    'authentik_providers_rac.racpropertymapping',
    'authentik_providers_radius.radiusprovider',
    'authentik_providers_radius.radiusproviderpropertymapping',
    'authentik_providers_saml.samlprovider',
    'authentik_providers_saml.samlpropertymapping',
    'authentik_providers_scim.scimprovider',
    'authentik_providers_scim.scimmapping',
    'authentik_rbac.role',
    'authentik_rbac.initialpermissions',
    'authentik_rbac.custompermission',
    'authentik_rbac.permissioncheck',
    'authentik_sources_kerberos.kerberossource',
    'authentik_sources_kerberos.kerberossourcepropertymapping',
    'authentik_sources_kerberos.userkerberossourceconnection',
    'authentik_sources_kerberos.groupkerberossourceconnection',
    'authentik_sources_ldap.ldapsource',
    'authentik_sources_ldap.ldapsourcepropertymapping',
    'authentik_sources_ldap.userldapsourceconnection',
    'authentik_sources_ldap.groupldapsourceconnection',
    'authentik_sources_oauth.oauthsource',
    'authentik_sources_oauth.oauthsourcepropertymapping',
    'authentik_sources_oauth.useroauthsourceconnection',
    'authentik_sources_oauth.groupoauthsourceconnection',
    'authentik_sources_plex.plexsource',
    'authentik_sources_plex.plexsourcepropertymapping',
    'authentik_sources_plex.userplexsourceconnection',
    'authentik_sources_plex.groupplexsourceconnection',
    'authentik_sources_saml.samlsource',
    'authentik_sources_saml.samlsourcepropertymapping',
    'authentik_sources_saml.usersamlsourceconnection',
    'authentik_sources_saml.groupsamlsourceconnection',
    'authentik_sources_scim.scimsource',
    'authentik_sources_scim.scimsourcepropertymapping',
    'authentik_sources_telegram.telegramsource',
    'authentik_sources_telegram.telegramsourcepropertymapping',
    'authentik_sources_telegram.usertelegramsourceconnection',
    'authentik_sources_telegram.grouptelegramsourceconnection',
    'authentik_stages_authenticator_duo.authenticatorduostage',
    'authentik_stages_authenticator_duo.duodevice',
    'authentik_stages_authenticator_email.authenticatoremailstage',
    'authentik_stages_authenticator_email.emaildevice',
    'authentik_stages_authenticator_sms.authenticatorsmsstage',
    'authentik_stages_authenticator_sms.smsdevice',
    'authentik_stages_authenticator_static.authenticatorstaticstage',
    'authentik_stages_authenticator_static.staticdevice',
    'authentik_stages_authenticator_totp.authenticatortotpstage',
    'authentik_stages_authenticator_totp.totpdevice',
    'authentik_stages_authenticator_validate.authenticatorvalidatestage',
    'authentik_stages_authenticator_webauthn.authenticatorwebauthnstage',
    'authentik_stages_authenticator_webauthn.webauthndevice',
    'authentik_stages_captcha.captchastage',
    'authentik_stages_consent.consentstage',
    'authentik_stages_deny.denystage',
    'authentik_stages_dummy.dummystage',
    'authentik_stages_email.emailstage',
    'authentik_stages_identification.identificationstage',
    'authentik_stages_invitation.invitationstage',
    'authentik_stages_invitation.invitation',
    'authentik_stages_password.passwordstage',
    'authentik_stages_prompt.prompt',
    'authentik_stages_prompt.promptstage',
    'authentik_stages_redirect.redirectstage',
    'authentik_stages_user_delete.userdeletestage',
    'authentik_stages_user_login.userloginstage',
    'authentik_stages_user_logout.userlogoutstage',
    'authentik_stages_user_write.userwritestage',
    'authentik_tasks_schedules.schedule',
    'authentik_brands.brand',
    'authentik_blueprints.blueprintinstance',
    'authentik_agents.agent',
    'authentik_endpoints_connectors_fleet.fleetconnector',
    'authentik_endpoints_connectors_google_chrome.googlechromeconnector',
    'authentik_endpoints_connectors_microsoft_intune.microsoftintuneconnector',
    'authentik_lifecycle.lifecyclerule',
    'authentik_lifecycle.lifecycleiteration',
    'authentik_lifecycle.review',
    'authentik_lifecycle.useroffboarding',
    'authentik_lifecycle.userexpirationrule',
    'authentik_policies_unique_password.uniquepasswordpolicy',
    'authentik_providers_google_workspace.googleworkspaceprovider',
    'authentik_providers_google_workspace.googleworkspaceprovidermapping',
    'authentik_providers_microsoft_entra.microsoftentraprovider',
    'authentik_providers_microsoft_entra.microsoftentraprovidermapping',
    'authentik_providers_ssf.ssfprovider',
    'authentik_providers_ws_federation.wsfederationprovider',
    'authentik_reports.dataexport',
    'authentik_requests.requestrulechildbinding',
    'authentik_requests.requestrulebinding',
    'authentik_requests.requestrule',
    'authentik_requests.grantrequest',
    'authentik_stages_account_lockdown.accountlockdownstage',
    'authentik_stages_authenticator_endpoint_gdtc.authenticatorendpointgdtcstage',
    'authentik_stages_mtls.mutualtlsstage',
    'authentik_stages_source.sourcestage',
  )
  .configure({ ref: 'ModelEnum' })

export type ModelEnum = typeof ModelEnumSchema.infer

export const EventMatcherPolicySchema = type({
  pk: 'string.uuid',
  name: 'string',
  'execution_logging?': type('boolean').describe(
    'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
  ),
  component: type('string').describe('Get object component so that we know how to edit the object'),
  verbose_name: type('string').describe("Return object's verbose_name"),
  verbose_name_plural: type('string').describe("Return object's plural verbose_name"),
  meta_model_name: type('string').describe('Return internal model name'),
  bound_to: type('number.integer').describe('Return objects policy is bound to'),
  last_updated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  created: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'action?': type(EventActionsSchema)
    .or('null')
    .describe(
      'Match created events with this action type. When left empty, all action types will be matched.',
    ),
  'client_ip?': type('string | null').describe(
    "Matches Event's Client IP (strict matching, for network matching use an Expression Policy)",
  ),
  'app?': type(AppEnumSchema)
    .or('null')
    .describe(
      'Match events created by selected application. When left empty, all applications are matched.',
    ),
  'model?': type(ModelEnumSchema)
    .or('null')
    .describe(
      "Match events created by selected model. When left empty, all models are matched. When an app is selected, all the application's models are matched.",
    ),
  'query?': 'string | null',
})
  .describe('Event Matcher Policy Serializer')
  .configure({ ref: 'EventMatcherPolicy' })

export type EventMatcherPolicy = typeof EventMatcherPolicySchema.infer

export const EventMatcherPolicyRequestSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'execution_logging?': type('boolean').describe(
    'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
  ),
  'action?': type(EventActionsSchema)
    .or('null')
    .describe(
      'Match created events with this action type. When left empty, all action types will be matched.',
    ),
  'client_ip?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  )
    .or('null')
    .describe(
      "Matches Event's Client IP (strict matching, for network matching use an Expression Policy)",
    ),
  'app?': type(AppEnumSchema)
    .or('null')
    .describe(
      'Match events created by selected application. When left empty, all applications are matched.',
    ),
  'model?': type(ModelEnumSchema)
    .or('null')
    .describe(
      "Match events created by selected model. When left empty, all models are matched. When an app is selected, all the application's models are matched.",
    ),
  'query?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  ).or('null'),
})
  .describe('Event Matcher Policy Serializer')
  .configure({ ref: 'EventMatcherPolicyRequest' })

export type EventMatcherPolicyRequest = typeof EventMatcherPolicyRequestSchema.infer

export const EventRequestSchema = type({
  'user?': type({ '[string]': 'unknown' }),
  action: EventActionsSchema,
  app: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'context?': type({ '[string]': 'unknown' }),
  'client_ip?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  ).or('null'),
  'expires?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'brand?': type({ '[string]': 'unknown' }),
})
  .describe('Event Serializer')
  .configure({ ref: 'EventRequest' })

export type EventRequest = typeof EventRequestSchema.infer

export const EventStatsSchema = type({
  unique_users: 'number.integer',
  count_step: type({ '[string]': 'unknown' }),
})
  .describe('Count of unique users in events and aggregated counts per specified deltas')
  .configure({ ref: 'EventStats' })

export type EventStats = typeof EventStatsSchema.infer

export const EventTopPerUserSchema = type({
  application: type({ '[string]': 'unknown' }),
  counted_events: 'number.integer',
  unique_users: 'number.integer',
})
  .describe("Response object of Event's top_per_user")
  .configure({ ref: 'EventTopPerUser' })

export type EventTopPerUser = typeof EventTopPerUserSchema.infer

export const EventVolumeSchema = type({
  action: EventActionsSchema,
  time: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  count: 'number.integer',
})
  .describe('Count of events of action created on day for a single event action')
  .configure({ ref: 'EventVolume' })

export type EventVolume = typeof EventVolumeSchema.infer

export const EventsRequestedEnumSchema = type(
  "'https://schemas.openid.net/secevent/caep/event-type/session-revoked' | 'https://schemas.openid.net/secevent/caep/event-type/token-claims-change' | 'https://schemas.openid.net/secevent/caep/event-type/credential-change' | 'https://schemas.openid.net/secevent/caep/event-type/assurance-level-change' | 'https://schemas.openid.net/secevent/caep/event-type/device-compliance-change' | 'https://schemas.openid.net/secevent/caep/event-type/session-established' | 'https://schemas.openid.net/secevent/caep/event-type/session-presented' | 'https://schemas.openid.net/secevent/caep/event-type/risk-level-change' | 'https://schemas.openid.net/secevent/ssf/event-type/verification'",
).configure({ ref: 'EventsRequestedEnum' })

export type EventsRequestedEnum = typeof EventsRequestedEnumSchema.infer

export const RoleSchema = type({ pk: 'string.uuid', name: 'string' })
  .describe('Role serializer')
  .configure({ ref: 'Role' })

export type Role = typeof RoleSchema.infer

export const UserTypeEnumSchema = type(
  "'internal' | 'external' | 'service_account' | 'internal_service_account'",
).configure({ ref: 'UserTypeEnum' })

export type UserTypeEnum = typeof UserTypeEnumSchema.infer

export const UserSchema = type({
  pk: 'number.integer',
  username: type('string').narrow(
    (data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'),
  ),
  name: type('string').describe("User's display name."),
  'is_active?': type('boolean').describe(
    'Designates whether this user should be treated as active. Unselect this instead of deleting accounts.',
  ),
  'last_login?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  date_joined: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  is_superuser: 'boolean',
  'groups?': 'string.uuid[]',
  groups_obj: type(type(PartialGroupSchema).array()).or('null'),
  'roles?': 'string.uuid[]',
  roles_obj: type(type(RoleSchema).array()).or('null'),
  'email?': type('string.email').narrow(
    (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
  ),
  avatar: type('string').describe("User's avatar, either a http/https URL or a data URI"),
  'attributes?': type({ '[string]': 'unknown' }),
  uid: 'string',
  'path?': 'string',
  'type?': UserTypeEnumSchema,
  uuid: 'string.uuid',
  password_change_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  password_locked: type('boolean').describe(
    "Whether the user's password currently refuses authentication.",
  ),
  password_device: 'number.integer | null',
  last_updated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})
  .describe('User Serializer')
  .configure({ ref: 'User' })

export type User = typeof UserSchema.infer

export const ExpiringBaseGrantModelSchema = type({
  pk: 'number.integer',
  provider: ProviderSchema,
  user: UserSchema,
  is_expired: type('boolean').describe('Check if token is expired yet.'),
  'expires?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  scope: 'string[]',
})
  .describe('Serializer for BaseGrantModel and ExpiringBaseGrant')
  .configure({ ref: 'ExpiringBaseGrantModel' })

export type ExpiringBaseGrantModel = typeof ExpiringBaseGrantModelSchema.infer

export const ExpressionPolicySchema = type({
  pk: 'string.uuid',
  name: 'string',
  'execution_logging?': type('boolean').describe(
    'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
  ),
  component: type('string').describe('Get object component so that we know how to edit the object'),
  verbose_name: type('string').describe("Return object's verbose_name"),
  verbose_name_plural: type('string').describe("Return object's plural verbose_name"),
  meta_model_name: type('string').describe('Return internal model name'),
  bound_to: type('number.integer').describe('Return objects policy is bound to'),
  last_updated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  created: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  expression: 'string',
})
  .describe('Group Membership Policy Serializer')
  .configure({ ref: 'ExpressionPolicy' })

export type ExpressionPolicy = typeof ExpressionPolicySchema.infer

export const ExpressionPolicyRequestSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'execution_logging?': type('boolean').describe(
    'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
  ),
  expression: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
})
  .describe('Group Membership Policy Serializer')
  .configure({ ref: 'ExpressionPolicyRequest' })

export type ExpressionPolicyRequest = typeof ExpressionPolicyRequestSchema.infer

export const ExtraRoleObjectPermissionSchema = type({
  id: 'number.integer',
  codename: 'string',
  model: 'string',
  app_label: 'string',
  object_pk: 'string',
  name: 'string',
  app_label_verbose: type('string').describe("Get app label from permission's model"),
  model_verbose: type('string').describe("Get model label from permission's model"),
  object_description: type('string | null').describe(
    'Get model description from attached model. This operation takes at least\none additional query, and the description is only shown if the role has the\nview_ permission on the object',
  ),
})
  .describe('Role permission with additional object-related data')
  .configure({ ref: 'ExtraRoleObjectPermission' })

export type ExtraRoleObjectPermission = typeof ExtraRoleObjectPermissionSchema.infer

export const FileListSchema = type({
  name: 'string',
  mime_type: 'string',
  url: 'string',
  'themed_urls?': type(ThemedUrlsSchema).or('null'),
})
  .describe("Base serializer class which doesn't implement create/update methods")
  .configure({ ref: 'FileList' })

export type FileList = typeof FileListSchema.infer

export const FileUploadRequestSchema = type({
  file: 'File',
  'name?': 'string',
  'usage?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
})
  .describe("Base serializer class which doesn't implement create/update methods")
  .configure({ ref: 'FileUploadRequest' })

export type FileUploadRequest = typeof FileUploadRequestSchema.infer

export const FleetConnectorSchema = type({
  'connector_uuid?': 'string.uuid',
  name: 'string',
  'enabled?': 'boolean',
  component: type('string').describe('Get object component so that we know how to edit the object'),
  verbose_name: type('string').describe("Return object's verbose_name"),
  verbose_name_plural: type('string').describe("Return object's plural verbose_name"),
  meta_model_name: type('string').describe('Return internal model name'),
  url: type('string.url').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
  'headers_mapping?': type('string.uuid | null').describe(
    'Configure additional headers to be sent. Mapping should return a dictionary of key-value pairs',
  ),
  'map_users?': 'boolean',
  'map_teams_access_group?': 'boolean',
})
  .describe('FleetConnector Serializer')
  .configure({ ref: 'FleetConnector' })

export type FleetConnector = typeof FleetConnectorSchema.infer

export const FleetConnectorRequestSchema = type({
  'connector_uuid?': 'string.uuid',
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'enabled?': 'boolean',
  url: type('string.url')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters')),
  token: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'headers_mapping?': type('string.uuid | null').describe(
    'Configure additional headers to be sent. Mapping should return a dictionary of key-value pairs',
  ),
  'map_users?': 'boolean',
  'map_teams_access_group?': 'boolean',
})
  .describe('FleetConnector Serializer')
  .configure({ ref: 'FleetConnectorRequest' })

export type FleetConnectorRequest = typeof FleetConnectorRequestSchema.infer

export const FlowSchema = type({
  pk: 'string.uuid',
  policybindingmodel_ptr_id: 'string.uuid',
  name: 'string',
  slug: type('string')
    .and(/^[-a-zA-Z0-9_]+$/)
    .describe('Visible in the URL.'),
  title: type('string').describe('Shown as the Title in Flow pages.'),
  designation: FlowDesignationEnumSchema.describe(
    'Decides what this Flow is used for. For example, the Authentication flow is redirect to when an un-authenticated user visits authentik.',
  ),
  'background?': type('string').describe('Background shown during execution'),
  background_url: type('string').describe('Get the URL to the background image'),
  background_themed_urls: type(ThemedUrlsSchema).or('null'),
  stages: 'string.uuid[]',
  policies: 'string.uuid[]',
  cache_count: type('number.integer').describe('Get count of cached flows'),
  'policy_engine_mode?': PolicyEngineModeSchema,
  'compatibility_mode?': type('boolean').describe(
    'Enable compatibility mode, increases compatibility with password managers on mobile devices.',
  ),
  export_url: type('string').describe('Get export URL for flow'),
  'layout?': FlowLayoutEnumSchema,
  'denied_action?': DeniedActionEnumSchema.describe(
    'Configure what should happen when a flow denies access to a user.',
  ),
  'authentication?': AuthenticationEnumSchema.describe(
    'Required level of authentication and authorization to access a flow.',
  ),
})
  .describe('Flow Serializer')
  .configure({ ref: 'Flow' })

export type Flow = typeof FlowSchema.infer

export const FrameChallengeResponseRequestSchema = type({
  'component?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
})
  .describe('Base class for all challenge responses')
  .configure({ ref: 'FrameChallengeResponseRequest' })

export type FrameChallengeResponseRequest = typeof FrameChallengeResponseRequestSchema.infer

export const IdentificationChallengeResponseRequestSchema = type({
  'component?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'uid_field?': 'string | null',
  'password?': 'string | null',
  'captcha_token?': 'string | null',
  'passkey?': type(type({ '[string]': 'unknown' })).or('null'),
})
  .describe('Identification challenge')
  .configure({ ref: 'IdentificationChallengeResponseRequest' })

export type IdentificationChallengeResponseRequest =
  typeof IdentificationChallengeResponseRequestSchema.infer

export const IframeLogoutChallengeResponseRequestSchema = type({
  'component?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
})
  .describe('Response for iframe logout')
  .configure({ ref: 'IframeLogoutChallengeResponseRequest' })

export type IframeLogoutChallengeResponseRequest =
  typeof IframeLogoutChallengeResponseRequestSchema.infer

export const NativeLogoutChallengeResponseRequestSchema = type({
  'component?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
})
  .describe('Response for native browser logout')
  .configure({ ref: 'NativeLogoutChallengeResponseRequest' })

export type NativeLogoutChallengeResponseRequest =
  typeof NativeLogoutChallengeResponseRequestSchema.infer

export const OAuthDeviceCodeChallengeResponseRequestSchema = type({
  'component?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  code: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
})
  .describe('Response that includes the user-entered device code')
  .configure({ ref: 'OAuthDeviceCodeChallengeResponseRequest' })

export type OAuthDeviceCodeChallengeResponseRequest =
  typeof OAuthDeviceCodeChallengeResponseRequestSchema.infer

export const OAuthDeviceCodeFinishChallengeResponseRequestSchema = type({
  'component?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
})
  .describe('Response that device has been authenticated and tab can be closed')
  .configure({ ref: 'OAuthDeviceCodeFinishChallengeResponseRequest' })

export type OAuthDeviceCodeFinishChallengeResponseRequest =
  typeof OAuthDeviceCodeFinishChallengeResponseRequestSchema.infer

export const PasswordChallengeResponseRequestSchema = type({
  'component?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  password: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
})
  .describe('Password challenge response')
  .configure({ ref: 'PasswordChallengeResponseRequest' })

export type PasswordChallengeResponseRequest = typeof PasswordChallengeResponseRequestSchema.infer

export const PlexAuthenticationChallengeResponseRequestSchema = type({
  'component?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
})
  .describe('Pseudo class for plex response')
  .configure({ ref: 'PlexAuthenticationChallengeResponseRequest' })

export type PlexAuthenticationChallengeResponseRequest =
  typeof PlexAuthenticationChallengeResponseRequestSchema.infer

export const PromptChallengeResponseRequestSchema = type({
  'component?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
})
  .narrow((data) =>
    Object.entries(data).every(
      ([key, value]) => ['component'].includes(key) || type('unknown').allows(value),
    ),
  )
  .describe('Validate response, fields are dynamically created based\non the stage')
  .configure({ ref: 'PromptChallengeResponseRequest' })

export type PromptChallengeResponseRequest = typeof PromptChallengeResponseRequestSchema.infer

export const RedirectChallengeResponseRequestSchema = type({
  'component?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  to: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
})
  .describe('Redirect challenge response')
  .configure({ ref: 'RedirectChallengeResponseRequest' })

export type RedirectChallengeResponseRequest = typeof RedirectChallengeResponseRequestSchema.infer

export const TelegramChallengeResponseRequestSchema = type({
  id: 'number.integer',
  'first_name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
  'last_name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
  'username?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
  'photo_url?': type('string.url').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  auth_date: 'number.integer',
  hash: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
  'component?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
})
  .describe('Base class for all challenge responses')
  .configure({ ref: 'TelegramChallengeResponseRequest' })

export type TelegramChallengeResponseRequest = typeof TelegramChallengeResponseRequestSchema.infer

export const UserLoginChallengeResponseRequestSchema = type({
  'component?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  remember_me: 'boolean',
})
  .describe('User login challenge')
  .configure({ ref: 'UserLoginChallengeResponseRequest' })

export type UserLoginChallengeResponseRequest = typeof UserLoginChallengeResponseRequestSchema.infer

export const FlowChallengeResponseRequestSchema = type(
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
                                                  type(AppleChallengeResponseRequestSchema).and({
                                                    component: "'ak-source-oauth-apple'",
                                                  }),
                                                ).or(
                                                  type(
                                                    AuthenticatorDuoChallengeResponseRequestSchema,
                                                  ).and({
                                                    component: "'ak-stage-authenticator-duo'",
                                                  }),
                                                ),
                                              ).or(
                                                type(
                                                  AuthenticatorEmailChallengeResponseRequestSchema,
                                                ).and({
                                                  component: "'ak-stage-authenticator-email'",
                                                }),
                                              ),
                                            ).or(
                                              type(
                                                AuthenticatorSMSChallengeResponseRequestSchema,
                                              ).and({ component: "'ak-stage-authenticator-sms'" }),
                                            ),
                                          ).or(
                                            type(
                                              AuthenticatorStaticChallengeResponseRequestSchema,
                                            ).and({ component: "'ak-stage-authenticator-static'" }),
                                          ),
                                        ).or(
                                          type(AuthenticatorTOTPChallengeResponseRequestSchema).and(
                                            { component: "'ak-stage-authenticator-totp'" },
                                          ),
                                        ),
                                      ).or(
                                        type(
                                          AuthenticatorValidationChallengeResponseRequestSchema,
                                        ).and({ component: "'ak-stage-authenticator-validate'" }),
                                      ),
                                    ).or(
                                      type(AuthenticatorWebAuthnChallengeResponseRequestSchema).and(
                                        { component: "'ak-stage-authenticator-webauthn'" },
                                      ),
                                    ),
                                  ).or(
                                    type(AutoSubmitChallengeResponseRequestSchema).and({
                                      component: "'ak-stage-autosubmit'",
                                    }),
                                  ),
                                ).or(
                                  type(CaptchaChallengeResponseRequestSchema).and({
                                    component: "'ak-stage-captcha'",
                                  }),
                                ),
                              ).or(
                                type(ConsentChallengeResponseRequestSchema).and({
                                  component: "'ak-stage-consent'",
                                }),
                              ),
                            ).or(
                              type(DummyChallengeResponseRequestSchema).and({
                                component: "'ak-stage-dummy'",
                              }),
                            ),
                          ).or(
                            type(EmailChallengeResponseRequestSchema).and({
                              component: "'ak-stage-email'",
                            }),
                          ),
                        ).or(
                          type(EndpointAgentChallengeResponseRequestSchema).and({
                            component: "'ak-stage-endpoint-agent'",
                          }),
                        ),
                      ).or(
                        type(FrameChallengeResponseRequestSchema).and({
                          component: "'xak-flow-frame'",
                        }),
                      ),
                    ).or(
                      type(IdentificationChallengeResponseRequestSchema).and({
                        component: "'ak-stage-identification'",
                      }),
                    ),
                  ).or(
                    type(IframeLogoutChallengeResponseRequestSchema).and({
                      component: "'ak-provider-iframe-logout'",
                    }),
                  ),
                ).or(
                  type(NativeLogoutChallengeResponseRequestSchema).and({
                    component: "'ak-provider-saml-native-logout'",
                  }),
                ),
              ).or(
                type(OAuthDeviceCodeChallengeResponseRequestSchema).and({
                  component: "'ak-provider-oauth2-device-code'",
                }),
              ),
            ).or(
              type(OAuthDeviceCodeFinishChallengeResponseRequestSchema).and({
                component: "'ak-provider-oauth2-device-code-finish'",
              }),
            ),
          ).or(
            type(PasswordChallengeResponseRequestSchema).and({ component: "'ak-stage-password'" }),
          ),
        ).or(
          type(PlexAuthenticationChallengeResponseRequestSchema).and({
            component: "'ak-source-plex'",
          }),
        ),
      ).or(type(PromptChallengeResponseRequestSchema).and({ component: "'ak-stage-prompt'" })),
    ).or(type(RedirectChallengeResponseRequestSchema).and({ component: "'xak-flow-redirect'" })),
  ).or(type(TelegramChallengeResponseRequestSchema).and({ component: "'ak-source-telegram'" })),
)
  .or(type(UserLoginChallengeResponseRequestSchema).and({ component: "'ak-stage-user-login'" }))
  .configure({ ref: 'FlowChallengeResponseRequest' })

export type FlowChallengeResponseRequest = typeof FlowChallengeResponseRequestSchema.infer

export const FlowDiagramSchema = type({
  nodes: type(DiagramNodeSchema).array(),
  edges: type(DiagramEdgeSchema).array(),
})
  .describe("Base serializer class which doesn't implement create/update methods")
  .configure({ ref: 'FlowDiagram' })

export type FlowDiagram = typeof FlowDiagramSchema.infer

export const StageSchema = type({
  pk: 'string.uuid',
  name: 'string',
  component: type('string').describe('Get object type so that we know how to edit the object'),
  verbose_name: type('string').describe("Return object's verbose_name"),
  verbose_name_plural: type('string').describe("Return object's plural verbose_name"),
  meta_model_name: type('string').describe('Return internal model name'),
  flow_set: type(FlowSetSchema).array(),
})
  .describe('Stage Serializer')
  .configure({ ref: 'Stage' })

export type Stage = typeof StageSchema.infer

export const InvalidResponseActionEnumSchema = type(
  "'retry' | 'restart' | 'restart_with_context'",
).configure({ ref: 'InvalidResponseActionEnum' })

export type InvalidResponseActionEnum = typeof InvalidResponseActionEnumSchema.infer

export const FlowStageBindingSchema = type({
  pk: 'string.uuid',
  policybindingmodel_ptr_id: 'string.uuid',
  target: 'string.uuid',
  stage: 'string.uuid',
  stage_obj: StageSchema,
  'evaluate_on_plan?': type('boolean').describe(
    'Evaluate policies during the Flow planning process.',
  ),
  're_evaluate_policies?': type('boolean').describe(
    'Evaluate policies when the Stage is presented to the user.',
  ),
  order: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'policy_engine_mode?': PolicyEngineModeSchema,
  'invalid_response_action?': InvalidResponseActionEnumSchema.describe(
    'Configure how the flow executor should handle an invalid response to a challenge. RETRY returns the error message and a similar challenge to the executor. RESTART restarts the flow from the beginning, and RESTART_WITH_CONTEXT restarts the flow while keeping the current context.',
  ),
})
  .describe('FlowStageBinding Serializer')
  .configure({ ref: 'FlowStageBinding' })

export type FlowStageBinding = typeof FlowStageBindingSchema.infer

export const FlowInspectorPlanSchema = type({
  current_stage: FlowStageBindingSchema,
  next_planned_stage: FlowStageBindingSchema,
  plan_context: type({ '[string]': 'unknown' }).describe("Get the plan's context, sanitized"),
  session_id: type('string').describe('Get a unique session ID'),
})
  .describe('Serializer for an active FlowPlan')
  .configure({ ref: 'FlowInspectorPlan' })

export type FlowInspectorPlan = typeof FlowInspectorPlanSchema.infer

export const FlowInspectionSchema = type({
  plans: type(FlowInspectorPlanSchema).array(),
  'current_plan?': FlowInspectorPlanSchema,
  is_completed: 'boolean',
})
  .describe('Serializer for inspect endpoint')
  .configure({ ref: 'FlowInspection' })

export type FlowInspection = typeof FlowInspectionSchema.infer

export const FlowRequestSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  slug: type('string')
    .and(/^[-a-zA-Z0-9_]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Visible in the URL.'),
  title: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Shown as the Title in Flow pages.'),
  designation: FlowDesignationEnumSchema.describe(
    'Decides what this Flow is used for. For example, the Authentication flow is redirect to when an un-authenticated user visits authentik.',
  ),
  'background?': type('string').describe('Background shown during execution'),
  'policy_engine_mode?': PolicyEngineModeSchema,
  'compatibility_mode?': type('boolean').describe(
    'Enable compatibility mode, increases compatibility with password managers on mobile devices.',
  ),
  'layout?': FlowLayoutEnumSchema,
  'denied_action?': DeniedActionEnumSchema.describe(
    'Configure what should happen when a flow denies access to a user.',
  ),
  'authentication?': AuthenticationEnumSchema.describe(
    'Required level of authentication and authorization to access a flow.',
  ),
})
  .describe('Flow Serializer')
  .configure({ ref: 'FlowRequest' })

export type FlowRequest = typeof FlowRequestSchema.infer

export const FlowStageBindingRequestSchema = type({
  target: 'string.uuid',
  stage: 'string.uuid',
  'evaluate_on_plan?': type('boolean').describe(
    'Evaluate policies during the Flow planning process.',
  ),
  're_evaluate_policies?': type('boolean').describe(
    'Evaluate policies when the Stage is presented to the user.',
  ),
  order: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'policy_engine_mode?': PolicyEngineModeSchema,
  'invalid_response_action?': InvalidResponseActionEnumSchema.describe(
    'Configure how the flow executor should handle an invalid response to a challenge. RETRY returns the error message and a similar challenge to the executor. RESTART restarts the flow from the beginning, and RESTART_WITH_CONTEXT restarts the flow while keeping the current context.',
  ),
})
  .describe('FlowStageBinding Serializer')
  .configure({ ref: 'FlowStageBindingRequest' })

export type FlowStageBindingRequest = typeof FlowStageBindingRequestSchema.infer

export const ForceBindingEnumSchema = type(
  "'urn:oasis:names:tc:SAML:2.0:bindings:HTTP-POST' | 'urn:oasis:names:tc:SAML:2.0:bindings:HTTP-Redirect'",
).configure({ ref: 'ForceBindingEnum' })

export type ForceBindingEnum = typeof ForceBindingEnumSchema.infer

export const FormatEnumSchema = type("'json' | 'yaml'").configure({ ref: 'FormatEnum' })

export type FormatEnum = typeof FormatEnumSchema.infer

export const GenericErrorSchema = type({ detail: 'string', 'code?': 'string' })
  .describe('Generic API Error')
  .configure({ ref: 'GenericError' })

export type GenericError = typeof GenericErrorSchema.infer

export const GeoIPPolicySchema = type({
  pk: 'string.uuid',
  name: 'string',
  'execution_logging?': type('boolean').describe(
    'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
  ),
  component: type('string').describe('Get object component so that we know how to edit the object'),
  verbose_name: type('string').describe("Return object's verbose_name"),
  verbose_name_plural: type('string').describe("Return object's plural verbose_name"),
  meta_model_name: type('string').describe('Return internal model name'),
  bound_to: type('number.integer').describe('Return objects policy is bound to'),
  last_updated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  created: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'asns?': type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  countries: type(type(CountryCodeEnumSchema).array()).and(type('unknown[] <= 249')),
  countries_obj: type(
    type({
      code: type('string').narrow(
        (data, ctx) => [...data].length === 2 || ctx.mustBe('exactly 2 characters'),
      ),
      name: 'string',
    }),
  ).array(),
  'check_history_distance?': 'boolean',
  'history_max_distance_km?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
    .narrow(
      (data, ctx) => data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
    ),
  'distance_tolerance_km?': 'number.integer >= 0 & number.integer <= 2147483647',
  'history_login_count?': 'number.integer >= 0 & number.integer <= 2147483647',
  'check_impossible_travel?': 'boolean',
  'impossible_tolerance_km?': 'number.integer >= 0 & number.integer <= 2147483647',
})
  .describe('GeoIP Policy Serializer')
  .configure({ ref: 'GeoIPPolicy' })

export type GeoIPPolicy = typeof GeoIPPolicySchema.infer

export const GeoIPPolicyRequestSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'execution_logging?': type('boolean').describe(
    'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
  ),
  'asns?': type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  countries: type(type(CountryCodeEnumSchema).array()).and(type('unknown[] <= 249')),
  'check_history_distance?': 'boolean',
  'history_max_distance_km?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
    .narrow(
      (data, ctx) => data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
    ),
  'distance_tolerance_km?': 'number.integer >= 0 & number.integer <= 2147483647',
  'history_login_count?': 'number.integer >= 0 & number.integer <= 2147483647',
  'check_impossible_travel?': 'boolean',
  'impossible_tolerance_km?': 'number.integer >= 0 & number.integer <= 2147483647',
})
  .describe('GeoIP Policy Serializer')
  .configure({ ref: 'GeoIPPolicyRequest' })

export type GeoIPPolicyRequest = typeof GeoIPPolicyRequestSchema.infer

export const GeoipBindingEnumSchema = type(
  "'no_binding' | 'bind_continent' | 'bind_continent_country' | 'bind_continent_country_city'",
).configure({ ref: 'GeoipBindingEnum' })

export type GeoipBindingEnum = typeof GeoipBindingEnumSchema.infer

export const GlobalTaskStatusSchema = type({
  queued: 'number.integer',
  consumed: 'number.integer',
  preprocess: 'number.integer',
  running: 'number.integer',
  postprocess: 'number.integer',
  rejected: 'number.integer',
  done: 'number.integer',
  info: 'number.integer',
  warning: 'number.integer',
  error: 'number.integer',
}).configure({ ref: 'GlobalTaskStatus' })

export type GlobalTaskStatus = typeof GlobalTaskStatusSchema.infer

export const GoogleChromeConnectorSchema = type({
  'connector_uuid?': 'string.uuid',
  name: 'string',
  'enabled?': 'boolean',
  component: type('string').describe('Get object component so that we know how to edit the object'),
  verbose_name: type('string').describe("Return object's verbose_name"),
  verbose_name_plural: type('string').describe("Return object's plural verbose_name"),
  meta_model_name: type('string').describe('Return internal model name'),
  credentials: type({ '[string]': 'unknown' }),
  chrome_url: type('string | null').describe(
    'Full URL to be used in Google Workspace configuration',
  ),
})
  .describe('GoogleChromeConnector Serializer')
  .configure({ ref: 'GoogleChromeConnector' })

export type GoogleChromeConnector = typeof GoogleChromeConnectorSchema.infer

export const GoogleChromeConnectorRequestSchema = type({
  'connector_uuid?': 'string.uuid',
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'enabled?': 'boolean',
  credentials: type({ '[string]': 'unknown' }),
})
  .describe('GoogleChromeConnector Serializer')
  .configure({ ref: 'GoogleChromeConnectorRequest' })

export type GoogleChromeConnectorRequest = typeof GoogleChromeConnectorRequestSchema.infer

export const GoogleEndpointDeviceSchema = type({
  'pk?': 'string.uuid',
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('The human-readable name of this device.'),
})
  .describe('Serializer for Endpoint authenticator devices')
  .configure({ ref: 'GoogleEndpointDevice' })

export type GoogleEndpointDevice = typeof GoogleEndpointDeviceSchema.infer

export const GoogleEndpointDeviceRequestSchema = type({
  'pk?': 'string.uuid',
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('The human-readable name of this device.'),
})
  .describe('Serializer for Endpoint authenticator devices')
  .configure({ ref: 'GoogleEndpointDeviceRequest' })

export type GoogleEndpointDeviceRequest = typeof GoogleEndpointDeviceRequestSchema.infer

export const OutgoingSyncDeleteActionSchema = type("'do_nothing' | 'delete' | 'suspend'").configure(
  { ref: 'OutgoingSyncDeleteAction' },
)

export type OutgoingSyncDeleteAction = typeof OutgoingSyncDeleteActionSchema.infer

export const GoogleWorkspaceProviderSchema = type({
  pk: 'number.integer',
  name: 'string',
  'property_mappings?': 'string.uuid[]',
  'property_mappings_group?': type('string.uuid[]').describe(
    'Property mappings used for group creation/updating.',
  ),
  component: type('string').describe('Get object component so that we know how to edit the object'),
  assigned_backchannel_application_slug: type('string | null').describe(
    'Internal application name, used in URLs.',
  ),
  assigned_backchannel_application_name: type('string | null').describe(
    "Application's display Name.",
  ),
  verbose_name: type('string').describe("Return object's verbose_name"),
  verbose_name_plural: type('string').describe("Return object's plural verbose_name"),
  meta_model_name: type('string').describe('Return internal model name'),
  delegated_subject: type('string.email').narrow(
    (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
  ),
  credentials: type({ '[string]': 'unknown' }),
  'scopes?': 'string',
  'exclude_users_service_account?': 'boolean',
  'group_filters?': type('string.uuid[]').describe(
    'Group filters used to define sync-scope for groups.',
  ),
  'user_delete_action?': OutgoingSyncDeleteActionSchema,
  'group_delete_action?': OutgoingSyncDeleteActionSchema,
  default_group_email_domain: 'string',
  'sync_page_size?': type('number.integer >= 1 & number.integer <= 2147483647').describe(
    'Controls the number of objects synced in a single task',
  ),
  'sync_page_timeout?': type('string').describe('Timeout for synchronization of a single page'),
  'dry_run?': type('boolean').describe(
    'When enabled, provider will not modify or create objects in the remote system.',
  ),
  'discovery_enabled?': type('boolean').describe(
    'When enabled, authentik will attempt to discover existing resources in the remote system.',
  ),
})
  .describe('GoogleWorkspaceProvider Serializer')
  .configure({ ref: 'GoogleWorkspaceProvider' })

export type GoogleWorkspaceProvider = typeof GoogleWorkspaceProviderSchema.infer

export const GoogleWorkspaceProviderGroupSchema = type({
  id: 'string.uuid',
  google_id: 'string',
  group: 'string.uuid',
  group_obj: PartialGroupSchema,
  provider: 'number.integer',
  attributes: type({ '[string]': 'unknown' }),
})
  .describe('GoogleWorkspaceProviderGroup Serializer')
  .configure({ ref: 'GoogleWorkspaceProviderGroup' })

export type GoogleWorkspaceProviderGroup = typeof GoogleWorkspaceProviderGroupSchema.infer

export const GoogleWorkspaceProviderGroupRequestSchema = type({
  google_id: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  group: 'string.uuid',
  provider: 'number.integer',
})
  .describe('GoogleWorkspaceProviderGroup Serializer')
  .configure({ ref: 'GoogleWorkspaceProviderGroupRequest' })

export type GoogleWorkspaceProviderGroupRequest =
  typeof GoogleWorkspaceProviderGroupRequestSchema.infer

export const GoogleWorkspaceProviderMappingSchema = type({
  pk: 'string.uuid',
  'managed?': type('string | null').describe(
    'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
  ),
  name: 'string',
  expression: 'string',
  component: type('string').describe(
    "Get object's component so that we know how to edit the object",
  ),
  verbose_name: type('string').describe("Return object's verbose_name"),
  verbose_name_plural: type('string').describe("Return object's plural verbose_name"),
  meta_model_name: type('string').describe('Return internal model name'),
})
  .describe('GoogleWorkspaceProviderMapping Serializer')
  .configure({ ref: 'GoogleWorkspaceProviderMapping' })

export type GoogleWorkspaceProviderMapping = typeof GoogleWorkspaceProviderMappingSchema.infer

export const GoogleWorkspaceProviderMappingRequestSchema = type({
  'managed?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  )
    .or('null')
    .describe(
      'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
    ),
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  expression: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
})
  .describe('GoogleWorkspaceProviderMapping Serializer')
  .configure({ ref: 'GoogleWorkspaceProviderMappingRequest' })

export type GoogleWorkspaceProviderMappingRequest =
  typeof GoogleWorkspaceProviderMappingRequestSchema.infer

export const GoogleWorkspaceProviderRequestSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'property_mappings?': 'string.uuid[]',
  'property_mappings_group?': type('string.uuid[]').describe(
    'Property mappings used for group creation/updating.',
  ),
  delegated_subject: type('string.email')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters')),
  credentials: type({ '[string]': 'unknown' }),
  'scopes?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'exclude_users_service_account?': 'boolean',
  'group_filters?': type('string.uuid[]').describe(
    'Group filters used to define sync-scope for groups.',
  ),
  'user_delete_action?': OutgoingSyncDeleteActionSchema,
  'group_delete_action?': OutgoingSyncDeleteActionSchema,
  default_group_email_domain: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'sync_page_size?': type('number.integer >= 1 & number.integer <= 2147483647').describe(
    'Controls the number of objects synced in a single task',
  ),
  'sync_page_timeout?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Timeout for synchronization of a single page'),
  'dry_run?': type('boolean').describe(
    'When enabled, provider will not modify or create objects in the remote system.',
  ),
  'discovery_enabled?': type('boolean').describe(
    'When enabled, authentik will attempt to discover existing resources in the remote system.',
  ),
})
  .describe('GoogleWorkspaceProvider Serializer')
  .configure({ ref: 'GoogleWorkspaceProviderRequest' })

export type GoogleWorkspaceProviderRequest = typeof GoogleWorkspaceProviderRequestSchema.infer

export const GoogleWorkspaceProviderUserSchema = type({
  id: 'string.uuid',
  google_id: 'string',
  user: 'number.integer',
  user_obj: PartialUserSchema,
  provider: 'number.integer',
  attributes: type({ '[string]': 'unknown' }),
})
  .describe('GoogleWorkspaceProviderUser Serializer')
  .configure({ ref: 'GoogleWorkspaceProviderUser' })

export type GoogleWorkspaceProviderUser = typeof GoogleWorkspaceProviderUserSchema.infer

export const GoogleWorkspaceProviderUserRequestSchema = type({
  google_id: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  user: 'number.integer',
  provider: 'number.integer',
})
  .describe('GoogleWorkspaceProviderUser Serializer')
  .configure({ ref: 'GoogleWorkspaceProviderUserRequest' })

export type GoogleWorkspaceProviderUserRequest =
  typeof GoogleWorkspaceProviderUserRequestSchema.infer

export const GrantRequestCreateRequestSchema = type({
  pbms: 'string.uuid[]',
  'expiry?': type('string').describe(
    "Optional override for how long the grant should last once approved. Clamped to the granting rule binding(s)' expiry_granted_max.",
  ),
})
  .describe("Base serializer class which doesn't implement create/update methods")
  .configure({ ref: 'GrantRequestCreateRequest' })

export type GrantRequestCreateRequest = typeof GrantRequestCreateRequestSchema.infer

export const GrantTypeEnumSchema = type(
  "'authorization_code' | 'implicit' | 'hybrid' | 'refresh_token' | 'client_credentials' | 'password' | 'urn:ietf:params:oauth:grant-type:device_code' | 'urn:ietf:params:oauth:grant-type:token-exchange'",
).configure({ ref: 'GrantTypeEnum' })

export type GrantTypeEnum = typeof GrantTypeEnumSchema.infer

export const RelatedGroupSchema = type({
  pk: 'string.uuid',
  name: 'string',
  'is_superuser?': type('boolean').describe('Users added to this group will be superusers.'),
  'attributes?': type({ '[string]': 'unknown' }),
  group_uuid: 'string.uuid',
})
  .describe('Stripped down group serializer to show relevant children/parents for groups')
  .configure({ ref: 'RelatedGroup' })

export type RelatedGroup = typeof RelatedGroupSchema.infer

export const GroupSchema = type({
  pk: 'string.uuid',
  num_pk: 'number.integer',
  name: 'string',
  'is_superuser?': type('boolean').describe('Users added to this group will be superusers.'),
  'parents?': 'string.uuid[]',
  parents_obj: type(type(RelatedGroupSchema).array()).or('null'),
  'users?': 'number.integer[]',
  users_obj: type(type(PartialUserSchema).array()).or('null'),
  'attributes?': type({ '[string]': 'unknown' }),
  'roles?': 'string.uuid[]',
  roles_obj: type(RoleSchema).array(),
  inherited_roles_obj: type(type(RoleSchema).array()).or('null'),
  children: 'string.uuid[]',
  children_obj: type(type(RelatedGroupSchema).array()).or('null'),
})
  .describe('Group Serializer')
  .configure({ ref: 'Group' })

export type Group = typeof GroupSchema.infer

export const UserMatchingModeEnumSchema = type(
  "'identifier' | 'email_link' | 'email_deny' | 'username_link' | 'username_deny'",
).configure({ ref: 'UserMatchingModeEnum' })

export type UserMatchingModeEnum = typeof UserMatchingModeEnumSchema.infer

export const SourceSchema = type({
  pk: 'string.uuid',
  name: type('string').describe("Source's display Name."),
  slug: type('string')
    .and(/^[-a-zA-Z0-9_]+$/)
    .describe('Internal source name, used in URLs.'),
  'enabled?': 'boolean',
  'promoted?': type('boolean').describe(
    'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
  ),
  'authentication_flow?': type('string.uuid | null').describe(
    'Flow to use when authenticating existing users.',
  ),
  'enrollment_flow?': type('string.uuid | null').describe('Flow to use when enrolling new users.'),
  'user_property_mappings?': 'string.uuid[]',
  'group_property_mappings?': 'string.uuid[]',
  component: type('string').describe('Get object component so that we know how to edit the object'),
  verbose_name: type('string').describe("Return object's verbose_name"),
  verbose_name_plural: type('string').describe("Return object's plural verbose_name"),
  meta_model_name: type('string').describe('Return internal model name'),
  'policy_engine_mode?': PolicyEngineModeSchema,
  'user_matching_mode?': UserMatchingModeEnumSchema.describe(
    'How the source determines if an existing user should be authenticated or a new user enrolled.',
  ),
  managed: type('string | null').describe(
    'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
  ),
  'user_path_template?': 'string',
  'icon?': 'string',
  icon_url: type('string | null').describe('Get the URL to the source icon'),
  icon_themed_urls: type(ThemedUrlsSchema).or('null'),
})
  .describe('Source Serializer')
  .configure({ ref: 'Source' })

export type Source = typeof SourceSchema.infer

export const GroupKerberosSourceConnectionSchema = type({
  pk: 'number.integer',
  group: 'string.uuid',
  source: 'string.uuid',
  source_obj: SourceSchema,
  identifier: 'string',
  created: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  last_updated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})
  .describe('Group Source Connection')
  .configure({ ref: 'GroupKerberosSourceConnection' })

export type GroupKerberosSourceConnection = typeof GroupKerberosSourceConnectionSchema.infer

export const GroupKerberosSourceConnectionRequestSchema = type({
  source: 'string.uuid',
  identifier: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
})
  .describe('Group Source Connection')
  .configure({ ref: 'GroupKerberosSourceConnectionRequest' })

export type GroupKerberosSourceConnectionRequest =
  typeof GroupKerberosSourceConnectionRequestSchema.infer

export const GroupLDAPSourceConnectionSchema = type({
  pk: 'number.integer',
  group: 'string.uuid',
  source: 'string.uuid',
  source_obj: SourceSchema,
  identifier: 'string',
  created: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  last_updated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  group_obj: PartialGroupSchema,
})
  .describe('Group Source Connection')
  .configure({ ref: 'GroupLDAPSourceConnection' })

export type GroupLDAPSourceConnection = typeof GroupLDAPSourceConnectionSchema.infer

export const GroupLDAPSourceConnectionRequestSchema = type({
  source: 'string.uuid',
  identifier: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
})
  .describe('Group Source Connection')
  .configure({ ref: 'GroupLDAPSourceConnectionRequest' })

export type GroupLDAPSourceConnectionRequest = typeof GroupLDAPSourceConnectionRequestSchema.infer

export const GroupMatchingModeEnumSchema = type(
  "'identifier' | 'name_link' | 'name_deny'",
).configure({ ref: 'GroupMatchingModeEnum' })

export type GroupMatchingModeEnum = typeof GroupMatchingModeEnumSchema.infer

export const GroupOAuthSourceConnectionSchema = type({
  pk: 'number.integer',
  group: 'string.uuid',
  source: 'string.uuid',
  source_obj: SourceSchema,
  identifier: 'string',
  created: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  last_updated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})
  .describe('Group Source Connection')
  .configure({ ref: 'GroupOAuthSourceConnection' })

export type GroupOAuthSourceConnection = typeof GroupOAuthSourceConnectionSchema.infer

export const GroupOAuthSourceConnectionRequestSchema = type({
  source: 'string.uuid',
  identifier: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
})
  .describe('Group Source Connection')
  .configure({ ref: 'GroupOAuthSourceConnectionRequest' })

export type GroupOAuthSourceConnectionRequest = typeof GroupOAuthSourceConnectionRequestSchema.infer

export const GroupPlexSourceConnectionSchema = type({
  pk: 'number.integer',
  group: 'string.uuid',
  source: 'string.uuid',
  source_obj: SourceSchema,
  identifier: 'string',
  created: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  last_updated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})
  .describe('Group Source Connection')
  .configure({ ref: 'GroupPlexSourceConnection' })

export type GroupPlexSourceConnection = typeof GroupPlexSourceConnectionSchema.infer

export const GroupPlexSourceConnectionRequestSchema = type({
  source: 'string.uuid',
  identifier: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
})
  .describe('Group Source Connection')
  .configure({ ref: 'GroupPlexSourceConnectionRequest' })

export type GroupPlexSourceConnectionRequest = typeof GroupPlexSourceConnectionRequestSchema.infer

export const GroupRequestSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'is_superuser?': type('boolean').describe('Users added to this group will be superusers.'),
  'parents?': 'string.uuid[]',
  'users?': 'number.integer[]',
  'attributes?': type({ '[string]': 'unknown' }),
  'roles?': 'string.uuid[]',
})
  .describe('Group Serializer')
  .configure({ ref: 'GroupRequest' })

export type GroupRequest = typeof GroupRequestSchema.infer

export const GroupSAMLSourceConnectionSchema = type({
  pk: 'number.integer',
  group: 'string.uuid',
  source: 'string.uuid',
  source_obj: SourceSchema,
  identifier: 'string',
  created: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  last_updated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})
  .describe('Group Source Connection')
  .configure({ ref: 'GroupSAMLSourceConnection' })

export type GroupSAMLSourceConnection = typeof GroupSAMLSourceConnectionSchema.infer

export const GroupSAMLSourceConnectionRequestSchema = type({
  source: 'string.uuid',
  identifier: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
})
  .describe('Group Source Connection')
  .configure({ ref: 'GroupSAMLSourceConnectionRequest' })

export type GroupSAMLSourceConnectionRequest = typeof GroupSAMLSourceConnectionRequestSchema.infer

export const GroupSourceConnectionSchema = type({
  pk: 'number.integer',
  group: 'string.uuid',
  source: 'string.uuid',
  source_obj: SourceSchema,
  identifier: 'string',
  created: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  last_updated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})
  .describe('Group Source Connection')
  .configure({ ref: 'GroupSourceConnection' })

export type GroupSourceConnection = typeof GroupSourceConnectionSchema.infer

export const GroupSourceConnectionRequestSchema = type({
  source: 'string.uuid',
  identifier: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
})
  .describe('Group Source Connection')
  .configure({ ref: 'GroupSourceConnectionRequest' })

export type GroupSourceConnectionRequest = typeof GroupSourceConnectionRequestSchema.infer

export const GroupTelegramSourceConnectionSchema = type({
  pk: 'number.integer',
  group: 'string.uuid',
  source: 'string.uuid',
  source_obj: SourceSchema,
  identifier: 'string',
  created: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  last_updated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})
  .describe('Group Source Connection')
  .configure({ ref: 'GroupTelegramSourceConnection' })

export type GroupTelegramSourceConnection = typeof GroupTelegramSourceConnectionSchema.infer

export const GroupTelegramSourceConnectionRequestSchema = type({
  source: 'string.uuid',
  identifier: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
})
  .describe('Group Source Connection')
  .configure({ ref: 'GroupTelegramSourceConnectionRequest' })

export type GroupTelegramSourceConnectionRequest =
  typeof GroupTelegramSourceConnectionRequestSchema.infer

export const UserFieldsEnumSchema = type("'email' | 'username' | 'upn'").configure({
  ref: 'UserFieldsEnum',
})

export type UserFieldsEnum = typeof UserFieldsEnumSchema.infer

export const IdentificationStageSchema = type({
  pk: 'string.uuid',
  name: 'string',
  component: type('string').describe('Get object type so that we know how to edit the object'),
  verbose_name: type('string').describe("Return object's verbose_name"),
  verbose_name_plural: type('string').describe("Return object's plural verbose_name"),
  meta_model_name: type('string').describe('Return internal model name'),
  flow_set: type(FlowSetSchema).array(),
  'user_fields?': type(UserFieldsEnumSchema)
    .array()
    .describe(
      'Fields of the user object to match against. (Hold shift to select multiple options)',
    ),
  'password_stage?': type('string.uuid | null').describe(
    'When set, shows a password field, instead of showing the password field as separate step.',
  ),
  'captcha_stage?': type('string.uuid | null').describe(
    'When set, adds functionality exactly like a Captcha stage, but baked into the Identification stage.',
  ),
  'case_insensitive_matching?': type('boolean').describe(
    'When enabled, user fields are matched regardless of their casing.',
  ),
  'show_matched_user?': type('boolean').describe(
    "When a valid username/email has been entered, and this option is enabled, the user's username and avatar will be shown. Otherwise, the text that the user entered will be shown",
  ),
  'enrollment_flow?': type('string.uuid | null').describe(
    'Optional enrollment flow, which is linked at the bottom of the page.',
  ),
  'recovery_flow?': type('string.uuid | null').describe(
    'Optional recovery flow, which is linked at the bottom of the page.',
  ),
  'passwordless_flow?': type('string.uuid | null').describe(
    'Optional passwordless flow, which is linked at the bottom of the page.',
  ),
  'sources?': type('string.uuid[]').describe('Specify which sources should be shown.'),
  'show_source_labels?': 'boolean',
  'pretend_user_exists?': type('boolean').describe(
    'When enabled, the stage will succeed and continue even when incorrect user info is entered.',
  ),
  'enable_remember_me?': type('boolean').describe(
    "Show the user the 'Remember me on this device' toggle, allowing repeat users to skip straight to entering their password.",
  ),
  'webauthn_stage?': type('string.uuid | null').describe(
    'When set, and conditional WebAuthn is available, allow the user to use their passkey as a first factor.',
  ),
})
  .describe('IdentificationStage Serializer')
  .configure({ ref: 'IdentificationStage' })

export type IdentificationStage = typeof IdentificationStageSchema.infer

export const IdentificationStageRequestSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'user_fields?': type(UserFieldsEnumSchema)
    .array()
    .describe(
      'Fields of the user object to match against. (Hold shift to select multiple options)',
    ),
  'password_stage?': type('string.uuid | null').describe(
    'When set, shows a password field, instead of showing the password field as separate step.',
  ),
  'captcha_stage?': type('string.uuid | null').describe(
    'When set, adds functionality exactly like a Captcha stage, but baked into the Identification stage.',
  ),
  'case_insensitive_matching?': type('boolean').describe(
    'When enabled, user fields are matched regardless of their casing.',
  ),
  'show_matched_user?': type('boolean').describe(
    "When a valid username/email has been entered, and this option is enabled, the user's username and avatar will be shown. Otherwise, the text that the user entered will be shown",
  ),
  'enrollment_flow?': type('string.uuid | null').describe(
    'Optional enrollment flow, which is linked at the bottom of the page.',
  ),
  'recovery_flow?': type('string.uuid | null').describe(
    'Optional recovery flow, which is linked at the bottom of the page.',
  ),
  'passwordless_flow?': type('string.uuid | null').describe(
    'Optional passwordless flow, which is linked at the bottom of the page.',
  ),
  'sources?': type('string.uuid[]').describe('Specify which sources should be shown.'),
  'show_source_labels?': 'boolean',
  'pretend_user_exists?': type('boolean').describe(
    'When enabled, the stage will succeed and continue even when incorrect user info is entered.',
  ),
  'enable_remember_me?': type('boolean').describe(
    "Show the user the 'Remember me on this device' toggle, allowing repeat users to skip straight to entering their password.",
  ),
  'webauthn_stage?': type('string.uuid | null').describe(
    'When set, and conditional WebAuthn is available, allow the user to use their passkey as a first factor.',
  ),
})
  .describe('IdentificationStage Serializer')
  .configure({ ref: 'IdentificationStageRequest' })

export type IdentificationStageRequest = typeof IdentificationStageRequestSchema.infer

export const ImpersonationRequestSchema = type({
  reason: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
}).configure({ ref: 'ImpersonationRequest' })

export type ImpersonationRequest = typeof ImpersonationRequestSchema.infer

export const PermissionSchema = type({
  id: 'number.integer',
  name: type('string').narrow(
    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
  ),
  codename: type('string').narrow(
    (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
  ),
  model: 'string',
  app_label: 'string',
  app_label_verbose: type('string').describe('Human-readable app label'),
  model_verbose: type('string').describe('Human-readable model name'),
})
  .describe('Global permission')
  .configure({ ref: 'Permission' })

export type Permission = typeof PermissionSchema.infer

export const InitialPermissionsSchema = type({
  pk: 'number.integer',
  name: type('string').narrow(
    (data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'),
  ),
  role: 'string.uuid',
  'permissions?': 'number.integer[]',
  permissions_obj: type(PermissionSchema).array(),
})
  .describe('InitialPermissions serializer')
  .configure({ ref: 'InitialPermissions' })

export type InitialPermissions = typeof InitialPermissionsSchema.infer

export const InitialPermissionsRequestSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters')),
  role: 'string.uuid',
  'permissions?': 'number.integer[]',
})
  .describe('InitialPermissions serializer')
  .configure({ ref: 'InitialPermissionsRequest' })

export type InitialPermissionsRequest = typeof InitialPermissionsRequestSchema.infer

export const InstallIDSchema = type({ install_id: 'string' }).configure({ ref: 'InstallID' })

export type InstallID = typeof InstallIDSchema.infer

export const IntentEnumSchema = type(
  "'verification' | 'api' | 'recovery' | 'app_password'",
).configure({ ref: 'IntentEnum' })

export type IntentEnum = typeof IntentEnumSchema.infer

export const InvitationSchema = type({
  pk: 'string.uuid',
  name: type('string').and(/^[-a-zA-Z0-9_]+$/),
  'expires?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'fixed_data?': type({ '[string]': 'unknown' }),
  created_by: PartialUserSchema,
  'single_use?': type('boolean').describe(
    'When enabled, the invitation will be deleted after usage.',
  ),
  'flow?': type('string.uuid | null').describe(
    'When set, only the configured flow can use this invitation.',
  ),
  flow_obj: FlowSchema,
})
  .describe('Invitation Serializer')
  .configure({ ref: 'Invitation' })

export type Invitation = typeof InvitationSchema.infer

export const InvitationRequestSchema = type({
  name: type('string')
    .and(/^[-a-zA-Z0-9_]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character')),
  'expires?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'fixed_data?': type({ '[string]': 'unknown' }),
  'single_use?': type('boolean').describe(
    'When enabled, the invitation will be deleted after usage.',
  ),
  'flow?': type('string.uuid | null').describe(
    'When set, only the configured flow can use this invitation.',
  ),
})
  .describe('Invitation Serializer')
  .configure({ ref: 'InvitationRequest' })

export type InvitationRequest = typeof InvitationRequestSchema.infer

export const InvitationSendEmailRequestSchema = type({
  email_addresses: 'unknown[]',
  'cc_addresses?': 'unknown[]',
  'bcc_addresses?': 'unknown[]',
  'template?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
})
  .describe('Serializer for sending invitation emails')
  .configure({ ref: 'InvitationSendEmailRequest' })

export type InvitationSendEmailRequest = typeof InvitationSendEmailRequestSchema.infer

export const InvitationStageSchema = type({
  pk: 'string.uuid',
  name: 'string',
  component: type('string').describe('Get object type so that we know how to edit the object'),
  verbose_name: type('string').describe("Return object's verbose_name"),
  verbose_name_plural: type('string').describe("Return object's plural verbose_name"),
  meta_model_name: type('string').describe('Return internal model name'),
  flow_set: type(FlowSetSchema).array(),
  'continue_flow_without_invitation?': type('boolean').describe(
    'If this flag is set, this Stage will jump to the next Stage when no Invitation is given. By default this Stage will cancel the Flow when no invitation is given.',
  ),
})
  .describe('InvitationStage Serializer')
  .configure({ ref: 'InvitationStage' })

export type InvitationStage = typeof InvitationStageSchema.infer

export const InvitationStageRequestSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'continue_flow_without_invitation?': type('boolean').describe(
    'If this flag is set, this Stage will jump to the next Stage when no Invitation is given. By default this Stage will cancel the Flow when no invitation is given.',
  ),
})
  .describe('InvitationStage Serializer')
  .configure({ ref: 'InvitationStageRequest' })

export type InvitationStageRequest = typeof InvitationStageRequestSchema.infer

export const IssuerModeEnumSchema = type("'global' | 'per_provider'").configure({
  ref: 'IssuerModeEnum',
})

export type IssuerModeEnum = typeof IssuerModeEnumSchema.infer

export const KadminTypeEnumSchema = type("'MIT' | 'Heimdal'").configure({ ref: 'KadminTypeEnum' })

export type KadminTypeEnum = typeof KadminTypeEnumSchema.infer

export const SyncOutgoingTriggerModeEnumSchema = type(
  "'none' | 'immediate' | 'deferred_end'",
).configure({ ref: 'SyncOutgoingTriggerModeEnum' })

export type SyncOutgoingTriggerModeEnum = typeof SyncOutgoingTriggerModeEnumSchema.infer

export const KerberosSourceSchema = type({
  pk: 'string.uuid',
  name: type('string').describe("Source's display Name."),
  slug: type('string')
    .and(/^[-a-zA-Z0-9_]+$/)
    .describe('Internal source name, used in URLs.'),
  'enabled?': 'boolean',
  'promoted?': type('boolean').describe(
    'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
  ),
  'authentication_flow?': type('string.uuid | null').describe(
    'Flow to use when authenticating existing users.',
  ),
  'enrollment_flow?': type('string.uuid | null').describe('Flow to use when enrolling new users.'),
  'user_property_mappings?': 'string.uuid[]',
  'group_property_mappings?': 'string.uuid[]',
  component: type('string').describe('Get object component so that we know how to edit the object'),
  verbose_name: type('string').describe("Return object's verbose_name"),
  verbose_name_plural: type('string').describe("Return object's plural verbose_name"),
  meta_model_name: type('string').describe('Return internal model name'),
  'policy_engine_mode?': PolicyEngineModeSchema,
  'user_matching_mode?': UserMatchingModeEnumSchema.describe(
    'How the source determines if an existing user should be authenticated or a new user enrolled.',
  ),
  managed: type('string | null').describe(
    'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
  ),
  'user_path_template?': 'string',
  'icon?': 'string',
  icon_url: 'string',
  icon_themed_urls: type(ThemedUrlsSchema).or('null'),
  'group_matching_mode?': GroupMatchingModeEnumSchema.describe(
    'How the source determines if an existing group should be used or a new group created.',
  ),
  realm: type('string').describe('Kerberos realm'),
  'krb5_conf?': type('string').describe('Custom krb5.conf to use. Uses the system one by default'),
  'kadmin_type?': KadminTypeEnumSchema.describe('KAdmin server type'),
  'sync_users?': type('boolean').describe('Sync users from Kerberos into authentik'),
  'sync_users_password?': type('boolean').describe(
    'When a user changes their password, sync it back to Kerberos',
  ),
  'sync_principal?': type('string').describe('Principal to authenticate to kadmin for sync.'),
  connectivity: type(type({ '[string]': 'string' }))
    .or('null')
    .describe('Get cached source connectivity'),
  'spnego_server_name?': type('string').describe(
    'Force the use of a specific server name for SPNEGO. Must be in the form HTTP@hostname',
  ),
  'password_login_update_internal_password?': type('boolean').describe(
    'If enabled, the authentik-stored password will be updated upon login with the Kerberos password backend',
  ),
  'sync_outgoing_trigger_mode?': SyncOutgoingTriggerModeEnumSchema.describe(
    'When to trigger sync for outgoing providers',
  ),
})
  .describe('Kerberos Source Serializer')
  .configure({ ref: 'KerberosSource' })

export type KerberosSource = typeof KerberosSourceSchema.infer

export const KerberosSourcePropertyMappingSchema = type({
  pk: 'string.uuid',
  'managed?': type('string | null').describe(
    'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
  ),
  name: 'string',
  expression: 'string',
  component: type('string').describe(
    "Get object's component so that we know how to edit the object",
  ),
  verbose_name: type('string').describe("Return object's verbose_name"),
  verbose_name_plural: type('string').describe("Return object's plural verbose_name"),
  meta_model_name: type('string').describe('Return internal model name'),
})
  .describe('Kerberos PropertyMapping Serializer')
  .configure({ ref: 'KerberosSourcePropertyMapping' })

export type KerberosSourcePropertyMapping = typeof KerberosSourcePropertyMappingSchema.infer

export const KerberosSourcePropertyMappingRequestSchema = type({
  'managed?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  )
    .or('null')
    .describe(
      'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
    ),
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  expression: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
})
  .describe('Kerberos PropertyMapping Serializer')
  .configure({ ref: 'KerberosSourcePropertyMappingRequest' })

export type KerberosSourcePropertyMappingRequest =
  typeof KerberosSourcePropertyMappingRequestSchema.infer

export const KerberosSourceRequestSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe("Source's display Name."),
  slug: type('string')
    .and(/^[-a-zA-Z0-9_]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Internal source name, used in URLs.'),
  'enabled?': 'boolean',
  'promoted?': type('boolean').describe(
    'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
  ),
  'authentication_flow?': type('string.uuid | null').describe(
    'Flow to use when authenticating existing users.',
  ),
  'enrollment_flow?': type('string.uuid | null').describe('Flow to use when enrolling new users.'),
  'user_property_mappings?': 'string.uuid[]',
  'group_property_mappings?': 'string.uuid[]',
  'policy_engine_mode?': PolicyEngineModeSchema,
  'user_matching_mode?': UserMatchingModeEnumSchema.describe(
    'How the source determines if an existing user should be authenticated or a new user enrolled.',
  ),
  'user_path_template?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'icon?': 'string',
  'group_matching_mode?': GroupMatchingModeEnumSchema.describe(
    'How the source determines if an existing group should be used or a new group created.',
  ),
  realm: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Kerberos realm'),
  'krb5_conf?': type('string').describe('Custom krb5.conf to use. Uses the system one by default'),
  'kadmin_type?': KadminTypeEnumSchema.describe('KAdmin server type'),
  'sync_users?': type('boolean').describe('Sync users from Kerberos into authentik'),
  'sync_users_password?': type('boolean').describe(
    'When a user changes their password, sync it back to Kerberos',
  ),
  'sync_principal?': type('string').describe('Principal to authenticate to kadmin for sync.'),
  'sync_password?': type('string').describe('Password to authenticate to kadmin for sync'),
  'sync_keytab?': type('string').describe(
    'Keytab to authenticate to kadmin for sync. Must be base64-encoded or in the form TYPE:residual',
  ),
  'sync_ccache?': type('string').describe(
    'Credentials cache to authenticate to kadmin for sync. Must be in the form TYPE:residual',
  ),
  'spnego_server_name?': type('string').describe(
    'Force the use of a specific server name for SPNEGO. Must be in the form HTTP@hostname',
  ),
  'spnego_keytab?': type('string').describe(
    'SPNEGO keytab base64-encoded or path to keytab in the form FILE:path',
  ),
  'spnego_ccache?': type('string').describe(
    'Credential cache to use for SPNEGO in form type:residual',
  ),
  'password_login_update_internal_password?': type('boolean').describe(
    'If enabled, the authentik-stored password will be updated upon login with the Kerberos password backend',
  ),
  'sync_outgoing_trigger_mode?': SyncOutgoingTriggerModeEnumSchema.describe(
    'When to trigger sync for outgoing providers',
  ),
})
  .describe('Kerberos Source Serializer')
  .configure({ ref: 'KerberosSourceRequest' })

export type KerberosSourceRequest = typeof KerberosSourceRequestSchema.infer

export const KeyTypeEnumSchema = type(
  "'dsa' | 'ec' | 'ed25519' | 'ed448' | 'mldsa44' | 'mldsa65' | 'mldsa87' | 'rsa'",
).configure({ ref: 'KeyTypeEnum' })

export type KeyTypeEnum = typeof KeyTypeEnumSchema.infer

export const KubernetesServiceConnectionSchema = type({
  pk: 'string.uuid',
  name: 'string',
  'local?': type('boolean').describe(
    'If enabled, use the local connection. Required Docker socket/Kubernetes Integration',
  ),
  component: 'string',
  verbose_name: type('string').describe("Return object's verbose_name"),
  verbose_name_plural: type('string').describe("Return object's plural verbose_name"),
  meta_model_name: type('string').describe('Return internal model name'),
  'kubeconfig?': type({ '[string]': 'unknown' }).describe(
    'Paste your kubeconfig here. authentik will automatically use the currently selected context.',
  ),
  'verify_ssl?': type('boolean').describe('Verify SSL Certificates of the Kubernetes API endpoint'),
})
  .describe('KubernetesServiceConnection Serializer')
  .configure({ ref: 'KubernetesServiceConnection' })

export type KubernetesServiceConnection = typeof KubernetesServiceConnectionSchema.infer

export const KubernetesServiceConnectionRequestSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'local?': type('boolean').describe(
    'If enabled, use the local connection. Required Docker socket/Kubernetes Integration',
  ),
  'kubeconfig?': type({ '[string]': 'unknown' }).describe(
    'Paste your kubeconfig here. authentik will automatically use the currently selected context.',
  ),
  'verify_ssl?': type('boolean').describe('Verify SSL Certificates of the Kubernetes API endpoint'),
})
  .describe('KubernetesServiceConnection Serializer')
  .configure({ ref: 'KubernetesServiceConnectionRequest' })

export type KubernetesServiceConnectionRequest =
  typeof KubernetesServiceConnectionRequestSchema.infer

export const LDAPAPIAccessModeSchema = type("'direct' | 'cached'").configure({
  ref: 'LDAPAPIAccessMode',
})

export type LDAPAPIAccessMode = typeof LDAPAPIAccessModeSchema.infer

export const PolicyTestResultSchema = type({
  passing: 'boolean',
  messages: 'string[]',
  log_messages: type(LogEventSchema).array(),
})
  .describe('result of a policy test')
  .configure({ ref: 'PolicyTestResult' })

export type PolicyTestResult = typeof PolicyTestResultSchema.infer

export const LDAPCheckAccessSchema = type({
  'has_search_permission?': 'boolean',
  access: PolicyTestResultSchema,
})
  .describe("Base serializer class which doesn't implement create/update methods")
  .configure({ ref: 'LDAPCheckAccess' })

export type LDAPCheckAccess = typeof LDAPCheckAccessSchema.infer

export const LDAPDebugSchema = type({
  user: type(type({ '[string]': 'unknown' })).array(),
  group: type(type({ '[string]': 'unknown' })).array(),
  membership: type(type({ '[string]': 'unknown' })).array(),
}).configure({ ref: 'LDAPDebug' })

export type LDAPDebug = typeof LDAPDebugSchema.infer

export const LDAPOutpostConfigSchema = type({
  pk: 'number.integer',
  name: 'string',
  'base_dn?': type('string').describe('DN under which objects are accessible.'),
  bind_flow_slug: 'string',
  unbind_flow_slug: type('string | null').describe(
    "Get slug for unbind flow, defaulting to brand's default flow.",
  ),
  application_slug: type('string').describe(
    'Prioritize backchannel slug over direct application slug',
  ),
  'certificate?': 'string.uuid | null',
  'tls_server_name?': 'string',
  'uid_start_number?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    "The start for uidNumbers, this number is added to the user.pk to make sure that the numbers aren't too low for POSIX users. Default is 2000 to ensure that we don't collide with local users uidNumber",
  ),
  'gid_start_number?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    "The start for gidNumbers, this number is added to a number generated from the group.pk to make sure that the numbers aren't too low for POSIX groups. Default is 4000 to ensure that we don't collide with local groups or users primary groups gidNumber",
  ),
  'search_mode?': LDAPAPIAccessModeSchema,
  'bind_mode?': LDAPAPIAccessModeSchema,
  'mfa_support?': type('boolean').describe(
    'When enabled, code-based multi-factor authentication can be used by appending a semicolon and the TOTP code to the password. This should only be enabled if all users that will bind to this provider have a TOTP device configured, as otherwise a password may incorrectly be rejected if it contains a semicolon.',
  ),
})
  .describe('LDAPProvider Serializer')
  .configure({ ref: 'LDAPOutpostConfig' })

export type LDAPOutpostConfig = typeof LDAPOutpostConfigSchema.infer

export const LDAPProviderSchema = type({
  pk: 'number.integer',
  name: 'string',
  'authentication_flow?': type('string.uuid | null').describe(
    'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
  ),
  authorization_flow: type('string.uuid').describe('Flow used when authorizing this provider.'),
  invalidation_flow: type('string.uuid').describe('Flow used ending the session from a provider.'),
  'property_mappings?': 'string.uuid[]',
  component: type('string').describe('Get object component so that we know how to edit the object'),
  assigned_application_slug: type('string | null').describe(
    'Internal application name, used in URLs.',
  ),
  assigned_application_name: type('string | null').describe("Application's display Name."),
  assigned_backchannel_application_slug: type('string | null').describe(
    'Internal application name, used in URLs.',
  ),
  assigned_backchannel_application_name: type('string | null').describe(
    "Application's display Name.",
  ),
  verbose_name: type('string').describe("Return object's verbose_name"),
  verbose_name_plural: type('string').describe("Return object's plural verbose_name"),
  meta_model_name: type('string').describe('Return internal model name'),
  'base_dn?': type('string').describe('DN under which objects are accessible.'),
  'certificate?': 'string.uuid | null',
  'tls_server_name?': 'string',
  'uid_start_number?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    "The start for uidNumbers, this number is added to the user.pk to make sure that the numbers aren't too low for POSIX users. Default is 2000 to ensure that we don't collide with local users uidNumber",
  ),
  'gid_start_number?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    "The start for gidNumbers, this number is added to a number generated from the group.pk to make sure that the numbers aren't too low for POSIX groups. Default is 4000 to ensure that we don't collide with local groups or users primary groups gidNumber",
  ),
  outpost_set: 'string[]',
  'search_mode?': LDAPAPIAccessModeSchema,
  'bind_mode?': LDAPAPIAccessModeSchema,
  'mfa_support?': type('boolean').describe(
    'When enabled, code-based multi-factor authentication can be used by appending a semicolon and the TOTP code to the password. This should only be enabled if all users that will bind to this provider have a TOTP device configured, as otherwise a password may incorrectly be rejected if it contains a semicolon.',
  ),
})
  .describe('LDAPProvider Serializer')
  .configure({ ref: 'LDAPProvider' })

export type LDAPProvider = typeof LDAPProviderSchema.infer

export const LDAPProviderRequestSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'authentication_flow?': type('string.uuid | null').describe(
    'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
  ),
  authorization_flow: type('string.uuid').describe('Flow used when authorizing this provider.'),
  invalidation_flow: type('string.uuid').describe('Flow used ending the session from a provider.'),
  'property_mappings?': 'string.uuid[]',
  'base_dn?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('DN under which objects are accessible.'),
  'certificate?': 'string.uuid | null',
  'tls_server_name?': 'string',
  'uid_start_number?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    "The start for uidNumbers, this number is added to the user.pk to make sure that the numbers aren't too low for POSIX users. Default is 2000 to ensure that we don't collide with local users uidNumber",
  ),
  'gid_start_number?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    "The start for gidNumbers, this number is added to a number generated from the group.pk to make sure that the numbers aren't too low for POSIX groups. Default is 4000 to ensure that we don't collide with local groups or users primary groups gidNumber",
  ),
  'search_mode?': LDAPAPIAccessModeSchema,
  'bind_mode?': LDAPAPIAccessModeSchema,
  'mfa_support?': type('boolean').describe(
    'When enabled, code-based multi-factor authentication can be used by appending a semicolon and the TOTP code to the password. This should only be enabled if all users that will bind to this provider have a TOTP device configured, as otherwise a password may incorrectly be rejected if it contains a semicolon.',
  ),
})
  .describe('LDAPProvider Serializer')
  .configure({ ref: 'LDAPProviderRequest' })

export type LDAPProviderRequest = typeof LDAPProviderRequestSchema.infer

export const ServiceBindMethodEnumSchema = type("'simple' | 'sasl_external'").configure({
  ref: 'ServiceBindMethodEnum',
})

export type ServiceBindMethodEnum = typeof ServiceBindMethodEnumSchema.infer

export const LDAPSourceSchema = type({
  pk: 'string.uuid',
  name: type('string').describe("Source's display Name."),
  slug: type('string')
    .and(/^[-a-zA-Z0-9_]+$/)
    .describe('Internal source name, used in URLs.'),
  'enabled?': 'boolean',
  'promoted?': type('boolean').describe(
    'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
  ),
  'authentication_flow?': type('string.uuid | null').describe(
    'Flow to use when authenticating existing users.',
  ),
  'enrollment_flow?': type('string.uuid | null').describe('Flow to use when enrolling new users.'),
  'user_property_mappings?': 'string.uuid[]',
  'group_property_mappings?': 'string.uuid[]',
  component: type('string').describe('Get object component so that we know how to edit the object'),
  verbose_name: type('string').describe("Return object's verbose_name"),
  verbose_name_plural: type('string').describe("Return object's plural verbose_name"),
  meta_model_name: type('string').describe('Return internal model name'),
  'policy_engine_mode?': PolicyEngineModeSchema,
  'user_matching_mode?': UserMatchingModeEnumSchema.describe(
    'How the source determines if an existing user should be authenticated or a new user enrolled.',
  ),
  managed: type('string | null').describe(
    'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
  ),
  'user_path_template?': 'string',
  'icon?': 'string',
  icon_url: 'string',
  icon_themed_urls: type(ThemedUrlsSchema).or('null'),
  server_uri: 'string.url',
  'peer_certificate?': type('string.uuid | null').describe(
    "Optionally verify the LDAP Server's Certificate against the CA Chain in this keypair.",
  ),
  'client_certificate?': type('string.uuid | null').describe(
    "Client certificate to authenticate against the LDAP Server's Certificate.",
  ),
  'bind_cn?': 'string',
  'service_bind_method?': ServiceBindMethodEnumSchema.describe(
    'Authentication method used for LDAP synchronization and writeback.',
  ),
  'start_tls?': 'boolean',
  'sni?': 'boolean',
  base_dn: 'string',
  'additional_user_dn?': type('string').describe('Prepended to Base DN for User-queries.'),
  'additional_group_dn?': type('string').describe('Prepended to Base DN for Group-queries.'),
  'user_object_filter?': type('string').describe(
    'Consider Objects matching this filter to be Users.',
  ),
  'group_object_filter?': type('string').describe(
    'Consider Objects matching this filter to be Groups.',
  ),
  'group_membership_field?': type('string').describe('Field which contains members of a group.'),
  'user_membership_attribute?': type('string').describe(
    'Attribute which matches the value of `group_membership_field`.',
  ),
  'object_uniqueness_field?': type('string').describe('Field which contains a unique Identifier.'),
  'password_login_update_internal_password?': type('boolean').describe(
    'Update internal authentik password when login succeeds with LDAP',
  ),
  'sync_users?': 'boolean',
  'sync_users_password?': type('boolean').describe(
    'When a user changes their password, sync it back to LDAP. This can only be enabled on a single LDAP source.',
  ),
  'sync_groups?': 'boolean',
  'sync_parent_group?': 'string.uuid | null',
  connectivity: type(type({ '[string]': type({ '[string]': 'string' }) }))
    .or('null')
    .describe('Get cached source connectivity'),
  'lookup_groups_from_user?': type('boolean').describe(
    'Lookup group membership based on a user attribute instead of a group attribute. This allows nested group resolution on systems like FreeIPA and Active Directory',
  ),
  'delete_not_found_objects?': type('boolean').describe(
    'Delete authentik users and groups which were previously supplied by this source, but are now missing from it.',
  ),
  'sync_outgoing_trigger_mode?': SyncOutgoingTriggerModeEnumSchema.describe(
    'When to trigger sync for outgoing providers',
  ),
  'sync_group_hierarchy?': type('boolean').describe(
    'Sync group parentage/hierarchy from LDAP directories.',
  ),
})
  .describe('LDAP Source Serializer')
  .configure({ ref: 'LDAPSource' })

export type LDAPSource = typeof LDAPSourceSchema.infer

export const LDAPSourcePropertyMappingSchema = type({
  pk: 'string.uuid',
  'managed?': type('string | null').describe(
    'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
  ),
  name: 'string',
  expression: 'string',
  component: type('string').describe(
    "Get object's component so that we know how to edit the object",
  ),
  verbose_name: type('string').describe("Return object's verbose_name"),
  verbose_name_plural: type('string').describe("Return object's plural verbose_name"),
  meta_model_name: type('string').describe('Return internal model name'),
})
  .describe('LDAP PropertyMapping Serializer')
  .configure({ ref: 'LDAPSourcePropertyMapping' })

export type LDAPSourcePropertyMapping = typeof LDAPSourcePropertyMappingSchema.infer

export const LDAPSourcePropertyMappingRequestSchema = type({
  'managed?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  )
    .or('null')
    .describe(
      'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
    ),
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  expression: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
})
  .describe('LDAP PropertyMapping Serializer')
  .configure({ ref: 'LDAPSourcePropertyMappingRequest' })

export type LDAPSourcePropertyMappingRequest = typeof LDAPSourcePropertyMappingRequestSchema.infer

export const LDAPSourceRequestSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe("Source's display Name."),
  slug: type('string')
    .and(/^[-a-zA-Z0-9_]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Internal source name, used in URLs.'),
  'enabled?': 'boolean',
  'promoted?': type('boolean').describe(
    'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
  ),
  'authentication_flow?': type('string.uuid | null').describe(
    'Flow to use when authenticating existing users.',
  ),
  'enrollment_flow?': type('string.uuid | null').describe('Flow to use when enrolling new users.'),
  'user_property_mappings?': 'string.uuid[]',
  'group_property_mappings?': 'string.uuid[]',
  'policy_engine_mode?': PolicyEngineModeSchema,
  'user_matching_mode?': UserMatchingModeEnumSchema.describe(
    'How the source determines if an existing user should be authenticated or a new user enrolled.',
  ),
  'user_path_template?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'icon?': 'string',
  server_uri: type('string.url').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'peer_certificate?': type('string.uuid | null').describe(
    "Optionally verify the LDAP Server's Certificate against the CA Chain in this keypair.",
  ),
  'client_certificate?': type('string.uuid | null').describe(
    "Client certificate to authenticate against the LDAP Server's Certificate.",
  ),
  'bind_cn?': 'string',
  'bind_password?': 'string',
  'service_bind_method?': ServiceBindMethodEnumSchema.describe(
    'Authentication method used for LDAP synchronization and writeback.',
  ),
  'start_tls?': 'boolean',
  'sni?': 'boolean',
  base_dn: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'additional_user_dn?': type('string').describe('Prepended to Base DN for User-queries.'),
  'additional_group_dn?': type('string').describe('Prepended to Base DN for Group-queries.'),
  'user_object_filter?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Consider Objects matching this filter to be Users.'),
  'group_object_filter?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Consider Objects matching this filter to be Groups.'),
  'group_membership_field?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Field which contains members of a group.'),
  'user_membership_attribute?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Attribute which matches the value of `group_membership_field`.'),
  'object_uniqueness_field?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Field which contains a unique Identifier.'),
  'password_login_update_internal_password?': type('boolean').describe(
    'Update internal authentik password when login succeeds with LDAP',
  ),
  'sync_users?': 'boolean',
  'sync_users_password?': type('boolean').describe(
    'When a user changes their password, sync it back to LDAP. This can only be enabled on a single LDAP source.',
  ),
  'sync_groups?': 'boolean',
  'sync_parent_group?': 'string.uuid | null',
  'lookup_groups_from_user?': type('boolean').describe(
    'Lookup group membership based on a user attribute instead of a group attribute. This allows nested group resolution on systems like FreeIPA and Active Directory',
  ),
  'delete_not_found_objects?': type('boolean').describe(
    'Delete authentik users and groups which were previously supplied by this source, but are now missing from it.',
  ),
  'sync_outgoing_trigger_mode?': SyncOutgoingTriggerModeEnumSchema.describe(
    'When to trigger sync for outgoing providers',
  ),
  'sync_group_hierarchy?': type('boolean').describe(
    'Sync group parentage/hierarchy from LDAP directories.',
  ),
})
  .describe('LDAP Source Serializer')
  .configure({ ref: 'LDAPSourceRequest' })

export type LDAPSourceRequest = typeof LDAPSourceRequestSchema.infer

export const LangEnumSchema = type
  .enumerated(
    'af',
    'ar',
    'ar-dz',
    'ast',
    'az',
    'be',
    'bg',
    'bn',
    'br',
    'bs',
    'ca',
    'ckb',
    'cs',
    'cy',
    'da',
    'de',
    'dsb',
    'el',
    'en',
    'en-au',
    'en-gb',
    'eo',
    'es',
    'es-ar',
    'es-co',
    'es-mx',
    'es-ni',
    'es-ve',
    'et',
    'eu',
    'fa',
    'fi',
    'fr',
    'fy',
    'ga',
    'gd',
    'gl',
    'he',
    'hi',
    'hr',
    'hsb',
    'hu',
    'hy',
    'ia',
    'id',
    'ig',
    'io',
    'is',
    'it',
    'ja',
    'ka',
    'kab',
    'kk',
    'km',
    'kn',
    'ko',
    'ky',
    'lb',
    'lt',
    'lv',
    'mk',
    'ml',
    'mn',
    'mr',
    'ms',
    'my',
    'nb',
    'ne',
    'nl',
    'nn',
    'os',
    'pa',
    'pl',
    'pt',
    'pt-br',
    'ro',
    'ru',
    'sk',
    'sl',
    'sq',
    'sr',
    'sr-latn',
    'sv',
    'sw',
    'ta',
    'te',
    'tg',
    'th',
    'tk',
    'tr',
    'tt',
    'udm',
    'ug',
    'uk',
    'ur',
    'uz',
    'vi',
    'zh-hans',
    'zh-hant',
  )
  .configure({ ref: 'LangEnum' })

export type LangEnum = typeof LangEnumSchema.infer

export const LastTaskStatusEnumSchema = type(
  "'waiting_for_dependencies' | 'queued' | 'consumed' | 'preprocess' | 'running' | 'postprocess' | 'rejected' | 'done' | 'info' | 'warning' | 'error'",
).configure({ ref: 'LastTaskStatusEnum' })

export type LastTaskStatusEnum = typeof LastTaskStatusEnumSchema.infer

export const LicenseSchema = type({
  license_uuid: 'string.uuid',
  name: 'string',
  key: 'string',
  expiry: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  internal_users: 'number.integer',
  external_users: 'number.integer',
})
  .describe('License Serializer')
  .configure({ ref: 'License' })

export type License = typeof LicenseSchema.infer

export const LicenseFlagsEnumSchema = type("'trial' | 'non_production'").configure({
  ref: 'LicenseFlagsEnum',
})

export type LicenseFlagsEnum = typeof LicenseFlagsEnumSchema.infer

export const LicenseRequestSchema = type({
  key: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
})
  .describe('License Serializer')
  .configure({ ref: 'LicenseRequest' })

export type LicenseRequest = typeof LicenseRequestSchema.infer

export const LicenseSummaryStatusEnumSchema = type(
  "'unlicensed' | 'valid' | 'expired' | 'expiry_soon' | 'limit_exceeded_admin' | 'limit_exceeded_user' | 'read_only'",
).configure({ ref: 'LicenseSummaryStatusEnum' })

export type LicenseSummaryStatusEnum = typeof LicenseSummaryStatusEnumSchema.infer

export const LicenseSummarySchema = type({
  internal_users: 'number.integer',
  external_users: 'number.integer',
  status: LicenseSummaryStatusEnumSchema,
  latest_valid: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  license_flags: type(LicenseFlagsEnumSchema).array(),
})
  .describe('Serializer for license status')
  .configure({ ref: 'LicenseSummary' })

export type LicenseSummary = typeof LicenseSummarySchema.infer

export const LicenseUserCountRangeSchema = type({
  start: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  end: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  interval: 'string | null',
  internal_users_added: 'number.integer',
  external_users_added: 'number.integer',
})
  .describe('Counts of active users added within a date range.')
  .configure({ ref: 'LicenseUserCountRange' })

export type LicenseUserCountRange = typeof LicenseUserCountRangeSchema.infer

export const LicenseUserCountsSchema = type({
  active_internal_users: 'number.integer',
  active_external_users: 'number.integer',
  ranges: type(LicenseUserCountRangeSchema).array(),
})
  .describe('Current active user totals and counts for requested date ranges.')
  .configure({ ref: 'LicenseUserCounts' })

export type LicenseUserCounts = typeof LicenseUserCountsSchema.infer

export const LifecycleIterationStateEnumSchema = type(
  "'REVIEWED' | 'PENDING' | 'OVERDUE' | 'CANCELED'",
).configure({ ref: 'LifecycleIterationStateEnum' })

export type LifecycleIterationStateEnum = typeof LifecycleIterationStateEnumSchema.infer

export const ReviewSchema = type({
  id: 'string.uuid',
  iteration: 'string.uuid',
  reviewer: PartialUserSchema,
  timestamp: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'note?': 'string | null',
})
  .describe(
    'Mixin to validate that a valid enterprise license\nexists before allowing to save the object',
  )
  .configure({ ref: 'Review' })

export type Review = typeof ReviewSchema.infer

export const RelatedRuleSchema = type({
  'id?': 'string.uuid',
  name: 'string',
  reviewer_groups: type(PartialGroupSchema).array(),
  min_reviewers: 'number.integer',
  reviewers: type(PartialUserSchema).array(),
})
  .describe(
    'Mixin to validate that a valid enterprise license\nexists before allowing to save the object',
  )
  .configure({ ref: 'RelatedRule' })

export type RelatedRule = typeof RelatedRuleSchema.infer

export const LifecycleIterationSchema = type({
  id: 'string.uuid',
  content_type: ContentTypeEnumSchema,
  object_id: 'string',
  object_verbose: 'string',
  object_admin_url: 'string',
  state: LifecycleIterationStateEnumSchema,
  opened_on: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  grace_period_end: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  next_review_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  reviews: type(ReviewSchema).array(),
  rule: RelatedRuleSchema,
  user_can_review: 'boolean',
})
  .describe(
    'Mixin to validate that a valid enterprise license\nexists before allowing to save the object',
  )
  .configure({ ref: 'LifecycleIteration' })

export type LifecycleIteration = typeof LifecycleIterationSchema.infer

export const LifecycleIterationRequestSchema = type({ content_type: ContentTypeEnumSchema })
  .describe(
    'Mixin to validate that a valid enterprise license\nexists before allowing to save the object',
  )
  .configure({ ref: 'LifecycleIterationRequest' })

export type LifecycleIterationRequest = typeof LifecycleIterationRequestSchema.infer

export const LifecycleRuleSchema = type({
  id: 'string.uuid',
  name: 'string',
  content_type: ContentTypeEnumSchema,
  'object_id?': 'string | null',
  'interval?': 'string',
  'grace_period?': 'string',
  'reviewer_groups?': 'string.uuid[]',
  reviewer_groups_obj: type(PartialGroupSchema).array(),
  'min_reviewers?': 'number.integer >= 0 & number.integer <= 32767',
  'min_reviewers_is_per_group?': 'boolean',
  reviewers: 'string.uuid[]',
  reviewers_obj: type(PartialUserSchema).array(),
  'notification_transports?': type('string.uuid[]').describe(
    'Select which transports should be used to notify the reviewers. If none are selected, the notification will only be shown in the authentik UI.',
  ),
  target_verbose: 'string',
})
  .describe(
    'Mixin to validate that a valid enterprise license\nexists before allowing to save the object',
  )
  .configure({ ref: 'LifecycleRule' })

export type LifecycleRule = typeof LifecycleRuleSchema.infer

export const LifecycleRuleRequestSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  content_type: ContentTypeEnumSchema,
  'object_id?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  ).or('null'),
  'interval?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'grace_period?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'reviewer_groups?': 'string.uuid[]',
  'min_reviewers?': 'number.integer >= 0 & number.integer <= 32767',
  'min_reviewers_is_per_group?': 'boolean',
  reviewers: 'string.uuid[]',
  'notification_transports?': type('string.uuid[]').describe(
    'Select which transports should be used to notify the reviewers. If none are selected, the notification will only be shown in the authentik UI.',
  ),
})
  .describe(
    'Mixin to validate that a valid enterprise license\nexists before allowing to save the object',
  )
  .configure({ ref: 'LifecycleRuleRequest' })

export type LifecycleRuleRequest = typeof LifecycleRuleRequestSchema.infer

export const LinkSchema = type({ link: 'string' })
  .describe('Returns a single link')
  .configure({ ref: 'Link' })

export type Link = typeof LinkSchema.infer

export const MDMConfigRequestSchema = type({
  platform: DeviceFactsOSFamilySchema,
  enrollment_token: 'string.uuid',
})
  .describe("Base serializer class which doesn't implement create/update methods")
  .configure({ ref: 'MDMConfigRequest' })

export type MDMConfigRequest = typeof MDMConfigRequestSchema.infer

export const MDMConfigResponseSchema = type({
  config: 'string',
  mime_type: 'string',
  filename: 'string',
})
  .describe("Base serializer class which doesn't implement create/update methods")
  .configure({ ref: 'MDMConfigResponse' })

export type MDMConfigResponse = typeof MDMConfigResponseSchema.infer

export const MatchingModeEnumSchema = type("'strict' | 'regex'").configure({
  ref: 'MatchingModeEnum',
})

export type MatchingModeEnum = typeof MatchingModeEnumSchema.infer

export const MicrosoftEntraProviderSchema = type({
  pk: 'number.integer',
  name: 'string',
  'property_mappings?': 'string.uuid[]',
  'property_mappings_group?': type('string.uuid[]').describe(
    'Property mappings used for group creation/updating.',
  ),
  component: type('string').describe('Get object component so that we know how to edit the object'),
  assigned_backchannel_application_slug: type('string | null').describe(
    'Internal application name, used in URLs.',
  ),
  assigned_backchannel_application_name: type('string | null').describe(
    "Application's display Name.",
  ),
  verbose_name: type('string').describe("Return object's verbose_name"),
  verbose_name_plural: type('string').describe("Return object's plural verbose_name"),
  meta_model_name: type('string').describe('Return internal model name'),
  client_id: 'string',
  tenant_id: 'string',
  'exclude_users_service_account?': 'boolean',
  'group_filters?': type('string.uuid[]').describe(
    'Group filters used to define sync-scope for groups.',
  ),
  'user_delete_action?': OutgoingSyncDeleteActionSchema,
  'group_delete_action?': OutgoingSyncDeleteActionSchema,
  'sync_page_size?': type('number.integer >= 1 & number.integer <= 2147483647').describe(
    'Controls the number of objects synced in a single task',
  ),
  'discovery_enabled?': type('boolean').describe(
    'When enabled, authentik will attempt to discover existing resources in the remote system.',
  ),
  'sync_page_timeout?': type('string').describe('Timeout for synchronization of a single page'),
  'dry_run?': type('boolean').describe(
    'When enabled, provider will not modify or create objects in the remote system.',
  ),
})
  .describe('MicrosoftEntraProvider Serializer')
  .configure({ ref: 'MicrosoftEntraProvider' })

export type MicrosoftEntraProvider = typeof MicrosoftEntraProviderSchema.infer

export const MicrosoftEntraProviderGroupSchema = type({
  id: 'string.uuid',
  microsoft_id: 'string',
  group: 'string.uuid',
  group_obj: PartialGroupSchema,
  provider: 'number.integer',
  attributes: type({ '[string]': 'unknown' }),
})
  .describe('MicrosoftEntraProviderGroup Serializer')
  .configure({ ref: 'MicrosoftEntraProviderGroup' })

export type MicrosoftEntraProviderGroup = typeof MicrosoftEntraProviderGroupSchema.infer

export const MicrosoftEntraProviderGroupRequestSchema = type({
  microsoft_id: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  group: 'string.uuid',
  provider: 'number.integer',
})
  .describe('MicrosoftEntraProviderGroup Serializer')
  .configure({ ref: 'MicrosoftEntraProviderGroupRequest' })

export type MicrosoftEntraProviderGroupRequest =
  typeof MicrosoftEntraProviderGroupRequestSchema.infer

export const MicrosoftEntraProviderMappingSchema = type({
  pk: 'string.uuid',
  'managed?': type('string | null').describe(
    'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
  ),
  name: 'string',
  expression: 'string',
  component: type('string').describe(
    "Get object's component so that we know how to edit the object",
  ),
  verbose_name: type('string').describe("Return object's verbose_name"),
  verbose_name_plural: type('string').describe("Return object's plural verbose_name"),
  meta_model_name: type('string').describe('Return internal model name'),
})
  .describe('MicrosoftEntraProviderMapping Serializer')
  .configure({ ref: 'MicrosoftEntraProviderMapping' })

export type MicrosoftEntraProviderMapping = typeof MicrosoftEntraProviderMappingSchema.infer

export const MicrosoftEntraProviderMappingRequestSchema = type({
  'managed?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  )
    .or('null')
    .describe(
      'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
    ),
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  expression: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
})
  .describe('MicrosoftEntraProviderMapping Serializer')
  .configure({ ref: 'MicrosoftEntraProviderMappingRequest' })

export type MicrosoftEntraProviderMappingRequest =
  typeof MicrosoftEntraProviderMappingRequestSchema.infer

export const MicrosoftEntraProviderRequestSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'property_mappings?': 'string.uuid[]',
  'property_mappings_group?': type('string.uuid[]').describe(
    'Property mappings used for group creation/updating.',
  ),
  client_id: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  client_secret: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  tenant_id: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'exclude_users_service_account?': 'boolean',
  'group_filters?': type('string.uuid[]').describe(
    'Group filters used to define sync-scope for groups.',
  ),
  'user_delete_action?': OutgoingSyncDeleteActionSchema,
  'group_delete_action?': OutgoingSyncDeleteActionSchema,
  'sync_page_size?': type('number.integer >= 1 & number.integer <= 2147483647').describe(
    'Controls the number of objects synced in a single task',
  ),
  'discovery_enabled?': type('boolean').describe(
    'When enabled, authentik will attempt to discover existing resources in the remote system.',
  ),
  'sync_page_timeout?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Timeout for synchronization of a single page'),
  'dry_run?': type('boolean').describe(
    'When enabled, provider will not modify or create objects in the remote system.',
  ),
})
  .describe('MicrosoftEntraProvider Serializer')
  .configure({ ref: 'MicrosoftEntraProviderRequest' })

export type MicrosoftEntraProviderRequest = typeof MicrosoftEntraProviderRequestSchema.infer

export const MicrosoftEntraProviderUserSchema = type({
  id: 'string.uuid',
  microsoft_id: 'string',
  user: 'number.integer',
  user_obj: PartialUserSchema,
  provider: 'number.integer',
  attributes: type({ '[string]': 'unknown' }),
})
  .describe('MicrosoftEntraProviderUser Serializer')
  .configure({ ref: 'MicrosoftEntraProviderUser' })

export type MicrosoftEntraProviderUser = typeof MicrosoftEntraProviderUserSchema.infer

export const MicrosoftEntraProviderUserRequestSchema = type({
  microsoft_id: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  user: 'number.integer',
  provider: 'number.integer',
})
  .describe('MicrosoftEntraProviderUser Serializer')
  .configure({ ref: 'MicrosoftEntraProviderUserRequest' })

export type MicrosoftEntraProviderUserRequest = typeof MicrosoftEntraProviderUserRequestSchema.infer

export const MicrosoftIntuneConnectorSchema = type({
  'connector_uuid?': 'string.uuid',
  name: 'string',
  'enabled?': 'boolean',
  component: type('string').describe('Get object component so that we know how to edit the object'),
  verbose_name: type('string').describe("Return object's verbose_name"),
  verbose_name_plural: type('string').describe("Return object's plural verbose_name"),
  meta_model_name: type('string').describe('Return internal model name'),
  client_id: 'string',
  tenant_id: 'string',
  'certificate_authorities?': type('string.uuid[]').describe(
    'Certificate authorities which issue device certificates via Intune (Cloud PKI, SCEP or PKCS profiles), used by the endpoint stage to validate certificates. This option has a higher priority than the `client_certificate` option on `Brand`.',
  ),
})
  .describe('MicrosoftIntuneConnector Serializer')
  .configure({ ref: 'MicrosoftIntuneConnector' })

export type MicrosoftIntuneConnector = typeof MicrosoftIntuneConnectorSchema.infer

export const MicrosoftIntuneConnectorRequestSchema = type({
  'connector_uuid?': 'string.uuid',
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'enabled?': 'boolean',
  client_id: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  client_secret: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  tenant_id: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'certificate_authorities?': type('string.uuid[]').describe(
    'Certificate authorities which issue device certificates via Intune (Cloud PKI, SCEP or PKCS profiles), used by the endpoint stage to validate certificates. This option has a higher priority than the `client_certificate` option on `Brand`.',
  ),
})
  .describe('MicrosoftIntuneConnector Serializer')
  .configure({ ref: 'MicrosoftIntuneConnectorRequest' })

export type MicrosoftIntuneConnectorRequest = typeof MicrosoftIntuneConnectorRequestSchema.infer

export const UserAttributeEnumSchema = type("'username' | 'email'").configure({
  ref: 'UserAttributeEnum',
})

export type UserAttributeEnum = typeof UserAttributeEnumSchema.infer

export const MutualTLSStageSchema = type({
  pk: 'string.uuid',
  name: 'string',
  component: type('string').describe('Get object type so that we know how to edit the object'),
  verbose_name: type('string').describe("Return object's verbose_name"),
  verbose_name_plural: type('string').describe("Return object's plural verbose_name"),
  meta_model_name: type('string').describe('Return internal model name'),
  flow_set: type(FlowSetSchema).array(),
  mode: StageModeEnumSchema,
  'certificate_authorities?': type('string.uuid[]').describe(
    'Configure certificate authorities to validate the certificate against. This option has a higher priority than the `client_certificate` option on `Brand`.',
  ),
  cert_attribute: CertAttributeEnumSchema,
  user_attribute: UserAttributeEnumSchema,
})
  .describe('MutualTLSStage Serializer')
  .configure({ ref: 'MutualTLSStage' })

export type MutualTLSStage = typeof MutualTLSStageSchema.infer

export const MutualTLSStageRequestSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  mode: StageModeEnumSchema,
  'certificate_authorities?': type('string.uuid[]').describe(
    'Configure certificate authorities to validate the certificate against. This option has a higher priority than the `client_certificate` option on `Brand`.',
  ),
  cert_attribute: CertAttributeEnumSchema,
  user_attribute: UserAttributeEnumSchema,
})
  .describe('MutualTLSStage Serializer')
  .configure({ ref: 'MutualTLSStageRequest' })

export type MutualTLSStageRequest = typeof MutualTLSStageRequestSchema.infer

export const NetworkBindingEnumSchema = type(
  "'no_binding' | 'bind_asn' | 'bind_asn_network' | 'bind_asn_network_ip'",
).configure({ ref: 'NetworkBindingEnum' })

export type NetworkBindingEnum = typeof NetworkBindingEnumSchema.infer

export const SeverityEnumSchema = type("'notice' | 'warning' | 'alert'").configure({
  ref: 'SeverityEnum',
})

export type SeverityEnum = typeof SeverityEnumSchema.infer

export const NotificationSchema = type({
  pk: 'string.uuid',
  severity: SeverityEnumSchema,
  body: 'string',
  'hyperlink?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
    ),
  ).or('null'),
  'hyperlink_label?': 'string | null',
  created: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'event?': EventSchema,
  'seen?': 'boolean',
})
  .describe('Notification Serializer')
  .configure({ ref: 'Notification' })

export type Notification = typeof NotificationSchema.infer

export const NotificationModeEnumSchema = type(
  "'all' | 'direct' | 'random_min_reviewers'",
).configure({ ref: 'NotificationModeEnum' })

export type NotificationModeEnum = typeof NotificationModeEnumSchema.infer

export const NotificationRequestSchema = type({
  'hyperlink?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
    ),
  ).or('null'),
  'hyperlink_label?': 'string | null',
  'event?': EventRequestSchema,
  'seen?': 'boolean',
})
  .describe('Notification Serializer')
  .configure({ ref: 'NotificationRequest' })

export type NotificationRequest = typeof NotificationRequestSchema.infer

export const NotificationRuleSchema = type({
  pk: 'string.uuid',
  name: 'string',
  'transports?': type('string.uuid[]').describe(
    'Select which transports should be used to notify the user. If none are selected, the notification will only be shown in the authentik UI.',
  ),
  'severity?': SeverityEnumSchema.describe(
    'Controls which severity level the created notifications will have.',
  ),
  'destination_group?': type('string.uuid | null').describe(
    "Define which group of users this notification should be sent and shown to. If left empty, Notification won't ben sent.",
  ),
  destination_group_obj: type(GroupSchema).or('null'),
  'destination_event_user?': type('boolean').describe(
    'When enabled, notification will be sent to user the user that triggered the event.When destination_group is configured, notification is sent to both.',
  ),
})
  .describe('NotificationRule Serializer')
  .configure({ ref: 'NotificationRule' })

export type NotificationRule = typeof NotificationRuleSchema.infer

export const NotificationRuleRequestSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'transports?': type('string.uuid[]').describe(
    'Select which transports should be used to notify the user. If none are selected, the notification will only be shown in the authentik UI.',
  ),
  'severity?': SeverityEnumSchema.describe(
    'Controls which severity level the created notifications will have.',
  ),
  'destination_group?': type('string.uuid | null').describe(
    "Define which group of users this notification should be sent and shown to. If left empty, Notification won't ben sent.",
  ),
  'destination_event_user?': type('boolean').describe(
    'When enabled, notification will be sent to user the user that triggered the event.When destination_group is configured, notification is sent to both.',
  ),
})
  .describe('NotificationRule Serializer')
  .configure({ ref: 'NotificationRuleRequest' })

export type NotificationRuleRequest = typeof NotificationRuleRequestSchema.infer

export const TransportModeEnumSchema = type(
  "'local' | 'webhook' | 'webhook_slack' | 'email'",
).configure({ ref: 'TransportModeEnum' })

export type TransportModeEnum = typeof TransportModeEnumSchema.infer

export const NotificationTransportSchema = type({
  pk: 'string.uuid',
  name: 'string',
  'mode?': TransportModeEnumSchema,
  mode_verbose: type('string').describe('Return selected mode with a UI Label'),
  'webhook_url?': 'string.url',
  'webhook_ca?': type('string.uuid | null').describe(
    'When set, the selected certificate is used to validate the certificate of the webhook server.',
  ),
  'webhook_mapping_body?': type('string.uuid | null').describe(
    'Customize the body of the request. Mapping should return data that is JSON-serializable.',
  ),
  'webhook_mapping_headers?': type('string.uuid | null').describe(
    'Configure additional headers to be sent. Mapping should return a dictionary of key-value pairs',
  ),
  'email_subject_prefix?': 'string',
  'email_template?': 'string',
  'send_once?': type('boolean').describe(
    'Only send notification once, for example when sending a webhook into a chat channel.',
  ),
})
  .describe('NotificationTransport Serializer')
  .configure({ ref: 'NotificationTransport' })

export type NotificationTransport = typeof NotificationTransportSchema.infer

export const NotificationTransportRequestSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'mode?': TransportModeEnumSchema,
  'webhook_url?': 'string.url',
  'webhook_ca?': type('string.uuid | null').describe(
    'When set, the selected certificate is used to validate the certificate of the webhook server.',
  ),
  'webhook_mapping_body?': type('string.uuid | null').describe(
    'Customize the body of the request. Mapping should return data that is JSON-serializable.',
  ),
  'webhook_mapping_headers?': type('string.uuid | null').describe(
    'Configure additional headers to be sent. Mapping should return a dictionary of key-value pairs',
  ),
  'email_subject_prefix?': 'string',
  'email_template?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'send_once?': type('boolean').describe(
    'Only send notification once, for example when sending a webhook into a chat channel.',
  ),
})
  .describe('NotificationTransport Serializer')
  .configure({ ref: 'NotificationTransportRequest' })

export type NotificationTransportRequest = typeof NotificationTransportRequestSchema.infer

export const NotificationTransportTestSchema = type({ messages: 'string[]' })
  .describe('Notification test serializer')
  .configure({ ref: 'NotificationTransportTest' })

export type NotificationTransportTest = typeof NotificationTransportTestSchema.infer

export const NotificationWebhookMappingSchema = type({
  pk: 'string.uuid',
  name: 'string',
  expression: 'string',
})
  .describe('NotificationWebhookMapping Serializer')
  .configure({ ref: 'NotificationWebhookMapping' })

export type NotificationWebhookMapping = typeof NotificationWebhookMappingSchema.infer

export const NotificationWebhookMappingRequestSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  expression: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
})
  .describe('NotificationWebhookMapping Serializer')
  .configure({ ref: 'NotificationWebhookMappingRequest' })

export type NotificationWebhookMappingRequest = typeof NotificationWebhookMappingRequestSchema.infer

export const OAuth2DynamicClientRegistrationSchema = type({
  pbm_uuid: 'string.uuid',
  provider: 'number.integer',
  'default_application_group?': type('string').describe(
    'Group to assign to automatically created applications.',
  ),
  'override_authorization_flow?': type('string.uuid | null').describe(
    'Authorization flow applied to dynamically registered clients.',
  ),
  'override_invalidation_flow?': 'string.uuid | null',
  'override_property_mappings?': type('string.uuid[]').describe(
    'Scope mappings applied to dynamically registered clients.',
  ),
  'access_token_validity?': type('string').describe(
    'Maximum access token validity for registered clients (Format: hours=1;minutes=2;seconds=3).',
  ),
  'refresh_token_validity?': type('string').describe(
    'Maximum refresh token validity for registered clients (Format: hours=1;minutes=2;seconds=3).',
  ),
  'allowed_grant_types?': type(GrantTypeEnumSchema)
    .array()
    .describe('If empty, all grant types are allowed.'),
  'policy_engine_mode?': PolicyEngineModeSchema,
})
  .describe('Serializer for OAuth2DynamicClientRegistration')
  .configure({ ref: 'OAuth2DynamicClientRegistration' })

export type OAuth2DynamicClientRegistration = typeof OAuth2DynamicClientRegistrationSchema.infer

export const OAuth2DynamicClientRegistrationRequestSchema = type({
  provider: 'number.integer',
  'default_application_group?': type('string').describe(
    'Group to assign to automatically created applications.',
  ),
  'override_authorization_flow?': type('string.uuid | null').describe(
    'Authorization flow applied to dynamically registered clients.',
  ),
  'override_invalidation_flow?': 'string.uuid | null',
  'override_property_mappings?': type('string.uuid[]').describe(
    'Scope mappings applied to dynamically registered clients.',
  ),
  'access_token_validity?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      'Maximum access token validity for registered clients (Format: hours=1;minutes=2;seconds=3).',
    ),
  'refresh_token_validity?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      'Maximum refresh token validity for registered clients (Format: hours=1;minutes=2;seconds=3).',
    ),
  'allowed_grant_types?': type(GrantTypeEnumSchema)
    .array()
    .describe('If empty, all grant types are allowed.'),
  'policy_engine_mode?': PolicyEngineModeSchema,
})
  .describe('Serializer for OAuth2DynamicClientRegistration')
  .configure({ ref: 'OAuth2DynamicClientRegistrationRequest' })

export type OAuth2DynamicClientRegistrationRequest =
  typeof OAuth2DynamicClientRegistrationRequestSchema.infer

export const RedirectURITypeEnumSchema = type("'authorization' | 'logout'").configure({
  ref: 'RedirectURITypeEnum',
})

export type RedirectURITypeEnum = typeof RedirectURITypeEnumSchema.infer

export const RedirectURISchema = type({
  matching_mode: MatchingModeEnumSchema,
  url: 'string',
  'redirect_uri_type?': RedirectURITypeEnumSchema,
})
  .describe('A single allowed redirect URI entry')
  .configure({ ref: 'RedirectURI' })

export type RedirectURI = typeof RedirectURISchema.infer

export const OAuth2ProviderLogoutMethodEnumSchema = type(
  "'backchannel' | 'frontchannel'",
).configure({ ref: 'OAuth2ProviderLogoutMethodEnum' })

export type OAuth2ProviderLogoutMethodEnum = typeof OAuth2ProviderLogoutMethodEnumSchema.infer

export const SubModeEnumSchema = type(
  "'hashed_user_id' | 'user_id' | 'user_uuid' | 'user_username' | 'user_email' | 'user_upn'",
).configure({ ref: 'SubModeEnum' })

export type SubModeEnum = typeof SubModeEnumSchema.infer

export const OAuth2ProviderSchema = type({
  pk: 'number.integer',
  name: 'string',
  'authentication_flow?': type('string.uuid | null').describe(
    'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
  ),
  authorization_flow: type('string.uuid').describe('Flow used when authorizing this provider.'),
  invalidation_flow: type('string.uuid').describe('Flow used ending the session from a provider.'),
  'property_mappings?': 'string.uuid[]',
  component: type('string').describe('Get object component so that we know how to edit the object'),
  assigned_application_slug: type('string | null').describe(
    'Internal application name, used in URLs.',
  ),
  assigned_application_name: type('string | null').describe("Application's display Name."),
  assigned_backchannel_application_slug: type('string | null').describe(
    'Internal application name, used in URLs.',
  ),
  assigned_backchannel_application_name: type('string | null').describe(
    "Application's display Name.",
  ),
  verbose_name: type('string').describe("Return object's verbose_name"),
  verbose_name_plural: type('string').describe("Return object's plural verbose_name"),
  meta_model_name: type('string').describe('Return internal model name'),
  'client_type?': ClientTypeEnumSchema.describe(
    'Confidential clients are capable of maintaining the confidentiality of their credentials. Public clients are incapable',
  ),
  'grant_types?': type(GrantTypeEnumSchema).array(),
  'client_id?': type('string').narrow(
    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
  ),
  'client_secret?': type('string').narrow(
    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
  ),
  'access_code_validity?': type('string').describe(
    'Access codes not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
  ),
  'access_token_validity?': type('string').describe(
    'Tokens not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
  ),
  'refresh_token_validity?': type('string').describe(
    'Tokens not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
  ),
  'refresh_token_threshold?': type('string').describe(
    'When refreshing a token, if the refresh token is valid for less than this duration, it will be renewed. When set to seconds=0, token will always be renewed. (Format: hours=1;minutes=2;seconds=3).',
  ),
  'include_claims_in_id_token?': type('boolean').describe(
    "Include User claims from scopes in the id_token, for applications that don't access the userinfo endpoint.",
  ),
  'signing_key?': type('string.uuid | null').describe('Key used to sign the tokens.'),
  'encryption_key?': type('string.uuid | null').describe(
    'Key used to encrypt the tokens. When set, tokens will be encrypted and returned as JWEs.',
  ),
  redirect_uris: type(RedirectURISchema).array(),
  'logout_uri?': 'string.url',
  'logout_method?': OAuth2ProviderLogoutMethodEnumSchema.describe(
    'Backchannel logs out with server to server calls. Frontchannel uses iframes in your browser',
  ),
  'sub_mode?': SubModeEnumSchema.describe(
    'Configure what data should be used as unique User Identifier. For most cases, the default should be fine.',
  ),
  'issuer_mode?': IssuerModeEnumSchema.describe(
    'Configure how the issuer field of the ID Token should be filled.',
  ),
  'jwt_federation_sources?': 'string.uuid[]',
  'jwt_federation_providers?': 'number.integer[]',
})
  .describe('OAuth2Provider Serializer')
  .configure({ ref: 'OAuth2Provider' })

export type OAuth2Provider = typeof OAuth2ProviderSchema.infer

export const RedirectURIRequestSchema = type({
  matching_mode: MatchingModeEnumSchema,
  url: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'redirect_uri_type?': RedirectURITypeEnumSchema,
})
  .describe('A single allowed redirect URI entry')
  .configure({ ref: 'RedirectURIRequest' })

export type RedirectURIRequest = typeof RedirectURIRequestSchema.infer

export const OAuth2ProviderRequestSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'authentication_flow?': type('string.uuid | null').describe(
    'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
  ),
  authorization_flow: type('string.uuid').describe('Flow used when authorizing this provider.'),
  invalidation_flow: type('string.uuid').describe('Flow used ending the session from a provider.'),
  'property_mappings?': 'string.uuid[]',
  'client_type?': ClientTypeEnumSchema.describe(
    'Confidential clients are capable of maintaining the confidentiality of their credentials. Public clients are incapable',
  ),
  'grant_types?': type(GrantTypeEnumSchema).array(),
  'client_id?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
  'client_secret?': type('string').narrow(
    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
  ),
  'access_code_validity?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      'Access codes not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
    ),
  'access_token_validity?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      'Tokens not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
    ),
  'refresh_token_validity?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      'Tokens not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
    ),
  'refresh_token_threshold?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      'When refreshing a token, if the refresh token is valid for less than this duration, it will be renewed. When set to seconds=0, token will always be renewed. (Format: hours=1;minutes=2;seconds=3).',
    ),
  'include_claims_in_id_token?': type('boolean').describe(
    "Include User claims from scopes in the id_token, for applications that don't access the userinfo endpoint.",
  ),
  'signing_key?': type('string.uuid | null').describe('Key used to sign the tokens.'),
  'encryption_key?': type('string.uuid | null').describe(
    'Key used to encrypt the tokens. When set, tokens will be encrypted and returned as JWEs.',
  ),
  redirect_uris: type(RedirectURIRequestSchema).array(),
  'logout_uri?': 'string.url',
  'logout_method?': OAuth2ProviderLogoutMethodEnumSchema.describe(
    'Backchannel logs out with server to server calls. Frontchannel uses iframes in your browser',
  ),
  'sub_mode?': SubModeEnumSchema.describe(
    'Configure what data should be used as unique User Identifier. For most cases, the default should be fine.',
  ),
  'issuer_mode?': IssuerModeEnumSchema.describe(
    'Configure how the issuer field of the ID Token should be filled.',
  ),
  'jwt_federation_sources?': 'string.uuid[]',
  'jwt_federation_providers?': 'number.integer[]',
})
  .describe('OAuth2Provider Serializer')
  .configure({ ref: 'OAuth2ProviderRequest' })

export type OAuth2ProviderRequest = typeof OAuth2ProviderRequestSchema.infer

export const OAuth2ProviderSetupURLsSchema = type({
  issuer: 'string',
  authorize: 'string',
  token: 'string',
  user_info: 'string',
  provider_info: 'string',
  logout: 'string',
  jwks: 'string',
  dcr_registration: 'string | null',
})
  .describe('OAuth2 Provider Metadata serializer')
  .configure({ ref: 'OAuth2ProviderSetupURLs' })

export type OAuth2ProviderSetupURLs = typeof OAuth2ProviderSetupURLsSchema.infer

export const ProviderTypeEnumSchema = type(
  "'openidconnect' | 'apple' | 'discord' | 'entraid' | 'facebook' | 'github' | 'gitlab' | 'google' | 'mailcow' | 'okta' | 'patreon' | 'reddit' | 'slack' | 'twitch' | 'twitter' | 'wechat'",
).configure({ ref: 'ProviderTypeEnum' })

export type ProviderTypeEnum = typeof ProviderTypeEnumSchema.infer

export const PKCEMethodEnumSchema = type("'none' | 'plain' | 'S256'").configure({
  ref: 'PKCEMethodEnum',
})

export type PKCEMethodEnum = typeof PKCEMethodEnumSchema.infer

export const SourceTypeSchema = type({
  name: 'string',
  verbose_name: 'string',
  urls_customizable: 'boolean',
  request_token_url: 'string | null',
  authorization_url: 'string | null',
  access_token_url: 'string | null',
  profile_url: 'string | null',
  oidc_well_known_url: 'string | null',
  oidc_jwks_url: 'string | null',
})
  .describe('Serializer for SourceType')
  .configure({ ref: 'SourceType' })

export type SourceType = typeof SourceTypeSchema.infer

export const OAuthSourceSchema = type({
  pk: 'string.uuid',
  name: type('string').describe("Source's display Name."),
  slug: type('string')
    .and(/^[-a-zA-Z0-9_]+$/)
    .describe('Internal source name, used in URLs.'),
  'enabled?': 'boolean',
  'promoted?': type('boolean').describe(
    'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
  ),
  'authentication_flow?': type('string.uuid | null').describe(
    'Flow to use when authenticating existing users.',
  ),
  'enrollment_flow?': type('string.uuid | null').describe('Flow to use when enrolling new users.'),
  'user_property_mappings?': 'string.uuid[]',
  'group_property_mappings?': 'string.uuid[]',
  component: type('string').describe('Get object component so that we know how to edit the object'),
  verbose_name: type('string').describe("Return object's verbose_name"),
  verbose_name_plural: type('string').describe("Return object's plural verbose_name"),
  meta_model_name: type('string').describe('Return internal model name'),
  'policy_engine_mode?': PolicyEngineModeSchema,
  'user_matching_mode?': UserMatchingModeEnumSchema.describe(
    'How the source determines if an existing user should be authenticated or a new user enrolled.',
  ),
  managed: type('string | null').describe(
    'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
  ),
  'user_path_template?': 'string',
  'icon?': 'string',
  icon_url: 'string | null',
  icon_themed_urls: type(ThemedUrlsSchema).or('null'),
  'group_matching_mode?': GroupMatchingModeEnumSchema.describe(
    'How the source determines if an existing group should be used or a new group created.',
  ),
  provider_type: ProviderTypeEnumSchema,
  'request_token_url?': type('string | null').describe(
    'URL used to request the initial token. This URL is only required for OAuth 1.',
  ),
  'authorization_url?': type('string | null').describe(
    'URL the user is redirect to to conest the flow.',
  ),
  'access_token_url?': type('string | null').describe('URL used by authentik to retrieve tokens.'),
  'profile_url?': type('string | null').describe('URL used by authentik to get user information.'),
  'pkce?': PKCEMethodEnumSchema,
  consumer_key: 'string',
  callback_url: type('string').describe('Get OAuth Callback URL'),
  'additional_scopes?': 'string',
  type: SourceTypeSchema,
  'oidc_well_known_url?': 'string',
  'oidc_jwks_url?': 'string',
  'oidc_jwks?': type({ '[string]': 'unknown' }),
  'authorization_code_auth_method?': AuthorizationCodeAuthMethodEnumSchema.describe(
    'How to perform authentication during an authorization_code token request flow',
  ),
})
  .describe('OAuth Source Serializer')
  .configure({ ref: 'OAuthSource' })

export type OAuthSource = typeof OAuthSourceSchema.infer

export const OAuthSourcePropertyMappingSchema = type({
  pk: 'string.uuid',
  'managed?': type('string | null').describe(
    'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
  ),
  name: 'string',
  expression: 'string',
  component: type('string').describe(
    "Get object's component so that we know how to edit the object",
  ),
  verbose_name: type('string').describe("Return object's verbose_name"),
  verbose_name_plural: type('string').describe("Return object's plural verbose_name"),
  meta_model_name: type('string').describe('Return internal model name'),
})
  .describe('OAuthSourcePropertyMapping Serializer')
  .configure({ ref: 'OAuthSourcePropertyMapping' })

export type OAuthSourcePropertyMapping = typeof OAuthSourcePropertyMappingSchema.infer

export const OAuthSourcePropertyMappingRequestSchema = type({
  'managed?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  )
    .or('null')
    .describe(
      'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
    ),
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  expression: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
})
  .describe('OAuthSourcePropertyMapping Serializer')
  .configure({ ref: 'OAuthSourcePropertyMappingRequest' })

export type OAuthSourcePropertyMappingRequest = typeof OAuthSourcePropertyMappingRequestSchema.infer

export const OAuthSourceRequestSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe("Source's display Name."),
  slug: type('string')
    .and(/^[-a-zA-Z0-9_]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Internal source name, used in URLs.'),
  'enabled?': 'boolean',
  'promoted?': type('boolean').describe(
    'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
  ),
  'authentication_flow?': type('string.uuid | null').describe(
    'Flow to use when authenticating existing users.',
  ),
  'enrollment_flow?': type('string.uuid | null').describe('Flow to use when enrolling new users.'),
  'user_property_mappings?': 'string.uuid[]',
  'group_property_mappings?': 'string.uuid[]',
  'policy_engine_mode?': PolicyEngineModeSchema,
  'user_matching_mode?': UserMatchingModeEnumSchema.describe(
    'How the source determines if an existing user should be authenticated or a new user enrolled.',
  ),
  'user_path_template?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'icon?': 'string',
  'group_matching_mode?': GroupMatchingModeEnumSchema.describe(
    'How the source determines if an existing group should be used or a new group created.',
  ),
  provider_type: ProviderTypeEnumSchema,
  'request_token_url?': type('string | null').describe(
    'URL used to request the initial token. This URL is only required for OAuth 1.',
  ),
  'authorization_url?': type('string | null').describe(
    'URL the user is redirect to to conest the flow.',
  ),
  'access_token_url?': type('string | null').describe('URL used by authentik to retrieve tokens.'),
  'profile_url?': type('string | null').describe('URL used by authentik to get user information.'),
  'pkce?': PKCEMethodEnumSchema,
  consumer_key: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'consumer_secret?': 'string',
  'additional_scopes?': 'string',
  'oidc_well_known_url?': 'string',
  'oidc_jwks_url?': 'string',
  'oidc_jwks?': type({ '[string]': 'unknown' }),
  'authorization_code_auth_method?': AuthorizationCodeAuthMethodEnumSchema.describe(
    'How to perform authentication during an authorization_code token request flow',
  ),
})
  .describe('OAuth Source Serializer')
  .configure({ ref: 'OAuthSourceRequest' })

export type OAuthSourceRequest = typeof OAuthSourceRequestSchema.infer

export const ObjectAttributeTypeEnumSchema = type("'text' | 'number' | 'boolean'").configure({
  ref: 'ObjectAttributeTypeEnum',
})

export type ObjectAttributeTypeEnum = typeof ObjectAttributeTypeEnumSchema.infer

export const ObjectAttributeSchema = type({
  pk: 'string.uuid',
  object_type: 'string',
  object_type_obj: ContentTypeSchema,
  'enabled?': 'boolean',
  created: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  key: 'string',
  label: 'string',
  last_updated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'regex?': 'string',
  type: ObjectAttributeTypeEnumSchema,
  'group?': 'string',
  'managed?': type('string | null').describe(
    'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
  ),
  'is_unique?': 'boolean',
  'is_required?': 'boolean',
}).configure({ ref: 'ObjectAttribute' })

export type ObjectAttribute = typeof ObjectAttributeSchema.infer

export const ObjectAttributeRequestSchema = type({
  object_type: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'enabled?': 'boolean',
  key: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  label: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'regex?': 'string',
  type: ObjectAttributeTypeEnumSchema,
  'group?': 'string',
  'managed?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  )
    .or('null')
    .describe(
      'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
    ),
  'is_unique?': 'boolean',
  'is_required?': 'boolean',
}).configure({ ref: 'ObjectAttributeRequest' })

export type ObjectAttributeRequest = typeof ObjectAttributeRequestSchema.infer

export const OffboardingActionEnumSchema = type("'deactivate' | 'delete'").configure({
  ref: 'OffboardingActionEnum',
})

export type OffboardingActionEnum = typeof OffboardingActionEnumSchema.infer

export const OffboardingStatusEnumSchema = type(
  "'pending' | 'completed' | 'failed' | 'canceled'",
).configure({ ref: 'OffboardingStatusEnum' })

export type OffboardingStatusEnum = typeof OffboardingStatusEnumSchema.infer

export const OpenIDConnectConfigurationSchema = type({
  issuer: 'string',
  authorization_endpoint: 'string',
  token_endpoint: 'string',
  userinfo_endpoint: 'string',
  end_session_endpoint: 'string',
  introspection_endpoint: 'string',
  jwks_uri: 'string',
  response_types_supported: 'string[]',
  id_token_signing_alg_values_supported: 'string[]',
  subject_types_supported: 'string[]',
  token_endpoint_auth_methods_supported: 'string[]',
})
  .describe('rest_framework Serializer for OIDC Configuration')
  .configure({ ref: 'OpenIDConnectConfiguration' })

export type OpenIDConnectConfiguration = typeof OpenIDConnectConfigurationSchema.infer

export const OutpostTypeEnumSchema = type("'proxy' | 'ldap' | 'radius' | 'rac'").configure({
  ref: 'OutpostTypeEnum',
})

export type OutpostTypeEnum = typeof OutpostTypeEnumSchema.infer

export const ServiceConnectionSchema = type({
  pk: 'string.uuid',
  name: 'string',
  'local?': type('boolean').describe(
    'If enabled, use the local connection. Required Docker socket/Kubernetes Integration',
  ),
  component: type('string').describe('Return component used to edit this object'),
  verbose_name: type('string').describe("Return object's verbose_name"),
  verbose_name_plural: type('string').describe("Return object's plural verbose_name"),
  meta_model_name: type('string').describe('Return internal model name'),
})
  .describe('ServiceConnection Serializer')
  .configure({ ref: 'ServiceConnection' })

export type ServiceConnection = typeof ServiceConnectionSchema.infer

export const OutpostSchema = type({
  pk: 'string.uuid',
  name: 'string',
  type: OutpostTypeEnumSchema,
  providers: 'number.integer[]',
  providers_obj: type(ProviderSchema).array(),
  'service_connection?': type('string.uuid | null').describe(
    'Select Service-Connection authentik should use to manage this outpost. Leave empty if authentik should not handle the deployment.',
  ),
  service_connection_obj: type(ServiceConnectionSchema).or('null'),
  refresh_interval_s: 'number.integer',
  token_identifier: type('string').describe('Get Token identifier'),
  config: type({ '[string]': 'unknown' }),
  'managed?': type('string | null').describe(
    'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
  ),
})
  .describe('Outpost Serializer')
  .configure({ ref: 'Outpost' })

export type Outpost = typeof OutpostSchema.infer

export const OutpostDefaultConfigSchema = type({ config: type({ '[string]': 'unknown' }) })
  .describe('Global default outpost config')
  .configure({ ref: 'OutpostDefaultConfig' })

export type OutpostDefaultConfig = typeof OutpostDefaultConfigSchema.infer

export const OutpostHealthSchema = type({
  uid: 'string',
  last_seen: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  version: 'string',
  golang_version: 'string',
  openssl_enabled: 'boolean',
  openssl_version: 'string',
  fips_enabled: type('boolean | null').describe('Get FIPS enabled'),
  version_should: 'string',
  version_outdated: 'boolean',
  build_hash: 'string',
  build_hash_should: 'string',
  hostname: 'string',
})
  .describe('Outpost health status')
  .configure({ ref: 'OutpostHealth' })

export type OutpostHealth = typeof OutpostHealthSchema.infer

export const OutpostRequestSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  type: OutpostTypeEnumSchema,
  providers: 'number.integer[]',
  'service_connection?': type('string.uuid | null').describe(
    'Select Service-Connection authentik should use to manage this outpost. Leave empty if authentik should not handle the deployment.',
  ),
  config: type({ '[string]': 'unknown' }),
  'managed?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  )
    .or('null')
    .describe(
      'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
    ),
})
  .describe('Outpost Serializer')
  .configure({ ref: 'OutpostRequest' })

export type OutpostRequest = typeof OutpostRequestSchema.infer

export const PaginationSchema = type({
  next: 'number',
  previous: 'number',
  count: 'number',
  current: 'number',
  total_pages: 'number',
  start_index: 'number',
  end_index: 'number',
}).configure({ ref: 'Pagination' })

export type Pagination = typeof PaginationSchema.infer

export const PaginatedAccountLockdownStageListSchema = type({
  pagination: PaginationSchema,
  results: type(AccountLockdownStageSchema).array(),
  autocomplete: AutocompleteSchema,
}).configure({ ref: 'PaginatedAccountLockdownStageList' })

export type PaginatedAccountLockdownStageList = typeof PaginatedAccountLockdownStageListSchema.infer

export const PaginatedAgentConnectorListSchema = type({
  pagination: PaginationSchema,
  results: type(AgentConnectorSchema).array(),
  autocomplete: AutocompleteSchema,
}).configure({ ref: 'PaginatedAgentConnectorList' })

export type PaginatedAgentConnectorList = typeof PaginatedAgentConnectorListSchema.infer

export const PaginatedAgentListSchema = type({
  pagination: PaginationSchema,
  results: type(AgentSchema).array(),
  autocomplete: AutocompleteSchema,
}).configure({ ref: 'PaginatedAgentList' })

export type PaginatedAgentList = typeof PaginatedAgentListSchema.infer

export const PaginatedAppleIndependentSecureEnclaveListSchema = type({
  pagination: PaginationSchema,
  results: type(AppleIndependentSecureEnclaveSchema).array(),
  autocomplete: AutocompleteSchema,
}).configure({ ref: 'PaginatedAppleIndependentSecureEnclaveList' })

export type PaginatedAppleIndependentSecureEnclaveList =
  typeof PaginatedAppleIndependentSecureEnclaveListSchema.infer

export const PaginatedApplicationEntitlementListSchema = type({
  pagination: PaginationSchema,
  results: type(ApplicationEntitlementSchema).array(),
  autocomplete: AutocompleteSchema,
}).configure({ ref: 'PaginatedApplicationEntitlementList' })

export type PaginatedApplicationEntitlementList =
  typeof PaginatedApplicationEntitlementListSchema.infer

export const PaginatedApplicationListSchema = type({
  pagination: PaginationSchema,
  results: type(ApplicationSchema).array(),
  autocomplete: AutocompleteSchema,
}).configure({ ref: 'PaginatedApplicationList' })

export type PaginatedApplicationList = typeof PaginatedApplicationListSchema.infer

export const PaginatedAuthenticatedSessionListSchema = type({
  pagination: PaginationSchema,
  results: type(AuthenticatedSessionSchema).array(),
  autocomplete: AutocompleteSchema,
}).configure({ ref: 'PaginatedAuthenticatedSessionList' })

export type PaginatedAuthenticatedSessionList = typeof PaginatedAuthenticatedSessionListSchema.infer

export const PaginatedAuthenticatorDuoStageListSchema = type({
  pagination: PaginationSchema,
  results: type(AuthenticatorDuoStageSchema).array(),
  autocomplete: AutocompleteSchema,
}).configure({ ref: 'PaginatedAuthenticatorDuoStageList' })

export type PaginatedAuthenticatorDuoStageList =
  typeof PaginatedAuthenticatorDuoStageListSchema.infer

export const PaginatedAuthenticatorEmailStageListSchema = type({
  pagination: PaginationSchema,
  results: type(AuthenticatorEmailStageSchema).array(),
  autocomplete: AutocompleteSchema,
}).configure({ ref: 'PaginatedAuthenticatorEmailStageList' })

export type PaginatedAuthenticatorEmailStageList =
  typeof PaginatedAuthenticatorEmailStageListSchema.infer

export const PaginatedAuthenticatorEndpointGDTCStageListSchema = type({
  pagination: PaginationSchema,
  results: type(AuthenticatorEndpointGDTCStageSchema).array(),
  autocomplete: AutocompleteSchema,
}).configure({ ref: 'PaginatedAuthenticatorEndpointGDTCStageList' })

export type PaginatedAuthenticatorEndpointGDTCStageList =
  typeof PaginatedAuthenticatorEndpointGDTCStageListSchema.infer

export const PaginatedAuthenticatorSMSStageListSchema = type({
  pagination: PaginationSchema,
  results: type(AuthenticatorSMSStageSchema).array(),
  autocomplete: AutocompleteSchema,
}).configure({ ref: 'PaginatedAuthenticatorSMSStageList' })

export type PaginatedAuthenticatorSMSStageList =
  typeof PaginatedAuthenticatorSMSStageListSchema.infer

export const PaginatedAuthenticatorStaticStageListSchema = type({
  pagination: PaginationSchema,
  results: type(AuthenticatorStaticStageSchema).array(),
  autocomplete: AutocompleteSchema,
}).configure({ ref: 'PaginatedAuthenticatorStaticStageList' })

export type PaginatedAuthenticatorStaticStageList =
  typeof PaginatedAuthenticatorStaticStageListSchema.infer

export const PaginatedAuthenticatorTOTPStageListSchema = type({
  pagination: PaginationSchema,
  results: type(AuthenticatorTOTPStageSchema).array(),
  autocomplete: AutocompleteSchema,
}).configure({ ref: 'PaginatedAuthenticatorTOTPStageList' })

export type PaginatedAuthenticatorTOTPStageList =
  typeof PaginatedAuthenticatorTOTPStageListSchema.infer

export const PaginatedAuthenticatorValidateStageListSchema = type({
  pagination: PaginationSchema,
  results: type(AuthenticatorValidateStageSchema).array(),
  autocomplete: AutocompleteSchema,
}).configure({ ref: 'PaginatedAuthenticatorValidateStageList' })

export type PaginatedAuthenticatorValidateStageList =
  typeof PaginatedAuthenticatorValidateStageListSchema.infer

export const PaginatedAuthenticatorWebAuthnStageListSchema = type({
  pagination: PaginationSchema,
  results: type(AuthenticatorWebAuthnStageSchema).array(),
  autocomplete: AutocompleteSchema,
}).configure({ ref: 'PaginatedAuthenticatorWebAuthnStageList' })

export type PaginatedAuthenticatorWebAuthnStageList =
  typeof PaginatedAuthenticatorWebAuthnStageListSchema.infer

export const PaginatedBlueprintInstanceListSchema = type({
  pagination: PaginationSchema,
  results: type(BlueprintInstanceSchema).array(),
  autocomplete: AutocompleteSchema,
}).configure({ ref: 'PaginatedBlueprintInstanceList' })

export type PaginatedBlueprintInstanceList = typeof PaginatedBlueprintInstanceListSchema.infer

export const PaginatedBrandListSchema = type({
  pagination: PaginationSchema,
  results: type(BrandSchema).array(),
  autocomplete: AutocompleteSchema,
}).configure({ ref: 'PaginatedBrandList' })

export type PaginatedBrandList = typeof PaginatedBrandListSchema.infer

export const PaginatedCaptchaStageListSchema = type({
  pagination: PaginationSchema,
  results: type(CaptchaStageSchema).array(),
  autocomplete: AutocompleteSchema,
}).configure({ ref: 'PaginatedCaptchaStageList' })

export type PaginatedCaptchaStageList = typeof PaginatedCaptchaStageListSchema.infer

export const PaginatedCertificateKeyPairListSchema = type({
  pagination: PaginationSchema,
  results: type(CertificateKeyPairSchema).array(),
  autocomplete: AutocompleteSchema,
}).configure({ ref: 'PaginatedCertificateKeyPairList' })

export type PaginatedCertificateKeyPairList = typeof PaginatedCertificateKeyPairListSchema.infer

export const PaginatedConnectionTokenListSchema = type({
  pagination: PaginationSchema,
  results: type(ConnectionTokenSchema).array(),
  autocomplete: AutocompleteSchema,
}).configure({ ref: 'PaginatedConnectionTokenList' })

export type PaginatedConnectionTokenList = typeof PaginatedConnectionTokenListSchema.infer

export const PaginatedConnectorListSchema = type({
  pagination: PaginationSchema,
  results: type(ConnectorSchema).array(),
  autocomplete: AutocompleteSchema,
}).configure({ ref: 'PaginatedConnectorList' })

export type PaginatedConnectorList = typeof PaginatedConnectorListSchema.infer

export const PaginatedConsentStageListSchema = type({
  pagination: PaginationSchema,
  results: type(ConsentStageSchema).array(),
  autocomplete: AutocompleteSchema,
}).configure({ ref: 'PaginatedConsentStageList' })

export type PaginatedConsentStageList = typeof PaginatedConsentStageListSchema.infer

export const PaginatedCustomPermissionListSchema = type({
  pagination: PaginationSchema,
  results: type(CustomPermissionSchema).array(),
  autocomplete: AutocompleteSchema,
}).configure({ ref: 'PaginatedCustomPermissionList' })

export type PaginatedCustomPermissionList = typeof PaginatedCustomPermissionListSchema.infer

export const PaginatedDataExportListSchema = type({
  pagination: PaginationSchema,
  results: type(DataExportSchema).array(),
  autocomplete: AutocompleteSchema,
}).configure({ ref: 'PaginatedDataExportList' })

export type PaginatedDataExportList = typeof PaginatedDataExportListSchema.infer

export const PaginatedDenyStageListSchema = type({
  pagination: PaginationSchema,
  results: type(DenyStageSchema).array(),
  autocomplete: AutocompleteSchema,
}).configure({ ref: 'PaginatedDenyStageList' })

export type PaginatedDenyStageList = typeof PaginatedDenyStageListSchema.infer

export const PaginatedDeviceAccessGroupListSchema = type({
  pagination: PaginationSchema,
  results: type(DeviceAccessGroupSchema).array(),
  autocomplete: AutocompleteSchema,
}).configure({ ref: 'PaginatedDeviceAccessGroupList' })

export type PaginatedDeviceAccessGroupList = typeof PaginatedDeviceAccessGroupListSchema.infer

export const PaginatedDeviceUserBindingListSchema = type({
  pagination: PaginationSchema,
  results: type(DeviceUserBindingSchema).array(),
  autocomplete: AutocompleteSchema,
}).configure({ ref: 'PaginatedDeviceUserBindingList' })

export type PaginatedDeviceUserBindingList = typeof PaginatedDeviceUserBindingListSchema.infer

export const PaginatedDockerServiceConnectionListSchema = type({
  pagination: PaginationSchema,
  results: type(DockerServiceConnectionSchema).array(),
  autocomplete: AutocompleteSchema,
}).configure({ ref: 'PaginatedDockerServiceConnectionList' })

export type PaginatedDockerServiceConnectionList =
  typeof PaginatedDockerServiceConnectionListSchema.infer

export const PaginatedDummyPolicyListSchema = type({
  pagination: PaginationSchema,
  results: type(DummyPolicySchema).array(),
  autocomplete: AutocompleteSchema,
}).configure({ ref: 'PaginatedDummyPolicyList' })

export type PaginatedDummyPolicyList = typeof PaginatedDummyPolicyListSchema.infer

export const PaginatedDummyStageListSchema = type({
  pagination: PaginationSchema,
  results: type(DummyStageSchema).array(),
  autocomplete: AutocompleteSchema,
}).configure({ ref: 'PaginatedDummyStageList' })

export type PaginatedDummyStageList = typeof PaginatedDummyStageListSchema.infer

export const PaginatedDuoDeviceListSchema = type({
  pagination: PaginationSchema,
  results: type(DuoDeviceSchema).array(),
  autocomplete: AutocompleteSchema,
}).configure({ ref: 'PaginatedDuoDeviceList' })

export type PaginatedDuoDeviceList = typeof PaginatedDuoDeviceListSchema.infer

export const PaginatedEmailDeviceListSchema = type({
  pagination: PaginationSchema,
  results: type(EmailDeviceSchema).array(),
  autocomplete: AutocompleteSchema,
}).configure({ ref: 'PaginatedEmailDeviceList' })

export type PaginatedEmailDeviceList = typeof PaginatedEmailDeviceListSchema.infer

export const PaginatedEmailStageListSchema = type({
  pagination: PaginationSchema,
  results: type(EmailStageSchema).array(),
  autocomplete: AutocompleteSchema,
}).configure({ ref: 'PaginatedEmailStageList' })

export type PaginatedEmailStageList = typeof PaginatedEmailStageListSchema.infer

export const PaginatedEndpointDeviceListSchema = type({
  pagination: PaginationSchema,
  results: type(EndpointDeviceSchema).array(),
  autocomplete: AutocompleteSchema,
}).configure({ ref: 'PaginatedEndpointDeviceList' })

export type PaginatedEndpointDeviceList = typeof PaginatedEndpointDeviceListSchema.infer

export const PaginatedEndpointStageListSchema = type({
  pagination: PaginationSchema,
  results: type(EndpointStageSchema).array(),
  autocomplete: AutocompleteSchema,
}).configure({ ref: 'PaginatedEndpointStageList' })

export type PaginatedEndpointStageList = typeof PaginatedEndpointStageListSchema.infer

export const PaginatedEnrollmentTokenListSchema = type({
  pagination: PaginationSchema,
  results: type(EnrollmentTokenSchema).array(),
  autocomplete: AutocompleteSchema,
}).configure({ ref: 'PaginatedEnrollmentTokenList' })

export type PaginatedEnrollmentTokenList = typeof PaginatedEnrollmentTokenListSchema.infer

export const PaginatedEventListSchema = type({
  pagination: PaginationSchema,
  results: type(EventSchema).array(),
  autocomplete: AutocompleteSchema,
}).configure({ ref: 'PaginatedEventList' })

export type PaginatedEventList = typeof PaginatedEventListSchema.infer

export const PaginatedEventMatcherPolicyListSchema = type({
  pagination: PaginationSchema,
  results: type(EventMatcherPolicySchema).array(),
  autocomplete: AutocompleteSchema,
}).configure({ ref: 'PaginatedEventMatcherPolicyList' })

export type PaginatedEventMatcherPolicyList = typeof PaginatedEventMatcherPolicyListSchema.infer

export const PaginatedExpiringBaseGrantModelListSchema = type({
  pagination: PaginationSchema,
  results: type(ExpiringBaseGrantModelSchema).array(),
  autocomplete: AutocompleteSchema,
}).configure({ ref: 'PaginatedExpiringBaseGrantModelList' })

export type PaginatedExpiringBaseGrantModelList =
  typeof PaginatedExpiringBaseGrantModelListSchema.infer

export const PaginatedExpressionPolicyListSchema = type({
  pagination: PaginationSchema,
  results: type(ExpressionPolicySchema).array(),
  autocomplete: AutocompleteSchema,
}).configure({ ref: 'PaginatedExpressionPolicyList' })

export type PaginatedExpressionPolicyList = typeof PaginatedExpressionPolicyListSchema.infer

export const PaginatedExtraRoleObjectPermissionListSchema = type({
  pagination: PaginationSchema,
  results: type(ExtraRoleObjectPermissionSchema).array(),
  autocomplete: AutocompleteSchema,
}).configure({ ref: 'PaginatedExtraRoleObjectPermissionList' })

export type PaginatedExtraRoleObjectPermissionList =
  typeof PaginatedExtraRoleObjectPermissionListSchema.infer

export const PaginatedFleetConnectorListSchema = type({
  pagination: PaginationSchema,
  results: type(FleetConnectorSchema).array(),
  autocomplete: AutocompleteSchema,
}).configure({ ref: 'PaginatedFleetConnectorList' })

export type PaginatedFleetConnectorList = typeof PaginatedFleetConnectorListSchema.infer

export const PaginatedFlowListSchema = type({
  pagination: PaginationSchema,
  results: type(FlowSchema).array(),
  autocomplete: AutocompleteSchema,
}).configure({ ref: 'PaginatedFlowList' })

export type PaginatedFlowList = typeof PaginatedFlowListSchema.infer

export const PaginatedFlowStageBindingListSchema = type({
  pagination: PaginationSchema,
  results: type(FlowStageBindingSchema).array(),
  autocomplete: AutocompleteSchema,
}).configure({ ref: 'PaginatedFlowStageBindingList' })

export type PaginatedFlowStageBindingList = typeof PaginatedFlowStageBindingListSchema.infer

export const PaginatedGeoIPPolicyListSchema = type({
  pagination: PaginationSchema,
  results: type(GeoIPPolicySchema).array(),
  autocomplete: AutocompleteSchema,
}).configure({ ref: 'PaginatedGeoIPPolicyList' })

export type PaginatedGeoIPPolicyList = typeof PaginatedGeoIPPolicyListSchema.infer

export const PaginatedGoogleChromeConnectorListSchema = type({
  pagination: PaginationSchema,
  results: type(GoogleChromeConnectorSchema).array(),
  autocomplete: AutocompleteSchema,
}).configure({ ref: 'PaginatedGoogleChromeConnectorList' })

export type PaginatedGoogleChromeConnectorList =
  typeof PaginatedGoogleChromeConnectorListSchema.infer

export const PaginatedGoogleEndpointDeviceListSchema = type({
  pagination: PaginationSchema,
  results: type(GoogleEndpointDeviceSchema).array(),
  autocomplete: AutocompleteSchema,
}).configure({ ref: 'PaginatedGoogleEndpointDeviceList' })

export type PaginatedGoogleEndpointDeviceList = typeof PaginatedGoogleEndpointDeviceListSchema.infer

export const PaginatedGoogleWorkspaceProviderGroupListSchema = type({
  pagination: PaginationSchema,
  results: type(GoogleWorkspaceProviderGroupSchema).array(),
  autocomplete: AutocompleteSchema,
}).configure({ ref: 'PaginatedGoogleWorkspaceProviderGroupList' })

export type PaginatedGoogleWorkspaceProviderGroupList =
  typeof PaginatedGoogleWorkspaceProviderGroupListSchema.infer

export const PaginatedGoogleWorkspaceProviderListSchema = type({
  pagination: PaginationSchema,
  results: type(GoogleWorkspaceProviderSchema).array(),
  autocomplete: AutocompleteSchema,
}).configure({ ref: 'PaginatedGoogleWorkspaceProviderList' })

export type PaginatedGoogleWorkspaceProviderList =
  typeof PaginatedGoogleWorkspaceProviderListSchema.infer

export const PaginatedGoogleWorkspaceProviderMappingListSchema = type({
  pagination: PaginationSchema,
  results: type(GoogleWorkspaceProviderMappingSchema).array(),
  autocomplete: AutocompleteSchema,
}).configure({ ref: 'PaginatedGoogleWorkspaceProviderMappingList' })

export type PaginatedGoogleWorkspaceProviderMappingList =
  typeof PaginatedGoogleWorkspaceProviderMappingListSchema.infer

export const PaginatedGoogleWorkspaceProviderUserListSchema = type({
  pagination: PaginationSchema,
  results: type(GoogleWorkspaceProviderUserSchema).array(),
  autocomplete: AutocompleteSchema,
}).configure({ ref: 'PaginatedGoogleWorkspaceProviderUserList' })

export type PaginatedGoogleWorkspaceProviderUserList =
  typeof PaginatedGoogleWorkspaceProviderUserListSchema.infer

export const PaginatedGrantRequestListSchema = type({
  pagination: PaginationSchema,
  results: type(GrantRequestSchema).array(),
  autocomplete: AutocompleteSchema,
}).configure({ ref: 'PaginatedGrantRequestList' })

export type PaginatedGrantRequestList = typeof PaginatedGrantRequestListSchema.infer

export const PaginatedGroupKerberosSourceConnectionListSchema = type({
  pagination: PaginationSchema,
  results: type(GroupKerberosSourceConnectionSchema).array(),
  autocomplete: AutocompleteSchema,
}).configure({ ref: 'PaginatedGroupKerberosSourceConnectionList' })

export type PaginatedGroupKerberosSourceConnectionList =
  typeof PaginatedGroupKerberosSourceConnectionListSchema.infer

export const PaginatedGroupLDAPSourceConnectionListSchema = type({
  pagination: PaginationSchema,
  results: type(GroupLDAPSourceConnectionSchema).array(),
  autocomplete: AutocompleteSchema,
}).configure({ ref: 'PaginatedGroupLDAPSourceConnectionList' })

export type PaginatedGroupLDAPSourceConnectionList =
  typeof PaginatedGroupLDAPSourceConnectionListSchema.infer

export const PaginatedGroupListSchema = type({
  pagination: PaginationSchema,
  results: type(GroupSchema).array(),
  autocomplete: AutocompleteSchema,
}).configure({ ref: 'PaginatedGroupList' })

export type PaginatedGroupList = typeof PaginatedGroupListSchema.infer

export const PaginatedGroupOAuthSourceConnectionListSchema = type({
  pagination: PaginationSchema,
  results: type(GroupOAuthSourceConnectionSchema).array(),
  autocomplete: AutocompleteSchema,
}).configure({ ref: 'PaginatedGroupOAuthSourceConnectionList' })

export type PaginatedGroupOAuthSourceConnectionList =
  typeof PaginatedGroupOAuthSourceConnectionListSchema.infer

export const PaginatedGroupPlexSourceConnectionListSchema = type({
  pagination: PaginationSchema,
  results: type(GroupPlexSourceConnectionSchema).array(),
  autocomplete: AutocompleteSchema,
}).configure({ ref: 'PaginatedGroupPlexSourceConnectionList' })

export type PaginatedGroupPlexSourceConnectionList =
  typeof PaginatedGroupPlexSourceConnectionListSchema.infer

export const PaginatedGroupSAMLSourceConnectionListSchema = type({
  pagination: PaginationSchema,
  results: type(GroupSAMLSourceConnectionSchema).array(),
  autocomplete: AutocompleteSchema,
}).configure({ ref: 'PaginatedGroupSAMLSourceConnectionList' })

export type PaginatedGroupSAMLSourceConnectionList =
  typeof PaginatedGroupSAMLSourceConnectionListSchema.infer

export const PaginatedGroupSourceConnectionListSchema = type({
  pagination: PaginationSchema,
  results: type(GroupSourceConnectionSchema).array(),
  autocomplete: AutocompleteSchema,
}).configure({ ref: 'PaginatedGroupSourceConnectionList' })

export type PaginatedGroupSourceConnectionList =
  typeof PaginatedGroupSourceConnectionListSchema.infer

export const PaginatedGroupTelegramSourceConnectionListSchema = type({
  pagination: PaginationSchema,
  results: type(GroupTelegramSourceConnectionSchema).array(),
  autocomplete: AutocompleteSchema,
}).configure({ ref: 'PaginatedGroupTelegramSourceConnectionList' })

export type PaginatedGroupTelegramSourceConnectionList =
  typeof PaginatedGroupTelegramSourceConnectionListSchema.infer

export const PaginatedIdentificationStageListSchema = type({
  pagination: PaginationSchema,
  results: type(IdentificationStageSchema).array(),
  autocomplete: AutocompleteSchema,
}).configure({ ref: 'PaginatedIdentificationStageList' })

export type PaginatedIdentificationStageList = typeof PaginatedIdentificationStageListSchema.infer

export const PaginatedInitialPermissionsListSchema = type({
  pagination: PaginationSchema,
  results: type(InitialPermissionsSchema).array(),
  autocomplete: AutocompleteSchema,
}).configure({ ref: 'PaginatedInitialPermissionsList' })

export type PaginatedInitialPermissionsList = typeof PaginatedInitialPermissionsListSchema.infer

export const PaginatedInvitationListSchema = type({
  pagination: PaginationSchema,
  results: type(InvitationSchema).array(),
  autocomplete: AutocompleteSchema,
}).configure({ ref: 'PaginatedInvitationList' })

export type PaginatedInvitationList = typeof PaginatedInvitationListSchema.infer

export const PaginatedInvitationStageListSchema = type({
  pagination: PaginationSchema,
  results: type(InvitationStageSchema).array(),
  autocomplete: AutocompleteSchema,
}).configure({ ref: 'PaginatedInvitationStageList' })

export type PaginatedInvitationStageList = typeof PaginatedInvitationStageListSchema.infer

export const PaginatedKerberosSourceListSchema = type({
  pagination: PaginationSchema,
  results: type(KerberosSourceSchema).array(),
  autocomplete: AutocompleteSchema,
}).configure({ ref: 'PaginatedKerberosSourceList' })

export type PaginatedKerberosSourceList = typeof PaginatedKerberosSourceListSchema.infer

export const PaginatedKerberosSourcePropertyMappingListSchema = type({
  pagination: PaginationSchema,
  results: type(KerberosSourcePropertyMappingSchema).array(),
  autocomplete: AutocompleteSchema,
}).configure({ ref: 'PaginatedKerberosSourcePropertyMappingList' })

export type PaginatedKerberosSourcePropertyMappingList =
  typeof PaginatedKerberosSourcePropertyMappingListSchema.infer

export const PaginatedKubernetesServiceConnectionListSchema = type({
  pagination: PaginationSchema,
  results: type(KubernetesServiceConnectionSchema).array(),
  autocomplete: AutocompleteSchema,
}).configure({ ref: 'PaginatedKubernetesServiceConnectionList' })

export type PaginatedKubernetesServiceConnectionList =
  typeof PaginatedKubernetesServiceConnectionListSchema.infer

export const PaginatedLDAPOutpostConfigListSchema = type({
  pagination: PaginationSchema,
  results: type(LDAPOutpostConfigSchema).array(),
  autocomplete: AutocompleteSchema,
}).configure({ ref: 'PaginatedLDAPOutpostConfigList' })

export type PaginatedLDAPOutpostConfigList = typeof PaginatedLDAPOutpostConfigListSchema.infer

export const PaginatedLDAPProviderListSchema = type({
  pagination: PaginationSchema,
  results: type(LDAPProviderSchema).array(),
  autocomplete: AutocompleteSchema,
}).configure({ ref: 'PaginatedLDAPProviderList' })

export type PaginatedLDAPProviderList = typeof PaginatedLDAPProviderListSchema.infer

export const PaginatedLDAPSourceListSchema = type({
  pagination: PaginationSchema,
  results: type(LDAPSourceSchema).array(),
  autocomplete: AutocompleteSchema,
}).configure({ ref: 'PaginatedLDAPSourceList' })

export type PaginatedLDAPSourceList = typeof PaginatedLDAPSourceListSchema.infer

export const PaginatedLDAPSourcePropertyMappingListSchema = type({
  pagination: PaginationSchema,
  results: type(LDAPSourcePropertyMappingSchema).array(),
  autocomplete: AutocompleteSchema,
}).configure({ ref: 'PaginatedLDAPSourcePropertyMappingList' })

export type PaginatedLDAPSourcePropertyMappingList =
  typeof PaginatedLDAPSourcePropertyMappingListSchema.infer

export const PaginatedLicenseListSchema = type({
  pagination: PaginationSchema,
  results: type(LicenseSchema).array(),
  autocomplete: AutocompleteSchema,
}).configure({ ref: 'PaginatedLicenseList' })

export type PaginatedLicenseList = typeof PaginatedLicenseListSchema.infer

export const PaginatedLifecycleIterationListSchema = type({
  pagination: PaginationSchema,
  results: type(LifecycleIterationSchema).array(),
  autocomplete: AutocompleteSchema,
}).configure({ ref: 'PaginatedLifecycleIterationList' })

export type PaginatedLifecycleIterationList = typeof PaginatedLifecycleIterationListSchema.infer

export const PaginatedLifecycleRuleListSchema = type({
  pagination: PaginationSchema,
  results: type(LifecycleRuleSchema).array(),
  autocomplete: AutocompleteSchema,
}).configure({ ref: 'PaginatedLifecycleRuleList' })

export type PaginatedLifecycleRuleList = typeof PaginatedLifecycleRuleListSchema.infer

export const PaginatedMicrosoftEntraProviderGroupListSchema = type({
  pagination: PaginationSchema,
  results: type(MicrosoftEntraProviderGroupSchema).array(),
  autocomplete: AutocompleteSchema,
}).configure({ ref: 'PaginatedMicrosoftEntraProviderGroupList' })

export type PaginatedMicrosoftEntraProviderGroupList =
  typeof PaginatedMicrosoftEntraProviderGroupListSchema.infer

export const PaginatedMicrosoftEntraProviderListSchema = type({
  pagination: PaginationSchema,
  results: type(MicrosoftEntraProviderSchema).array(),
  autocomplete: AutocompleteSchema,
}).configure({ ref: 'PaginatedMicrosoftEntraProviderList' })

export type PaginatedMicrosoftEntraProviderList =
  typeof PaginatedMicrosoftEntraProviderListSchema.infer

export const PaginatedMicrosoftEntraProviderMappingListSchema = type({
  pagination: PaginationSchema,
  results: type(MicrosoftEntraProviderMappingSchema).array(),
  autocomplete: AutocompleteSchema,
}).configure({ ref: 'PaginatedMicrosoftEntraProviderMappingList' })

export type PaginatedMicrosoftEntraProviderMappingList =
  typeof PaginatedMicrosoftEntraProviderMappingListSchema.infer

export const PaginatedMicrosoftEntraProviderUserListSchema = type({
  pagination: PaginationSchema,
  results: type(MicrosoftEntraProviderUserSchema).array(),
  autocomplete: AutocompleteSchema,
}).configure({ ref: 'PaginatedMicrosoftEntraProviderUserList' })

export type PaginatedMicrosoftEntraProviderUserList =
  typeof PaginatedMicrosoftEntraProviderUserListSchema.infer

export const PaginatedMicrosoftIntuneConnectorListSchema = type({
  pagination: PaginationSchema,
  results: type(MicrosoftIntuneConnectorSchema).array(),
  autocomplete: AutocompleteSchema,
}).configure({ ref: 'PaginatedMicrosoftIntuneConnectorList' })

export type PaginatedMicrosoftIntuneConnectorList =
  typeof PaginatedMicrosoftIntuneConnectorListSchema.infer

export const PaginatedMutualTLSStageListSchema = type({
  pagination: PaginationSchema,
  results: type(MutualTLSStageSchema).array(),
  autocomplete: AutocompleteSchema,
}).configure({ ref: 'PaginatedMutualTLSStageList' })

export type PaginatedMutualTLSStageList = typeof PaginatedMutualTLSStageListSchema.infer

export const PaginatedNotificationListSchema = type({
  pagination: PaginationSchema,
  results: type(NotificationSchema).array(),
  autocomplete: AutocompleteSchema,
}).configure({ ref: 'PaginatedNotificationList' })

export type PaginatedNotificationList = typeof PaginatedNotificationListSchema.infer

export const PaginatedNotificationRuleListSchema = type({
  pagination: PaginationSchema,
  results: type(NotificationRuleSchema).array(),
  autocomplete: AutocompleteSchema,
}).configure({ ref: 'PaginatedNotificationRuleList' })

export type PaginatedNotificationRuleList = typeof PaginatedNotificationRuleListSchema.infer

export const PaginatedNotificationTransportListSchema = type({
  pagination: PaginationSchema,
  results: type(NotificationTransportSchema).array(),
  autocomplete: AutocompleteSchema,
}).configure({ ref: 'PaginatedNotificationTransportList' })

export type PaginatedNotificationTransportList =
  typeof PaginatedNotificationTransportListSchema.infer

export const PaginatedNotificationWebhookMappingListSchema = type({
  pagination: PaginationSchema,
  results: type(NotificationWebhookMappingSchema).array(),
  autocomplete: AutocompleteSchema,
}).configure({ ref: 'PaginatedNotificationWebhookMappingList' })

export type PaginatedNotificationWebhookMappingList =
  typeof PaginatedNotificationWebhookMappingListSchema.infer

export const PaginatedOAuth2DynamicClientRegistrationListSchema = type({
  pagination: PaginationSchema,
  results: type(OAuth2DynamicClientRegistrationSchema).array(),
  autocomplete: AutocompleteSchema,
}).configure({ ref: 'PaginatedOAuth2DynamicClientRegistrationList' })

export type PaginatedOAuth2DynamicClientRegistrationList =
  typeof PaginatedOAuth2DynamicClientRegistrationListSchema.infer

export const PaginatedOAuth2ProviderListSchema = type({
  pagination: PaginationSchema,
  results: type(OAuth2ProviderSchema).array(),
  autocomplete: AutocompleteSchema,
}).configure({ ref: 'PaginatedOAuth2ProviderList' })

export type PaginatedOAuth2ProviderList = typeof PaginatedOAuth2ProviderListSchema.infer

export const PaginatedOAuthSourceListSchema = type({
  pagination: PaginationSchema,
  results: type(OAuthSourceSchema).array(),
  autocomplete: AutocompleteSchema,
}).configure({ ref: 'PaginatedOAuthSourceList' })

export type PaginatedOAuthSourceList = typeof PaginatedOAuthSourceListSchema.infer

export const PaginatedOAuthSourcePropertyMappingListSchema = type({
  pagination: PaginationSchema,
  results: type(OAuthSourcePropertyMappingSchema).array(),
  autocomplete: AutocompleteSchema,
}).configure({ ref: 'PaginatedOAuthSourcePropertyMappingList' })

export type PaginatedOAuthSourcePropertyMappingList =
  typeof PaginatedOAuthSourcePropertyMappingListSchema.infer

export const PaginatedObjectAttributeListSchema = type({
  pagination: PaginationSchema,
  results: type(ObjectAttributeSchema).array(),
  autocomplete: AutocompleteSchema,
}).configure({ ref: 'PaginatedObjectAttributeList' })

export type PaginatedObjectAttributeList = typeof PaginatedObjectAttributeListSchema.infer

export const PaginatedOutpostListSchema = type({
  pagination: PaginationSchema,
  results: type(OutpostSchema).array(),
  autocomplete: AutocompleteSchema,
}).configure({ ref: 'PaginatedOutpostList' })

export type PaginatedOutpostList = typeof PaginatedOutpostListSchema.infer

export const PasswordExpiryPolicySchema = type({
  pk: 'string.uuid',
  name: 'string',
  'execution_logging?': type('boolean').describe(
    'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
  ),
  component: type('string').describe('Get object component so that we know how to edit the object'),
  verbose_name: type('string').describe("Return object's verbose_name"),
  verbose_name_plural: type('string').describe("Return object's plural verbose_name"),
  meta_model_name: type('string').describe('Return internal model name'),
  bound_to: type('number.integer').describe('Return objects policy is bound to'),
  last_updated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  created: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  days: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'deny_only?': 'boolean',
})
  .describe('Password Expiry Policy Serializer')
  .configure({ ref: 'PasswordExpiryPolicy' })

export type PasswordExpiryPolicy = typeof PasswordExpiryPolicySchema.infer

export const PaginatedPasswordExpiryPolicyListSchema = type({
  pagination: PaginationSchema,
  results: type(PasswordExpiryPolicySchema).array(),
  autocomplete: AutocompleteSchema,
}).configure({ ref: 'PaginatedPasswordExpiryPolicyList' })

export type PaginatedPasswordExpiryPolicyList = typeof PaginatedPasswordExpiryPolicyListSchema.infer

export const PasswordPolicySchema = type({
  pk: 'string.uuid',
  name: 'string',
  'execution_logging?': type('boolean').describe(
    'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
  ),
  component: type('string').describe('Get object component so that we know how to edit the object'),
  verbose_name: type('string').describe("Return object's verbose_name"),
  verbose_name_plural: type('string').describe("Return object's plural verbose_name"),
  meta_model_name: type('string').describe('Return internal model name'),
  bound_to: type('number.integer').describe('Return objects policy is bound to'),
  last_updated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  created: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'password_field?': type('string').describe(
    'Field key to check, field keys defined in Prompt stages are available.',
  ),
  'amount_digits?': 'number.integer >= 0 & number.integer <= 2147483647',
  'amount_uppercase?': 'number.integer >= 0 & number.integer <= 2147483647',
  'amount_lowercase?': 'number.integer >= 0 & number.integer <= 2147483647',
  'amount_symbols?': 'number.integer >= 0 & number.integer <= 2147483647',
  'length_min?': 'number.integer >= 0 & number.integer <= 2147483647',
  'symbol_charset?': 'string',
  'error_message?': 'string',
  'check_static_rules?': 'boolean',
  'check_have_i_been_pwned?': 'boolean',
  'check_zxcvbn?': 'boolean',
  'hibp_allowed_count?': type('number.integer >= 0 & number.integer <= 2147483647').describe(
    'How many times the password hash is allowed to be on haveibeenpwned',
  ),
  'zxcvbn_score_threshold?': type('number.integer >= 0 & number.integer <= 2147483647').describe(
    'If the zxcvbn score is equal or less than this value, the policy will fail.',
  ),
})
  .describe('Password Policy Serializer')
  .configure({ ref: 'PasswordPolicy' })

export type PasswordPolicy = typeof PasswordPolicySchema.infer

export const PaginatedPasswordPolicyListSchema = type({
  pagination: PaginationSchema,
  results: type(PasswordPolicySchema).array(),
  autocomplete: AutocompleteSchema,
}).configure({ ref: 'PaginatedPasswordPolicyList' })

export type PaginatedPasswordPolicyList = typeof PaginatedPasswordPolicyListSchema.infer

export const PasswordStageSchema = type({
  pk: 'string.uuid',
  name: 'string',
  component: type('string').describe('Get object type so that we know how to edit the object'),
  verbose_name: type('string').describe("Return object's verbose_name"),
  verbose_name_plural: type('string').describe("Return object's plural verbose_name"),
  meta_model_name: type('string').describe('Return internal model name'),
  flow_set: type(FlowSetSchema).array(),
  backends: type(BackendsEnumSchema)
    .array()
    .describe('Selection of backends to test the password against.'),
  'configure_flow?': type('string.uuid | null').describe(
    'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
  ),
  'failed_attempts_before_cancel?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    "How many attempts a user has before the flow is canceled. This only cancels the flow, it does not lock the user's password.",
  ),
  'failed_attempts_before_lockout?': type(
    'number.integer >= 0 & number.integer <= 2147483647',
  ).describe(
    "How many consecutive failed attempts lock the user's password until an administrator unlocks it. Set to 0 to never lock.",
  ),
  'last_attempt_warning_message?': type('string').describe(
    'Warning shown when the user has one password attempt remaining. Leave blank to show no warning.',
  ),
  'lockout_message?': type('string').describe(
    "Message shown when the user's password has been locked. Leave blank to show a generic authentication error.",
  ),
  'allow_show_password?': type('boolean').describe(
    "When enabled, provides a 'show password' button with the password input field.",
  ),
})
  .describe('PasswordStage Serializer')
  .configure({ ref: 'PasswordStage' })

export type PasswordStage = typeof PasswordStageSchema.infer

export const PaginatedPasswordStageListSchema = type({
  pagination: PaginationSchema,
  results: type(PasswordStageSchema).array(),
  autocomplete: AutocompleteSchema,
}).configure({ ref: 'PaginatedPasswordStageList' })

export type PaginatedPasswordStageList = typeof PaginatedPasswordStageListSchema.infer

export const PermissionCheckSchema = type({
  pk: 'string.uuid',
  name: 'string',
  expression: 'string',
  endpoints: 'string[]',
  unknown_endpoints: 'string[]',
  unknown_fields: type({ '[string]': 'string[]' }),
}).configure({ ref: 'PermissionCheck' })

export type PermissionCheck = typeof PermissionCheckSchema.infer

export const PaginatedPermissionCheckListSchema = type({
  pagination: PaginationSchema,
  results: type(PermissionCheckSchema).array(),
  autocomplete: AutocompleteSchema,
}).configure({ ref: 'PaginatedPermissionCheckList' })

export type PaginatedPermissionCheckList = typeof PaginatedPermissionCheckListSchema.infer

export const PaginatedPermissionListSchema = type({
  pagination: PaginationSchema,
  results: type(PermissionSchema).array(),
  autocomplete: AutocompleteSchema,
}).configure({ ref: 'PaginatedPermissionList' })

export type PaginatedPermissionList = typeof PaginatedPermissionListSchema.infer

export const PlexSourceSchema = type({
  pk: 'string.uuid',
  name: type('string').describe("Source's display Name."),
  slug: type('string')
    .and(/^[-a-zA-Z0-9_]+$/)
    .describe('Internal source name, used in URLs.'),
  'enabled?': 'boolean',
  'promoted?': type('boolean').describe(
    'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
  ),
  'authentication_flow?': type('string.uuid | null').describe(
    'Flow to use when authenticating existing users.',
  ),
  'enrollment_flow?': type('string.uuid | null').describe('Flow to use when enrolling new users.'),
  'user_property_mappings?': 'string.uuid[]',
  'group_property_mappings?': 'string.uuid[]',
  component: type('string').describe('Get object component so that we know how to edit the object'),
  verbose_name: type('string').describe("Return object's verbose_name"),
  verbose_name_plural: type('string').describe("Return object's plural verbose_name"),
  meta_model_name: type('string').describe('Return internal model name'),
  'policy_engine_mode?': PolicyEngineModeSchema,
  'user_matching_mode?': UserMatchingModeEnumSchema.describe(
    'How the source determines if an existing user should be authenticated or a new user enrolled.',
  ),
  managed: type('string | null').describe(
    'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
  ),
  'user_path_template?': 'string',
  'icon?': 'string',
  icon_url: 'string',
  icon_themed_urls: type(ThemedUrlsSchema).or('null'),
  'group_matching_mode?': GroupMatchingModeEnumSchema.describe(
    'How the source determines if an existing group should be used or a new group created.',
  ),
  'client_id?': type('string').describe('Client identifier used to talk to Plex.'),
  'allowed_servers?': type('string[]').describe(
    'Which servers a user has to be a member of to be granted access. Empty list allows every server.',
  ),
  'allow_friends?': type('boolean').describe(
    "Allow friends to authenticate, even if you don't share a server.",
  ),
  plex_token: type('string').describe('Plex token used to check friends'),
})
  .describe('Plex Source Serializer')
  .configure({ ref: 'PlexSource' })

export type PlexSource = typeof PlexSourceSchema.infer

export const PaginatedPlexSourceListSchema = type({
  pagination: PaginationSchema,
  results: type(PlexSourceSchema).array(),
  autocomplete: AutocompleteSchema,
}).configure({ ref: 'PaginatedPlexSourceList' })

export type PaginatedPlexSourceList = typeof PaginatedPlexSourceListSchema.infer

export const PlexSourcePropertyMappingSchema = type({
  pk: 'string.uuid',
  'managed?': type('string | null').describe(
    'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
  ),
  name: 'string',
  expression: 'string',
  component: type('string').describe(
    "Get object's component so that we know how to edit the object",
  ),
  verbose_name: type('string').describe("Return object's verbose_name"),
  verbose_name_plural: type('string').describe("Return object's plural verbose_name"),
  meta_model_name: type('string').describe('Return internal model name'),
})
  .describe('PlexSourcePropertyMapping Serializer')
  .configure({ ref: 'PlexSourcePropertyMapping' })

export type PlexSourcePropertyMapping = typeof PlexSourcePropertyMappingSchema.infer

export const PaginatedPlexSourcePropertyMappingListSchema = type({
  pagination: PaginationSchema,
  results: type(PlexSourcePropertyMappingSchema).array(),
  autocomplete: AutocompleteSchema,
}).configure({ ref: 'PaginatedPlexSourcePropertyMappingList' })

export type PaginatedPlexSourcePropertyMappingList =
  typeof PaginatedPlexSourcePropertyMappingListSchema.infer

export const PolicyBindingSchema = type({
  pk: 'string.uuid',
  'policy?': 'string.uuid | null',
  'group?': 'string.uuid | null',
  'user?': 'number.integer | null',
  policy_obj: type(PolicySchema).or('null'),
  group_obj: type(PartialGroupSchema).or('null'),
  user_obj: type(PartialUserSchema).or('null'),
  target: 'string.uuid',
  'negate?': type('boolean').describe(
    'Negates the outcome of the policy. Messages are unaffected.',
  ),
  'enabled?': 'boolean',
  'dry_run?': type('boolean').describe('Execute the policy but ignore its result.'),
  order: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'timeout?': type('number.integer >= 0 & number.integer <= 2147483647').describe(
    'Timeout after which Policy execution is terminated.',
  ),
  'failure_result?': type('boolean').describe('Result if the Policy execution fails.'),
  expires: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  expiring: 'boolean',
})
  .describe('PolicyBinding Serializer')
  .configure({ ref: 'PolicyBinding' })

export type PolicyBinding = typeof PolicyBindingSchema.infer

export const PaginatedPolicyBindingListSchema = type({
  pagination: PaginationSchema,
  results: type(PolicyBindingSchema).array(),
  autocomplete: AutocompleteSchema,
}).configure({ ref: 'PaginatedPolicyBindingList' })

export type PaginatedPolicyBindingList = typeof PaginatedPolicyBindingListSchema.infer

export const PaginatedPolicyListSchema = type({
  pagination: PaginationSchema,
  results: type(PolicySchema).array(),
  autocomplete: AutocompleteSchema,
}).configure({ ref: 'PaginatedPolicyList' })

export type PaginatedPolicyList = typeof PaginatedPolicyListSchema.infer

export const PromptStageSchema = type({
  pk: 'string.uuid',
  name: 'string',
  component: type('string').describe('Get object type so that we know how to edit the object'),
  verbose_name: type('string').describe("Return object's verbose_name"),
  verbose_name_plural: type('string').describe("Return object's plural verbose_name"),
  meta_model_name: type('string').describe('Return internal model name'),
  flow_set: type(FlowSetSchema).array(),
  fields: 'string.uuid[]',
  'validation_policies?': 'string.uuid[]',
})
  .describe('PromptStage Serializer')
  .configure({ ref: 'PromptStage' })

export type PromptStage = typeof PromptStageSchema.infer

export const PromptSchema = type({
  pk: 'string.uuid',
  name: 'string',
  field_key: type('string').describe('Name of the form field, also used to store the value'),
  label: 'string',
  type: PromptTypeEnumSchema,
  'required?': 'boolean',
  'placeholder?': type('string').describe(
    'Optionally provide a short hint that describes the expected input value. When creating a fixed choice field, enable interpreting as expression and return a list to return multiple choices.',
  ),
  'initial_value?': type('string').describe(
    'Optionally pre-fill the input with an initial value. When creating a fixed choice field, enable interpreting as expression and return a list to return multiple default choices.',
  ),
  'order?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  prompt_stages_obj: type(PromptStageSchema).array(),
  'sub_text?': 'string',
  'placeholder_expression?': 'boolean',
  'initial_value_expression?': 'boolean',
})
  .describe('Prompt Serializer')
  .configure({ ref: 'Prompt' })

export type Prompt = typeof PromptSchema.infer

export const PaginatedPromptListSchema = type({
  pagination: PaginationSchema,
  results: type(PromptSchema).array(),
  autocomplete: AutocompleteSchema,
}).configure({ ref: 'PaginatedPromptList' })

export type PaginatedPromptList = typeof PaginatedPromptListSchema.infer

export const PaginatedPromptStageListSchema = type({
  pagination: PaginationSchema,
  results: type(PromptStageSchema).array(),
  autocomplete: AutocompleteSchema,
}).configure({ ref: 'PaginatedPromptStageList' })

export type PaginatedPromptStageList = typeof PaginatedPromptStageListSchema.infer

export const PropertyMappingSchema = type({
  pk: 'string.uuid',
  'managed?': type('string | null').describe(
    'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
  ),
  name: 'string',
  expression: 'string',
  component: type('string').describe(
    "Get object's component so that we know how to edit the object",
  ),
  verbose_name: type('string').describe("Return object's verbose_name"),
  verbose_name_plural: type('string').describe("Return object's plural verbose_name"),
  meta_model_name: type('string').describe('Return internal model name'),
})
  .describe('PropertyMapping Serializer')
  .configure({ ref: 'PropertyMapping' })

export type PropertyMapping = typeof PropertyMappingSchema.infer

export const PaginatedPropertyMappingListSchema = type({
  pagination: PaginationSchema,
  results: type(PropertyMappingSchema).array(),
  autocomplete: AutocompleteSchema,
}).configure({ ref: 'PaginatedPropertyMappingList' })

export type PaginatedPropertyMappingList = typeof PaginatedPropertyMappingListSchema.infer

export const PaginatedProviderListSchema = type({
  pagination: PaginationSchema,
  results: type(ProviderSchema).array(),
  autocomplete: AutocompleteSchema,
}).configure({ ref: 'PaginatedProviderList' })

export type PaginatedProviderList = typeof PaginatedProviderListSchema.infer

export const ProxyModeSchema = type("'proxy' | 'forward_single' | 'forward_domain'").configure({
  ref: 'ProxyMode',
})

export type ProxyMode = typeof ProxyModeSchema.infer

export const ProxyOutpostConfigSchema = type({
  pk: 'number.integer',
  name: 'string',
  'internal_host?': 'string.url',
  external_host: 'string.url',
  'internal_host_ssl_validation?': type('boolean').describe(
    'Validate SSL Certificates of upstream servers',
  ),
  'client_id?': type('string').narrow(
    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
  ),
  'client_secret?': type('string').narrow(
    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
  ),
  oidc_configuration: OpenIDConnectConfigurationSchema,
  'cookie_secret?': 'string',
  'certificate?': 'string.uuid | null',
  'skip_path_regex?': type('string').describe(
    'Regular expressions for which authentication is not required. Each new line is interpreted as a new Regular Expression.',
  ),
  'basic_auth_enabled?': type('boolean').describe(
    'Set a custom HTTP-Basic Authentication header based on values from authentik.',
  ),
  'basic_auth_password_attribute?': type('string').describe(
    'User/Group Attribute used for the password part of the HTTP-Basic Header.',
  ),
  'basic_auth_user_attribute?': type('string').describe(
    "User/Group Attribute used for the user part of the HTTP-Basic Header. If not set, the user's Email address is used.",
  ),
  'mode?': ProxyModeSchema.describe(
    'Enable support for forwardAuth in traefik and nginx auth_request. Exclusive with internal_host.',
  ),
  'cookie_domain?': 'string',
  access_token_validity: type('number | null').describe('Get token validity as second count'),
  'intercept_header_auth?': type('boolean').describe(
    'When enabled, this provider will intercept the authorization header and authenticate requests based on its value.',
  ),
  scopes_to_request: type('string[]').describe(
    'Get all the scope names the outpost should request,\nincluding custom-defined ones',
  ),
  assigned_application_slug: type('string').describe('Internal application name, used in URLs.'),
  assigned_application_name: type('string').describe("Application's display Name."),
})
  .describe('Proxy provider serializer for outposts')
  .configure({ ref: 'ProxyOutpostConfig' })

export type ProxyOutpostConfig = typeof ProxyOutpostConfigSchema.infer

export const PaginatedProxyOutpostConfigListSchema = type({
  pagination: PaginationSchema,
  results: type(ProxyOutpostConfigSchema).array(),
  autocomplete: AutocompleteSchema,
}).configure({ ref: 'PaginatedProxyOutpostConfigList' })

export type PaginatedProxyOutpostConfigList = typeof PaginatedProxyOutpostConfigListSchema.infer

export const ProxyProviderSchema = type({
  pk: 'number.integer',
  name: 'string',
  'authentication_flow?': type('string.uuid | null').describe(
    'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
  ),
  authorization_flow: type('string.uuid').describe('Flow used when authorizing this provider.'),
  invalidation_flow: type('string.uuid').describe('Flow used ending the session from a provider.'),
  'property_mappings?': 'string.uuid[]',
  component: type('string').describe('Get object component so that we know how to edit the object'),
  assigned_application_slug: type('string | null').describe(
    'Internal application name, used in URLs.',
  ),
  assigned_application_name: type('string | null').describe("Application's display Name."),
  assigned_backchannel_application_slug: type('string | null').describe(
    'Internal application name, used in URLs.',
  ),
  assigned_backchannel_application_name: type('string | null').describe(
    "Application's display Name.",
  ),
  verbose_name: type('string').describe("Return object's verbose_name"),
  verbose_name_plural: type('string').describe("Return object's plural verbose_name"),
  meta_model_name: type('string').describe('Return internal model name'),
  client_id: 'string',
  'internal_host?': 'string.url',
  external_host: 'string.url',
  'internal_host_ssl_validation?': type('boolean').describe(
    'Validate SSL Certificates of upstream servers',
  ),
  'certificate?': 'string.uuid | null',
  'skip_path_regex?': type('string').describe(
    'Regular expressions for which authentication is not required. Each new line is interpreted as a new Regular Expression.',
  ),
  'basic_auth_enabled?': type('boolean').describe(
    'Set a custom HTTP-Basic Authentication header based on values from authentik.',
  ),
  'basic_auth_password_attribute?': type('string').describe(
    'User/Group Attribute used for the password part of the HTTP-Basic Header.',
  ),
  'basic_auth_user_attribute?': type('string').describe(
    "User/Group Attribute used for the user part of the HTTP-Basic Header. If not set, the user's Email address is used.",
  ),
  'mode?': ProxyModeSchema.describe(
    'Enable support for forwardAuth in traefik and nginx auth_request. Exclusive with internal_host.',
  ),
  'intercept_header_auth?': type('boolean').describe(
    'When enabled, this provider will intercept the authorization header and authenticate requests based on its value.',
  ),
  redirect_uris: type(RedirectURISchema).array(),
  'cookie_domain?': 'string',
  'jwt_federation_sources?': 'string.uuid[]',
  'jwt_federation_providers?': 'number.integer[]',
  'access_token_validity?': type('string').describe(
    'Tokens not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
  ),
  'refresh_token_validity?': type('string').describe(
    'Tokens not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
  ),
  outpost_set: 'string[]',
})
  .describe('ProxyProvider Serializer')
  .configure({ ref: 'ProxyProvider' })

export type ProxyProvider = typeof ProxyProviderSchema.infer

export const PaginatedProxyProviderListSchema = type({
  pagination: PaginationSchema,
  results: type(ProxyProviderSchema).array(),
  autocomplete: AutocompleteSchema,
}).configure({ ref: 'PaginatedProxyProviderList' })

export type PaginatedProxyProviderList = typeof PaginatedProxyProviderListSchema.infer

export const RACDeviceProtocolSchema = type({ protocol: 'string', launch_url: 'string | null' })
  .describe('A protocol a device can be connected to with')
  .configure({ ref: 'RACDeviceProtocol' })

export type RACDeviceProtocol = typeof RACDeviceProtocolSchema.infer

export const RACDeviceSchema = type({
  'device_uuid?': 'string.uuid',
  name: 'string',
  protocols: type(RACDeviceProtocolSchema).array(),
  override_pk: type('number.integer | null').describe(
    "Primary key of this device's connection override, if it has one",
  ),
})
  .describe(
    'Device as it can be launched through a RAC provider. Deliberately does not\ninclude any connection settings, as this is also used by end-users launching a\nconnection.',
  )
  .configure({ ref: 'RACDevice' })

export type RACDevice = typeof RACDeviceSchema.infer

export const PaginatedRACDeviceListSchema = type({
  pagination: PaginationSchema,
  results: type(RACDeviceSchema).array(),
  autocomplete: AutocompleteSchema,
}).configure({ ref: 'PaginatedRACDeviceList' })

export type PaginatedRACDeviceList = typeof PaginatedRACDeviceListSchema.infer

export const RACPropertyMappingSchema = type({
  pk: 'string.uuid',
  'managed?': type('string | null').describe(
    'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
  ),
  name: 'string',
  'expression?': 'string',
  component: type('string').describe(
    "Get object's component so that we know how to edit the object",
  ),
  verbose_name: type('string').describe("Return object's verbose_name"),
  verbose_name_plural: type('string').describe("Return object's plural verbose_name"),
  meta_model_name: type('string').describe('Return internal model name'),
  static_settings: type({ '[string]': 'unknown' }),
})
  .describe('RACPropertyMapping Serializer')
  .configure({ ref: 'RACPropertyMapping' })

export type RACPropertyMapping = typeof RACPropertyMappingSchema.infer

export const PaginatedRACPropertyMappingListSchema = type({
  pagination: PaginationSchema,
  results: type(RACPropertyMappingSchema).array(),
  autocomplete: AutocompleteSchema,
}).configure({ ref: 'PaginatedRACPropertyMappingList' })

export type PaginatedRACPropertyMappingList = typeof PaginatedRACPropertyMappingListSchema.infer

export const PaginatedRACProviderListSchema = type({
  pagination: PaginationSchema,
  results: type(RACProviderSchema).array(),
  autocomplete: AutocompleteSchema,
}).configure({ ref: 'PaginatedRACProviderList' })

export type PaginatedRACProviderList = typeof PaginatedRACProviderListSchema.infer

export const RadiusOutpostConfigSchema = type({
  pk: 'number.integer',
  name: 'string',
  application_slug: 'string',
  auth_flow_slug: 'string',
  'client_networks?': type('string').describe(
    'List of CIDRs (comma-separated) that clients can connect from. A more specific CIDR will match before a looser one. Clients connecting from a non-specified CIDR will be dropped.',
  ),
  'shared_secret?': type('string').describe(
    'Shared secret between clients and server to hash packets.',
  ),
  'mfa_support?': type('boolean').describe(
    'When enabled, code-based multi-factor authentication can be used by appending a semicolon and the TOTP code to the password. This should only be enabled if all users that will bind to this provider have a TOTP device configured, as otherwise a password may incorrectly be rejected if it contains a semicolon.',
  ),
  'certificate?': 'string.uuid | null',
})
  .describe('RadiusProvider Serializer')
  .configure({ ref: 'RadiusOutpostConfig' })

export type RadiusOutpostConfig = typeof RadiusOutpostConfigSchema.infer

export const PaginatedRadiusOutpostConfigListSchema = type({
  pagination: PaginationSchema,
  results: type(RadiusOutpostConfigSchema).array(),
  autocomplete: AutocompleteSchema,
}).configure({ ref: 'PaginatedRadiusOutpostConfigList' })

export type PaginatedRadiusOutpostConfigList = typeof PaginatedRadiusOutpostConfigListSchema.infer

export const RadiusProviderSchema = type({
  pk: 'number.integer',
  name: 'string',
  'authentication_flow?': type('string.uuid | null').describe(
    'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
  ),
  authorization_flow: type('string.uuid').describe('Flow used when authorizing this provider.'),
  invalidation_flow: type('string.uuid').describe('Flow used ending the session from a provider.'),
  'property_mappings?': 'string.uuid[]',
  component: type('string').describe('Get object component so that we know how to edit the object'),
  assigned_application_slug: type('string | null').describe(
    'Internal application name, used in URLs.',
  ),
  assigned_application_name: type('string | null').describe("Application's display Name."),
  assigned_backchannel_application_slug: type('string | null').describe(
    'Internal application name, used in URLs.',
  ),
  assigned_backchannel_application_name: type('string | null').describe(
    "Application's display Name.",
  ),
  verbose_name: type('string').describe("Return object's verbose_name"),
  verbose_name_plural: type('string').describe("Return object's plural verbose_name"),
  meta_model_name: type('string').describe('Return internal model name'),
  'client_networks?': type('string').describe(
    'List of CIDRs (comma-separated) that clients can connect from. A more specific CIDR will match before a looser one. Clients connecting from a non-specified CIDR will be dropped.',
  ),
  'shared_secret?': type('string').describe(
    'Shared secret between clients and server to hash packets.',
  ),
  outpost_set: 'string[]',
  'mfa_support?': type('boolean').describe(
    'When enabled, code-based multi-factor authentication can be used by appending a semicolon and the TOTP code to the password. This should only be enabled if all users that will bind to this provider have a TOTP device configured, as otherwise a password may incorrectly be rejected if it contains a semicolon.',
  ),
  'certificate?': 'string.uuid | null',
})
  .describe('RadiusProvider Serializer')
  .configure({ ref: 'RadiusProvider' })

export type RadiusProvider = typeof RadiusProviderSchema.infer

export const PaginatedRadiusProviderListSchema = type({
  pagination: PaginationSchema,
  results: type(RadiusProviderSchema).array(),
  autocomplete: AutocompleteSchema,
}).configure({ ref: 'PaginatedRadiusProviderList' })

export type PaginatedRadiusProviderList = typeof PaginatedRadiusProviderListSchema.infer

export const RadiusProviderPropertyMappingSchema = type({
  pk: 'string.uuid',
  'managed?': type('string | null').describe(
    'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
  ),
  name: 'string',
  expression: 'string',
  component: type('string').describe(
    "Get object's component so that we know how to edit the object",
  ),
  verbose_name: type('string').describe("Return object's verbose_name"),
  verbose_name_plural: type('string').describe("Return object's plural verbose_name"),
  meta_model_name: type('string').describe('Return internal model name'),
})
  .describe('RadiusProviderPropertyMapping Serializer')
  .configure({ ref: 'RadiusProviderPropertyMapping' })

export type RadiusProviderPropertyMapping = typeof RadiusProviderPropertyMappingSchema.infer

export const PaginatedRadiusProviderPropertyMappingListSchema = type({
  pagination: PaginationSchema,
  results: type(RadiusProviderPropertyMappingSchema).array(),
  autocomplete: AutocompleteSchema,
}).configure({ ref: 'PaginatedRadiusProviderPropertyMappingList' })

export type PaginatedRadiusProviderPropertyMappingList =
  typeof PaginatedRadiusProviderPropertyMappingListSchema.infer

export const RedirectStageModeEnumSchema = type("'static' | 'flow'").configure({
  ref: 'RedirectStageModeEnum',
})

export type RedirectStageModeEnum = typeof RedirectStageModeEnumSchema.infer

export const RedirectStageSchema = type({
  pk: 'string.uuid',
  name: 'string',
  component: type('string').describe('Get object type so that we know how to edit the object'),
  verbose_name: type('string').describe("Return object's verbose_name"),
  verbose_name_plural: type('string').describe("Return object's plural verbose_name"),
  meta_model_name: type('string').describe('Return internal model name'),
  flow_set: type(FlowSetSchema).array(),
  'keep_context?': 'boolean',
  mode: RedirectStageModeEnumSchema,
  'target_static?': 'string',
  'target_flow?': 'string.uuid | null',
})
  .describe('RedirectStage Serializer')
  .configure({ ref: 'RedirectStage' })

export type RedirectStage = typeof RedirectStageSchema.infer

export const PaginatedRedirectStageListSchema = type({
  pagination: PaginationSchema,
  results: type(RedirectStageSchema).array(),
  autocomplete: AutocompleteSchema,
}).configure({ ref: 'PaginatedRedirectStageList' })

export type PaginatedRedirectStageList = typeof PaginatedRedirectStageListSchema.infer

export const ReputationSchema = type({
  'pk?': 'string.uuid',
  identifier: 'string',
  ip: 'string',
  'ip_geo_data?': type({ '[string]': 'unknown' }),
  'ip_asn_data?': type({ '[string]': 'unknown' }),
  'score?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow(
      (data, ctx) => data >= -9223372036854775808n || ctx.mustBe('at least -9223372036854775808'),
    )
    .narrow(
      (data, ctx) => data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
    ),
  updated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})
  .describe('Reputation Serializer')
  .configure({ ref: 'Reputation' })

export type Reputation = typeof ReputationSchema.infer

export const PaginatedReputationListSchema = type({
  pagination: PaginationSchema,
  results: type(ReputationSchema).array(),
  autocomplete: AutocompleteSchema,
}).configure({ ref: 'PaginatedReputationList' })

export type PaginatedReputationList = typeof PaginatedReputationListSchema.infer

export const ReputationPolicySchema = type({
  pk: 'string.uuid',
  name: 'string',
  'execution_logging?': type('boolean').describe(
    'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
  ),
  component: type('string').describe('Get object component so that we know how to edit the object'),
  verbose_name: type('string').describe("Return object's verbose_name"),
  verbose_name_plural: type('string').describe("Return object's plural verbose_name"),
  meta_model_name: type('string').describe('Return internal model name'),
  bound_to: type('number.integer').describe('Return objects policy is bound to'),
  last_updated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  created: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'check_ip?': 'boolean',
  'check_username?': 'boolean',
  'threshold?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
})
  .describe('Reputation Policy Serializer')
  .configure({ ref: 'ReputationPolicy' })

export type ReputationPolicy = typeof ReputationPolicySchema.infer

export const PaginatedReputationPolicyListSchema = type({
  pagination: PaginationSchema,
  results: type(ReputationPolicySchema).array(),
  autocomplete: AutocompleteSchema,
}).configure({ ref: 'PaginatedReputationPolicyList' })

export type PaginatedReputationPolicyList = typeof PaginatedReputationPolicyListSchema.infer

export const RequestRuleSchema = type({
  'uuid?': 'string.uuid',
  pbm_uuid: 'string.uuid',
  'policy_engine_mode?': PolicyEngineModeSchema,
  name: 'string',
  targets: 'string.uuid[]',
  'notification_transports?': 'string.uuid[]',
  'notification_mode?': NotificationModeEnumSchema,
  'min_reviewers?': 'number.integer >= 0 & number.integer <= 32767',
  'min_reviewers_is_per_group?': 'boolean',
  'request_flow?': 'string.uuid | null',
})
  .describe(
    'Mixin to validate that a valid enterprise license\nexists before allowing to save the object',
  )
  .configure({ ref: 'RequestRule' })

export type RequestRule = typeof RequestRuleSchema.infer

export const RelatedTargetSchema = type({
  verbose_name: type('string').describe("Return object's verbose_name"),
  verbose_name_plural: type('string').describe("Return object's plural verbose_name"),
  meta_model_name: type('string').describe('Return internal model name'),
  pbm_uuid: 'string',
  label: 'string',
})
  .describe('Simplified related target object')
  .configure({ ref: 'RelatedTarget' })

export type RelatedTarget = typeof RelatedTargetSchema.infer

export const RequestRuleBindingSchema = type({
  'uuid?': 'string.uuid',
  pbm_uuid: 'string.uuid',
  'policy_engine_mode?': PolicyEngineModeSchema,
  rule: 'string.uuid',
  rule_obj: RequestRuleSchema,
  target: 'string.uuid',
  related: 'string.uuid[]',
  related_obj: type(RelatedTargetSchema).array(),
  'expiry_pending?': type('string').describe(
    'How long a request against this binding stays pending before it automatically lapses if not approved or denied.',
  ),
  'expiry_granted_max?': type('string').describe(
    'The maximum duration a grant approved against this binding can last.',
  ),
})
  .describe(
    'Mixin to validate that a valid enterprise license\nexists before allowing to save the object',
  )
  .configure({ ref: 'RequestRuleBinding' })

export type RequestRuleBinding = typeof RequestRuleBindingSchema.infer

export const PaginatedRequestRuleBindingListSchema = type({
  pagination: PaginationSchema,
  results: type(RequestRuleBindingSchema).array(),
  autocomplete: AutocompleteSchema,
}).configure({ ref: 'PaginatedRequestRuleBindingList' })

export type PaginatedRequestRuleBindingList = typeof PaginatedRequestRuleBindingListSchema.infer

export const RequestRuleChildBindingSchema = type({
  'uuid?': 'string.uuid',
  binding: 'string.uuid',
  target: 'string.uuid',
}).configure({ ref: 'RequestRuleChildBinding' })

export type RequestRuleChildBinding = typeof RequestRuleChildBindingSchema.infer

export const PaginatedRequestRuleChildBindingListSchema = type({
  pagination: PaginationSchema,
  results: type(RequestRuleChildBindingSchema).array(),
  autocomplete: AutocompleteSchema,
}).configure({ ref: 'PaginatedRequestRuleChildBindingList' })

export type PaginatedRequestRuleChildBindingList =
  typeof PaginatedRequestRuleChildBindingListSchema.infer

export const PaginatedRequestRuleListSchema = type({
  pagination: PaginationSchema,
  results: type(RequestRuleSchema).array(),
  autocomplete: AutocompleteSchema,
}).configure({ ref: 'PaginatedRequestRuleList' })

export type PaginatedRequestRuleList = typeof PaginatedRequestRuleListSchema.infer

export const PaginatedRequestableTargetListSchema = type({
  pagination: PaginationSchema,
  results: type(RequestableTargetSchema).array(),
  autocomplete: AutocompleteSchema,
}).configure({ ref: 'PaginatedRequestableTargetList' })

export type PaginatedRequestableTargetList = typeof PaginatedRequestableTargetListSchema.infer

export const RoleObjectPermissionSchema = type({
  id: 'number.integer',
  codename: 'string',
  model: 'string',
  app_label: 'string',
  object_pk: 'string',
  name: 'string',
})
  .describe('Role-bound object level permission')
  .configure({ ref: 'RoleObjectPermission' })

export type RoleObjectPermission = typeof RoleObjectPermissionSchema.infer

export const RoleModelPermissionSchema = type({
  id: 'number.integer',
  codename: 'string',
  model: 'string',
  app_label: 'string',
  name: 'string',
})
  .describe('Role-bound object level permission')
  .configure({ ref: 'RoleModelPermission' })

export type RoleModelPermission = typeof RoleModelPermissionSchema.infer

export const RoleAssignedObjectPermissionSchema = type({
  role_pk: 'string',
  name: 'string',
  object_permissions: type(RoleObjectPermissionSchema).array(),
  model_permissions: type(RoleModelPermissionSchema).array(),
})
  .describe('Roles assigned object permission serializer')
  .configure({ ref: 'RoleAssignedObjectPermission' })

export type RoleAssignedObjectPermission = typeof RoleAssignedObjectPermissionSchema.infer

export const PaginatedRoleAssignedObjectPermissionListSchema = type({
  pagination: PaginationSchema,
  results: type(RoleAssignedObjectPermissionSchema).array(),
  autocomplete: AutocompleteSchema,
}).configure({ ref: 'PaginatedRoleAssignedObjectPermissionList' })

export type PaginatedRoleAssignedObjectPermissionList =
  typeof PaginatedRoleAssignedObjectPermissionListSchema.infer

export const PaginatedRoleListSchema = type({
  pagination: PaginationSchema,
  results: type(RoleSchema).array(),
  autocomplete: AutocompleteSchema,
}).configure({ ref: 'PaginatedRoleList' })

export type PaginatedRoleList = typeof PaginatedRoleListSchema.infer

export const SAMLPropertyMappingSchema = type({
  pk: 'string.uuid',
  'managed?': type('string | null').describe(
    'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
  ),
  name: 'string',
  expression: 'string',
  component: type('string').describe(
    "Get object's component so that we know how to edit the object",
  ),
  verbose_name: type('string').describe("Return object's verbose_name"),
  verbose_name_plural: type('string').describe("Return object's plural verbose_name"),
  meta_model_name: type('string').describe('Return internal model name'),
  saml_name: 'string',
  'friendly_name?': 'string | null',
})
  .describe('SAMLPropertyMapping Serializer')
  .configure({ ref: 'SAMLPropertyMapping' })

export type SAMLPropertyMapping = typeof SAMLPropertyMappingSchema.infer

export const PaginatedSAMLPropertyMappingListSchema = type({
  pagination: PaginationSchema,
  results: type(SAMLPropertyMappingSchema).array(),
  autocomplete: AutocompleteSchema,
}).configure({ ref: 'PaginatedSAMLPropertyMappingList' })

export type PaginatedSAMLPropertyMappingList = typeof PaginatedSAMLPropertyMappingListSchema.infer

export const SignatureAlgorithmEnumSchema = type(
  "'http://www.w3.org/2000/09/xmldsig#rsa-sha1' | 'http://www.w3.org/2001/04/xmldsig-more#rsa-sha256' | 'http://www.w3.org/2001/04/xmldsig-more#rsa-sha384' | 'http://www.w3.org/2001/04/xmldsig-more#rsa-sha512' | 'http://www.w3.org/2001/04/xmldsig-more#ecdsa-sha1' | 'http://www.w3.org/2001/04/xmldsig-more#ecdsa-sha256' | 'http://www.w3.org/2001/04/xmldsig-more#ecdsa-sha384' | 'http://www.w3.org/2001/04/xmldsig-more#ecdsa-sha512' | 'http://www.w3.org/2000/09/xmldsig#dsa-sha1'",
).configure({ ref: 'SignatureAlgorithmEnum' })

export type SignatureAlgorithmEnum = typeof SignatureAlgorithmEnumSchema.infer

export const SAMLLogoutMethodsSchema = type(
  "'frontchannel_iframe' | 'frontchannel_native' | 'backchannel'",
).configure({ ref: 'SAMLLogoutMethods' })

export type SAMLLogoutMethods = typeof SAMLLogoutMethodsSchema.infer

export const SAMLNameIDPolicyEnumSchema = type(
  "'urn:oasis:names:tc:SAML:1.1:nameid-format:emailAddress' | 'urn:oasis:names:tc:SAML:2.0:nameid-format:persistent' | 'urn:oasis:names:tc:SAML:1.1:nameid-format:X509SubjectName' | 'urn:oasis:names:tc:SAML:2.0:nameid-format:WindowsDomainQualifiedName' | 'urn:oasis:names:tc:SAML:2.0:nameid-format:transient' | 'urn:oasis:names:tc:SAML:1.1:nameid-format:unspecified'",
).configure({ ref: 'SAMLNameIDPolicyEnum' })

export type SAMLNameIDPolicyEnum = typeof SAMLNameIDPolicyEnumSchema.infer

export const SAMLProviderSchema = type({
  pk: 'number.integer',
  name: 'string',
  'authentication_flow?': type('string.uuid | null').describe(
    'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
  ),
  authorization_flow: type('string.uuid').describe('Flow used when authorizing this provider.'),
  invalidation_flow: type('string.uuid').describe('Flow used ending the session from a provider.'),
  'property_mappings?': 'string.uuid[]',
  component: type('string').describe('Get object component so that we know how to edit the object'),
  assigned_application_slug: type('string | null').describe(
    'Internal application name, used in URLs.',
  ),
  assigned_application_name: type('string | null').describe("Application's display Name."),
  assigned_backchannel_application_slug: type('string | null').describe(
    'Internal application name, used in URLs.',
  ),
  assigned_backchannel_application_name: type('string | null').describe(
    "Application's display Name.",
  ),
  verbose_name: type('string').describe("Return object's verbose_name"),
  verbose_name_plural: type('string').describe("Return object's plural verbose_name"),
  meta_model_name: type('string').describe('Return internal model name'),
  acs_url: 'string.url',
  'sls_url?': type('string.url').describe(
    'Single Logout Service URL where the logout response should be sent.',
  ),
  'audience?': type('string').describe(
    'Value of the audience restriction field of the assertion. When left empty, no audience restriction will be added.',
  ),
  'issuer_override?': type('string').describe(
    'Also known as EntityID. Providing a value overrides the default issuer generated by authentik.',
  ),
  'assertion_valid_not_before?': type('string').describe(
    'Assertion valid not before current time + this value (Format: hours=-1;minutes=-2;seconds=-3).',
  ),
  'assertion_valid_not_on_or_after?': type('string').describe(
    'Assertion not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
  ),
  'session_valid_not_on_or_after?': type('string').describe(
    'Session not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
  ),
  'name_id_mapping?': type('string.uuid | null').describe(
    'Configure how the NameID value will be created. When left empty, the NameIDPolicy of the incoming request will be considered',
  ),
  'authn_context_class_ref_mapping?': type('string.uuid | null').describe(
    'Configure how the AuthnContextClassRef value will be created. When left empty, the AuthnContextClassRef will be set based on which authentication methods the user used to authenticate.',
  ),
  'digest_algorithm?': DigestAlgorithmEnumSchema,
  'signature_algorithm?': SignatureAlgorithmEnumSchema,
  'signing_kp?': type('string.uuid | null').describe(
    'Keypair used to sign outgoing Responses going to the Service Provider.',
  ),
  'verification_kp?': type('string.uuid | null').describe(
    "When selected, incoming assertion's Signatures will be validated against this certificate. To allow unsigned Requests, leave on default.",
  ),
  'encryption_kp?': type('string.uuid | null').describe(
    'When selected, incoming assertions are encrypted by the IdP using the public key of the encryption keypair. The assertion is decrypted by the SP using the the private key.',
  ),
  'encryption_algorithm?': EncryptionAlgorithmEnumSchema.describe(
    'Block cipher used to encrypt the assertion.',
  ),
  'sign_assertion?': 'boolean',
  'sign_response?': 'boolean',
  'sign_logout_request?': 'boolean',
  'sign_logout_response?': 'boolean',
  'ignore_force_authn?': type('boolean').describe(
    'When enabled, the ForceAuthn attribute set by the Service Provider on an AuthnRequest is ignored and an existing session is used. When disabled, ForceAuthn requires the user to re-authenticate.',
  ),
  'sp_binding?': SAMLBindingsEnumSchema.describe(
    'This determines how authentik sends the response back to the Service Provider.',
  ),
  'sls_binding?': SAMLBindingsEnumSchema.describe(
    'This determines how authentik sends the logout response back to the Service Provider.',
  ),
  'logout_method?': SAMLLogoutMethodsSchema.describe(
    'Method to use for logout. Front-channel iframe loads all logout URLs simultaneously in hidden iframes. Front-channel native uses your active browser tab to send post requests and redirect to providers. Back-channel sends logout requests directly from the server without user interaction (requires POST SLS binding).',
  ),
  'default_relay_state?': type('string').describe(
    'Default relay_state value for IDP-initiated logins',
  ),
  'default_name_id_policy?': SAMLNameIDPolicyEnumSchema,
  'jwt_federation_providers?': type('number.integer[]').describe(
    'OAuth2 providers which can exchange their JWTs for a SAML Response of this provider via token exchange.',
  ),
  url_download_metadata: type('string').describe('Get metadata download URL'),
  url_issuer: type('string').describe('Get Issuer/EntityID URL'),
  url_unified: type('string').describe('Get unified SAML endpoint URL (handles SSO and SLO)'),
  url_unified_init: type('string').describe('Get IdP-initiated SAML URL'),
  url_sso_post: type('string').describe('Get SSO Post URL'),
  url_sso_redirect: type('string').describe('Get SSO Redirect URL'),
  url_sso_init: type('string').describe('Get SSO IDP-Initiated URL'),
  url_slo_post: type('string').describe('Get SLO POST URL'),
  url_slo_redirect: type('string').describe('Get SLO redirect URL'),
})
  .describe('SAMLProvider Serializer')
  .configure({ ref: 'SAMLProvider' })

export type SAMLProvider = typeof SAMLProviderSchema.infer

export const PaginatedSAMLProviderListSchema = type({
  pagination: PaginationSchema,
  results: type(SAMLProviderSchema).array(),
  autocomplete: AutocompleteSchema,
}).configure({ ref: 'PaginatedSAMLProviderList' })

export type PaginatedSAMLProviderList = typeof PaginatedSAMLProviderListSchema.infer

export const SAMLSourceSchema = type({
  pk: 'string.uuid',
  name: type('string').describe("Source's display Name."),
  slug: type('string')
    .and(/^[-a-zA-Z0-9_]+$/)
    .describe('Internal source name, used in URLs.'),
  'enabled?': 'boolean',
  'promoted?': type('boolean').describe(
    'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
  ),
  'authentication_flow?': type('string.uuid | null').describe(
    'Flow to use when authenticating existing users.',
  ),
  'enrollment_flow?': type('string.uuid | null').describe('Flow to use when enrolling new users.'),
  'user_property_mappings?': 'string.uuid[]',
  'group_property_mappings?': 'string.uuid[]',
  component: type('string').describe('Get object component so that we know how to edit the object'),
  verbose_name: type('string').describe("Return object's verbose_name"),
  verbose_name_plural: type('string').describe("Return object's plural verbose_name"),
  meta_model_name: type('string').describe('Return internal model name'),
  'policy_engine_mode?': PolicyEngineModeSchema,
  'user_matching_mode?': UserMatchingModeEnumSchema.describe(
    'How the source determines if an existing user should be authenticated or a new user enrolled.',
  ),
  managed: type('string | null').describe(
    'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
  ),
  'user_path_template?': 'string',
  'icon?': 'string',
  icon_url: 'string',
  icon_themed_urls: type(ThemedUrlsSchema).or('null'),
  'group_matching_mode?': GroupMatchingModeEnumSchema.describe(
    'How the source determines if an existing group should be used or a new group created.',
  ),
  pre_authentication_flow: type('string.uuid').describe('Flow used before authentication.'),
  'issuer_override?': type('string').describe(
    'Also known as Entity ID. Defaults to the Metadata URL.',
  ),
  url_issuer: type('string').describe(
    'Get the resolved Issuer, falling back to the metadata URL when unset',
  ),
  sso_url: type('string.url').describe('URL that the initial Login request is sent to.'),
  'slo_url?': type('string.url | null').describe(
    'Optional URL if your IDP supports Single-Logout.',
  ),
  'allow_idp_initiated?': type('boolean').describe(
    'Allows authentication flows initiated by the IdP. This can be a security risk, as no validation of the request ID is done.',
  ),
  'force_authn?': type('boolean').describe(
    'When enabled, the IdP will re-authenticate the user even if a session exists.',
  ),
  'name_id_policy?': SAMLNameIDPolicyEnumSchema.describe(
    'Format of the NameID Policy sent to the IdP. Select Unspecified to let the IdP choose the format of the NameID it returns.',
  ),
  'binding_type?': BindingTypeEnumSchema,
  'verification_kp?': type('string.uuid | null').describe(
    "When selected, incoming assertion's Signatures will be validated against this certificate. To allow unsigned Requests, leave on default.",
  ),
  'signing_kp?': type('string.uuid | null').describe(
    'Keypair used to sign outgoing Responses going to the Identity Provider.',
  ),
  'digest_algorithm?': DigestAlgorithmEnumSchema,
  'signature_algorithm?': SignatureAlgorithmEnumSchema,
  'temporary_user_delete_after?': type('string').describe(
    "Time offset when temporary users should be deleted. This only applies if your IDP uses the NameID Format 'transient', and the user doesn't log out manually. (Format: hours=1;minutes=2;seconds=3).",
  ),
  'encryption_kp?': type('string.uuid | null').describe(
    'When selected, incoming assertions are encrypted by the IdP using the public key of the encryption keypair. The assertion is decrypted by the SP using the the private key.',
  ),
  'signed_assertion?': 'boolean',
  'signed_response?': 'boolean',
})
  .describe('SAMLSource Serializer')
  .configure({ ref: 'SAMLSource' })

export type SAMLSource = typeof SAMLSourceSchema.infer

export const PaginatedSAMLSourceListSchema = type({
  pagination: PaginationSchema,
  results: type(SAMLSourceSchema).array(),
  autocomplete: AutocompleteSchema,
}).configure({ ref: 'PaginatedSAMLSourceList' })

export type PaginatedSAMLSourceList = typeof PaginatedSAMLSourceListSchema.infer

export const SAMLSourcePropertyMappingSchema = type({
  pk: 'string.uuid',
  'managed?': type('string | null').describe(
    'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
  ),
  name: 'string',
  expression: 'string',
  component: type('string').describe(
    "Get object's component so that we know how to edit the object",
  ),
  verbose_name: type('string').describe("Return object's verbose_name"),
  verbose_name_plural: type('string').describe("Return object's plural verbose_name"),
  meta_model_name: type('string').describe('Return internal model name'),
})
  .describe('SAMLSourcePropertyMapping Serializer')
  .configure({ ref: 'SAMLSourcePropertyMapping' })

export type SAMLSourcePropertyMapping = typeof SAMLSourcePropertyMappingSchema.infer

export const PaginatedSAMLSourcePropertyMappingListSchema = type({
  pagination: PaginationSchema,
  results: type(SAMLSourcePropertyMappingSchema).array(),
  autocomplete: AutocompleteSchema,
}).configure({ ref: 'PaginatedSAMLSourcePropertyMappingList' })

export type PaginatedSAMLSourcePropertyMappingList =
  typeof PaginatedSAMLSourcePropertyMappingListSchema.infer

export const SCIMMappingSchema = type({
  pk: 'string.uuid',
  'managed?': type('string | null').describe(
    'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
  ),
  name: 'string',
  expression: 'string',
  component: type('string').describe(
    "Get object's component so that we know how to edit the object",
  ),
  verbose_name: type('string').describe("Return object's verbose_name"),
  verbose_name_plural: type('string').describe("Return object's plural verbose_name"),
  meta_model_name: type('string').describe('Return internal model name'),
})
  .describe('SCIMMapping Serializer')
  .configure({ ref: 'SCIMMapping' })

export type SCIMMapping = typeof SCIMMappingSchema.infer

export const PaginatedSCIMMappingListSchema = type({
  pagination: PaginationSchema,
  results: type(SCIMMappingSchema).array(),
  autocomplete: AutocompleteSchema,
}).configure({ ref: 'PaginatedSCIMMappingList' })

export type PaginatedSCIMMappingList = typeof PaginatedSCIMMappingListSchema.infer

export const SCIMProviderGroupSchema = type({
  id: 'string.uuid',
  scim_id: 'string',
  group: 'string.uuid',
  group_obj: PartialGroupSchema,
  provider: 'number.integer',
  attributes: type({ '[string]': 'unknown' }),
})
  .describe('SCIMProviderGroup Serializer')
  .configure({ ref: 'SCIMProviderGroup' })

export type SCIMProviderGroup = typeof SCIMProviderGroupSchema.infer

export const PaginatedSCIMProviderGroupListSchema = type({
  pagination: PaginationSchema,
  results: type(SCIMProviderGroupSchema).array(),
  autocomplete: AutocompleteSchema,
}).configure({ ref: 'PaginatedSCIMProviderGroupList' })

export type PaginatedSCIMProviderGroupList = typeof PaginatedSCIMProviderGroupListSchema.infer

export const SCIMAuthenticationModeEnumSchema = type(
  "'token' | 'basic' | 'oauth' | 'oauth_interactive'",
).configure({ ref: 'SCIMAuthenticationModeEnum' })

export type SCIMAuthenticationModeEnum = typeof SCIMAuthenticationModeEnumSchema.infer

export const SCIMProviderSchema = type({
  pk: 'number.integer',
  name: 'string',
  'property_mappings?': 'string.uuid[]',
  'property_mappings_group?': type('string.uuid[]').describe(
    'Property mappings used for group creation/updating.',
  ),
  component: type('string').describe('Get object component so that we know how to edit the object'),
  assigned_backchannel_application_slug: type('string | null').describe(
    'Internal application name, used in URLs.',
  ),
  assigned_backchannel_application_name: type('string | null').describe(
    "Application's display Name.",
  ),
  verbose_name: type('string').describe("Return object's verbose_name"),
  verbose_name_plural: type('string').describe("Return object's plural verbose_name"),
  meta_model_name: type('string').describe('Return internal model name'),
  url: type('string').describe('Base URL to SCIM requests, usually ends in /v2'),
  'verify_certificates?': 'boolean',
  'auth_mode?': SCIMAuthenticationModeEnumSchema,
  'auth_basic_user?': type('string').describe('Username used for Basic authentication'),
  'auth_oauth?': type('string.uuid | null').describe('OAuth Source used for authentication'),
  'auth_oauth_params?': type({ '[string]': 'unknown' }).describe(
    'Additional OAuth parameters, such as grant_type',
  ),
  auth_oauth_token_last_updated: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  auth_oauth_token_expires: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  auth_oauth_url_callback: 'string | null',
  auth_oauth_url_start: 'string | null',
  'compatibility_mode?': CompatibilityModeEnumSchema.describe(
    'Alter authentik behavior for vendor-specific SCIM implementations.',
  ),
  'service_provider_config_cache_timeout?': type('string').describe(
    'Cache duration for ServiceProviderConfig responses. Set minutes=0 to disable.',
  ),
  'exclude_users_service_account?': 'boolean',
  'sync_page_size?': type('number.integer >= 1 & number.integer <= 2147483647').describe(
    'Controls the number of objects synced in a single task',
  ),
  'sync_page_timeout?': type('string').describe('Timeout for synchronization of a single page'),
  'discovery_enabled?': type('boolean').describe(
    'When enabled, authentik will attempt to discover existing resources in the remote system.',
  ),
  'group_filters?': type('string.uuid[]').describe(
    'Group filters used to define sync-scope for groups.',
  ),
  'dry_run?': type('boolean').describe(
    'When enabled, provider will not modify or create objects in the remote system.',
  ),
})
  .describe('SCIMProvider Serializer')
  .configure({ ref: 'SCIMProvider' })

export type SCIMProvider = typeof SCIMProviderSchema.infer

export const PaginatedSCIMProviderListSchema = type({
  pagination: PaginationSchema,
  results: type(SCIMProviderSchema).array(),
  autocomplete: AutocompleteSchema,
}).configure({ ref: 'PaginatedSCIMProviderList' })

export type PaginatedSCIMProviderList = typeof PaginatedSCIMProviderListSchema.infer

export const SCIMProviderUserSchema = type({
  id: 'string.uuid',
  scim_id: 'string',
  user: 'number.integer',
  user_obj: PartialUserSchema,
  provider: 'number.integer',
  attributes: type({ '[string]': 'unknown' }),
})
  .describe('SCIMProviderUser Serializer')
  .configure({ ref: 'SCIMProviderUser' })

export type SCIMProviderUser = typeof SCIMProviderUserSchema.infer

export const PaginatedSCIMProviderUserListSchema = type({
  pagination: PaginationSchema,
  results: type(SCIMProviderUserSchema).array(),
  autocomplete: AutocompleteSchema,
}).configure({ ref: 'PaginatedSCIMProviderUserList' })

export type PaginatedSCIMProviderUserList = typeof PaginatedSCIMProviderUserListSchema.infer

export const SCIMSourceGroupSchema = type({
  'id?': 'string',
  external_id: 'string',
  group: 'string.uuid',
  group_obj: PartialGroupSchema,
  source: 'string.uuid',
  'attributes?': type({ '[string]': 'unknown' }),
})
  .describe('SCIMSourceGroup Serializer')
  .configure({ ref: 'SCIMSourceGroup' })

export type SCIMSourceGroup = typeof SCIMSourceGroupSchema.infer

export const PaginatedSCIMSourceGroupListSchema = type({
  pagination: PaginationSchema,
  results: type(SCIMSourceGroupSchema).array(),
  autocomplete: AutocompleteSchema,
}).configure({ ref: 'PaginatedSCIMSourceGroupList' })

export type PaginatedSCIMSourceGroupList = typeof PaginatedSCIMSourceGroupListSchema.infer

export const TokenSchema = type({
  pk: 'string.uuid',
  'managed?': type('string | null').describe(
    'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
  ),
  identifier: type('string')
    .and(/^[-a-zA-Z0-9_]+$/)
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
  'intent?': IntentEnumSchema,
  'user?': 'number.integer',
  user_obj: PartialUserSchema,
  'description?': 'string',
  'expires?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'expiring?': 'boolean',
})
  .describe('Token Serializer')
  .configure({ ref: 'Token' })

export type Token = typeof TokenSchema.infer

export const SCIMSourceSchema = type({
  pk: 'string.uuid',
  name: type('string').describe("Source's display Name."),
  slug: type('string')
    .and(/^[-a-zA-Z0-9_]+$/)
    .describe('Internal source name, used in URLs.'),
  'enabled?': 'boolean',
  'user_property_mappings?': 'string.uuid[]',
  'group_property_mappings?': 'string.uuid[]',
  component: type('string').describe('Get object component so that we know how to edit the object'),
  verbose_name: type('string').describe("Return object's verbose_name"),
  verbose_name_plural: type('string').describe("Return object's plural verbose_name"),
  meta_model_name: type('string').describe('Return internal model name'),
  managed: type('string | null').describe(
    'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
  ),
  'user_path_template?': 'string',
  root_url: type('string').describe('Get Root URL'),
  token_obj: TokenSchema,
})
  .describe('SCIMSource Serializer')
  .configure({ ref: 'SCIMSource' })

export type SCIMSource = typeof SCIMSourceSchema.infer

export const PaginatedSCIMSourceListSchema = type({
  pagination: PaginationSchema,
  results: type(SCIMSourceSchema).array(),
  autocomplete: AutocompleteSchema,
}).configure({ ref: 'PaginatedSCIMSourceList' })

export type PaginatedSCIMSourceList = typeof PaginatedSCIMSourceListSchema.infer

export const SCIMSourcePropertyMappingSchema = type({
  pk: 'string.uuid',
  'managed?': type('string | null').describe(
    'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
  ),
  name: 'string',
  expression: 'string',
  component: type('string').describe(
    "Get object's component so that we know how to edit the object",
  ),
  verbose_name: type('string').describe("Return object's verbose_name"),
  verbose_name_plural: type('string').describe("Return object's plural verbose_name"),
  meta_model_name: type('string').describe('Return internal model name'),
})
  .describe('SCIMSourcePropertyMapping Serializer')
  .configure({ ref: 'SCIMSourcePropertyMapping' })

export type SCIMSourcePropertyMapping = typeof SCIMSourcePropertyMappingSchema.infer

export const PaginatedSCIMSourcePropertyMappingListSchema = type({
  pagination: PaginationSchema,
  results: type(SCIMSourcePropertyMappingSchema).array(),
  autocomplete: AutocompleteSchema,
}).configure({ ref: 'PaginatedSCIMSourcePropertyMappingList' })

export type PaginatedSCIMSourcePropertyMappingList =
  typeof PaginatedSCIMSourcePropertyMappingListSchema.infer

export const SCIMSourceUserSchema = type({
  'id?': 'string',
  external_id: 'string',
  user: 'number.integer',
  user_obj: PartialUserSchema,
  source: 'string.uuid',
  'attributes?': type({ '[string]': 'unknown' }),
})
  .describe('SCIMSourceUser Serializer')
  .configure({ ref: 'SCIMSourceUser' })

export type SCIMSourceUser = typeof SCIMSourceUserSchema.infer

export const PaginatedSCIMSourceUserListSchema = type({
  pagination: PaginationSchema,
  results: type(SCIMSourceUserSchema).array(),
  autocomplete: AutocompleteSchema,
}).configure({ ref: 'PaginatedSCIMSourceUserList' })

export type PaginatedSCIMSourceUserList = typeof PaginatedSCIMSourceUserListSchema.infer

export const SMSDeviceSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('The human-readable name of this device.'),
  pk: 'number.integer',
  phone_number: 'string',
  user: PartialUserSchema,
})
  .describe('Serializer for sms authenticator devices')
  .configure({ ref: 'SMSDevice' })

export type SMSDevice = typeof SMSDeviceSchema.infer

export const PaginatedSMSDeviceListSchema = type({
  pagination: PaginationSchema,
  results: type(SMSDeviceSchema).array(),
  autocomplete: AutocompleteSchema,
}).configure({ ref: 'PaginatedSMSDeviceList' })

export type PaginatedSMSDeviceList = typeof PaginatedSMSDeviceListSchema.infer

export const SSFProviderSchema = type({
  pk: 'number.integer',
  name: 'string',
  component: type('string').describe('Get object component so that we know how to edit the object'),
  verbose_name: type('string').describe("Return object's verbose_name"),
  verbose_name_plural: type('string').describe("Return object's plural verbose_name"),
  meta_model_name: type('string').describe('Return internal model name'),
  signing_key: type('string.uuid').describe('Key used to sign the SSF Events.'),
  token_obj: TokenSchema,
  'oidc_auth_providers?': 'number.integer[]',
  oidc_auth_providers_obj: type(ProviderSchema).array(),
  ssf_url: 'string | null',
  'event_retention?': 'string',
  'push_verify_certificates?': 'boolean',
})
  .describe('SSFProvider Serializer')
  .configure({ ref: 'SSFProvider' })

export type SSFProvider = typeof SSFProviderSchema.infer

export const PaginatedSSFProviderListSchema = type({
  pagination: PaginationSchema,
  results: type(SSFProviderSchema).array(),
  autocomplete: AutocompleteSchema,
}).configure({ ref: 'PaginatedSSFProviderList' })

export type PaginatedSSFProviderList = typeof PaginatedSSFProviderListSchema.infer

export const SSFStreamStatusEnumSchema = type(
  "'enabled' | 'paused' | 'disabled' | 'disabled_deleted'",
).configure({ ref: 'SSFStreamStatusEnum' })

export type SSFStreamStatusEnum = typeof SSFStreamStatusEnumSchema.infer

export const SSFStreamSchema = type({
  pk: 'string.uuid',
  'status?': SSFStreamStatusEnumSchema,
  provider: 'number.integer',
  provider_obj: SSFProviderSchema,
  delivery_method: DeliveryMethodEnumSchema,
  'endpoint_url?': 'string | null',
  'events_requested?': type(EventsRequestedEnumSchema).array(),
  format: 'string',
  'aud?': 'string[]',
  iss: 'string',
})
  .describe('SSFStream Serializer')
  .configure({ ref: 'SSFStream' })

export type SSFStream = typeof SSFStreamSchema.infer

export const PaginatedSSFStreamListSchema = type({
  pagination: PaginationSchema,
  results: type(SSFStreamSchema).array(),
  autocomplete: AutocompleteSchema,
}).configure({ ref: 'PaginatedSSFStreamList' })

export type PaginatedSSFStreamList = typeof PaginatedSSFStreamListSchema.infer

export const ScheduleSchema = type({
  id: 'string.uuid',
  identifier: type('string | null').describe('Unique schedule identifier'),
  uid: 'string',
  actor_name: type('string').describe('Dramatiq actor to call'),
  rel_obj_app_label: 'string',
  rel_obj_model: 'string',
  'rel_obj_id?': 'string | null',
  crontab: type('string').describe('When to schedule tasks'),
  'paused?': type('boolean').describe('Pause this schedule'),
  next_run: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  description: 'string | null',
  last_task_status: type(LastTaskStatusEnumSchema).or('null'),
}).configure({ ref: 'Schedule' })

export type Schedule = typeof ScheduleSchema.infer

export const PaginatedScheduleListSchema = type({
  pagination: PaginationSchema,
  results: type(ScheduleSchema).array(),
  autocomplete: AutocompleteSchema,
}).configure({ ref: 'PaginatedScheduleList' })

export type PaginatedScheduleList = typeof PaginatedScheduleListSchema.infer

export const ScopeMappingSchema = type({
  pk: 'string.uuid',
  'managed?': type('string | null').describe(
    'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
  ),
  name: 'string',
  expression: 'string',
  component: type('string').describe(
    "Get object's component so that we know how to edit the object",
  ),
  verbose_name: type('string').describe("Return object's verbose_name"),
  verbose_name_plural: type('string').describe("Return object's plural verbose_name"),
  meta_model_name: type('string').describe('Return internal model name'),
  scope_name: type('string').describe('Scope name requested by the client'),
  'description?': type('string').describe(
    "Description shown to the user when consenting. If left empty, the user won't be informed.",
  ),
})
  .describe('ScopeMapping Serializer')
  .configure({ ref: 'ScopeMapping' })

export type ScopeMapping = typeof ScopeMappingSchema.infer

export const PaginatedScopeMappingListSchema = type({
  pagination: PaginationSchema,
  results: type(ScopeMappingSchema).array(),
  autocomplete: AutocompleteSchema,
}).configure({ ref: 'PaginatedScopeMappingList' })

export type PaginatedScopeMappingList = typeof PaginatedScopeMappingListSchema.infer

export const PaginatedServiceConnectionListSchema = type({
  pagination: PaginationSchema,
  results: type(ServiceConnectionSchema).array(),
  autocomplete: AutocompleteSchema,
}).configure({ ref: 'PaginatedServiceConnectionList' })

export type PaginatedServiceConnectionList = typeof PaginatedServiceConnectionListSchema.infer

export const PaginatedSourceListSchema = type({
  pagination: PaginationSchema,
  results: type(SourceSchema).array(),
  autocomplete: AutocompleteSchema,
}).configure({ ref: 'PaginatedSourceList' })

export type PaginatedSourceList = typeof PaginatedSourceListSchema.infer

export const ResumeOnMatchFailuresEnumSchema = type("'missing_property'").configure({
  ref: 'ResumeOnMatchFailuresEnum',
})

export type ResumeOnMatchFailuresEnum = typeof ResumeOnMatchFailuresEnumSchema.infer

export const SourceStageSchema = type({
  pk: 'string.uuid',
  name: 'string',
  component: type('string').describe('Get object type so that we know how to edit the object'),
  verbose_name: type('string').describe("Return object's verbose_name"),
  verbose_name_plural: type('string').describe("Return object's plural verbose_name"),
  meta_model_name: type('string').describe('Return internal model name'),
  flow_set: type(FlowSetSchema).array(),
  source: 'string.uuid',
  'resume_timeout?': type('string').describe(
    'Amount of time a user can take to return from the source to continue the flow (Format: hours=-1;minutes=-2;seconds=-3)',
  ),
  'resume_on_match_failures?': type(ResumeOnMatchFailuresEnumSchema)
    .array()
    .describe('Source matching failure reasons for which the flow should resume.'),
})
  .describe('SourceStage Serializer')
  .configure({ ref: 'SourceStage' })

export type SourceStage = typeof SourceStageSchema.infer

export const PaginatedSourceStageListSchema = type({
  pagination: PaginationSchema,
  results: type(SourceStageSchema).array(),
  autocomplete: AutocompleteSchema,
}).configure({ ref: 'PaginatedSourceStageList' })

export type PaginatedSourceStageList = typeof PaginatedSourceStageListSchema.infer

export const PaginatedStageListSchema = type({
  pagination: PaginationSchema,
  results: type(StageSchema).array(),
  autocomplete: AutocompleteSchema,
}).configure({ ref: 'PaginatedStageList' })

export type PaginatedStageList = typeof PaginatedStageListSchema.infer

export const StaticDeviceTokenSchema = type({
  token: type('string').narrow(
    (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
  ),
})
  .describe("Serializer for static device's tokens")
  .configure({ ref: 'StaticDeviceToken' })

export type StaticDeviceToken = typeof StaticDeviceTokenSchema.infer

export const StaticDeviceSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('The human-readable name of this device.'),
  token_set: type(StaticDeviceTokenSchema).array(),
  pk: 'number.integer',
  user: PartialUserSchema,
})
  .describe('Serializer for static authenticator devices')
  .configure({ ref: 'StaticDevice' })

export type StaticDevice = typeof StaticDeviceSchema.infer

export const PaginatedStaticDeviceListSchema = type({
  pagination: PaginationSchema,
  results: type(StaticDeviceSchema).array(),
  autocomplete: AutocompleteSchema,
}).configure({ ref: 'PaginatedStaticDeviceList' })

export type PaginatedStaticDeviceList = typeof PaginatedStaticDeviceListSchema.infer

export const TOTPDeviceSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('The human-readable name of this device.'),
  pk: 'number.integer',
  user: PartialUserSchema,
})
  .describe('Serializer for totp authenticator devices')
  .configure({ ref: 'TOTPDevice' })

export type TOTPDevice = typeof TOTPDeviceSchema.infer

export const PaginatedTOTPDeviceListSchema = type({
  pagination: PaginationSchema,
  results: type(TOTPDeviceSchema).array(),
  autocomplete: AutocompleteSchema,
}).configure({ ref: 'PaginatedTOTPDeviceList' })

export type PaginatedTOTPDeviceList = typeof PaginatedTOTPDeviceListSchema.infer

export const TaskStatusEnumSchema = type(
  "'waiting_for_dependencies' | 'queued' | 'consumed' | 'preprocess' | 'running' | 'postprocess' | 'rejected' | 'done'",
).configure({ ref: 'TaskStatusEnum' })

export type TaskStatusEnum = typeof TaskStatusEnumSchema.infer

export const TaskAggregatedStatusEnumSchema = type(
  "'waiting_for_dependencies' | 'queued' | 'consumed' | 'preprocess' | 'running' | 'postprocess' | 'rejected' | 'done' | 'info' | 'warning' | 'error'",
).configure({ ref: 'TaskAggregatedStatusEnum' })

export type TaskAggregatedStatusEnum = typeof TaskAggregatedStatusEnumSchema.infer

export const TaskSchema = type({
  'message_id?': 'string.uuid',
  'queue_name?': type('string').describe('Queue name'),
  actor_name: type('string').describe('Dramatiq actor name'),
  'state?': TaskStatusEnumSchema.describe('Task status'),
  'mtime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Task last modified time'),
  'retries?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
    .narrow(
      (data, ctx) => data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
    )
    .describe('Number of retries'),
  'eta?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Planned execution time'),
  rel_obj_app_label: 'string',
  rel_obj_model: 'string',
  'rel_obj_id?': 'string | null',
  uid: 'string',
  logs: type(LogEventSchema).array(),
  previous_logs: type(LogEventSchema).array(),
  aggregated_status: TaskAggregatedStatusEnumSchema,
  description: 'string | null',
}).configure({ ref: 'Task' })

export type Task = typeof TaskSchema.infer

export const PaginatedTaskListSchema = type({
  pagination: PaginationSchema,
  results: type(TaskSchema).array(),
  autocomplete: AutocompleteSchema,
}).configure({ ref: 'PaginatedTaskList' })

export type PaginatedTaskList = typeof PaginatedTaskListSchema.infer

export const TelegramSourceSchema = type({
  pk: 'string.uuid',
  name: type('string').describe("Source's display Name."),
  slug: type('string')
    .and(/^[-a-zA-Z0-9_]+$/)
    .describe('Internal source name, used in URLs.'),
  'enabled?': 'boolean',
  'promoted?': type('boolean').describe(
    'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
  ),
  'authentication_flow?': type('string.uuid | null').describe(
    'Flow to use when authenticating existing users.',
  ),
  'enrollment_flow?': type('string.uuid | null').describe('Flow to use when enrolling new users.'),
  'user_property_mappings?': 'string.uuid[]',
  'group_property_mappings?': 'string.uuid[]',
  component: type('string').describe('Get object component so that we know how to edit the object'),
  verbose_name: type('string').describe("Return object's verbose_name"),
  verbose_name_plural: type('string').describe("Return object's plural verbose_name"),
  meta_model_name: type('string').describe('Return internal model name'),
  'policy_engine_mode?': PolicyEngineModeSchema,
  'user_matching_mode?': UserMatchingModeEnumSchema.describe(
    'How the source determines if an existing user should be authenticated or a new user enrolled.',
  ),
  managed: type('string | null').describe(
    'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
  ),
  'user_path_template?': 'string',
  'icon?': 'string',
  icon_url: 'string | null',
  icon_themed_urls: type(ThemedUrlsSchema).or('null'),
  bot_username: type('string').describe('Telegram bot username'),
  'request_message_access?': type('boolean').describe(
    'Request access to send messages from your bot.',
  ),
  pre_authentication_flow: type('string.uuid').describe('Flow used before authentication.'),
})
  .describe('Source Serializer')
  .configure({ ref: 'TelegramSource' })

export type TelegramSource = typeof TelegramSourceSchema.infer

export const PaginatedTelegramSourceListSchema = type({
  pagination: PaginationSchema,
  results: type(TelegramSourceSchema).array(),
  autocomplete: AutocompleteSchema,
}).configure({ ref: 'PaginatedTelegramSourceList' })

export type PaginatedTelegramSourceList = typeof PaginatedTelegramSourceListSchema.infer

export const TelegramSourcePropertyMappingSchema = type({
  pk: 'string.uuid',
  'managed?': type('string | null').describe(
    'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
  ),
  name: 'string',
  expression: 'string',
  component: type('string').describe(
    "Get object's component so that we know how to edit the object",
  ),
  verbose_name: type('string').describe("Return object's verbose_name"),
  verbose_name_plural: type('string').describe("Return object's plural verbose_name"),
  meta_model_name: type('string').describe('Return internal model name'),
})
  .describe('TelegramSourcePropertyMapping Serializer')
  .configure({ ref: 'TelegramSourcePropertyMapping' })

export type TelegramSourcePropertyMapping = typeof TelegramSourcePropertyMappingSchema.infer

export const PaginatedTelegramSourcePropertyMappingListSchema = type({
  pagination: PaginationSchema,
  results: type(TelegramSourcePropertyMappingSchema).array(),
  autocomplete: AutocompleteSchema,
}).configure({ ref: 'PaginatedTelegramSourcePropertyMappingList' })

export type PaginatedTelegramSourcePropertyMappingList =
  typeof PaginatedTelegramSourcePropertyMappingListSchema.infer

export const PaginatedTokenListSchema = type({
  pagination: PaginationSchema,
  results: type(TokenSchema).array(),
  autocomplete: AutocompleteSchema,
}).configure({ ref: 'PaginatedTokenList' })

export type PaginatedTokenList = typeof PaginatedTokenListSchema.infer

export const TokenModelSchema = type({
  pk: 'number.integer',
  provider: ProviderSchema,
  user: UserSchema,
  is_expired: type('boolean').describe('Check if token is expired yet.'),
  'expires?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  scope: 'string[]',
  id_token: type('string').describe("Get the token's id_token as JSON String"),
  'revoked?': 'boolean',
})
  .describe('Serializer for BaseGrantModel and RefreshToken')
  .configure({ ref: 'TokenModel' })

export type TokenModel = typeof TokenModelSchema.infer

export const PaginatedTokenModelListSchema = type({
  pagination: PaginationSchema,
  results: type(TokenModelSchema).array(),
  autocomplete: AutocompleteSchema,
}).configure({ ref: 'PaginatedTokenModelList' })

export type PaginatedTokenModelList = typeof PaginatedTokenModelListSchema.infer

export const UniquePasswordPolicySchema = type({
  pk: 'string.uuid',
  name: 'string',
  'execution_logging?': type('boolean').describe(
    'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
  ),
  component: type('string').describe('Get object component so that we know how to edit the object'),
  verbose_name: type('string').describe("Return object's verbose_name"),
  verbose_name_plural: type('string').describe("Return object's plural verbose_name"),
  meta_model_name: type('string').describe('Return internal model name'),
  bound_to: type('number.integer').describe('Return objects policy is bound to'),
  last_updated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  created: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'password_field?': type('string').describe(
    'Field key to check, field keys defined in Prompt stages are available.',
  ),
  'num_historical_passwords?': type('number.integer >= 0 & number.integer <= 2147483647').describe(
    'Number of passwords to check against.',
  ),
})
  .describe('Password Uniqueness Policy Serializer')
  .configure({ ref: 'UniquePasswordPolicy' })

export type UniquePasswordPolicy = typeof UniquePasswordPolicySchema.infer

export const PaginatedUniquePasswordPolicyListSchema = type({
  pagination: PaginationSchema,
  results: type(UniquePasswordPolicySchema).array(),
  autocomplete: AutocompleteSchema,
}).configure({ ref: 'PaginatedUniquePasswordPolicyList' })

export type PaginatedUniquePasswordPolicyList = typeof PaginatedUniquePasswordPolicyListSchema.infer

export const UserConsentSchema = type({
  pk: 'number.integer',
  'expires?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'expiring?': 'boolean',
  user: UserSchema,
  application: ApplicationSchema,
  'permissions?': 'string',
})
  .describe('UserConsent Serializer')
  .configure({ ref: 'UserConsent' })

export type UserConsent = typeof UserConsentSchema.infer

export const PaginatedUserConsentListSchema = type({
  pagination: PaginationSchema,
  results: type(UserConsentSchema).array(),
  autocomplete: AutocompleteSchema,
}).configure({ ref: 'PaginatedUserConsentList' })

export type PaginatedUserConsentList = typeof PaginatedUserConsentListSchema.infer

export const UserDeleteStageSchema = type({
  pk: 'string.uuid',
  name: 'string',
  component: type('string').describe('Get object type so that we know how to edit the object'),
  verbose_name: type('string').describe("Return object's verbose_name"),
  verbose_name_plural: type('string').describe("Return object's plural verbose_name"),
  meta_model_name: type('string').describe('Return internal model name'),
  flow_set: type(FlowSetSchema).array(),
})
  .describe('UserDeleteStage Serializer')
  .configure({ ref: 'UserDeleteStage' })

export type UserDeleteStage = typeof UserDeleteStageSchema.infer

export const PaginatedUserDeleteStageListSchema = type({
  pagination: PaginationSchema,
  results: type(UserDeleteStageSchema).array(),
  autocomplete: AutocompleteSchema,
}).configure({ ref: 'PaginatedUserDeleteStageList' })

export type PaginatedUserDeleteStageList = typeof PaginatedUserDeleteStageListSchema.infer

export const UserExpirationRuleGroupSchema = type({ pk: 'string.uuid', name: 'string' })
  .describe("Base serializer class which doesn't implement create/update methods")
  .configure({ ref: 'UserExpirationRuleGroup' })

export type UserExpirationRuleGroup = typeof UserExpirationRuleGroupSchema.infer

export const UserExpirationRuleSchema = type({
  'pk?': 'string.uuid',
  pbm_uuid: 'string.uuid',
  name: 'string',
  'enabled?': 'boolean',
  'activity_basis?': ActivityBasisEnumSchema.describe(
    'Measure inactivity from the last login or successful user activity.',
  ),
  'group?': type('string.uuid | null').describe(
    'Only expire members of this group (including descendant groups). Leave empty to apply to every user.',
  ),
  group_obj: UserExpirationRuleGroupSchema,
  'user_types?': type(UserTypeEnumSchema)
    .array()
    .describe('Only expire users of these types. Service accounts are excluded by default.'),
  'inactivity_duration?': type('string').describe(
    'How long a user may be inactive before they are expired.',
  ),
  'action?': OffboardingActionEnumSchema,
  'revoke_sessions?': 'boolean',
  'revoke_tokens?': 'boolean',
  'warn_before?': type('string | null').describe(
    'Schedule the offboarding and notify the user this long before they expire. Leave empty to expire users without warning.',
  ),
  'notification_transports?': type('string.uuid[]').describe(
    'Select which transports should be used to warn the user. If none are selected, the notification will only be shown in the authentik UI.',
  ),
  'exclude_superusers?': type('boolean').describe('Never expire members of a superuser group.'),
  'policy_engine_mode?': PolicyEngineModeSchema,
})
  .describe(
    'Mixin to validate that a valid enterprise license\nexists before allowing to save the object',
  )
  .configure({ ref: 'UserExpirationRule' })

export type UserExpirationRule = typeof UserExpirationRuleSchema.infer

export const PaginatedUserExpirationRuleListSchema = type({
  pagination: PaginationSchema,
  results: type(UserExpirationRuleSchema).array(),
  autocomplete: AutocompleteSchema,
}).configure({ ref: 'PaginatedUserExpirationRuleList' })

export type PaginatedUserExpirationRuleList = typeof PaginatedUserExpirationRuleListSchema.infer

export const UserKerberosSourceConnectionSchema = type({
  pk: 'number.integer',
  user: 'number.integer',
  source: 'string.uuid',
  source_obj: SourceSchema,
  identifier: 'string',
  created: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  last_updated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})
  .describe('User source connection')
  .configure({ ref: 'UserKerberosSourceConnection' })

export type UserKerberosSourceConnection = typeof UserKerberosSourceConnectionSchema.infer

export const PaginatedUserKerberosSourceConnectionListSchema = type({
  pagination: PaginationSchema,
  results: type(UserKerberosSourceConnectionSchema).array(),
  autocomplete: AutocompleteSchema,
}).configure({ ref: 'PaginatedUserKerberosSourceConnectionList' })

export type PaginatedUserKerberosSourceConnectionList =
  typeof PaginatedUserKerberosSourceConnectionListSchema.infer

export const UserLDAPSourceConnectionSchema = type({
  pk: 'number.integer',
  user: 'number.integer',
  source: 'string.uuid',
  source_obj: SourceSchema,
  identifier: 'string',
  created: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  last_updated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  user_obj: PartialUserSchema,
})
  .describe('User source connection')
  .configure({ ref: 'UserLDAPSourceConnection' })

export type UserLDAPSourceConnection = typeof UserLDAPSourceConnectionSchema.infer

export const PaginatedUserLDAPSourceConnectionListSchema = type({
  pagination: PaginationSchema,
  results: type(UserLDAPSourceConnectionSchema).array(),
  autocomplete: AutocompleteSchema,
}).configure({ ref: 'PaginatedUserLDAPSourceConnectionList' })

export type PaginatedUserLDAPSourceConnectionList =
  typeof PaginatedUserLDAPSourceConnectionListSchema.infer

export const PaginatedUserListSchema = type({
  pagination: PaginationSchema,
  results: type(UserSchema).array(),
  autocomplete: AutocompleteSchema,
}).configure({ ref: 'PaginatedUserList' })

export type PaginatedUserList = typeof PaginatedUserListSchema.infer

export const UserLoginStageSchema = type({
  pk: 'string.uuid',
  name: 'string',
  component: type('string').describe('Get object type so that we know how to edit the object'),
  verbose_name: type('string').describe("Return object's verbose_name"),
  verbose_name_plural: type('string').describe("Return object's plural verbose_name"),
  meta_model_name: type('string').describe('Return internal model name'),
  flow_set: type(FlowSetSchema).array(),
  'session_duration?': type('string').describe(
    'Determines how long a session lasts. Default of 0 means that the sessions lasts until the browser is closed. (Format: hours=-1;minutes=-2;seconds=-3)',
  ),
  'terminate_other_sessions?': type('boolean').describe(
    'Terminate all other sessions of the user logging in.',
  ),
  'remember_me_offset?': type('string').describe(
    'Offset the session will be extended by when the user picks the remember me option. Default of 0 means that the remember me option will not be shown. (Format: hours=-1;minutes=-2;seconds=-3)',
  ),
  'network_binding?': NetworkBindingEnumSchema.describe(
    'Bind sessions created by this stage to the configured network',
  ),
  'geoip_binding?': GeoipBindingEnumSchema.describe(
    'Bind sessions created by this stage to the configured GeoIP location',
  ),
  'remember_device?': type('string').describe(
    'When set to a non-zero value, authentik will save a cookie with a longer expiry,to remember the device the user is logging in from. (Format: hours=-1;minutes=-2;seconds=-3)',
  ),
})
  .describe('UserLoginStage Serializer')
  .configure({ ref: 'UserLoginStage' })

export type UserLoginStage = typeof UserLoginStageSchema.infer

export const PaginatedUserLoginStageListSchema = type({
  pagination: PaginationSchema,
  results: type(UserLoginStageSchema).array(),
  autocomplete: AutocompleteSchema,
}).configure({ ref: 'PaginatedUserLoginStageList' })

export type PaginatedUserLoginStageList = typeof PaginatedUserLoginStageListSchema.infer

export const UserLogoutStageSchema = type({
  pk: 'string.uuid',
  name: 'string',
  component: type('string').describe('Get object type so that we know how to edit the object'),
  verbose_name: type('string').describe("Return object's verbose_name"),
  verbose_name_plural: type('string').describe("Return object's plural verbose_name"),
  meta_model_name: type('string').describe('Return internal model name'),
  flow_set: type(FlowSetSchema).array(),
})
  .describe('UserLogoutStage Serializer')
  .configure({ ref: 'UserLogoutStage' })

export type UserLogoutStage = typeof UserLogoutStageSchema.infer

export const PaginatedUserLogoutStageListSchema = type({
  pagination: PaginationSchema,
  results: type(UserLogoutStageSchema).array(),
  autocomplete: AutocompleteSchema,
}).configure({ ref: 'PaginatedUserLogoutStageList' })

export type PaginatedUserLogoutStageList = typeof PaginatedUserLogoutStageListSchema.infer

export const UserOAuthSourceConnectionSchema = type({
  pk: 'number.integer',
  user: 'number.integer',
  source: 'string.uuid',
  source_obj: SourceSchema,
  identifier: 'string',
  created: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  last_updated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'expires?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})
  .describe('User source connection')
  .configure({ ref: 'UserOAuthSourceConnection' })

export type UserOAuthSourceConnection = typeof UserOAuthSourceConnectionSchema.infer

export const PaginatedUserOAuthSourceConnectionListSchema = type({
  pagination: PaginationSchema,
  results: type(UserOAuthSourceConnectionSchema).array(),
  autocomplete: AutocompleteSchema,
}).configure({ ref: 'PaginatedUserOAuthSourceConnectionList' })

export type PaginatedUserOAuthSourceConnectionList =
  typeof PaginatedUserOAuthSourceConnectionListSchema.infer

export const PartialUserExpirationRuleSchema = type({ pk: 'string.uuid', name: 'string' })
  .describe("Base serializer class which doesn't implement create/update methods")
  .configure({ ref: 'PartialUserExpirationRule' })

export type PartialUserExpirationRule = typeof PartialUserExpirationRuleSchema.infer

export const UserOffboardingSchema = type({
  id: 'string.uuid',
  user: 'number.integer',
  user_obj: PartialUserSchema,
  scheduled_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Absolute time at which the offboarding action is executed.'),
  'action?': OffboardingActionEnumSchema,
  'revoke_sessions?': type('boolean').describe(
    "Revoke all of the user's sessions when offboarding.",
  ),
  'revoke_tokens?': type('boolean').describe("Revoke all of the user's tokens when offboarding."),
  status: OffboardingStatusEnumSchema,
  created_by_obj: PartialUserSchema,
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  executed_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  rule: 'string.uuid | null',
  rule_obj: PartialUserExpirationRuleSchema,
  generated: 'boolean',
})
  .describe(
    'Mixin to validate that a valid enterprise license\nexists before allowing to save the object',
  )
  .configure({ ref: 'UserOffboarding' })

export type UserOffboarding = typeof UserOffboardingSchema.infer

export const PaginatedUserOffboardingListSchema = type({
  pagination: PaginationSchema,
  results: type(UserOffboardingSchema).array(),
  autocomplete: AutocompleteSchema,
}).configure({ ref: 'PaginatedUserOffboardingList' })

export type PaginatedUserOffboardingList = typeof PaginatedUserOffboardingListSchema.infer

export const UserPlexSourceConnectionSchema = type({
  pk: 'number.integer',
  user: 'number.integer',
  source: 'string.uuid',
  source_obj: SourceSchema,
  identifier: 'string',
  created: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  last_updated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})
  .describe('User source connection')
  .configure({ ref: 'UserPlexSourceConnection' })

export type UserPlexSourceConnection = typeof UserPlexSourceConnectionSchema.infer

export const PaginatedUserPlexSourceConnectionListSchema = type({
  pagination: PaginationSchema,
  results: type(UserPlexSourceConnectionSchema).array(),
  autocomplete: AutocompleteSchema,
}).configure({ ref: 'PaginatedUserPlexSourceConnectionList' })

export type PaginatedUserPlexSourceConnectionList =
  typeof PaginatedUserPlexSourceConnectionListSchema.infer

export const UserSAMLSourceConnectionSchema = type({
  pk: 'number.integer',
  user: 'number.integer',
  source: 'string.uuid',
  source_obj: SourceSchema,
  identifier: 'string',
  created: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  last_updated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})
  .describe('User source connection')
  .configure({ ref: 'UserSAMLSourceConnection' })

export type UserSAMLSourceConnection = typeof UserSAMLSourceConnectionSchema.infer

export const PaginatedUserSAMLSourceConnectionListSchema = type({
  pagination: PaginationSchema,
  results: type(UserSAMLSourceConnectionSchema).array(),
  autocomplete: AutocompleteSchema,
}).configure({ ref: 'PaginatedUserSAMLSourceConnectionList' })

export type PaginatedUserSAMLSourceConnectionList =
  typeof PaginatedUserSAMLSourceConnectionListSchema.infer

export const UserSourceConnectionSchema = type({
  pk: 'number.integer',
  user: 'number.integer',
  source: 'string.uuid',
  source_obj: SourceSchema,
  identifier: 'string',
  created: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  last_updated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})
  .describe('User source connection')
  .configure({ ref: 'UserSourceConnection' })

export type UserSourceConnection = typeof UserSourceConnectionSchema.infer

export const PaginatedUserSourceConnectionListSchema = type({
  pagination: PaginationSchema,
  results: type(UserSourceConnectionSchema).array(),
  autocomplete: AutocompleteSchema,
}).configure({ ref: 'PaginatedUserSourceConnectionList' })

export type PaginatedUserSourceConnectionList = typeof PaginatedUserSourceConnectionListSchema.infer

export const UserTelegramSourceConnectionSchema = type({
  pk: 'number.integer',
  user: 'number.integer',
  source: 'string.uuid',
  source_obj: SourceSchema,
  identifier: 'string',
  created: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  last_updated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})
  .describe('User source connection')
  .configure({ ref: 'UserTelegramSourceConnection' })

export type UserTelegramSourceConnection = typeof UserTelegramSourceConnectionSchema.infer

export const PaginatedUserTelegramSourceConnectionListSchema = type({
  pagination: PaginationSchema,
  results: type(UserTelegramSourceConnectionSchema).array(),
  autocomplete: AutocompleteSchema,
}).configure({ ref: 'PaginatedUserTelegramSourceConnectionList' })

export type PaginatedUserTelegramSourceConnectionList =
  typeof PaginatedUserTelegramSourceConnectionListSchema.infer

export const UserCreationModeEnumSchema = type(
  "'never_create' | 'create_when_required' | 'always_create'",
).configure({ ref: 'UserCreationModeEnum' })

export type UserCreationModeEnum = typeof UserCreationModeEnumSchema.infer

export const UserWriteStageSchema = type({
  pk: 'string.uuid',
  name: 'string',
  component: type('string').describe('Get object type so that we know how to edit the object'),
  verbose_name: type('string').describe("Return object's verbose_name"),
  verbose_name_plural: type('string').describe("Return object's plural verbose_name"),
  meta_model_name: type('string').describe('Return internal model name'),
  flow_set: type(FlowSetSchema).array(),
  'user_creation_mode?': UserCreationModeEnumSchema,
  'create_users_as_inactive?': type('boolean').describe(
    'When set, newly created users are inactive and cannot login.',
  ),
  'create_users_group?': type('string.uuid | null').describe(
    'Optionally add newly created users to this group.',
  ),
  'user_type?': UserTypeEnumSchema,
  'user_path_template?': 'string',
})
  .describe('UserWriteStage Serializer')
  .configure({ ref: 'UserWriteStage' })

export type UserWriteStage = typeof UserWriteStageSchema.infer

export const PaginatedUserWriteStageListSchema = type({
  pagination: PaginationSchema,
  results: type(UserWriteStageSchema).array(),
  autocomplete: AutocompleteSchema,
}).configure({ ref: 'PaginatedUserWriteStageList' })

export type PaginatedUserWriteStageList = typeof PaginatedUserWriteStageListSchema.infer

export const WSFedSAMLVersionEnumSchema = type("'1.1' | '2.0'").configure({
  ref: 'WSFedSAMLVersionEnum',
})

export type WSFedSAMLVersionEnum = typeof WSFedSAMLVersionEnumSchema.infer

export const WSFederationProviderSchema = type({
  pk: 'number.integer',
  name: 'string',
  'authentication_flow?': type('string.uuid | null').describe(
    'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
  ),
  authorization_flow: type('string.uuid').describe('Flow used when authorizing this provider.'),
  invalidation_flow: type('string.uuid').describe('Flow used ending the session from a provider.'),
  'property_mappings?': 'string.uuid[]',
  component: type('string').describe('Get object component so that we know how to edit the object'),
  assigned_application_slug: type('string | null').describe(
    'Internal application name, used in URLs.',
  ),
  assigned_application_name: type('string | null').describe("Application's display Name."),
  assigned_backchannel_application_slug: type('string | null').describe(
    'Internal application name, used in URLs.',
  ),
  assigned_backchannel_application_name: type('string | null').describe(
    "Application's display Name.",
  ),
  verbose_name: type('string').describe("Return object's verbose_name"),
  verbose_name_plural: type('string').describe("Return object's plural verbose_name"),
  meta_model_name: type('string').describe('Return internal model name'),
  reply_url: 'string.url',
  wtrealm: 'string',
  'assertion_valid_not_before?': type('string').describe(
    'Assertion valid not before current time + this value (Format: hours=-1;minutes=-2;seconds=-3).',
  ),
  'assertion_valid_not_on_or_after?': type('string').describe(
    'Assertion not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
  ),
  'session_valid_not_on_or_after?': type('string').describe(
    'Session not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
  ),
  'name_id_mapping?': type('string.uuid | null').describe(
    'Configure how the NameID value will be created. When left empty, the NameIDPolicy of the incoming request will be considered',
  ),
  'authn_context_class_ref_mapping?': type('string.uuid | null').describe(
    'Configure how the AuthnContextClassRef value will be created. When left empty, the AuthnContextClassRef will be set based on which authentication methods the user used to authenticate.',
  ),
  'saml_version?': WSFedSAMLVersionEnumSchema.describe(
    'SAML assertion version to issue in the security token. Microsoft Entra ID and classic ADFS-style relying parties typically require SAML 1.1.',
  ),
  'digest_algorithm?': DigestAlgorithmEnumSchema,
  'signature_algorithm?': SignatureAlgorithmEnumSchema,
  'signing_kp?': type('string.uuid | null').describe(
    'Keypair used to sign outgoing Responses going to the Service Provider.',
  ),
  'encryption_kp?': type('string.uuid | null').describe(
    'When selected, incoming assertions are encrypted by the IdP using the public key of the encryption keypair. The assertion is decrypted by the SP using the the private key.',
  ),
  'encryption_algorithm?': EncryptionAlgorithmEnumSchema.describe(
    'Block cipher used to encrypt the assertion.',
  ),
  'sign_assertion?': 'boolean',
  'sign_logout_request?': 'boolean',
  'default_name_id_policy?': SAMLNameIDPolicyEnumSchema,
  url_download_metadata: type('string').describe('Get metadata download URL'),
  url_wsfed: type('string').describe('Get WS-Fed url'),
  url_issuer: type('string').describe('Get Issuer/EntityID URL'),
})
  .describe('WSFederationProvider Serializer')
  .configure({ ref: 'WSFederationProvider' })

export type WSFederationProvider = typeof WSFederationProviderSchema.infer

export const PaginatedWSFederationProviderListSchema = type({
  pagination: PaginationSchema,
  results: type(WSFederationProviderSchema).array(),
  autocomplete: AutocompleteSchema,
}).configure({ ref: 'PaginatedWSFederationProviderList' })

export type PaginatedWSFederationProviderList = typeof PaginatedWSFederationProviderListSchema.infer

export const WebAuthnDeviceSchema = type({
  pk: 'number.integer',
  name: type('string').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
  created_on: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  device_type: type(WebAuthnDeviceTypeSchema).or('null'),
  aaguid: 'string',
  user: PartialUserSchema,
})
  .describe('Serializer for WebAuthn authenticator devices')
  .configure({ ref: 'WebAuthnDevice' })

export type WebAuthnDevice = typeof WebAuthnDeviceSchema.infer

export const PaginatedWebAuthnDeviceListSchema = type({
  pagination: PaginationSchema,
  results: type(WebAuthnDeviceSchema).array(),
  autocomplete: AutocompleteSchema,
}).configure({ ref: 'PaginatedWebAuthnDeviceList' })

export type PaginatedWebAuthnDeviceList = typeof PaginatedWebAuthnDeviceListSchema.infer

export const PaginatedWebAuthnDeviceTypeListSchema = type({
  pagination: PaginationSchema,
  results: type(WebAuthnDeviceTypeSchema).array(),
  autocomplete: AutocompleteSchema,
}).configure({ ref: 'PaginatedWebAuthnDeviceTypeList' })

export type PaginatedWebAuthnDeviceTypeList = typeof PaginatedWebAuthnDeviceTypeListSchema.infer

export const PasswordExpiryPolicyRequestSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'execution_logging?': type('boolean').describe(
    'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
  ),
  days: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'deny_only?': 'boolean',
})
  .describe('Password Expiry Policy Serializer')
  .configure({ ref: 'PasswordExpiryPolicyRequest' })

export type PasswordExpiryPolicyRequest = typeof PasswordExpiryPolicyRequestSchema.infer

export const PasswordPolicyRequestSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'execution_logging?': type('boolean').describe(
    'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
  ),
  'password_field?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Field key to check, field keys defined in Prompt stages are available.'),
  'amount_digits?': 'number.integer >= 0 & number.integer <= 2147483647',
  'amount_uppercase?': 'number.integer >= 0 & number.integer <= 2147483647',
  'amount_lowercase?': 'number.integer >= 0 & number.integer <= 2147483647',
  'amount_symbols?': 'number.integer >= 0 & number.integer <= 2147483647',
  'length_min?': 'number.integer >= 0 & number.integer <= 2147483647',
  'symbol_charset?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'error_message?': 'string',
  'check_static_rules?': 'boolean',
  'check_have_i_been_pwned?': 'boolean',
  'check_zxcvbn?': 'boolean',
  'hibp_allowed_count?': type('number.integer >= 0 & number.integer <= 2147483647').describe(
    'How many times the password hash is allowed to be on haveibeenpwned',
  ),
  'zxcvbn_score_threshold?': type('number.integer >= 0 & number.integer <= 2147483647').describe(
    'If the zxcvbn score is equal or less than this value, the policy will fail.',
  ),
})
  .describe('Password Policy Serializer')
  .configure({ ref: 'PasswordPolicyRequest' })

export type PasswordPolicyRequest = typeof PasswordPolicyRequestSchema.infer

export const PasswordStageRequestSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  backends: type(BackendsEnumSchema)
    .array()
    .describe('Selection of backends to test the password against.'),
  'configure_flow?': type('string.uuid | null').describe(
    'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
  ),
  'failed_attempts_before_cancel?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    "How many attempts a user has before the flow is canceled. This only cancels the flow, it does not lock the user's password.",
  ),
  'failed_attempts_before_lockout?': type(
    'number.integer >= 0 & number.integer <= 2147483647',
  ).describe(
    "How many consecutive failed attempts lock the user's password until an administrator unlocks it. Set to 0 to never lock.",
  ),
  'last_attempt_warning_message?': type('string').describe(
    'Warning shown when the user has one password attempt remaining. Leave blank to show no warning.',
  ),
  'lockout_message?': type('string').describe(
    "Message shown when the user's password has been locked. Leave blank to show a generic authentication error.",
  ),
  'allow_show_password?': type('boolean').describe(
    "When enabled, provides a 'show password' button with the password input field.",
  ),
})
  .describe('PasswordStage Serializer')
  .configure({ ref: 'PasswordStageRequest' })

export type PasswordStageRequest = typeof PasswordStageRequestSchema.infer

export const PatchedAccountLockdownStageRequestSchema = type({
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'deactivate_user?': type('boolean').describe(
    'Deactivate the user account (set is_active to False)',
  ),
  'set_unusable_password?': type('boolean').describe('Set an unusable password for the user'),
  'delete_sessions?': type('boolean').describe('Delete all active sessions for the user'),
  'revoke_tokens?': type('boolean').describe(
    'Revoke all tokens for the user (API, app password, recovery, verification, OAuth)',
  ),
  'self_service_completion_flow?': type('string.uuid | null').describe(
    "Flow to redirect users to after self-service lockdown. This flow should not require authentication since the user's session is deleted.",
  ),
})
  .describe('AccountLockdownStage Serializer')
  .configure({ ref: 'PatchedAccountLockdownStageRequest' })

export type PatchedAccountLockdownStageRequest =
  typeof PatchedAccountLockdownStageRequestSchema.infer

export const PatchedAgentConnectorRequestSchema = type({
  'connector_uuid?': 'string.uuid',
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'enabled?': 'boolean',
  'snapshot_expiry?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'auth_session_duration?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'auth_terminate_session_on_expiry?': 'boolean',
  'refresh_interval?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'authorization_flow?': 'string.uuid | null',
  'nss_uid_offset?': 'number.integer >= 0 & number.integer <= 2147483647',
  'nss_gid_offset?': 'number.integer >= 0 & number.integer <= 2147483647',
  'challenge_key?': 'string.uuid | null',
  'challenge_idle_timeout?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'challenge_trigger_check_in?': 'boolean',
  'jwt_federation_providers?': 'number.integer[]',
}).configure({ ref: 'PatchedAgentConnectorRequest' })

export type PatchedAgentConnectorRequest = typeof PatchedAgentConnectorRequestSchema.infer

export const PatchedAgentRequestSchema = type({
  'username?': type('string')
    .and(/^[\w.@+-]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'))
    .describe('Required. 150 characters or fewer. Letters, digits and @/./+/-/_ only.'),
  'name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe("User's display name."),
  'is_active?': type('boolean').describe(
    'Designates whether this user should be treated as active. Unselect this instead of deleting accounts.',
  ),
  'last_login?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'email?': type('string.email').narrow(
    (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
  ),
  'attributes?': type({ '[string]': 'unknown' }),
  'expiring?': 'boolean',
  'expires?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
})
  .describe(
    'Mixin to validate that a valid enterprise license\nexists before allowing to save the object',
  )
  .configure({ ref: 'PatchedAgentRequest' })

export type PatchedAgentRequest = typeof PatchedAgentRequestSchema.infer

export const PatchedAppleIndependentSecureEnclaveRequestSchema = type({
  'uuid?': 'string.uuid',
  'user?': type('number.integer').describe('The user that this device belongs to.'),
  'apple_secure_enclave_key?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'apple_enclave_key_id?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'device_type?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
}).configure({ ref: 'PatchedAppleIndependentSecureEnclaveRequest' })

export type PatchedAppleIndependentSecureEnclaveRequest =
  typeof PatchedAppleIndependentSecureEnclaveRequestSchema.infer

export const PatchedApplicationEntitlementRequestSchema = type({
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'app?': 'string.uuid',
  'attributes?': type({ '[string]': 'unknown' }),
})
  .describe('ApplicationEntitlement Serializer')
  .configure({ ref: 'PatchedApplicationEntitlementRequest' })

export type PatchedApplicationEntitlementRequest =
  typeof PatchedApplicationEntitlementRequestSchema.infer

export const PatchedApplicationRequestSchema = type({
  'name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe("Application's display Name."),
  'slug?': type('string')
    .and(/^[-a-zA-Z0-9_]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Internal application name, used in URLs.'),
  'provider?': 'number.integer | null',
  'backchannel_providers?': 'number.integer[]',
  'open_in_new_tab?': type('boolean').describe('Open launch URL in a new browser tab or window.'),
  'meta_launch_url?': 'string.url',
  'meta_icon?': 'string',
  'meta_description?': 'string',
  'meta_publisher?': 'string',
  'policy_engine_mode?': PolicyEngineModeSchema,
  'group?': 'string',
  'meta_hide?': type('boolean').describe(
    "Hide this application from the user's My applications page.",
  ),
})
  .describe('Application Serializer')
  .configure({ ref: 'PatchedApplicationRequest' })

export type PatchedApplicationRequest = typeof PatchedApplicationRequestSchema.infer

export const PatchedAuthenticatorDuoStageRequestSchema = type({
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'configure_flow?': type('string.uuid | null').describe(
    'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
  ),
  'friendly_name?': 'string',
  'client_id?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'client_secret?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'api_hostname?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'admin_integration_key?': 'string',
  'admin_secret_key?': 'string',
})
  .describe('AuthenticatorDuoStage Serializer')
  .configure({ ref: 'PatchedAuthenticatorDuoStageRequest' })

export type PatchedAuthenticatorDuoStageRequest =
  typeof PatchedAuthenticatorDuoStageRequestSchema.infer

export const PatchedAuthenticatorEmailStageRequestSchema = type({
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'configure_flow?': type('string.uuid | null').describe(
    'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
  ),
  'friendly_name?': 'string',
  'use_global_settings?': type('boolean').describe(
    'When enabled, global Email connection settings will be used and connection settings below will be ignored.',
  ),
  'host?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'port?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'username?': 'string',
  'password?': 'string',
  'use_tls?': 'boolean',
  'use_ssl?': 'boolean',
  'timeout?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'from_address?': type('string.email')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters')),
  'subject?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'token_expiry?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Time the token sent is valid (Format: hours=3,minutes=17,seconds=300).'),
  'template?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
})
  .describe('AuthenticatorEmailStage Serializer')
  .configure({ ref: 'PatchedAuthenticatorEmailStageRequest' })

export type PatchedAuthenticatorEmailStageRequest =
  typeof PatchedAuthenticatorEmailStageRequestSchema.infer

export const PatchedAuthenticatorEndpointGDTCStageRequestSchema = type({
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'configure_flow?': type('string.uuid | null').describe(
    'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
  ),
  'friendly_name?': 'string',
  'credentials?': type({ '[string]': 'unknown' }),
})
  .describe('AuthenticatorEndpointGDTCStage Serializer')
  .configure({ ref: 'PatchedAuthenticatorEndpointGDTCStageRequest' })

export type PatchedAuthenticatorEndpointGDTCStageRequest =
  typeof PatchedAuthenticatorEndpointGDTCStageRequestSchema.infer

export const PatchedAuthenticatorSMSStageRequestSchema = type({
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'configure_flow?': type('string.uuid | null').describe(
    'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
  ),
  'friendly_name?': 'string',
  'provider?': ProviderEnumSchema,
  'from_number?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'account_sid?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'auth?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'auth_password?': 'string',
  'auth_type?': AuthTypeEnumSchema,
  'verify_only?': type('boolean').describe(
    'When enabled, the Phone number is only used during enrollment to verify the users authenticity. Only a hash of the phone number is saved to ensure it is not reused in the future.',
  ),
  'mapping?': type('string.uuid | null').describe(
    'Optionally modify the payload being sent to custom providers.',
  ),
})
  .describe('AuthenticatorSMSStage Serializer')
  .configure({ ref: 'PatchedAuthenticatorSMSStageRequest' })

export type PatchedAuthenticatorSMSStageRequest =
  typeof PatchedAuthenticatorSMSStageRequestSchema.infer

export const PatchedAuthenticatorStaticStageRequestSchema = type({
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'configure_flow?': type('string.uuid | null').describe(
    'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
  ),
  'friendly_name?': 'string',
  'token_count?': 'number.integer >= 0 & number.integer <= 2147483647',
  'token_length?': 'number.integer >= 0 & number.integer <= 100',
})
  .describe('AuthenticatorStaticStage Serializer')
  .configure({ ref: 'PatchedAuthenticatorStaticStageRequest' })

export type PatchedAuthenticatorStaticStageRequest =
  typeof PatchedAuthenticatorStaticStageRequestSchema.infer

export const PatchedAuthenticatorTOTPStageRequestSchema = type({
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'configure_flow?': type('string.uuid | null').describe(
    'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
  ),
  'friendly_name?': 'string',
  'digits?': DigitsEnumSchema,
})
  .describe('AuthenticatorTOTPStage Serializer')
  .configure({ ref: 'PatchedAuthenticatorTOTPStageRequest' })

export type PatchedAuthenticatorTOTPStageRequest =
  typeof PatchedAuthenticatorTOTPStageRequestSchema.infer

export const PatchedAuthenticatorValidateStageRequestSchema = type({
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'not_configured_action?': NotConfiguredActionEnumSchema,
  'device_classes?': type(DeviceClassesEnumSchema)
    .array()
    .describe('Device classes which can be used to authenticate'),
  'configuration_stages?': type('string.uuid[]').describe(
    "Stages used to configure Authenticator when user doesn't have any compatible devices. After this configuration Stage passes, the user is not prompted again.",
  ),
  'last_auth_threshold?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      "If any of the user's device has been used within this threshold, this stage will be skipped",
    ),
  'webauthn_user_verification?': UserVerificationEnumSchema.describe(
    'Enforce user verification for WebAuthn devices.',
  ),
  'webauthn_hints?': type(WebAuthnHintEnumSchema).array(),
  'webauthn_additional_accepted_origins?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  )
    .array()
    .describe('Additional trusted origins for WebAuthn authentication. Matched exactly.'),
  'webauthn_allowed_device_types?': 'string.uuid[]',
  'email_otp_throttling_factor?': 'number',
  'sms_otp_throttling_factor?': 'number',
  'totp_otp_throttling_factor?': 'number',
  'static_otp_throttling_factor?': 'number',
})
  .describe('AuthenticatorValidateStage Serializer')
  .configure({ ref: 'PatchedAuthenticatorValidateStageRequest' })

export type PatchedAuthenticatorValidateStageRequest =
  typeof PatchedAuthenticatorValidateStageRequestSchema.infer

export const PatchedAuthenticatorWebAuthnStageRequestSchema = type({
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'configure_flow?': type('string.uuid | null').describe(
    'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
  ),
  'friendly_name?': 'string',
  'user_verification?': UserVerificationEnumSchema,
  'authenticator_attachment?': type(AuthenticatorAttachmentEnumSchema).or('null'),
  'resident_key_requirement?': UserVerificationEnumSchema,
  'hints?': type(WebAuthnHintEnumSchema).array(),
  'additional_accepted_origins?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  )
    .array()
    .describe('Additional trusted origins for WebAuthn registration. Matched exactly.'),
  'device_type_restrictions?': 'string.uuid[]',
  'max_attempts?': 'number.integer >= 0 & number.integer <= 2147483647',
})
  .describe('AuthenticatorWebAuthnStage Serializer')
  .configure({ ref: 'PatchedAuthenticatorWebAuthnStageRequest' })

export type PatchedAuthenticatorWebAuthnStageRequest =
  typeof PatchedAuthenticatorWebAuthnStageRequestSchema.infer

export const PatchedBlueprintInstanceRequestSchema = type({
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'path?': 'string',
  'context?': type({ '[string]': 'unknown' }),
  'enabled?': 'boolean',
  'content?': 'string',
})
  .describe('Info about a single blueprint instance file')
  .configure({ ref: 'PatchedBlueprintInstanceRequest' })

export type PatchedBlueprintInstanceRequest = typeof PatchedBlueprintInstanceRequestSchema.infer

export const PatchedBrandRequestSchema = type({
  'domain?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      'Domain that activates this brand. Can be a superset, i.e. `a.b` for `aa.b` and `ba.b`',
    ),
  'default?': 'boolean',
  'branding_title?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'branding_logo?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'branding_favicon?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'branding_custom_css?': 'string',
  'branding_default_flow_background?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'branding_map_tiles?': type('string').describe(
    'URL template for the vector tile source used by the events map. Supports XYZ templates with {z}, {x} and {y} placeholders, or pmtiles:// archive URLs. When empty, the frontend uses the bundled hexworld basemap. This value is part of the brand information served to unauthenticated clients; do not embed API keys or other credentials in it.',
  ),
  'flow_authentication?': 'string.uuid | null',
  'flow_user_switch?': 'string.uuid | null',
  'flow_invalidation?': 'string.uuid | null',
  'flow_recovery?': 'string.uuid | null',
  'flow_unenrollment?': 'string.uuid | null',
  'flow_user_settings?': 'string.uuid | null',
  'flow_device_code?': 'string.uuid | null',
  'flow_lockdown?': 'string.uuid | null',
  'flow_request?': 'string.uuid | null',
  'default_application?': type('string.uuid | null').describe(
    'When set, external users will be redirected to this application after authenticating.',
  ),
  'web_certificate?': type('string.uuid | null').describe(
    'Web Certificate used by the authentik Core webserver.',
  ),
  'client_certificates?': type('string.uuid[]').describe(
    'Certificates used for client authentication.',
  ),
  'attributes?': type({ '[string]': 'unknown' }),
})
  .describe('Brand Serializer')
  .configure({ ref: 'PatchedBrandRequest' })

export type PatchedBrandRequest = typeof PatchedBrandRequestSchema.infer

export const PatchedCaptchaStageRequestSchema = type({
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'public_key?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Public key, acquired your captcha Provider.'),
  'private_key?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Private key, acquired your captcha Provider.'),
  'js_url?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'api_url?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'request_content_type?': RequestContentTypeEnumSchema,
  'interactive?': 'boolean',
  'score_min_threshold?': 'number',
  'score_max_threshold?': 'number',
  'error_on_invalid_score?': type('boolean').describe(
    'When enabled and the received captcha score is outside of the given threshold, the stage will show an error message. When not enabled, the flow will continue, but the data from the captcha will be available in the context for policy decisions',
  ),
})
  .describe('CaptchaStage Serializer')
  .configure({ ref: 'PatchedCaptchaStageRequest' })

export type PatchedCaptchaStageRequest = typeof PatchedCaptchaStageRequestSchema.infer

export const PatchedCertificateKeyPairRequestSchema = type({
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'certificate_data?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('PEM-encoded Certificate data'),
  'key_data?': type('string').describe(
    'Optional Private Key. If this is set, you can use this keypair for encryption.',
  ),
})
  .describe('CertificateKeyPair Serializer')
  .configure({ ref: 'PatchedCertificateKeyPairRequest' })

export type PatchedCertificateKeyPairRequest = typeof PatchedCertificateKeyPairRequestSchema.infer

export const PatchedConnectionTokenRequestSchema = type({
  'pk?': 'string.uuid',
  'provider?': 'number.integer',
  'device?': 'string.uuid',
})
  .describe('ConnectionToken Serializer')
  .configure({ ref: 'PatchedConnectionTokenRequest' })

export type PatchedConnectionTokenRequest = typeof PatchedConnectionTokenRequestSchema.infer

export const PatchedConsentStageRequestSchema = type({
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'mode?': ConsentModeEnumSchema,
  'consent_expire_in?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Offset after which consent expires. (Format: hours=1;minutes=2;seconds=3).'),
})
  .describe('ConsentStage Serializer')
  .configure({ ref: 'PatchedConsentStageRequest' })

export type PatchedConsentStageRequest = typeof PatchedConsentStageRequestSchema.infer

export const PatchedCustomPermissionRequestSchema = type({
  'codename?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
  'name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
  'model?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
}).configure({ ref: 'PatchedCustomPermissionRequest' })

export type PatchedCustomPermissionRequest = typeof PatchedCustomPermissionRequestSchema.infer

export const PatchedDenyStageRequestSchema = type({
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'deny_message?': 'string',
})
  .describe('DenyStage Serializer')
  .configure({ ref: 'PatchedDenyStageRequest' })

export type PatchedDenyStageRequest = typeof PatchedDenyStageRequestSchema.infer

export const PatchedDeviceAccessGroupRequestSchema = type({
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'attributes?': type({ '[string]': 'unknown' }),
}).configure({ ref: 'PatchedDeviceAccessGroupRequest' })

export type PatchedDeviceAccessGroupRequest = typeof PatchedDeviceAccessGroupRequestSchema.infer

export const PatchedDeviceUserBindingRequestSchema = type({
  'policy?': 'string.uuid | null',
  'group?': 'string.uuid | null',
  'user?': 'number.integer | null',
  'target?': 'string.uuid',
  'negate?': type('boolean').describe(
    'Negates the outcome of the policy. Messages are unaffected.',
  ),
  'enabled?': 'boolean',
  'dry_run?': type('boolean').describe('Execute the policy but ignore its result.'),
  'order?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'timeout?': type('number.integer >= 0 & number.integer <= 2147483647').describe(
    'Timeout after which Policy execution is terminated.',
  ),
  'failure_result?': type('boolean').describe('Result if the Policy execution fails.'),
  'is_primary?': 'boolean',
})
  .describe('PolicyBinding Serializer')
  .configure({ ref: 'PatchedDeviceUserBindingRequest' })

export type PatchedDeviceUserBindingRequest = typeof PatchedDeviceUserBindingRequestSchema.infer

export const PatchedDockerServiceConnectionRequestSchema = type({
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'local?': type('boolean').describe(
    'If enabled, use the local connection. Required Docker socket/Kubernetes Integration',
  ),
  'url?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      "Can be in the format of 'unix://<path>' when connecting to a local docker daemon, or 'https://<hostname>:2376' when connecting to a remote system.",
    ),
  'tls_verification?': type('string.uuid | null').describe(
    "CA which the endpoint's Certificate is verified against. Can be left empty for no validation.",
  ),
  'tls_authentication?': type('string.uuid | null').describe(
    'Certificate/Key used for authentication. Can be left empty for no authentication.',
  ),
})
  .describe('DockerServiceConnection Serializer')
  .configure({ ref: 'PatchedDockerServiceConnectionRequest' })

export type PatchedDockerServiceConnectionRequest =
  typeof PatchedDockerServiceConnectionRequestSchema.infer

export const PatchedDummyPolicyRequestSchema = type({
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'execution_logging?': type('boolean').describe(
    'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
  ),
  'result?': 'boolean',
  'wait_min?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'wait_max?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
})
  .describe('Dummy Policy Serializer')
  .configure({ ref: 'PatchedDummyPolicyRequest' })

export type PatchedDummyPolicyRequest = typeof PatchedDummyPolicyRequestSchema.infer

export const PatchedDummyStageRequestSchema = type({
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'throw_error?': 'boolean',
})
  .describe('DummyStage Serializer')
  .configure({ ref: 'PatchedDummyStageRequest' })

export type PatchedDummyStageRequest = typeof PatchedDummyStageRequestSchema.infer

export const PatchedDuoDeviceRequestSchema = type({
  'name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('The human-readable name of this device.'),
})
  .describe('Serializer for Duo authenticator devices')
  .configure({ ref: 'PatchedDuoDeviceRequest' })

export type PatchedDuoDeviceRequest = typeof PatchedDuoDeviceRequestSchema.infer

export const PatchedEmailDeviceRequestSchema = type({
  'name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('The human-readable name of this device.'),
})
  .describe('Serializer for email authenticator devices')
  .configure({ ref: 'PatchedEmailDeviceRequest' })

export type PatchedEmailDeviceRequest = typeof PatchedEmailDeviceRequestSchema.infer

export const PatchedEmailStageRequestSchema = type({
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'use_global_settings?': type('boolean').describe(
    'When enabled, global Email connection settings will be used and connection settings below will be ignored.',
  ),
  'host?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'port?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'username?': 'string',
  'password?': 'string',
  'use_tls?': 'boolean',
  'use_ssl?': 'boolean',
  'timeout?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'from_address?': type('string.email')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters')),
  'token_expiry?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Time the token sent is valid (Format: hours=3,minutes=17,seconds=300).'),
  'subject?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'template?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'activate_user_on_success?': type('boolean').describe('Activate users upon completion of stage.'),
  'recovery_max_attempts?': 'number.integer >= 0 & number.integer <= 2147483647',
  'recovery_cache_timeout?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      'The time window used to count recent account recovery attempts. If the number of attempts exceed recovery_max_attempts within this period, further attempts will be rate-limited. (Format: hours=1;minutes=2;seconds=3).',
    ),
})
  .describe('EmailStage Serializer')
  .configure({ ref: 'PatchedEmailStageRequest' })

export type PatchedEmailStageRequest = typeof PatchedEmailStageRequestSchema.infer

export const PatchedEndpointDeviceRequestSchema = type({
  'device_uuid?': 'string.uuid',
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'access_group?': 'string.uuid | null',
  'access_group_obj?': DeviceAccessGroupRequestSchema,
  'expiring?': 'boolean',
  'expires?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'attributes?': type({ '[string]': 'unknown' }),
  'rac?': type(RACConnectionOverrideRequestSchema).or('null'),
}).configure({ ref: 'PatchedEndpointDeviceRequest' })

export type PatchedEndpointDeviceRequest = typeof PatchedEndpointDeviceRequestSchema.infer

export const PatchedEndpointStageRequestSchema = type({
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'connector?': 'string.uuid',
  'mode?': StageModeEnumSchema,
})
  .describe('EndpointStage Serializer')
  .configure({ ref: 'PatchedEndpointStageRequest' })

export type PatchedEndpointStageRequest = typeof PatchedEndpointStageRequestSchema.infer

export const PatchedEnrollmentTokenRequestSchema = type({
  'device_group?': 'string.uuid | null',
  'connector?': 'string.uuid',
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'expiring?': 'boolean',
  'expires?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
}).configure({ ref: 'PatchedEnrollmentTokenRequest' })

export type PatchedEnrollmentTokenRequest = typeof PatchedEnrollmentTokenRequestSchema.infer

export const PatchedEventMatcherPolicyRequestSchema = type({
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'execution_logging?': type('boolean').describe(
    'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
  ),
  'action?': type(EventActionsSchema)
    .or('null')
    .describe(
      'Match created events with this action type. When left empty, all action types will be matched.',
    ),
  'client_ip?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  )
    .or('null')
    .describe(
      "Matches Event's Client IP (strict matching, for network matching use an Expression Policy)",
    ),
  'app?': type(AppEnumSchema)
    .or('null')
    .describe(
      'Match events created by selected application. When left empty, all applications are matched.',
    ),
  'model?': type(ModelEnumSchema)
    .or('null')
    .describe(
      "Match events created by selected model. When left empty, all models are matched. When an app is selected, all the application's models are matched.",
    ),
  'query?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  ).or('null'),
})
  .describe('Event Matcher Policy Serializer')
  .configure({ ref: 'PatchedEventMatcherPolicyRequest' })

export type PatchedEventMatcherPolicyRequest = typeof PatchedEventMatcherPolicyRequestSchema.infer

export const PatchedEventRequestSchema = type({
  'user?': type({ '[string]': 'unknown' }),
  'action?': EventActionsSchema,
  'app?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'context?': type({ '[string]': 'unknown' }),
  'client_ip?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  ).or('null'),
  'expires?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'brand?': type({ '[string]': 'unknown' }),
})
  .describe('Event Serializer')
  .configure({ ref: 'PatchedEventRequest' })

export type PatchedEventRequest = typeof PatchedEventRequestSchema.infer

export const PatchedExpressionPolicyRequestSchema = type({
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'execution_logging?': type('boolean').describe(
    'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
  ),
  'expression?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
})
  .describe('Group Membership Policy Serializer')
  .configure({ ref: 'PatchedExpressionPolicyRequest' })

export type PatchedExpressionPolicyRequest = typeof PatchedExpressionPolicyRequestSchema.infer

export const PatchedFleetConnectorRequestSchema = type({
  'connector_uuid?': 'string.uuid',
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'enabled?': 'boolean',
  'url?': type('string.url')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters')),
  'token?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'headers_mapping?': type('string.uuid | null').describe(
    'Configure additional headers to be sent. Mapping should return a dictionary of key-value pairs',
  ),
  'map_users?': 'boolean',
  'map_teams_access_group?': 'boolean',
})
  .describe('FleetConnector Serializer')
  .configure({ ref: 'PatchedFleetConnectorRequest' })

export type PatchedFleetConnectorRequest = typeof PatchedFleetConnectorRequestSchema.infer

export const PatchedFlowRequestSchema = type({
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'slug?': type('string')
    .and(/^[-a-zA-Z0-9_]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Visible in the URL.'),
  'title?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Shown as the Title in Flow pages.'),
  'designation?': FlowDesignationEnumSchema.describe(
    'Decides what this Flow is used for. For example, the Authentication flow is redirect to when an un-authenticated user visits authentik.',
  ),
  'background?': type('string').describe('Background shown during execution'),
  'policy_engine_mode?': PolicyEngineModeSchema,
  'compatibility_mode?': type('boolean').describe(
    'Enable compatibility mode, increases compatibility with password managers on mobile devices.',
  ),
  'layout?': FlowLayoutEnumSchema,
  'denied_action?': DeniedActionEnumSchema.describe(
    'Configure what should happen when a flow denies access to a user.',
  ),
  'authentication?': AuthenticationEnumSchema.describe(
    'Required level of authentication and authorization to access a flow.',
  ),
})
  .describe('Flow Serializer')
  .configure({ ref: 'PatchedFlowRequest' })

export type PatchedFlowRequest = typeof PatchedFlowRequestSchema.infer

export const PatchedFlowStageBindingRequestSchema = type({
  'target?': 'string.uuid',
  'stage?': 'string.uuid',
  'evaluate_on_plan?': type('boolean').describe(
    'Evaluate policies during the Flow planning process.',
  ),
  're_evaluate_policies?': type('boolean').describe(
    'Evaluate policies when the Stage is presented to the user.',
  ),
  'order?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'policy_engine_mode?': PolicyEngineModeSchema,
  'invalid_response_action?': InvalidResponseActionEnumSchema.describe(
    'Configure how the flow executor should handle an invalid response to a challenge. RETRY returns the error message and a similar challenge to the executor. RESTART restarts the flow from the beginning, and RESTART_WITH_CONTEXT restarts the flow while keeping the current context.',
  ),
})
  .describe('FlowStageBinding Serializer')
  .configure({ ref: 'PatchedFlowStageBindingRequest' })

export type PatchedFlowStageBindingRequest = typeof PatchedFlowStageBindingRequestSchema.infer

export const PatchedGeoIPPolicyRequestSchema = type({
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'execution_logging?': type('boolean').describe(
    'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
  ),
  'asns?': type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  'countries?': type(type(CountryCodeEnumSchema).array()).and(type('unknown[] <= 249')),
  'check_history_distance?': 'boolean',
  'history_max_distance_km?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
    .narrow(
      (data, ctx) => data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
    ),
  'distance_tolerance_km?': 'number.integer >= 0 & number.integer <= 2147483647',
  'history_login_count?': 'number.integer >= 0 & number.integer <= 2147483647',
  'check_impossible_travel?': 'boolean',
  'impossible_tolerance_km?': 'number.integer >= 0 & number.integer <= 2147483647',
})
  .describe('GeoIP Policy Serializer')
  .configure({ ref: 'PatchedGeoIPPolicyRequest' })

export type PatchedGeoIPPolicyRequest = typeof PatchedGeoIPPolicyRequestSchema.infer

export const PatchedGoogleChromeConnectorRequestSchema = type({
  'connector_uuid?': 'string.uuid',
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'enabled?': 'boolean',
  'credentials?': type({ '[string]': 'unknown' }),
})
  .describe('GoogleChromeConnector Serializer')
  .configure({ ref: 'PatchedGoogleChromeConnectorRequest' })

export type PatchedGoogleChromeConnectorRequest =
  typeof PatchedGoogleChromeConnectorRequestSchema.infer

export const PatchedGoogleEndpointDeviceRequestSchema = type({
  'pk?': 'string.uuid',
  'name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('The human-readable name of this device.'),
})
  .describe('Serializer for Endpoint authenticator devices')
  .configure({ ref: 'PatchedGoogleEndpointDeviceRequest' })

export type PatchedGoogleEndpointDeviceRequest =
  typeof PatchedGoogleEndpointDeviceRequestSchema.infer

export const PatchedGoogleWorkspaceProviderMappingRequestSchema = type({
  'managed?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  )
    .or('null')
    .describe(
      'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
    ),
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'expression?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
})
  .describe('GoogleWorkspaceProviderMapping Serializer')
  .configure({ ref: 'PatchedGoogleWorkspaceProviderMappingRequest' })

export type PatchedGoogleWorkspaceProviderMappingRequest =
  typeof PatchedGoogleWorkspaceProviderMappingRequestSchema.infer

export const PatchedGoogleWorkspaceProviderRequestSchema = type({
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'property_mappings?': 'string.uuid[]',
  'property_mappings_group?': type('string.uuid[]').describe(
    'Property mappings used for group creation/updating.',
  ),
  'delegated_subject?': type('string.email')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters')),
  'credentials?': type({ '[string]': 'unknown' }),
  'scopes?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'exclude_users_service_account?': 'boolean',
  'group_filters?': type('string.uuid[]').describe(
    'Group filters used to define sync-scope for groups.',
  ),
  'user_delete_action?': OutgoingSyncDeleteActionSchema,
  'group_delete_action?': OutgoingSyncDeleteActionSchema,
  'default_group_email_domain?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'sync_page_size?': type('number.integer >= 1 & number.integer <= 2147483647').describe(
    'Controls the number of objects synced in a single task',
  ),
  'sync_page_timeout?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Timeout for synchronization of a single page'),
  'dry_run?': type('boolean').describe(
    'When enabled, provider will not modify or create objects in the remote system.',
  ),
  'discovery_enabled?': type('boolean').describe(
    'When enabled, authentik will attempt to discover existing resources in the remote system.',
  ),
})
  .describe('GoogleWorkspaceProvider Serializer')
  .configure({ ref: 'PatchedGoogleWorkspaceProviderRequest' })

export type PatchedGoogleWorkspaceProviderRequest =
  typeof PatchedGoogleWorkspaceProviderRequestSchema.infer

export const PatchedGrantRequestFulfillRequestSchema = type({
  'data?': type({ '[string]': 'unknown' }),
  'status?': RequestStatusSchema,
})
  .describe("Base serializer class which doesn't implement create/update methods")
  .configure({ ref: 'PatchedGrantRequestFulfillRequest' })

export type PatchedGrantRequestFulfillRequest = typeof PatchedGrantRequestFulfillRequestSchema.infer

export const PatchedGroupKerberosSourceConnectionRequestSchema = type({
  'source?': 'string.uuid',
  'identifier?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
})
  .describe('Group Source Connection')
  .configure({ ref: 'PatchedGroupKerberosSourceConnectionRequest' })

export type PatchedGroupKerberosSourceConnectionRequest =
  typeof PatchedGroupKerberosSourceConnectionRequestSchema.infer

export const PatchedGroupLDAPSourceConnectionRequestSchema = type({
  'source?': 'string.uuid',
  'identifier?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
})
  .describe('Group Source Connection')
  .configure({ ref: 'PatchedGroupLDAPSourceConnectionRequest' })

export type PatchedGroupLDAPSourceConnectionRequest =
  typeof PatchedGroupLDAPSourceConnectionRequestSchema.infer

export const PatchedGroupOAuthSourceConnectionRequestSchema = type({
  'source?': 'string.uuid',
  'identifier?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
})
  .describe('Group Source Connection')
  .configure({ ref: 'PatchedGroupOAuthSourceConnectionRequest' })

export type PatchedGroupOAuthSourceConnectionRequest =
  typeof PatchedGroupOAuthSourceConnectionRequestSchema.infer

export const PatchedGroupPlexSourceConnectionRequestSchema = type({
  'source?': 'string.uuid',
  'identifier?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
})
  .describe('Group Source Connection')
  .configure({ ref: 'PatchedGroupPlexSourceConnectionRequest' })

export type PatchedGroupPlexSourceConnectionRequest =
  typeof PatchedGroupPlexSourceConnectionRequestSchema.infer

export const PatchedGroupRequestSchema = type({
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'is_superuser?': type('boolean').describe('Users added to this group will be superusers.'),
  'parents?': 'string.uuid[]',
  'users?': 'number.integer[]',
  'attributes?': type({ '[string]': 'unknown' }),
  'roles?': 'string.uuid[]',
})
  .describe('Group Serializer')
  .configure({ ref: 'PatchedGroupRequest' })

export type PatchedGroupRequest = typeof PatchedGroupRequestSchema.infer

export const PatchedGroupSAMLSourceConnectionRequestSchema = type({
  'source?': 'string.uuid',
  'identifier?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
})
  .describe('Group Source Connection')
  .configure({ ref: 'PatchedGroupSAMLSourceConnectionRequest' })

export type PatchedGroupSAMLSourceConnectionRequest =
  typeof PatchedGroupSAMLSourceConnectionRequestSchema.infer

export const PatchedGroupSourceConnectionRequestSchema = type({
  'source?': 'string.uuid',
  'identifier?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
})
  .describe('Group Source Connection')
  .configure({ ref: 'PatchedGroupSourceConnectionRequest' })

export type PatchedGroupSourceConnectionRequest =
  typeof PatchedGroupSourceConnectionRequestSchema.infer

export const PatchedGroupTelegramSourceConnectionRequestSchema = type({
  'source?': 'string.uuid',
  'identifier?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
})
  .describe('Group Source Connection')
  .configure({ ref: 'PatchedGroupTelegramSourceConnectionRequest' })

export type PatchedGroupTelegramSourceConnectionRequest =
  typeof PatchedGroupTelegramSourceConnectionRequestSchema.infer

export const PatchedIdentificationStageRequestSchema = type({
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'user_fields?': type(UserFieldsEnumSchema)
    .array()
    .describe(
      'Fields of the user object to match against. (Hold shift to select multiple options)',
    ),
  'password_stage?': type('string.uuid | null').describe(
    'When set, shows a password field, instead of showing the password field as separate step.',
  ),
  'captcha_stage?': type('string.uuid | null').describe(
    'When set, adds functionality exactly like a Captcha stage, but baked into the Identification stage.',
  ),
  'case_insensitive_matching?': type('boolean').describe(
    'When enabled, user fields are matched regardless of their casing.',
  ),
  'show_matched_user?': type('boolean').describe(
    "When a valid username/email has been entered, and this option is enabled, the user's username and avatar will be shown. Otherwise, the text that the user entered will be shown",
  ),
  'enrollment_flow?': type('string.uuid | null').describe(
    'Optional enrollment flow, which is linked at the bottom of the page.',
  ),
  'recovery_flow?': type('string.uuid | null').describe(
    'Optional recovery flow, which is linked at the bottom of the page.',
  ),
  'passwordless_flow?': type('string.uuid | null').describe(
    'Optional passwordless flow, which is linked at the bottom of the page.',
  ),
  'sources?': type('string.uuid[]').describe('Specify which sources should be shown.'),
  'show_source_labels?': 'boolean',
  'pretend_user_exists?': type('boolean').describe(
    'When enabled, the stage will succeed and continue even when incorrect user info is entered.',
  ),
  'enable_remember_me?': type('boolean').describe(
    "Show the user the 'Remember me on this device' toggle, allowing repeat users to skip straight to entering their password.",
  ),
  'webauthn_stage?': type('string.uuid | null').describe(
    'When set, and conditional WebAuthn is available, allow the user to use their passkey as a first factor.',
  ),
})
  .describe('IdentificationStage Serializer')
  .configure({ ref: 'PatchedIdentificationStageRequest' })

export type PatchedIdentificationStageRequest = typeof PatchedIdentificationStageRequestSchema.infer

export const PatchedInitialPermissionsRequestSchema = type({
  'name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters')),
  'role?': 'string.uuid',
  'permissions?': 'number.integer[]',
})
  .describe('InitialPermissions serializer')
  .configure({ ref: 'PatchedInitialPermissionsRequest' })

export type PatchedInitialPermissionsRequest = typeof PatchedInitialPermissionsRequestSchema.infer

export const PatchedInvitationRequestSchema = type({
  'name?': type('string')
    .and(/^[-a-zA-Z0-9_]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character')),
  'expires?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'fixed_data?': type({ '[string]': 'unknown' }),
  'single_use?': type('boolean').describe(
    'When enabled, the invitation will be deleted after usage.',
  ),
  'flow?': type('string.uuid | null').describe(
    'When set, only the configured flow can use this invitation.',
  ),
})
  .describe('Invitation Serializer')
  .configure({ ref: 'PatchedInvitationRequest' })

export type PatchedInvitationRequest = typeof PatchedInvitationRequestSchema.infer

export const PatchedInvitationStageRequestSchema = type({
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'continue_flow_without_invitation?': type('boolean').describe(
    'If this flag is set, this Stage will jump to the next Stage when no Invitation is given. By default this Stage will cancel the Flow when no invitation is given.',
  ),
})
  .describe('InvitationStage Serializer')
  .configure({ ref: 'PatchedInvitationStageRequest' })

export type PatchedInvitationStageRequest = typeof PatchedInvitationStageRequestSchema.infer

export const PatchedKerberosSourcePropertyMappingRequestSchema = type({
  'managed?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  )
    .or('null')
    .describe(
      'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
    ),
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'expression?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
})
  .describe('Kerberos PropertyMapping Serializer')
  .configure({ ref: 'PatchedKerberosSourcePropertyMappingRequest' })

export type PatchedKerberosSourcePropertyMappingRequest =
  typeof PatchedKerberosSourcePropertyMappingRequestSchema.infer

export const PatchedKerberosSourceRequestSchema = type({
  'name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe("Source's display Name."),
  'slug?': type('string')
    .and(/^[-a-zA-Z0-9_]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Internal source name, used in URLs.'),
  'enabled?': 'boolean',
  'promoted?': type('boolean').describe(
    'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
  ),
  'authentication_flow?': type('string.uuid | null').describe(
    'Flow to use when authenticating existing users.',
  ),
  'enrollment_flow?': type('string.uuid | null').describe('Flow to use when enrolling new users.'),
  'user_property_mappings?': 'string.uuid[]',
  'group_property_mappings?': 'string.uuid[]',
  'policy_engine_mode?': PolicyEngineModeSchema,
  'user_matching_mode?': UserMatchingModeEnumSchema.describe(
    'How the source determines if an existing user should be authenticated or a new user enrolled.',
  ),
  'user_path_template?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'icon?': 'string',
  'group_matching_mode?': GroupMatchingModeEnumSchema.describe(
    'How the source determines if an existing group should be used or a new group created.',
  ),
  'realm?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Kerberos realm'),
  'krb5_conf?': type('string').describe('Custom krb5.conf to use. Uses the system one by default'),
  'kadmin_type?': KadminTypeEnumSchema.describe('KAdmin server type'),
  'sync_users?': type('boolean').describe('Sync users from Kerberos into authentik'),
  'sync_users_password?': type('boolean').describe(
    'When a user changes their password, sync it back to Kerberos',
  ),
  'sync_principal?': type('string').describe('Principal to authenticate to kadmin for sync.'),
  'sync_password?': type('string').describe('Password to authenticate to kadmin for sync'),
  'sync_keytab?': type('string').describe(
    'Keytab to authenticate to kadmin for sync. Must be base64-encoded or in the form TYPE:residual',
  ),
  'sync_ccache?': type('string').describe(
    'Credentials cache to authenticate to kadmin for sync. Must be in the form TYPE:residual',
  ),
  'spnego_server_name?': type('string').describe(
    'Force the use of a specific server name for SPNEGO. Must be in the form HTTP@hostname',
  ),
  'spnego_keytab?': type('string').describe(
    'SPNEGO keytab base64-encoded or path to keytab in the form FILE:path',
  ),
  'spnego_ccache?': type('string').describe(
    'Credential cache to use for SPNEGO in form type:residual',
  ),
  'password_login_update_internal_password?': type('boolean').describe(
    'If enabled, the authentik-stored password will be updated upon login with the Kerberos password backend',
  ),
  'sync_outgoing_trigger_mode?': SyncOutgoingTriggerModeEnumSchema.describe(
    'When to trigger sync for outgoing providers',
  ),
})
  .describe('Kerberos Source Serializer')
  .configure({ ref: 'PatchedKerberosSourceRequest' })

export type PatchedKerberosSourceRequest = typeof PatchedKerberosSourceRequestSchema.infer

export const PatchedKubernetesServiceConnectionRequestSchema = type({
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'local?': type('boolean').describe(
    'If enabled, use the local connection. Required Docker socket/Kubernetes Integration',
  ),
  'kubeconfig?': type({ '[string]': 'unknown' }).describe(
    'Paste your kubeconfig here. authentik will automatically use the currently selected context.',
  ),
  'verify_ssl?': type('boolean').describe('Verify SSL Certificates of the Kubernetes API endpoint'),
})
  .describe('KubernetesServiceConnection Serializer')
  .configure({ ref: 'PatchedKubernetesServiceConnectionRequest' })

export type PatchedKubernetesServiceConnectionRequest =
  typeof PatchedKubernetesServiceConnectionRequestSchema.infer

export const PatchedLDAPProviderRequestSchema = type({
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'authentication_flow?': type('string.uuid | null').describe(
    'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
  ),
  'authorization_flow?': type('string.uuid').describe('Flow used when authorizing this provider.'),
  'invalidation_flow?': type('string.uuid').describe(
    'Flow used ending the session from a provider.',
  ),
  'property_mappings?': 'string.uuid[]',
  'base_dn?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('DN under which objects are accessible.'),
  'certificate?': 'string.uuid | null',
  'tls_server_name?': 'string',
  'uid_start_number?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    "The start for uidNumbers, this number is added to the user.pk to make sure that the numbers aren't too low for POSIX users. Default is 2000 to ensure that we don't collide with local users uidNumber",
  ),
  'gid_start_number?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    "The start for gidNumbers, this number is added to a number generated from the group.pk to make sure that the numbers aren't too low for POSIX groups. Default is 4000 to ensure that we don't collide with local groups or users primary groups gidNumber",
  ),
  'search_mode?': LDAPAPIAccessModeSchema,
  'bind_mode?': LDAPAPIAccessModeSchema,
  'mfa_support?': type('boolean').describe(
    'When enabled, code-based multi-factor authentication can be used by appending a semicolon and the TOTP code to the password. This should only be enabled if all users that will bind to this provider have a TOTP device configured, as otherwise a password may incorrectly be rejected if it contains a semicolon.',
  ),
})
  .describe('LDAPProvider Serializer')
  .configure({ ref: 'PatchedLDAPProviderRequest' })

export type PatchedLDAPProviderRequest = typeof PatchedLDAPProviderRequestSchema.infer

export const PatchedLDAPSourcePropertyMappingRequestSchema = type({
  'managed?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  )
    .or('null')
    .describe(
      'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
    ),
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'expression?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
})
  .describe('LDAP PropertyMapping Serializer')
  .configure({ ref: 'PatchedLDAPSourcePropertyMappingRequest' })

export type PatchedLDAPSourcePropertyMappingRequest =
  typeof PatchedLDAPSourcePropertyMappingRequestSchema.infer

export const PatchedLDAPSourceRequestSchema = type({
  'name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe("Source's display Name."),
  'slug?': type('string')
    .and(/^[-a-zA-Z0-9_]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Internal source name, used in URLs.'),
  'enabled?': 'boolean',
  'promoted?': type('boolean').describe(
    'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
  ),
  'authentication_flow?': type('string.uuid | null').describe(
    'Flow to use when authenticating existing users.',
  ),
  'enrollment_flow?': type('string.uuid | null').describe('Flow to use when enrolling new users.'),
  'user_property_mappings?': 'string.uuid[]',
  'group_property_mappings?': 'string.uuid[]',
  'policy_engine_mode?': PolicyEngineModeSchema,
  'user_matching_mode?': UserMatchingModeEnumSchema.describe(
    'How the source determines if an existing user should be authenticated or a new user enrolled.',
  ),
  'user_path_template?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'icon?': 'string',
  'server_uri?': type('string.url').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'peer_certificate?': type('string.uuid | null').describe(
    "Optionally verify the LDAP Server's Certificate against the CA Chain in this keypair.",
  ),
  'client_certificate?': type('string.uuid | null').describe(
    "Client certificate to authenticate against the LDAP Server's Certificate.",
  ),
  'bind_cn?': 'string',
  'bind_password?': 'string',
  'service_bind_method?': ServiceBindMethodEnumSchema.describe(
    'Authentication method used for LDAP synchronization and writeback.',
  ),
  'start_tls?': 'boolean',
  'sni?': 'boolean',
  'base_dn?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'additional_user_dn?': type('string').describe('Prepended to Base DN for User-queries.'),
  'additional_group_dn?': type('string').describe('Prepended to Base DN for Group-queries.'),
  'user_object_filter?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Consider Objects matching this filter to be Users.'),
  'group_object_filter?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Consider Objects matching this filter to be Groups.'),
  'group_membership_field?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Field which contains members of a group.'),
  'user_membership_attribute?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Attribute which matches the value of `group_membership_field`.'),
  'object_uniqueness_field?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Field which contains a unique Identifier.'),
  'password_login_update_internal_password?': type('boolean').describe(
    'Update internal authentik password when login succeeds with LDAP',
  ),
  'sync_users?': 'boolean',
  'sync_users_password?': type('boolean').describe(
    'When a user changes their password, sync it back to LDAP. This can only be enabled on a single LDAP source.',
  ),
  'sync_groups?': 'boolean',
  'sync_parent_group?': 'string.uuid | null',
  'lookup_groups_from_user?': type('boolean').describe(
    'Lookup group membership based on a user attribute instead of a group attribute. This allows nested group resolution on systems like FreeIPA and Active Directory',
  ),
  'delete_not_found_objects?': type('boolean').describe(
    'Delete authentik users and groups which were previously supplied by this source, but are now missing from it.',
  ),
  'sync_outgoing_trigger_mode?': SyncOutgoingTriggerModeEnumSchema.describe(
    'When to trigger sync for outgoing providers',
  ),
  'sync_group_hierarchy?': type('boolean').describe(
    'Sync group parentage/hierarchy from LDAP directories.',
  ),
})
  .describe('LDAP Source Serializer')
  .configure({ ref: 'PatchedLDAPSourceRequest' })

export type PatchedLDAPSourceRequest = typeof PatchedLDAPSourceRequestSchema.infer

export const PatchedLicenseRequestSchema = type({
  'key?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
})
  .describe('License Serializer')
  .configure({ ref: 'PatchedLicenseRequest' })

export type PatchedLicenseRequest = typeof PatchedLicenseRequestSchema.infer

export const PatchedLifecycleRuleRequestSchema = type({
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'content_type?': ContentTypeEnumSchema,
  'object_id?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  ).or('null'),
  'interval?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'grace_period?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'reviewer_groups?': 'string.uuid[]',
  'min_reviewers?': 'number.integer >= 0 & number.integer <= 32767',
  'min_reviewers_is_per_group?': 'boolean',
  'reviewers?': 'string.uuid[]',
  'notification_transports?': type('string.uuid[]').describe(
    'Select which transports should be used to notify the reviewers. If none are selected, the notification will only be shown in the authentik UI.',
  ),
})
  .describe(
    'Mixin to validate that a valid enterprise license\nexists before allowing to save the object',
  )
  .configure({ ref: 'PatchedLifecycleRuleRequest' })

export type PatchedLifecycleRuleRequest = typeof PatchedLifecycleRuleRequestSchema.infer

export const PatchedMicrosoftEntraProviderMappingRequestSchema = type({
  'managed?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  )
    .or('null')
    .describe(
      'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
    ),
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'expression?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
})
  .describe('MicrosoftEntraProviderMapping Serializer')
  .configure({ ref: 'PatchedMicrosoftEntraProviderMappingRequest' })

export type PatchedMicrosoftEntraProviderMappingRequest =
  typeof PatchedMicrosoftEntraProviderMappingRequestSchema.infer

export const PatchedMicrosoftEntraProviderRequestSchema = type({
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'property_mappings?': 'string.uuid[]',
  'property_mappings_group?': type('string.uuid[]').describe(
    'Property mappings used for group creation/updating.',
  ),
  'client_id?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'client_secret?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'tenant_id?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'exclude_users_service_account?': 'boolean',
  'group_filters?': type('string.uuid[]').describe(
    'Group filters used to define sync-scope for groups.',
  ),
  'user_delete_action?': OutgoingSyncDeleteActionSchema,
  'group_delete_action?': OutgoingSyncDeleteActionSchema,
  'sync_page_size?': type('number.integer >= 1 & number.integer <= 2147483647').describe(
    'Controls the number of objects synced in a single task',
  ),
  'discovery_enabled?': type('boolean').describe(
    'When enabled, authentik will attempt to discover existing resources in the remote system.',
  ),
  'sync_page_timeout?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Timeout for synchronization of a single page'),
  'dry_run?': type('boolean').describe(
    'When enabled, provider will not modify or create objects in the remote system.',
  ),
})
  .describe('MicrosoftEntraProvider Serializer')
  .configure({ ref: 'PatchedMicrosoftEntraProviderRequest' })

export type PatchedMicrosoftEntraProviderRequest =
  typeof PatchedMicrosoftEntraProviderRequestSchema.infer

export const PatchedMicrosoftIntuneConnectorRequestSchema = type({
  'connector_uuid?': 'string.uuid',
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'enabled?': 'boolean',
  'client_id?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'client_secret?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'tenant_id?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'certificate_authorities?': type('string.uuid[]').describe(
    'Certificate authorities which issue device certificates via Intune (Cloud PKI, SCEP or PKCS profiles), used by the endpoint stage to validate certificates. This option has a higher priority than the `client_certificate` option on `Brand`.',
  ),
})
  .describe('MicrosoftIntuneConnector Serializer')
  .configure({ ref: 'PatchedMicrosoftIntuneConnectorRequest' })

export type PatchedMicrosoftIntuneConnectorRequest =
  typeof PatchedMicrosoftIntuneConnectorRequestSchema.infer

export const PatchedMutualTLSStageRequestSchema = type({
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'mode?': StageModeEnumSchema,
  'certificate_authorities?': type('string.uuid[]').describe(
    'Configure certificate authorities to validate the certificate against. This option has a higher priority than the `client_certificate` option on `Brand`.',
  ),
  'cert_attribute?': CertAttributeEnumSchema,
  'user_attribute?': UserAttributeEnumSchema,
})
  .describe('MutualTLSStage Serializer')
  .configure({ ref: 'PatchedMutualTLSStageRequest' })

export type PatchedMutualTLSStageRequest = typeof PatchedMutualTLSStageRequestSchema.infer

export const PatchedNotificationRequestSchema = type({
  'hyperlink?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
    ),
  ).or('null'),
  'hyperlink_label?': 'string | null',
  'event?': EventRequestSchema,
  'seen?': 'boolean',
})
  .describe('Notification Serializer')
  .configure({ ref: 'PatchedNotificationRequest' })

export type PatchedNotificationRequest = typeof PatchedNotificationRequestSchema.infer

export const PatchedNotificationRuleRequestSchema = type({
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'transports?': type('string.uuid[]').describe(
    'Select which transports should be used to notify the user. If none are selected, the notification will only be shown in the authentik UI.',
  ),
  'severity?': SeverityEnumSchema.describe(
    'Controls which severity level the created notifications will have.',
  ),
  'destination_group?': type('string.uuid | null').describe(
    "Define which group of users this notification should be sent and shown to. If left empty, Notification won't ben sent.",
  ),
  'destination_event_user?': type('boolean').describe(
    'When enabled, notification will be sent to user the user that triggered the event.When destination_group is configured, notification is sent to both.',
  ),
})
  .describe('NotificationRule Serializer')
  .configure({ ref: 'PatchedNotificationRuleRequest' })

export type PatchedNotificationRuleRequest = typeof PatchedNotificationRuleRequestSchema.infer

export const PatchedNotificationTransportRequestSchema = type({
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'mode?': TransportModeEnumSchema,
  'webhook_url?': 'string.url',
  'webhook_ca?': type('string.uuid | null').describe(
    'When set, the selected certificate is used to validate the certificate of the webhook server.',
  ),
  'webhook_mapping_body?': type('string.uuid | null').describe(
    'Customize the body of the request. Mapping should return data that is JSON-serializable.',
  ),
  'webhook_mapping_headers?': type('string.uuid | null').describe(
    'Configure additional headers to be sent. Mapping should return a dictionary of key-value pairs',
  ),
  'email_subject_prefix?': 'string',
  'email_template?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'send_once?': type('boolean').describe(
    'Only send notification once, for example when sending a webhook into a chat channel.',
  ),
})
  .describe('NotificationTransport Serializer')
  .configure({ ref: 'PatchedNotificationTransportRequest' })

export type PatchedNotificationTransportRequest =
  typeof PatchedNotificationTransportRequestSchema.infer

export const PatchedNotificationWebhookMappingRequestSchema = type({
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'expression?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
})
  .describe('NotificationWebhookMapping Serializer')
  .configure({ ref: 'PatchedNotificationWebhookMappingRequest' })

export type PatchedNotificationWebhookMappingRequest =
  typeof PatchedNotificationWebhookMappingRequestSchema.infer

export const PatchedOAuth2DynamicClientRegistrationRequestSchema = type({
  'provider?': 'number.integer',
  'default_application_group?': type('string').describe(
    'Group to assign to automatically created applications.',
  ),
  'override_authorization_flow?': type('string.uuid | null').describe(
    'Authorization flow applied to dynamically registered clients.',
  ),
  'override_invalidation_flow?': 'string.uuid | null',
  'override_property_mappings?': type('string.uuid[]').describe(
    'Scope mappings applied to dynamically registered clients.',
  ),
  'access_token_validity?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      'Maximum access token validity for registered clients (Format: hours=1;minutes=2;seconds=3).',
    ),
  'refresh_token_validity?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      'Maximum refresh token validity for registered clients (Format: hours=1;minutes=2;seconds=3).',
    ),
  'allowed_grant_types?': type(GrantTypeEnumSchema)
    .array()
    .describe('If empty, all grant types are allowed.'),
  'policy_engine_mode?': PolicyEngineModeSchema,
})
  .describe('Serializer for OAuth2DynamicClientRegistration')
  .configure({ ref: 'PatchedOAuth2DynamicClientRegistrationRequest' })

export type PatchedOAuth2DynamicClientRegistrationRequest =
  typeof PatchedOAuth2DynamicClientRegistrationRequestSchema.infer

export const PatchedOAuth2ProviderRequestSchema = type({
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'authentication_flow?': type('string.uuid | null').describe(
    'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
  ),
  'authorization_flow?': type('string.uuid').describe('Flow used when authorizing this provider.'),
  'invalidation_flow?': type('string.uuid').describe(
    'Flow used ending the session from a provider.',
  ),
  'property_mappings?': 'string.uuid[]',
  'client_type?': ClientTypeEnumSchema.describe(
    'Confidential clients are capable of maintaining the confidentiality of their credentials. Public clients are incapable',
  ),
  'grant_types?': type(GrantTypeEnumSchema).array(),
  'client_id?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
  'client_secret?': type('string').narrow(
    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
  ),
  'access_code_validity?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      'Access codes not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
    ),
  'access_token_validity?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      'Tokens not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
    ),
  'refresh_token_validity?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      'Tokens not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
    ),
  'refresh_token_threshold?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      'When refreshing a token, if the refresh token is valid for less than this duration, it will be renewed. When set to seconds=0, token will always be renewed. (Format: hours=1;minutes=2;seconds=3).',
    ),
  'include_claims_in_id_token?': type('boolean').describe(
    "Include User claims from scopes in the id_token, for applications that don't access the userinfo endpoint.",
  ),
  'signing_key?': type('string.uuid | null').describe('Key used to sign the tokens.'),
  'encryption_key?': type('string.uuid | null').describe(
    'Key used to encrypt the tokens. When set, tokens will be encrypted and returned as JWEs.',
  ),
  'redirect_uris?': type(RedirectURIRequestSchema).array(),
  'logout_uri?': 'string.url',
  'logout_method?': OAuth2ProviderLogoutMethodEnumSchema.describe(
    'Backchannel logs out with server to server calls. Frontchannel uses iframes in your browser',
  ),
  'sub_mode?': SubModeEnumSchema.describe(
    'Configure what data should be used as unique User Identifier. For most cases, the default should be fine.',
  ),
  'issuer_mode?': IssuerModeEnumSchema.describe(
    'Configure how the issuer field of the ID Token should be filled.',
  ),
  'jwt_federation_sources?': 'string.uuid[]',
  'jwt_federation_providers?': 'number.integer[]',
})
  .describe('OAuth2Provider Serializer')
  .configure({ ref: 'PatchedOAuth2ProviderRequest' })

export type PatchedOAuth2ProviderRequest = typeof PatchedOAuth2ProviderRequestSchema.infer

export const PatchedOAuthSourcePropertyMappingRequestSchema = type({
  'managed?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  )
    .or('null')
    .describe(
      'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
    ),
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'expression?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
})
  .describe('OAuthSourcePropertyMapping Serializer')
  .configure({ ref: 'PatchedOAuthSourcePropertyMappingRequest' })

export type PatchedOAuthSourcePropertyMappingRequest =
  typeof PatchedOAuthSourcePropertyMappingRequestSchema.infer

export const PatchedOAuthSourceRequestSchema = type({
  'name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe("Source's display Name."),
  'slug?': type('string')
    .and(/^[-a-zA-Z0-9_]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Internal source name, used in URLs.'),
  'enabled?': 'boolean',
  'promoted?': type('boolean').describe(
    'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
  ),
  'authentication_flow?': type('string.uuid | null').describe(
    'Flow to use when authenticating existing users.',
  ),
  'enrollment_flow?': type('string.uuid | null').describe('Flow to use when enrolling new users.'),
  'user_property_mappings?': 'string.uuid[]',
  'group_property_mappings?': 'string.uuid[]',
  'policy_engine_mode?': PolicyEngineModeSchema,
  'user_matching_mode?': UserMatchingModeEnumSchema.describe(
    'How the source determines if an existing user should be authenticated or a new user enrolled.',
  ),
  'user_path_template?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'icon?': 'string',
  'group_matching_mode?': GroupMatchingModeEnumSchema.describe(
    'How the source determines if an existing group should be used or a new group created.',
  ),
  'provider_type?': ProviderTypeEnumSchema,
  'request_token_url?': type('string | null').describe(
    'URL used to request the initial token. This URL is only required for OAuth 1.',
  ),
  'authorization_url?': type('string | null').describe(
    'URL the user is redirect to to conest the flow.',
  ),
  'access_token_url?': type('string | null').describe('URL used by authentik to retrieve tokens.'),
  'profile_url?': type('string | null').describe('URL used by authentik to get user information.'),
  'pkce?': PKCEMethodEnumSchema,
  'consumer_key?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'consumer_secret?': 'string',
  'additional_scopes?': 'string',
  'oidc_well_known_url?': 'string',
  'oidc_jwks_url?': 'string',
  'oidc_jwks?': type({ '[string]': 'unknown' }),
  'authorization_code_auth_method?': AuthorizationCodeAuthMethodEnumSchema.describe(
    'How to perform authentication during an authorization_code token request flow',
  ),
})
  .describe('OAuth Source Serializer')
  .configure({ ref: 'PatchedOAuthSourceRequest' })

export type PatchedOAuthSourceRequest = typeof PatchedOAuthSourceRequestSchema.infer

export const PatchedObjectAttributeRequestSchema = type({
  'object_type?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'enabled?': 'boolean',
  'key?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'label?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'regex?': 'string',
  'type?': ObjectAttributeTypeEnumSchema,
  'group?': 'string',
  'managed?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  )
    .or('null')
    .describe(
      'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
    ),
  'is_unique?': 'boolean',
  'is_required?': 'boolean',
}).configure({ ref: 'PatchedObjectAttributeRequest' })

export type PatchedObjectAttributeRequest = typeof PatchedObjectAttributeRequestSchema.infer

export const PatchedOutpostRequestSchema = type({
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'type?': OutpostTypeEnumSchema,
  'providers?': 'number.integer[]',
  'service_connection?': type('string.uuid | null').describe(
    'Select Service-Connection authentik should use to manage this outpost. Leave empty if authentik should not handle the deployment.',
  ),
  'config?': type({ '[string]': 'unknown' }),
  'managed?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  )
    .or('null')
    .describe(
      'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
    ),
})
  .describe('Outpost Serializer')
  .configure({ ref: 'PatchedOutpostRequest' })

export type PatchedOutpostRequest = typeof PatchedOutpostRequestSchema.infer

export const PatchedPasswordExpiryPolicyRequestSchema = type({
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'execution_logging?': type('boolean').describe(
    'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
  ),
  'days?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'deny_only?': 'boolean',
})
  .describe('Password Expiry Policy Serializer')
  .configure({ ref: 'PatchedPasswordExpiryPolicyRequest' })

export type PatchedPasswordExpiryPolicyRequest =
  typeof PatchedPasswordExpiryPolicyRequestSchema.infer

export const PatchedPasswordPolicyRequestSchema = type({
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'execution_logging?': type('boolean').describe(
    'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
  ),
  'password_field?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Field key to check, field keys defined in Prompt stages are available.'),
  'amount_digits?': 'number.integer >= 0 & number.integer <= 2147483647',
  'amount_uppercase?': 'number.integer >= 0 & number.integer <= 2147483647',
  'amount_lowercase?': 'number.integer >= 0 & number.integer <= 2147483647',
  'amount_symbols?': 'number.integer >= 0 & number.integer <= 2147483647',
  'length_min?': 'number.integer >= 0 & number.integer <= 2147483647',
  'symbol_charset?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'error_message?': 'string',
  'check_static_rules?': 'boolean',
  'check_have_i_been_pwned?': 'boolean',
  'check_zxcvbn?': 'boolean',
  'hibp_allowed_count?': type('number.integer >= 0 & number.integer <= 2147483647').describe(
    'How many times the password hash is allowed to be on haveibeenpwned',
  ),
  'zxcvbn_score_threshold?': type('number.integer >= 0 & number.integer <= 2147483647').describe(
    'If the zxcvbn score is equal or less than this value, the policy will fail.',
  ),
})
  .describe('Password Policy Serializer')
  .configure({ ref: 'PatchedPasswordPolicyRequest' })

export type PatchedPasswordPolicyRequest = typeof PatchedPasswordPolicyRequestSchema.infer

export const PatchedPasswordStageRequestSchema = type({
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'backends?': type(BackendsEnumSchema)
    .array()
    .describe('Selection of backends to test the password against.'),
  'configure_flow?': type('string.uuid | null').describe(
    'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
  ),
  'failed_attempts_before_cancel?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    "How many attempts a user has before the flow is canceled. This only cancels the flow, it does not lock the user's password.",
  ),
  'failed_attempts_before_lockout?': type(
    'number.integer >= 0 & number.integer <= 2147483647',
  ).describe(
    "How many consecutive failed attempts lock the user's password until an administrator unlocks it. Set to 0 to never lock.",
  ),
  'last_attempt_warning_message?': type('string').describe(
    'Warning shown when the user has one password attempt remaining. Leave blank to show no warning.',
  ),
  'lockout_message?': type('string').describe(
    "Message shown when the user's password has been locked. Leave blank to show a generic authentication error.",
  ),
  'allow_show_password?': type('boolean').describe(
    "When enabled, provides a 'show password' button with the password input field.",
  ),
})
  .describe('PasswordStage Serializer')
  .configure({ ref: 'PatchedPasswordStageRequest' })

export type PatchedPasswordStageRequest = typeof PatchedPasswordStageRequestSchema.infer

export const PatchedPermissionAssignRequestSchema = type({
  'permissions?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  ).array(),
  'model?': ModelEnumSchema,
  'object_pk?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
})
  .describe('Request to assign a new permission')
  .configure({ ref: 'PatchedPermissionAssignRequest' })

export type PatchedPermissionAssignRequest = typeof PatchedPermissionAssignRequestSchema.infer

export const PatchedPermissionCheckRequestSchema = type({
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'expression?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'endpoints?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  ).array(),
}).configure({ ref: 'PatchedPermissionCheckRequest' })

export type PatchedPermissionCheckRequest = typeof PatchedPermissionCheckRequestSchema.infer

export const PatchedPlexSourcePropertyMappingRequestSchema = type({
  'managed?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  )
    .or('null')
    .describe(
      'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
    ),
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'expression?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
})
  .describe('PlexSourcePropertyMapping Serializer')
  .configure({ ref: 'PatchedPlexSourcePropertyMappingRequest' })

export type PatchedPlexSourcePropertyMappingRequest =
  typeof PatchedPlexSourcePropertyMappingRequestSchema.infer

export const PatchedPlexSourceRequestSchema = type({
  'name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe("Source's display Name."),
  'slug?': type('string')
    .and(/^[-a-zA-Z0-9_]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Internal source name, used in URLs.'),
  'enabled?': 'boolean',
  'promoted?': type('boolean').describe(
    'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
  ),
  'authentication_flow?': type('string.uuid | null').describe(
    'Flow to use when authenticating existing users.',
  ),
  'enrollment_flow?': type('string.uuid | null').describe('Flow to use when enrolling new users.'),
  'user_property_mappings?': 'string.uuid[]',
  'group_property_mappings?': 'string.uuid[]',
  'policy_engine_mode?': PolicyEngineModeSchema,
  'user_matching_mode?': UserMatchingModeEnumSchema.describe(
    'How the source determines if an existing user should be authenticated or a new user enrolled.',
  ),
  'user_path_template?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'icon?': 'string',
  'group_matching_mode?': GroupMatchingModeEnumSchema.describe(
    'How the source determines if an existing group should be used or a new group created.',
  ),
  'client_id?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Client identifier used to talk to Plex.'),
  'allowed_servers?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  )
    .array()
    .describe(
      'Which servers a user has to be a member of to be granted access. Empty list allows every server.',
    ),
  'allow_friends?': type('boolean').describe(
    "Allow friends to authenticate, even if you don't share a server.",
  ),
  'plex_token?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Plex token used to check friends'),
})
  .describe('Plex Source Serializer')
  .configure({ ref: 'PatchedPlexSourceRequest' })

export type PatchedPlexSourceRequest = typeof PatchedPlexSourceRequestSchema.infer

export const PatchedPolicyBindingRequestSchema = type({
  'policy?': 'string.uuid | null',
  'group?': 'string.uuid | null',
  'user?': 'number.integer | null',
  'target?': 'string.uuid',
  'negate?': type('boolean').describe(
    'Negates the outcome of the policy. Messages are unaffected.',
  ),
  'enabled?': 'boolean',
  'dry_run?': type('boolean').describe('Execute the policy but ignore its result.'),
  'order?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'timeout?': type('number.integer >= 0 & number.integer <= 2147483647').describe(
    'Timeout after which Policy execution is terminated.',
  ),
  'failure_result?': type('boolean').describe('Result if the Policy execution fails.'),
})
  .describe('PolicyBinding Serializer')
  .configure({ ref: 'PatchedPolicyBindingRequest' })

export type PatchedPolicyBindingRequest = typeof PatchedPolicyBindingRequestSchema.infer

export const PatchedPromptRequestSchema = type({
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'field_key?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Name of the form field, also used to store the value'),
  'label?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'type?': PromptTypeEnumSchema,
  'required?': 'boolean',
  'placeholder?': type('string').describe(
    'Optionally provide a short hint that describes the expected input value. When creating a fixed choice field, enable interpreting as expression and return a list to return multiple choices.',
  ),
  'initial_value?': type('string').describe(
    'Optionally pre-fill the input with an initial value. When creating a fixed choice field, enable interpreting as expression and return a list to return multiple default choices.',
  ),
  'order?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'sub_text?': 'string',
  'placeholder_expression?': 'boolean',
  'initial_value_expression?': 'boolean',
})
  .describe('Prompt Serializer')
  .configure({ ref: 'PatchedPromptRequest' })

export type PatchedPromptRequest = typeof PatchedPromptRequestSchema.infer

export const PatchedPromptStageRequestSchema = type({
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'fields?': 'string.uuid[]',
  'validation_policies?': 'string.uuid[]',
})
  .describe('PromptStage Serializer')
  .configure({ ref: 'PatchedPromptStageRequest' })

export type PatchedPromptStageRequest = typeof PatchedPromptStageRequestSchema.infer

export const PatchedProxyProviderRequestSchema = type({
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'authentication_flow?': type('string.uuid | null').describe(
    'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
  ),
  'authorization_flow?': type('string.uuid').describe('Flow used when authorizing this provider.'),
  'invalidation_flow?': type('string.uuid').describe(
    'Flow used ending the session from a provider.',
  ),
  'property_mappings?': 'string.uuid[]',
  'internal_host?': 'string.url',
  'external_host?': type('string.url').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'internal_host_ssl_validation?': type('boolean').describe(
    'Validate SSL Certificates of upstream servers',
  ),
  'certificate?': 'string.uuid | null',
  'skip_path_regex?': type('string').describe(
    'Regular expressions for which authentication is not required. Each new line is interpreted as a new Regular Expression.',
  ),
  'basic_auth_enabled?': type('boolean').describe(
    'Set a custom HTTP-Basic Authentication header based on values from authentik.',
  ),
  'basic_auth_password_attribute?': type('string').describe(
    'User/Group Attribute used for the password part of the HTTP-Basic Header.',
  ),
  'basic_auth_user_attribute?': type('string').describe(
    "User/Group Attribute used for the user part of the HTTP-Basic Header. If not set, the user's Email address is used.",
  ),
  'mode?': ProxyModeSchema.describe(
    'Enable support for forwardAuth in traefik and nginx auth_request. Exclusive with internal_host.',
  ),
  'intercept_header_auth?': type('boolean').describe(
    'When enabled, this provider will intercept the authorization header and authenticate requests based on its value.',
  ),
  'cookie_domain?': 'string',
  'jwt_federation_sources?': 'string.uuid[]',
  'jwt_federation_providers?': 'number.integer[]',
  'access_token_validity?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      'Tokens not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
    ),
  'refresh_token_validity?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      'Tokens not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
    ),
})
  .describe('ProxyProvider Serializer')
  .configure({ ref: 'PatchedProxyProviderRequest' })

export type PatchedProxyProviderRequest = typeof PatchedProxyProviderRequestSchema.infer

export const PatchedRACPropertyMappingRequestSchema = type({
  'managed?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  )
    .or('null')
    .describe(
      'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
    ),
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'expression?': 'string',
  'static_settings?': type({ '[string]': 'unknown' }),
})
  .describe('RACPropertyMapping Serializer')
  .configure({ ref: 'PatchedRACPropertyMappingRequest' })

export type PatchedRACPropertyMappingRequest = typeof PatchedRACPropertyMappingRequestSchema.infer

export const PatchedRACProviderRequestSchema = type({
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'authentication_flow?': type('string.uuid | null').describe(
    'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
  ),
  'authorization_flow?': type('string.uuid').describe('Flow used when authorizing this provider.'),
  'property_mappings?': 'string.uuid[]',
  'settings?': type({ '[string]': 'unknown' }),
  'access_group?': type('string.uuid | null').describe(
    'Only devices in this access group can be accessed through this provider. When left empty, every device the user has access to can be accessed.',
  ),
  'maximum_connections?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'Maximum concurrent connections to a single device. Can be set to -1 to disable the limit.',
  ),
  'auth_mode?': RACProviderAuthModeEnumSchema,
  'connection_expiry?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      'Determines how long a session lasts. Default of 0 means that the sessions lasts until the browser is closed. (Format: hours=-1;minutes=-2;seconds=-3)',
    ),
  'delete_token_on_disconnect?': type('boolean').describe(
    'When set to true, connection tokens will be deleted upon disconnect.',
  ),
})
  .describe('RACProvider Serializer')
  .configure({ ref: 'PatchedRACProviderRequest' })

export type PatchedRACProviderRequest = typeof PatchedRACProviderRequestSchema.infer

export const PatchedRadiusProviderPropertyMappingRequestSchema = type({
  'managed?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  )
    .or('null')
    .describe(
      'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
    ),
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'expression?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
})
  .describe('RadiusProviderPropertyMapping Serializer')
  .configure({ ref: 'PatchedRadiusProviderPropertyMappingRequest' })

export type PatchedRadiusProviderPropertyMappingRequest =
  typeof PatchedRadiusProviderPropertyMappingRequestSchema.infer

export const PatchedRadiusProviderRequestSchema = type({
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'authentication_flow?': type('string.uuid | null').describe(
    'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
  ),
  'authorization_flow?': type('string.uuid').describe('Flow used when authorizing this provider.'),
  'invalidation_flow?': type('string.uuid').describe(
    'Flow used ending the session from a provider.',
  ),
  'property_mappings?': 'string.uuid[]',
  'client_networks?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      'List of CIDRs (comma-separated) that clients can connect from. A more specific CIDR will match before a looser one. Clients connecting from a non-specified CIDR will be dropped.',
    ),
  'shared_secret?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Shared secret between clients and server to hash packets.'),
  'mfa_support?': type('boolean').describe(
    'When enabled, code-based multi-factor authentication can be used by appending a semicolon and the TOTP code to the password. This should only be enabled if all users that will bind to this provider have a TOTP device configured, as otherwise a password may incorrectly be rejected if it contains a semicolon.',
  ),
  'certificate?': 'string.uuid | null',
})
  .describe('RadiusProvider Serializer')
  .configure({ ref: 'PatchedRadiusProviderRequest' })

export type PatchedRadiusProviderRequest = typeof PatchedRadiusProviderRequestSchema.infer

export const PatchedRedirectStageRequestSchema = type({
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'keep_context?': 'boolean',
  'mode?': RedirectStageModeEnumSchema,
  'target_static?': 'string',
  'target_flow?': 'string.uuid | null',
})
  .describe('RedirectStage Serializer')
  .configure({ ref: 'PatchedRedirectStageRequest' })

export type PatchedRedirectStageRequest = typeof PatchedRedirectStageRequestSchema.infer

export const PatchedReputationPolicyRequestSchema = type({
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'execution_logging?': type('boolean').describe(
    'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
  ),
  'check_ip?': 'boolean',
  'check_username?': 'boolean',
  'threshold?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
})
  .describe('Reputation Policy Serializer')
  .configure({ ref: 'PatchedReputationPolicyRequest' })

export type PatchedReputationPolicyRequest = typeof PatchedReputationPolicyRequestSchema.infer

export const PatchedRequestRuleBindingRequestSchema = type({
  'uuid?': 'string.uuid',
  'policy_engine_mode?': PolicyEngineModeSchema,
  'rule?': 'string.uuid',
  'target?': 'string.uuid',
  'expiry_pending?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      'How long a request against this binding stays pending before it automatically lapses if not approved or denied.',
    ),
  'expiry_granted_max?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The maximum duration a grant approved against this binding can last.'),
})
  .describe(
    'Mixin to validate that a valid enterprise license\nexists before allowing to save the object',
  )
  .configure({ ref: 'PatchedRequestRuleBindingRequest' })

export type PatchedRequestRuleBindingRequest = typeof PatchedRequestRuleBindingRequestSchema.infer

export const PatchedRequestRuleChildBindingRequestSchema = type({
  'uuid?': 'string.uuid',
  'binding?': 'string.uuid',
  'target?': 'string.uuid',
}).configure({ ref: 'PatchedRequestRuleChildBindingRequest' })

export type PatchedRequestRuleChildBindingRequest =
  typeof PatchedRequestRuleChildBindingRequestSchema.infer

export const PatchedRequestRuleRequestSchema = type({
  'uuid?': 'string.uuid',
  'policy_engine_mode?': PolicyEngineModeSchema,
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'notification_transports?': 'string.uuid[]',
  'notification_mode?': NotificationModeEnumSchema,
  'min_reviewers?': 'number.integer >= 0 & number.integer <= 32767',
  'min_reviewers_is_per_group?': 'boolean',
  'request_flow?': 'string.uuid | null',
})
  .describe(
    'Mixin to validate that a valid enterprise license\nexists before allowing to save the object',
  )
  .configure({ ref: 'PatchedRequestRuleRequest' })

export type PatchedRequestRuleRequest = typeof PatchedRequestRuleRequestSchema.infer

export const PatchedRoleRequestSchema = type({
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
})
  .describe('Role serializer')
  .configure({ ref: 'PatchedRoleRequest' })

export type PatchedRoleRequest = typeof PatchedRoleRequestSchema.infer

export const PatchedSAMLPropertyMappingRequestSchema = type({
  'managed?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  )
    .or('null')
    .describe(
      'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
    ),
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'expression?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'saml_name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'friendly_name?': 'string | null',
})
  .describe('SAMLPropertyMapping Serializer')
  .configure({ ref: 'PatchedSAMLPropertyMappingRequest' })

export type PatchedSAMLPropertyMappingRequest = typeof PatchedSAMLPropertyMappingRequestSchema.infer

export const PatchedSAMLProviderRequestSchema = type({
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'authentication_flow?': type('string.uuid | null').describe(
    'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
  ),
  'authorization_flow?': type('string.uuid').describe('Flow used when authorizing this provider.'),
  'invalidation_flow?': type('string.uuid').describe(
    'Flow used ending the session from a provider.',
  ),
  'property_mappings?': 'string.uuid[]',
  'acs_url?': type('string.url').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'sls_url?': type('string.url').describe(
    'Single Logout Service URL where the logout response should be sent.',
  ),
  'audience?': type('string').describe(
    'Value of the audience restriction field of the assertion. When left empty, no audience restriction will be added.',
  ),
  'issuer_override?': type('string').describe(
    'Also known as EntityID. Providing a value overrides the default issuer generated by authentik.',
  ),
  'assertion_valid_not_before?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      'Assertion valid not before current time + this value (Format: hours=-1;minutes=-2;seconds=-3).',
    ),
  'assertion_valid_not_on_or_after?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      'Assertion not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
    ),
  'session_valid_not_on_or_after?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      'Session not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
    ),
  'name_id_mapping?': type('string.uuid | null').describe(
    'Configure how the NameID value will be created. When left empty, the NameIDPolicy of the incoming request will be considered',
  ),
  'authn_context_class_ref_mapping?': type('string.uuid | null').describe(
    'Configure how the AuthnContextClassRef value will be created. When left empty, the AuthnContextClassRef will be set based on which authentication methods the user used to authenticate.',
  ),
  'digest_algorithm?': DigestAlgorithmEnumSchema,
  'signature_algorithm?': SignatureAlgorithmEnumSchema,
  'signing_kp?': type('string.uuid | null').describe(
    'Keypair used to sign outgoing Responses going to the Service Provider.',
  ),
  'verification_kp?': type('string.uuid | null').describe(
    "When selected, incoming assertion's Signatures will be validated against this certificate. To allow unsigned Requests, leave on default.",
  ),
  'encryption_kp?': type('string.uuid | null').describe(
    'When selected, incoming assertions are encrypted by the IdP using the public key of the encryption keypair. The assertion is decrypted by the SP using the the private key.',
  ),
  'encryption_algorithm?': EncryptionAlgorithmEnumSchema.describe(
    'Block cipher used to encrypt the assertion.',
  ),
  'sign_assertion?': 'boolean',
  'sign_response?': 'boolean',
  'sign_logout_request?': 'boolean',
  'sign_logout_response?': 'boolean',
  'ignore_force_authn?': type('boolean').describe(
    'When enabled, the ForceAuthn attribute set by the Service Provider on an AuthnRequest is ignored and an existing session is used. When disabled, ForceAuthn requires the user to re-authenticate.',
  ),
  'sp_binding?': SAMLBindingsEnumSchema.describe(
    'This determines how authentik sends the response back to the Service Provider.',
  ),
  'sls_binding?': SAMLBindingsEnumSchema.describe(
    'This determines how authentik sends the logout response back to the Service Provider.',
  ),
  'logout_method?': SAMLLogoutMethodsSchema.describe(
    'Method to use for logout. Front-channel iframe loads all logout URLs simultaneously in hidden iframes. Front-channel native uses your active browser tab to send post requests and redirect to providers. Back-channel sends logout requests directly from the server without user interaction (requires POST SLS binding).',
  ),
  'default_relay_state?': type('string').describe(
    'Default relay_state value for IDP-initiated logins',
  ),
  'default_name_id_policy?': SAMLNameIDPolicyEnumSchema,
  'jwt_federation_providers?': type('number.integer[]').describe(
    'OAuth2 providers which can exchange their JWTs for a SAML Response of this provider via token exchange.',
  ),
})
  .describe('SAMLProvider Serializer')
  .configure({ ref: 'PatchedSAMLProviderRequest' })

export type PatchedSAMLProviderRequest = typeof PatchedSAMLProviderRequestSchema.infer

export const PatchedSAMLSourcePropertyMappingRequestSchema = type({
  'managed?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  )
    .or('null')
    .describe(
      'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
    ),
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'expression?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
})
  .describe('SAMLSourcePropertyMapping Serializer')
  .configure({ ref: 'PatchedSAMLSourcePropertyMappingRequest' })

export type PatchedSAMLSourcePropertyMappingRequest =
  typeof PatchedSAMLSourcePropertyMappingRequestSchema.infer

export const PatchedSAMLSourceRequestSchema = type({
  'name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe("Source's display Name."),
  'slug?': type('string')
    .and(/^[-a-zA-Z0-9_]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Internal source name, used in URLs.'),
  'enabled?': 'boolean',
  'promoted?': type('boolean').describe(
    'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
  ),
  'authentication_flow?': type('string.uuid | null').describe(
    'Flow to use when authenticating existing users.',
  ),
  'enrollment_flow?': type('string.uuid | null').describe('Flow to use when enrolling new users.'),
  'user_property_mappings?': 'string.uuid[]',
  'group_property_mappings?': 'string.uuid[]',
  'policy_engine_mode?': PolicyEngineModeSchema,
  'user_matching_mode?': UserMatchingModeEnumSchema.describe(
    'How the source determines if an existing user should be authenticated or a new user enrolled.',
  ),
  'user_path_template?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'icon?': 'string',
  'group_matching_mode?': GroupMatchingModeEnumSchema.describe(
    'How the source determines if an existing group should be used or a new group created.',
  ),
  'pre_authentication_flow?': type('string.uuid').describe('Flow used before authentication.'),
  'issuer_override?': type('string').describe(
    'Also known as Entity ID. Defaults to the Metadata URL.',
  ),
  'sso_url?': type('string.url')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('URL that the initial Login request is sent to.'),
  'slo_url?': type('string.url | null').describe(
    'Optional URL if your IDP supports Single-Logout.',
  ),
  'allow_idp_initiated?': type('boolean').describe(
    'Allows authentication flows initiated by the IdP. This can be a security risk, as no validation of the request ID is done.',
  ),
  'force_authn?': type('boolean').describe(
    'When enabled, the IdP will re-authenticate the user even if a session exists.',
  ),
  'name_id_policy?': SAMLNameIDPolicyEnumSchema.describe(
    'Format of the NameID Policy sent to the IdP. Select Unspecified to let the IdP choose the format of the NameID it returns.',
  ),
  'binding_type?': BindingTypeEnumSchema,
  'verification_kp?': type('string.uuid | null').describe(
    "When selected, incoming assertion's Signatures will be validated against this certificate. To allow unsigned Requests, leave on default.",
  ),
  'signing_kp?': type('string.uuid | null').describe(
    'Keypair used to sign outgoing Responses going to the Identity Provider.',
  ),
  'digest_algorithm?': DigestAlgorithmEnumSchema,
  'signature_algorithm?': SignatureAlgorithmEnumSchema,
  'temporary_user_delete_after?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      "Time offset when temporary users should be deleted. This only applies if your IDP uses the NameID Format 'transient', and the user doesn't log out manually. (Format: hours=1;minutes=2;seconds=3).",
    ),
  'encryption_kp?': type('string.uuid | null').describe(
    'When selected, incoming assertions are encrypted by the IdP using the public key of the encryption keypair. The assertion is decrypted by the SP using the the private key.',
  ),
  'signed_assertion?': 'boolean',
  'signed_response?': 'boolean',
})
  .describe('SAMLSource Serializer')
  .configure({ ref: 'PatchedSAMLSourceRequest' })

export type PatchedSAMLSourceRequest = typeof PatchedSAMLSourceRequestSchema.infer

export const PatchedSCIMMappingRequestSchema = type({
  'managed?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  )
    .or('null')
    .describe(
      'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
    ),
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'expression?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
})
  .describe('SCIMMapping Serializer')
  .configure({ ref: 'PatchedSCIMMappingRequest' })

export type PatchedSCIMMappingRequest = typeof PatchedSCIMMappingRequestSchema.infer

export const PatchedSCIMProviderRequestSchema = type({
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'property_mappings?': 'string.uuid[]',
  'property_mappings_group?': type('string.uuid[]').describe(
    'Property mappings used for group creation/updating.',
  ),
  'url?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Base URL to SCIM requests, usually ends in /v2'),
  'verify_certificates?': 'boolean',
  'token?': type('string').describe('Authentication token'),
  'auth_mode?': SCIMAuthenticationModeEnumSchema,
  'auth_basic_user?': type('string').describe('Username used for Basic authentication'),
  'auth_basic_password?': type('string').describe('Password used for Basic authentication'),
  'auth_oauth?': type('string.uuid | null').describe('OAuth Source used for authentication'),
  'auth_oauth_params?': type({ '[string]': 'unknown' }).describe(
    'Additional OAuth parameters, such as grant_type',
  ),
  'compatibility_mode?': CompatibilityModeEnumSchema.describe(
    'Alter authentik behavior for vendor-specific SCIM implementations.',
  ),
  'service_provider_config_cache_timeout?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Cache duration for ServiceProviderConfig responses. Set minutes=0 to disable.'),
  'exclude_users_service_account?': 'boolean',
  'sync_page_size?': type('number.integer >= 1 & number.integer <= 2147483647').describe(
    'Controls the number of objects synced in a single task',
  ),
  'sync_page_timeout?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Timeout for synchronization of a single page'),
  'discovery_enabled?': type('boolean').describe(
    'When enabled, authentik will attempt to discover existing resources in the remote system.',
  ),
  'group_filters?': type('string.uuid[]').describe(
    'Group filters used to define sync-scope for groups.',
  ),
  'dry_run?': type('boolean').describe(
    'When enabled, provider will not modify or create objects in the remote system.',
  ),
})
  .describe('SCIMProvider Serializer')
  .configure({ ref: 'PatchedSCIMProviderRequest' })

export type PatchedSCIMProviderRequest = typeof PatchedSCIMProviderRequestSchema.infer

export const PatchedSCIMSourceGroupRequestSchema = type({
  'id?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'external_id?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'group?': 'string.uuid',
  'source?': 'string.uuid',
  'attributes?': type({ '[string]': 'unknown' }),
})
  .describe('SCIMSourceGroup Serializer')
  .configure({ ref: 'PatchedSCIMSourceGroupRequest' })

export type PatchedSCIMSourceGroupRequest = typeof PatchedSCIMSourceGroupRequestSchema.infer

export const PatchedSCIMSourcePropertyMappingRequestSchema = type({
  'managed?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  )
    .or('null')
    .describe(
      'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
    ),
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'expression?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
})
  .describe('SCIMSourcePropertyMapping Serializer')
  .configure({ ref: 'PatchedSCIMSourcePropertyMappingRequest' })

export type PatchedSCIMSourcePropertyMappingRequest =
  typeof PatchedSCIMSourcePropertyMappingRequestSchema.infer

export const PatchedSCIMSourceRequestSchema = type({
  'name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe("Source's display Name."),
  'slug?': type('string')
    .and(/^[-a-zA-Z0-9_]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Internal source name, used in URLs.'),
  'enabled?': 'boolean',
  'user_property_mappings?': 'string.uuid[]',
  'group_property_mappings?': 'string.uuid[]',
  'user_path_template?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
})
  .describe('SCIMSource Serializer')
  .configure({ ref: 'PatchedSCIMSourceRequest' })

export type PatchedSCIMSourceRequest = typeof PatchedSCIMSourceRequestSchema.infer

export const PatchedSCIMSourceUserRequestSchema = type({
  'id?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'external_id?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'user?': 'number.integer',
  'source?': 'string.uuid',
  'attributes?': type({ '[string]': 'unknown' }),
})
  .describe('SCIMSourceUser Serializer')
  .configure({ ref: 'PatchedSCIMSourceUserRequest' })

export type PatchedSCIMSourceUserRequest = typeof PatchedSCIMSourceUserRequestSchema.infer

export const PatchedSMSDeviceRequestSchema = type({
  'name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('The human-readable name of this device.'),
})
  .describe('Serializer for sms authenticator devices')
  .configure({ ref: 'PatchedSMSDeviceRequest' })

export type PatchedSMSDeviceRequest = typeof PatchedSMSDeviceRequestSchema.infer

export const PatchedSSFProviderRequestSchema = type({
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'signing_key?': type('string.uuid').describe('Key used to sign the SSF Events.'),
  'oidc_auth_providers?': 'number.integer[]',
  'event_retention?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'push_verify_certificates?': 'boolean',
})
  .describe('SSFProvider Serializer')
  .configure({ ref: 'PatchedSSFProviderRequest' })

export type PatchedSSFProviderRequest = typeof PatchedSSFProviderRequestSchema.infer

export const PatchedScheduleRequestSchema = type({
  'rel_obj_id?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  ).or('null'),
  'crontab?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('When to schedule tasks'),
  'paused?': type('boolean').describe('Pause this schedule'),
}).configure({ ref: 'PatchedScheduleRequest' })

export type PatchedScheduleRequest = typeof PatchedScheduleRequestSchema.infer

export const PatchedScopeMappingRequestSchema = type({
  'managed?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  )
    .or('null')
    .describe(
      'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
    ),
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'expression?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'scope_name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Scope name requested by the client'),
  'description?': type('string').describe(
    "Description shown to the user when consenting. If left empty, the user won't be informed.",
  ),
})
  .describe('ScopeMapping Serializer')
  .configure({ ref: 'PatchedScopeMappingRequest' })

export type PatchedScopeMappingRequest = typeof PatchedScopeMappingRequestSchema.infer

export const PatchedSettingsRequestSchema = type({
  'avatars?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Configure how authentik should show avatars for users.'),
  'base_url?': type('string.url')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      'Configure the base URL under which this authentik instance is reachable, e.g. https://authentik.company',
    ),
  'default_user_change_name?': type('boolean').describe(
    'Enable the ability for users to change their name.',
  ),
  'default_user_change_email?': type('boolean').describe(
    'Enable the ability for users to change their email address.',
  ),
  'default_user_change_username?': type('boolean').describe(
    'Enable the ability for users to change their username.',
  ),
  'event_retention?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      'Events will be deleted after this duration.(Format: weeks=3;days=2;hours=3,seconds=2).',
    ),
  'reputation_lower_limit?': type('number.integer >= -2147483648 & number.integer <= 0').describe(
    'Reputation cannot decrease lower than this value. Zero or negative.',
  ),
  'reputation_upper_limit?': type('number.integer >= 0 & number.integer <= 2147483647').describe(
    'Reputation cannot increase higher than this value. Zero or positive.',
  ),
  'footer_links?': 'unknown',
  'gdpr_compliance?': type('boolean').describe(
    "When enabled, all the events caused by a user will be deleted upon the user's deletion.",
  ),
  'impersonation?': type('boolean').describe('Globally enable/disable impersonation.'),
  'impersonation_require_reason?': type('boolean').describe(
    'Require administrators to provide a reason for impersonating a user.',
  ),
  'default_token_duration?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Default token duration'),
  'default_token_length?': type('number.integer >= 1 & number.integer <= 2147483647').describe(
    'Default token length',
  ),
  'pagination_default_page_size?': type(
    'number.integer >= 0 & number.integer <= 2147483647',
  ).describe('Default page size for API responses, if no size was requested.'),
  'pagination_max_page_size?': type('number.integer >= 0 & number.integer <= 2147483647').describe(
    'Maximum page size',
  ),
  'flags?': type({
    core_default_app_access: type('boolean').describe(
      'Applications with no policies bound can be accessed by any user.',
    ),
    enterprise_audit_include_expanded_diff: type('boolean').describe(
      'Include additional information in audit logs, may incur a performance penalty.',
    ),
    flows_continuous_login: type('boolean').describe(
      'Upon successful authentication, re-start authentication in other open tabs.',
    ),
    rbac_custom_permissions: type('boolean').describe(
      'Let permission checks decide API access. While enabled, every API request costs an additional database query.',
    ),
  }),
})
  .describe('Settings Serializer')
  .configure({ ref: 'PatchedSettingsRequest' })

export type PatchedSettingsRequest = typeof PatchedSettingsRequestSchema.infer

export const PatchedSourceStageRequestSchema = type({
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'source?': 'string.uuid',
  'resume_timeout?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      'Amount of time a user can take to return from the source to continue the flow (Format: hours=-1;minutes=-2;seconds=-3)',
    ),
  'resume_on_match_failures?': type(ResumeOnMatchFailuresEnumSchema)
    .array()
    .describe('Source matching failure reasons for which the flow should resume.'),
})
  .describe('SourceStage Serializer')
  .configure({ ref: 'PatchedSourceStageRequest' })

export type PatchedSourceStageRequest = typeof PatchedSourceStageRequestSchema.infer

export const PatchedStaticDeviceRequestSchema = type({
  'name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('The human-readable name of this device.'),
})
  .describe('Serializer for static authenticator devices')
  .configure({ ref: 'PatchedStaticDeviceRequest' })

export type PatchedStaticDeviceRequest = typeof PatchedStaticDeviceRequestSchema.infer

export const PatchedTOTPDeviceRequestSchema = type({
  'name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('The human-readable name of this device.'),
})
  .describe('Serializer for totp authenticator devices')
  .configure({ ref: 'PatchedTOTPDeviceRequest' })

export type PatchedTOTPDeviceRequest = typeof PatchedTOTPDeviceRequestSchema.infer

export const PatchedTelegramSourcePropertyMappingRequestSchema = type({
  'managed?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  )
    .or('null')
    .describe(
      'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
    ),
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'expression?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
})
  .describe('TelegramSourcePropertyMapping Serializer')
  .configure({ ref: 'PatchedTelegramSourcePropertyMappingRequest' })

export type PatchedTelegramSourcePropertyMappingRequest =
  typeof PatchedTelegramSourcePropertyMappingRequestSchema.infer

export const PatchedTelegramSourceRequestSchema = type({
  'name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe("Source's display Name."),
  'slug?': type('string')
    .and(/^[-a-zA-Z0-9_]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Internal source name, used in URLs.'),
  'enabled?': 'boolean',
  'promoted?': type('boolean').describe(
    'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
  ),
  'authentication_flow?': type('string.uuid | null').describe(
    'Flow to use when authenticating existing users.',
  ),
  'enrollment_flow?': type('string.uuid | null').describe('Flow to use when enrolling new users.'),
  'user_property_mappings?': 'string.uuid[]',
  'group_property_mappings?': 'string.uuid[]',
  'policy_engine_mode?': PolicyEngineModeSchema,
  'user_matching_mode?': UserMatchingModeEnumSchema.describe(
    'How the source determines if an existing user should be authenticated or a new user enrolled.',
  ),
  'user_path_template?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'icon?': 'string',
  'bot_username?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Telegram bot username'),
  'bot_token?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Telegram bot token'),
  'request_message_access?': type('boolean').describe(
    'Request access to send messages from your bot.',
  ),
  'pre_authentication_flow?': type('string.uuid').describe('Flow used before authentication.'),
})
  .describe('Source Serializer')
  .configure({ ref: 'PatchedTelegramSourceRequest' })

export type PatchedTelegramSourceRequest = typeof PatchedTelegramSourceRequestSchema.infer

export const PatchedTokenRequestSchema = type({
  'managed?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  )
    .or('null')
    .describe(
      'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
    ),
  'identifier?': type('string')
    .and(/^[-a-zA-Z0-9_]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
  'intent?': IntentEnumSchema,
  'user?': 'number.integer',
  'description?': 'string',
  'expires?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'expiring?': 'boolean',
})
  .describe('Token Serializer')
  .configure({ ref: 'PatchedTokenRequest' })

export type PatchedTokenRequest = typeof PatchedTokenRequestSchema.infer

export const PatchedUniquePasswordPolicyRequestSchema = type({
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'execution_logging?': type('boolean').describe(
    'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
  ),
  'password_field?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Field key to check, field keys defined in Prompt stages are available.'),
  'num_historical_passwords?': type('number.integer >= 0 & number.integer <= 2147483647').describe(
    'Number of passwords to check against.',
  ),
})
  .describe('Password Uniqueness Policy Serializer')
  .configure({ ref: 'PatchedUniquePasswordPolicyRequest' })

export type PatchedUniquePasswordPolicyRequest =
  typeof PatchedUniquePasswordPolicyRequestSchema.infer

export const PatchedUserDeleteStageRequestSchema = type({
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
})
  .describe('UserDeleteStage Serializer')
  .configure({ ref: 'PatchedUserDeleteStageRequest' })

export type PatchedUserDeleteStageRequest = typeof PatchedUserDeleteStageRequestSchema.infer

export const PatchedUserExpirationRuleRequestSchema = type({
  'pk?': 'string.uuid',
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'enabled?': 'boolean',
  'activity_basis?': ActivityBasisEnumSchema.describe(
    'Measure inactivity from the last login or successful user activity.',
  ),
  'group?': type('string.uuid | null').describe(
    'Only expire members of this group (including descendant groups). Leave empty to apply to every user.',
  ),
  'user_types?': type(UserTypeEnumSchema)
    .array()
    .describe('Only expire users of these types. Service accounts are excluded by default.'),
  'inactivity_duration?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('How long a user may be inactive before they are expired.'),
  'action?': OffboardingActionEnumSchema,
  'revoke_sessions?': 'boolean',
  'revoke_tokens?': 'boolean',
  'warn_before?': type('string | null').describe(
    'Schedule the offboarding and notify the user this long before they expire. Leave empty to expire users without warning.',
  ),
  'notification_transports?': type('string.uuid[]').describe(
    'Select which transports should be used to warn the user. If none are selected, the notification will only be shown in the authentik UI.',
  ),
  'exclude_superusers?': type('boolean').describe('Never expire members of a superuser group.'),
  'policy_engine_mode?': PolicyEngineModeSchema,
})
  .describe(
    'Mixin to validate that a valid enterprise license\nexists before allowing to save the object',
  )
  .configure({ ref: 'PatchedUserExpirationRuleRequest' })

export type PatchedUserExpirationRuleRequest = typeof PatchedUserExpirationRuleRequestSchema.infer

export const PatchedUserKerberosSourceConnectionRequestSchema = type({
  'source?': 'string.uuid',
  'identifier?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
})
  .describe('User source connection')
  .configure({ ref: 'PatchedUserKerberosSourceConnectionRequest' })

export type PatchedUserKerberosSourceConnectionRequest =
  typeof PatchedUserKerberosSourceConnectionRequestSchema.infer

export const PatchedUserLDAPSourceConnectionRequestSchema = type({
  'source?': 'string.uuid',
  'identifier?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
})
  .describe('User source connection')
  .configure({ ref: 'PatchedUserLDAPSourceConnectionRequest' })

export type PatchedUserLDAPSourceConnectionRequest =
  typeof PatchedUserLDAPSourceConnectionRequestSchema.infer

export const PatchedUserLoginStageRequestSchema = type({
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'session_duration?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      'Determines how long a session lasts. Default of 0 means that the sessions lasts until the browser is closed. (Format: hours=-1;minutes=-2;seconds=-3)',
    ),
  'terminate_other_sessions?': type('boolean').describe(
    'Terminate all other sessions of the user logging in.',
  ),
  'remember_me_offset?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      'Offset the session will be extended by when the user picks the remember me option. Default of 0 means that the remember me option will not be shown. (Format: hours=-1;minutes=-2;seconds=-3)',
    ),
  'network_binding?': NetworkBindingEnumSchema.describe(
    'Bind sessions created by this stage to the configured network',
  ),
  'geoip_binding?': GeoipBindingEnumSchema.describe(
    'Bind sessions created by this stage to the configured GeoIP location',
  ),
  'remember_device?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      'When set to a non-zero value, authentik will save a cookie with a longer expiry,to remember the device the user is logging in from. (Format: hours=-1;minutes=-2;seconds=-3)',
    ),
})
  .describe('UserLoginStage Serializer')
  .configure({ ref: 'PatchedUserLoginStageRequest' })

export type PatchedUserLoginStageRequest = typeof PatchedUserLoginStageRequestSchema.infer

export const PatchedUserLogoutStageRequestSchema = type({
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
})
  .describe('UserLogoutStage Serializer')
  .configure({ ref: 'PatchedUserLogoutStageRequest' })

export type PatchedUserLogoutStageRequest = typeof PatchedUserLogoutStageRequestSchema.infer

export const PatchedUserOAuthSourceConnectionRequestSchema = type({
  'source?': 'string.uuid',
  'identifier?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'access_token?': 'string | null',
  'expires?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})
  .describe('User source connection')
  .configure({ ref: 'PatchedUserOAuthSourceConnectionRequest' })

export type PatchedUserOAuthSourceConnectionRequest =
  typeof PatchedUserOAuthSourceConnectionRequestSchema.infer

export const PatchedUserPlexSourceConnectionRequestSchema = type({
  'source?': 'string.uuid',
  'identifier?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'plex_token?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
})
  .describe('User source connection')
  .configure({ ref: 'PatchedUserPlexSourceConnectionRequest' })

export type PatchedUserPlexSourceConnectionRequest =
  typeof PatchedUserPlexSourceConnectionRequestSchema.infer

export const PatchedUserRequestSchema = type({
  'username?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters')),
  'name?': type('string').describe("User's display name."),
  'is_active?': type('boolean').describe(
    'Designates whether this user should be treated as active. Unselect this instead of deleting accounts.',
  ),
  'last_login?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'groups?': 'string.uuid[]',
  'roles?': 'string.uuid[]',
  'email?': type('string.email').narrow(
    (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
  ),
  'attributes?': type({ '[string]': 'unknown' }),
  'path?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'type?': UserTypeEnumSchema,
})
  .describe('User Serializer')
  .configure({ ref: 'PatchedUserRequest' })

export type PatchedUserRequest = typeof PatchedUserRequestSchema.infer

export const PatchedUserSAMLSourceConnectionRequestSchema = type({
  'source?': 'string.uuid',
  'identifier?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
})
  .describe('User source connection')
  .configure({ ref: 'PatchedUserSAMLSourceConnectionRequest' })

export type PatchedUserSAMLSourceConnectionRequest =
  typeof PatchedUserSAMLSourceConnectionRequestSchema.infer

export const PatchedUserSourceConnectionRequestSchema = type({
  'source?': 'string.uuid',
  'identifier?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
})
  .describe('User source connection')
  .configure({ ref: 'PatchedUserSourceConnectionRequest' })

export type PatchedUserSourceConnectionRequest =
  typeof PatchedUserSourceConnectionRequestSchema.infer

export const PatchedUserTelegramSourceConnectionRequestSchema = type({
  'source?': 'string.uuid',
  'identifier?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
})
  .describe('User source connection')
  .configure({ ref: 'PatchedUserTelegramSourceConnectionRequest' })

export type PatchedUserTelegramSourceConnectionRequest =
  typeof PatchedUserTelegramSourceConnectionRequestSchema.infer

export const PatchedUserWriteStageRequestSchema = type({
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'user_creation_mode?': UserCreationModeEnumSchema,
  'create_users_as_inactive?': type('boolean').describe(
    'When set, newly created users are inactive and cannot login.',
  ),
  'create_users_group?': type('string.uuid | null').describe(
    'Optionally add newly created users to this group.',
  ),
  'user_type?': UserTypeEnumSchema,
  'user_path_template?': 'string',
})
  .describe('UserWriteStage Serializer')
  .configure({ ref: 'PatchedUserWriteStageRequest' })

export type PatchedUserWriteStageRequest = typeof PatchedUserWriteStageRequestSchema.infer

export const PatchedWSFederationProviderRequestSchema = type({
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'authentication_flow?': type('string.uuid | null').describe(
    'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
  ),
  'authorization_flow?': type('string.uuid').describe('Flow used when authorizing this provider.'),
  'invalidation_flow?': type('string.uuid').describe(
    'Flow used ending the session from a provider.',
  ),
  'property_mappings?': 'string.uuid[]',
  'reply_url?': type('string.url').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'wtrealm?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'assertion_valid_not_before?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      'Assertion valid not before current time + this value (Format: hours=-1;minutes=-2;seconds=-3).',
    ),
  'assertion_valid_not_on_or_after?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      'Assertion not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
    ),
  'session_valid_not_on_or_after?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      'Session not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
    ),
  'name_id_mapping?': type('string.uuid | null').describe(
    'Configure how the NameID value will be created. When left empty, the NameIDPolicy of the incoming request will be considered',
  ),
  'authn_context_class_ref_mapping?': type('string.uuid | null').describe(
    'Configure how the AuthnContextClassRef value will be created. When left empty, the AuthnContextClassRef will be set based on which authentication methods the user used to authenticate.',
  ),
  'saml_version?': WSFedSAMLVersionEnumSchema.describe(
    'SAML assertion version to issue in the security token. Microsoft Entra ID and classic ADFS-style relying parties typically require SAML 1.1.',
  ),
  'digest_algorithm?': DigestAlgorithmEnumSchema,
  'signature_algorithm?': SignatureAlgorithmEnumSchema,
  'signing_kp?': type('string.uuid | null').describe(
    'Keypair used to sign outgoing Responses going to the Service Provider.',
  ),
  'encryption_kp?': type('string.uuid | null').describe(
    'When selected, incoming assertions are encrypted by the IdP using the public key of the encryption keypair. The assertion is decrypted by the SP using the the private key.',
  ),
  'encryption_algorithm?': EncryptionAlgorithmEnumSchema.describe(
    'Block cipher used to encrypt the assertion.',
  ),
  'sign_assertion?': 'boolean',
  'sign_logout_request?': 'boolean',
  'default_name_id_policy?': SAMLNameIDPolicyEnumSchema,
})
  .describe('WSFederationProvider Serializer')
  .configure({ ref: 'PatchedWSFederationProviderRequest' })

export type PatchedWSFederationProviderRequest =
  typeof PatchedWSFederationProviderRequestSchema.infer

export const PatchedWebAuthnDeviceRequestSchema = type({
  'name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters')),
})
  .describe('Serializer for WebAuthn authenticator devices')
  .configure({ ref: 'PatchedWebAuthnDeviceRequest' })

export type PatchedWebAuthnDeviceRequest = typeof PatchedWebAuthnDeviceRequestSchema.infer

export const PermissionAssignRequestSchema = type({
  permissions: type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  ).array(),
  'model?': ModelEnumSchema,
  'object_pk?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
})
  .describe('Request to assign a new permission')
  .configure({ ref: 'PermissionAssignRequest' })

export type PermissionAssignRequest = typeof PermissionAssignRequestSchema.infer

export const PermissionAssignResultSchema = type({ id: 'string' })
  .describe('Result from assigning permissions to a user/role')
  .configure({ ref: 'PermissionAssignResult' })

export type PermissionAssignResult = typeof PermissionAssignResultSchema.infer

export const PermissionCheckRequestSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  expression: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  endpoints: type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  ).array(),
}).configure({ ref: 'PermissionCheckRequest' })

export type PermissionCheckRequest = typeof PermissionCheckRequestSchema.infer

export const PlexSourcePropertyMappingRequestSchema = type({
  'managed?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  )
    .or('null')
    .describe(
      'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
    ),
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  expression: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
})
  .describe('PlexSourcePropertyMapping Serializer')
  .configure({ ref: 'PlexSourcePropertyMappingRequest' })

export type PlexSourcePropertyMappingRequest = typeof PlexSourcePropertyMappingRequestSchema.infer

export const PlexSourceRequestSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe("Source's display Name."),
  slug: type('string')
    .and(/^[-a-zA-Z0-9_]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Internal source name, used in URLs.'),
  'enabled?': 'boolean',
  'promoted?': type('boolean').describe(
    'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
  ),
  'authentication_flow?': type('string.uuid | null').describe(
    'Flow to use when authenticating existing users.',
  ),
  'enrollment_flow?': type('string.uuid | null').describe('Flow to use when enrolling new users.'),
  'user_property_mappings?': 'string.uuid[]',
  'group_property_mappings?': 'string.uuid[]',
  'policy_engine_mode?': PolicyEngineModeSchema,
  'user_matching_mode?': UserMatchingModeEnumSchema.describe(
    'How the source determines if an existing user should be authenticated or a new user enrolled.',
  ),
  'user_path_template?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'icon?': 'string',
  'group_matching_mode?': GroupMatchingModeEnumSchema.describe(
    'How the source determines if an existing group should be used or a new group created.',
  ),
  'client_id?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Client identifier used to talk to Plex.'),
  'allowed_servers?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  )
    .array()
    .describe(
      'Which servers a user has to be a member of to be granted access. Empty list allows every server.',
    ),
  'allow_friends?': type('boolean').describe(
    "Allow friends to authenticate, even if you don't share a server.",
  ),
  plex_token: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Plex token used to check friends'),
})
  .describe('Plex Source Serializer')
  .configure({ ref: 'PlexSourceRequest' })

export type PlexSourceRequest = typeof PlexSourceRequestSchema.infer

export const PlexTokenRedeemRequestSchema = type({
  plex_token: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
})
  .describe('Serializer to redeem a plex token')
  .configure({ ref: 'PlexTokenRedeemRequest' })

export type PlexTokenRedeemRequest = typeof PlexTokenRedeemRequestSchema.infer

export const PolicyBindingRequestSchema = type({
  'policy?': 'string.uuid | null',
  'group?': 'string.uuid | null',
  'user?': 'number.integer | null',
  target: 'string.uuid',
  'negate?': type('boolean').describe(
    'Negates the outcome of the policy. Messages are unaffected.',
  ),
  'enabled?': 'boolean',
  'dry_run?': type('boolean').describe('Execute the policy but ignore its result.'),
  order: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'timeout?': type('number.integer >= 0 & number.integer <= 2147483647').describe(
    'Timeout after which Policy execution is terminated.',
  ),
  'failure_result?': type('boolean').describe('Result if the Policy execution fails.'),
})
  .describe('PolicyBinding Serializer')
  .configure({ ref: 'PolicyBindingRequest' })

export type PolicyBindingRequest = typeof PolicyBindingRequestSchema.infer

export const PolicyTestRequestSchema = type({
  user: 'number.integer',
  'context?': type({ '[string]': 'unknown' }),
})
  .describe('Test policy execution for a user with context')
  .configure({ ref: 'PolicyTestRequest' })

export type PolicyTestRequest = typeof PolicyTestRequestSchema.infer

export const PromptRequestSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  field_key: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Name of the form field, also used to store the value'),
  label: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  type: PromptTypeEnumSchema,
  'required?': 'boolean',
  'placeholder?': type('string').describe(
    'Optionally provide a short hint that describes the expected input value. When creating a fixed choice field, enable interpreting as expression and return a list to return multiple choices.',
  ),
  'initial_value?': type('string').describe(
    'Optionally pre-fill the input with an initial value. When creating a fixed choice field, enable interpreting as expression and return a list to return multiple default choices.',
  ),
  'order?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'sub_text?': 'string',
  'placeholder_expression?': 'boolean',
  'initial_value_expression?': 'boolean',
})
  .describe('Prompt Serializer')
  .configure({ ref: 'PromptRequest' })

export type PromptRequest = typeof PromptRequestSchema.infer

export const PromptStageRequestSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  fields: 'string.uuid[]',
  'validation_policies?': 'string.uuid[]',
})
  .describe('PromptStage Serializer')
  .configure({ ref: 'PromptStageRequest' })

export type PromptStageRequest = typeof PromptStageRequestSchema.infer

export const PropertyMappingPreviewSchema = type({ preview: type({ '[string]': 'unknown' }) })
  .describe(
    'Preview how the current user is mapped via the property mappings selected in a provider',
  )
  .configure({ ref: 'PropertyMappingPreview' })

export type PropertyMappingPreview = typeof PropertyMappingPreviewSchema.infer

export const PropertyMappingTestRequestSchema = type({
  'user?': 'number.integer | null',
  'context?': type({ '[string]': 'unknown' }),
  'group?': 'string.uuid | null',
})
  .describe('Test property mapping execution for a user/group with context')
  .configure({ ref: 'PropertyMappingTestRequest' })

export type PropertyMappingTestRequest = typeof PropertyMappingTestRequestSchema.infer

export const PropertyMappingTestResultSchema = type({ result: 'string', successful: 'boolean' })
  .describe('Result of a Property-mapping test')
  .configure({ ref: 'PropertyMappingTestResult' })

export type PropertyMappingTestResult = typeof PropertyMappingTestResultSchema.infer

export const ProviderModelEnumSchema = type(
  "'authentik_providers_google_workspace.googleworkspaceprovider' | 'authentik_providers_ldap.ldapprovider' | 'authentik_providers_microsoft_entra.microsoftentraprovider' | 'authentik_providers_oauth2.oauth2provider' | 'authentik_providers_proxy.proxyprovider' | 'authentik_providers_rac.racprovider' | 'authentik_providers_radius.radiusprovider' | 'authentik_providers_saml.samlprovider' | 'authentik_providers_scim.scimprovider' | 'authentik_providers_ssf.ssfprovider' | 'authentik_providers_ws_federation.wsfederationprovider'",
).configure({ ref: 'ProviderModelEnum' })

export type ProviderModelEnum = typeof ProviderModelEnumSchema.infer

export const ProxyProviderRequestSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'authentication_flow?': type('string.uuid | null').describe(
    'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
  ),
  authorization_flow: type('string.uuid').describe('Flow used when authorizing this provider.'),
  invalidation_flow: type('string.uuid').describe('Flow used ending the session from a provider.'),
  'property_mappings?': 'string.uuid[]',
  'internal_host?': 'string.url',
  external_host: type('string.url').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'internal_host_ssl_validation?': type('boolean').describe(
    'Validate SSL Certificates of upstream servers',
  ),
  'certificate?': 'string.uuid | null',
  'skip_path_regex?': type('string').describe(
    'Regular expressions for which authentication is not required. Each new line is interpreted as a new Regular Expression.',
  ),
  'basic_auth_enabled?': type('boolean').describe(
    'Set a custom HTTP-Basic Authentication header based on values from authentik.',
  ),
  'basic_auth_password_attribute?': type('string').describe(
    'User/Group Attribute used for the password part of the HTTP-Basic Header.',
  ),
  'basic_auth_user_attribute?': type('string').describe(
    "User/Group Attribute used for the user part of the HTTP-Basic Header. If not set, the user's Email address is used.",
  ),
  'mode?': ProxyModeSchema.describe(
    'Enable support for forwardAuth in traefik and nginx auth_request. Exclusive with internal_host.',
  ),
  'intercept_header_auth?': type('boolean').describe(
    'When enabled, this provider will intercept the authorization header and authenticate requests based on its value.',
  ),
  'cookie_domain?': 'string',
  'jwt_federation_sources?': 'string.uuid[]',
  'jwt_federation_providers?': 'number.integer[]',
  'access_token_validity?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      'Tokens not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
    ),
  'refresh_token_validity?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      'Tokens not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
    ),
})
  .describe('ProxyProvider Serializer')
  .configure({ ref: 'ProxyProviderRequest' })

export type ProxyProviderRequest = typeof ProxyProviderRequestSchema.infer

export const RACPropertyMappingRequestSchema = type({
  'managed?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  )
    .or('null')
    .describe(
      'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
    ),
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'expression?': 'string',
  static_settings: type({ '[string]': 'unknown' }),
})
  .describe('RACPropertyMapping Serializer')
  .configure({ ref: 'RACPropertyMappingRequest' })

export type RACPropertyMappingRequest = typeof RACPropertyMappingRequestSchema.infer

export const RACProviderRequestSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'authentication_flow?': type('string.uuid | null').describe(
    'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
  ),
  authorization_flow: type('string.uuid').describe('Flow used when authorizing this provider.'),
  'property_mappings?': 'string.uuid[]',
  'settings?': type({ '[string]': 'unknown' }),
  'access_group?': type('string.uuid | null').describe(
    'Only devices in this access group can be accessed through this provider. When left empty, every device the user has access to can be accessed.',
  ),
  'maximum_connections?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'Maximum concurrent connections to a single device. Can be set to -1 to disable the limit.',
  ),
  'auth_mode?': RACProviderAuthModeEnumSchema,
  'connection_expiry?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      'Determines how long a session lasts. Default of 0 means that the sessions lasts until the browser is closed. (Format: hours=-1;minutes=-2;seconds=-3)',
    ),
  'delete_token_on_disconnect?': type('boolean').describe(
    'When set to true, connection tokens will be deleted upon disconnect.',
  ),
})
  .describe('RACProvider Serializer')
  .configure({ ref: 'RACProviderRequest' })

export type RACProviderRequest = typeof RACProviderRequestSchema.infer

export const RadiusCheckAccessSchema = type({
  'attributes?': 'string',
  access: PolicyTestResultSchema,
})
  .describe("Base serializer class which doesn't implement create/update methods")
  .configure({ ref: 'RadiusCheckAccess' })

export type RadiusCheckAccess = typeof RadiusCheckAccessSchema.infer

export const RadiusProviderPropertyMappingRequestSchema = type({
  'managed?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  )
    .or('null')
    .describe(
      'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
    ),
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  expression: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
})
  .describe('RadiusProviderPropertyMapping Serializer')
  .configure({ ref: 'RadiusProviderPropertyMappingRequest' })

export type RadiusProviderPropertyMappingRequest =
  typeof RadiusProviderPropertyMappingRequestSchema.infer

export const RadiusProviderRequestSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'authentication_flow?': type('string.uuid | null').describe(
    'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
  ),
  authorization_flow: type('string.uuid').describe('Flow used when authorizing this provider.'),
  invalidation_flow: type('string.uuid').describe('Flow used ending the session from a provider.'),
  'property_mappings?': 'string.uuid[]',
  'client_networks?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      'List of CIDRs (comma-separated) that clients can connect from. A more specific CIDR will match before a looser one. Clients connecting from a non-specified CIDR will be dropped.',
    ),
  'shared_secret?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Shared secret between clients and server to hash packets.'),
  'mfa_support?': type('boolean').describe(
    'When enabled, code-based multi-factor authentication can be used by appending a semicolon and the TOTP code to the password. This should only be enabled if all users that will bind to this provider have a TOTP device configured, as otherwise a password may incorrectly be rejected if it contains a semicolon.',
  ),
  'certificate?': 'string.uuid | null',
})
  .describe('RadiusProvider Serializer')
  .configure({ ref: 'RadiusProviderRequest' })

export type RadiusProviderRequest = typeof RadiusProviderRequestSchema.infer

export const RedirectStageRequestSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'keep_context?': 'boolean',
  mode: RedirectStageModeEnumSchema,
  'target_static?': 'string',
  'target_flow?': 'string.uuid | null',
})
  .describe('RedirectStage Serializer')
  .configure({ ref: 'RedirectStageRequest' })

export type RedirectStageRequest = typeof RedirectStageRequestSchema.infer

export const ReputationPolicyRequestSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'execution_logging?': type('boolean').describe(
    'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
  ),
  'check_ip?': 'boolean',
  'check_username?': 'boolean',
  'threshold?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
})
  .describe('Reputation Policy Serializer')
  .configure({ ref: 'ReputationPolicyRequest' })

export type ReputationPolicyRequest = typeof ReputationPolicyRequestSchema.infer

export const RequestRuleBindingRequestSchema = type({
  'uuid?': 'string.uuid',
  'policy_engine_mode?': PolicyEngineModeSchema,
  rule: 'string.uuid',
  target: 'string.uuid',
  'expiry_pending?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      'How long a request against this binding stays pending before it automatically lapses if not approved or denied.',
    ),
  'expiry_granted_max?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The maximum duration a grant approved against this binding can last.'),
})
  .describe(
    'Mixin to validate that a valid enterprise license\nexists before allowing to save the object',
  )
  .configure({ ref: 'RequestRuleBindingRequest' })

export type RequestRuleBindingRequest = typeof RequestRuleBindingRequestSchema.infer

export const RequestRuleChildBindingRequestSchema = type({
  'uuid?': 'string.uuid',
  binding: 'string.uuid',
  target: 'string.uuid',
}).configure({ ref: 'RequestRuleChildBindingRequest' })

export type RequestRuleChildBindingRequest = typeof RequestRuleChildBindingRequestSchema.infer

export const RequestRuleRequestSchema = type({
  'uuid?': 'string.uuid',
  'policy_engine_mode?': PolicyEngineModeSchema,
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'notification_transports?': 'string.uuid[]',
  'notification_mode?': NotificationModeEnumSchema,
  'min_reviewers?': 'number.integer >= 0 & number.integer <= 32767',
  'min_reviewers_is_per_group?': 'boolean',
  'request_flow?': 'string.uuid | null',
})
  .describe(
    'Mixin to validate that a valid enterprise license\nexists before allowing to save the object',
  )
  .configure({ ref: 'RequestRuleRequest' })

export type RequestRuleRequest = typeof RequestRuleRequestSchema.infer

export const ReviewRequestSchema = type({
  iteration: 'string.uuid',
  'note?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  ).or('null'),
})
  .describe(
    'Mixin to validate that a valid enterprise license\nexists before allowing to save the object',
  )
  .configure({ ref: 'ReviewRequest' })

export type ReviewRequest = typeof ReviewRequestSchema.infer

export const RoleRequestSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
})
  .describe('Role serializer')
  .configure({ ref: 'RoleRequest' })

export type RoleRequest = typeof RoleRequestSchema.infer

export const SAMLMetadataSchema = type({ metadata: 'string', 'download_url?': 'string | null' })
  .describe('SAML Provider Metadata serializer')
  .configure({ ref: 'SAMLMetadata' })

export type SAMLMetadata = typeof SAMLMetadataSchema.infer

export const SAMLPropertyMappingRequestSchema = type({
  'managed?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  )
    .or('null')
    .describe(
      'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
    ),
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  expression: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  saml_name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'friendly_name?': 'string | null',
})
  .describe('SAMLPropertyMapping Serializer')
  .configure({ ref: 'SAMLPropertyMappingRequest' })

export type SAMLPropertyMappingRequest = typeof SAMLPropertyMappingRequestSchema.infer

export const SAMLProviderImportRequestSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  authorization_flow: 'string.uuid',
  invalidation_flow: 'string.uuid',
  file: 'File',
})
  .describe('Import saml provider from XML Metadata')
  .configure({ ref: 'SAMLProviderImportRequest' })

export type SAMLProviderImportRequest = typeof SAMLProviderImportRequestSchema.infer

export const SAMLProviderRequestSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'authentication_flow?': type('string.uuid | null').describe(
    'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
  ),
  authorization_flow: type('string.uuid').describe('Flow used when authorizing this provider.'),
  invalidation_flow: type('string.uuid').describe('Flow used ending the session from a provider.'),
  'property_mappings?': 'string.uuid[]',
  acs_url: type('string.url').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'sls_url?': type('string.url').describe(
    'Single Logout Service URL where the logout response should be sent.',
  ),
  'audience?': type('string').describe(
    'Value of the audience restriction field of the assertion. When left empty, no audience restriction will be added.',
  ),
  'issuer_override?': type('string').describe(
    'Also known as EntityID. Providing a value overrides the default issuer generated by authentik.',
  ),
  'assertion_valid_not_before?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      'Assertion valid not before current time + this value (Format: hours=-1;minutes=-2;seconds=-3).',
    ),
  'assertion_valid_not_on_or_after?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      'Assertion not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
    ),
  'session_valid_not_on_or_after?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      'Session not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
    ),
  'name_id_mapping?': type('string.uuid | null').describe(
    'Configure how the NameID value will be created. When left empty, the NameIDPolicy of the incoming request will be considered',
  ),
  'authn_context_class_ref_mapping?': type('string.uuid | null').describe(
    'Configure how the AuthnContextClassRef value will be created. When left empty, the AuthnContextClassRef will be set based on which authentication methods the user used to authenticate.',
  ),
  'digest_algorithm?': DigestAlgorithmEnumSchema,
  'signature_algorithm?': SignatureAlgorithmEnumSchema,
  'signing_kp?': type('string.uuid | null').describe(
    'Keypair used to sign outgoing Responses going to the Service Provider.',
  ),
  'verification_kp?': type('string.uuid | null').describe(
    "When selected, incoming assertion's Signatures will be validated against this certificate. To allow unsigned Requests, leave on default.",
  ),
  'encryption_kp?': type('string.uuid | null').describe(
    'When selected, incoming assertions are encrypted by the IdP using the public key of the encryption keypair. The assertion is decrypted by the SP using the the private key.',
  ),
  'encryption_algorithm?': EncryptionAlgorithmEnumSchema.describe(
    'Block cipher used to encrypt the assertion.',
  ),
  'sign_assertion?': 'boolean',
  'sign_response?': 'boolean',
  'sign_logout_request?': 'boolean',
  'sign_logout_response?': 'boolean',
  'ignore_force_authn?': type('boolean').describe(
    'When enabled, the ForceAuthn attribute set by the Service Provider on an AuthnRequest is ignored and an existing session is used. When disabled, ForceAuthn requires the user to re-authenticate.',
  ),
  'sp_binding?': SAMLBindingsEnumSchema.describe(
    'This determines how authentik sends the response back to the Service Provider.',
  ),
  'sls_binding?': SAMLBindingsEnumSchema.describe(
    'This determines how authentik sends the logout response back to the Service Provider.',
  ),
  'logout_method?': SAMLLogoutMethodsSchema.describe(
    'Method to use for logout. Front-channel iframe loads all logout URLs simultaneously in hidden iframes. Front-channel native uses your active browser tab to send post requests and redirect to providers. Back-channel sends logout requests directly from the server without user interaction (requires POST SLS binding).',
  ),
  'default_relay_state?': type('string').describe(
    'Default relay_state value for IDP-initiated logins',
  ),
  'default_name_id_policy?': SAMLNameIDPolicyEnumSchema,
  'jwt_federation_providers?': type('number.integer[]').describe(
    'OAuth2 providers which can exchange their JWTs for a SAML Response of this provider via token exchange.',
  ),
})
  .describe('SAMLProvider Serializer')
  .configure({ ref: 'SAMLProviderRequest' })

export type SAMLProviderRequest = typeof SAMLProviderRequestSchema.infer

export const SAMLSourcePropertyMappingRequestSchema = type({
  'managed?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  )
    .or('null')
    .describe(
      'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
    ),
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  expression: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
})
  .describe('SAMLSourcePropertyMapping Serializer')
  .configure({ ref: 'SAMLSourcePropertyMappingRequest' })

export type SAMLSourcePropertyMappingRequest = typeof SAMLSourcePropertyMappingRequestSchema.infer

export const SAMLSourceRequestSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe("Source's display Name."),
  slug: type('string')
    .and(/^[-a-zA-Z0-9_]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Internal source name, used in URLs.'),
  'enabled?': 'boolean',
  'promoted?': type('boolean').describe(
    'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
  ),
  'authentication_flow?': type('string.uuid | null').describe(
    'Flow to use when authenticating existing users.',
  ),
  'enrollment_flow?': type('string.uuid | null').describe('Flow to use when enrolling new users.'),
  'user_property_mappings?': 'string.uuid[]',
  'group_property_mappings?': 'string.uuid[]',
  'policy_engine_mode?': PolicyEngineModeSchema,
  'user_matching_mode?': UserMatchingModeEnumSchema.describe(
    'How the source determines if an existing user should be authenticated or a new user enrolled.',
  ),
  'user_path_template?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'icon?': 'string',
  'group_matching_mode?': GroupMatchingModeEnumSchema.describe(
    'How the source determines if an existing group should be used or a new group created.',
  ),
  pre_authentication_flow: type('string.uuid').describe('Flow used before authentication.'),
  'issuer_override?': type('string').describe(
    'Also known as Entity ID. Defaults to the Metadata URL.',
  ),
  sso_url: type('string.url')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('URL that the initial Login request is sent to.'),
  'slo_url?': type('string.url | null').describe(
    'Optional URL if your IDP supports Single-Logout.',
  ),
  'allow_idp_initiated?': type('boolean').describe(
    'Allows authentication flows initiated by the IdP. This can be a security risk, as no validation of the request ID is done.',
  ),
  'force_authn?': type('boolean').describe(
    'When enabled, the IdP will re-authenticate the user even if a session exists.',
  ),
  'name_id_policy?': SAMLNameIDPolicyEnumSchema.describe(
    'Format of the NameID Policy sent to the IdP. Select Unspecified to let the IdP choose the format of the NameID it returns.',
  ),
  'binding_type?': BindingTypeEnumSchema,
  'verification_kp?': type('string.uuid | null').describe(
    "When selected, incoming assertion's Signatures will be validated against this certificate. To allow unsigned Requests, leave on default.",
  ),
  'signing_kp?': type('string.uuid | null').describe(
    'Keypair used to sign outgoing Responses going to the Identity Provider.',
  ),
  'digest_algorithm?': DigestAlgorithmEnumSchema,
  'signature_algorithm?': SignatureAlgorithmEnumSchema,
  'temporary_user_delete_after?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      "Time offset when temporary users should be deleted. This only applies if your IDP uses the NameID Format 'transient', and the user doesn't log out manually. (Format: hours=1;minutes=2;seconds=3).",
    ),
  'encryption_kp?': type('string.uuid | null').describe(
    'When selected, incoming assertions are encrypted by the IdP using the public key of the encryption keypair. The assertion is decrypted by the SP using the the private key.',
  ),
  'signed_assertion?': 'boolean',
  'signed_response?': 'boolean',
})
  .describe('SAMLSource Serializer')
  .configure({ ref: 'SAMLSourceRequest' })

export type SAMLSourceRequest = typeof SAMLSourceRequestSchema.infer

export const SCIMMappingRequestSchema = type({
  'managed?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  )
    .or('null')
    .describe(
      'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
    ),
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  expression: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
})
  .describe('SCIMMapping Serializer')
  .configure({ ref: 'SCIMMappingRequest' })

export type SCIMMappingRequest = typeof SCIMMappingRequestSchema.infer

export const SCIMProviderGroupRequestSchema = type({
  scim_id: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  group: 'string.uuid',
  provider: 'number.integer',
})
  .describe('SCIMProviderGroup Serializer')
  .configure({ ref: 'SCIMProviderGroupRequest' })

export type SCIMProviderGroupRequest = typeof SCIMProviderGroupRequestSchema.infer

export const SCIMProviderRequestSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'property_mappings?': 'string.uuid[]',
  'property_mappings_group?': type('string.uuid[]').describe(
    'Property mappings used for group creation/updating.',
  ),
  url: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Base URL to SCIM requests, usually ends in /v2'),
  'verify_certificates?': 'boolean',
  'token?': type('string').describe('Authentication token'),
  'auth_mode?': SCIMAuthenticationModeEnumSchema,
  'auth_basic_user?': type('string').describe('Username used for Basic authentication'),
  'auth_basic_password?': type('string').describe('Password used for Basic authentication'),
  'auth_oauth?': type('string.uuid | null').describe('OAuth Source used for authentication'),
  'auth_oauth_params?': type({ '[string]': 'unknown' }).describe(
    'Additional OAuth parameters, such as grant_type',
  ),
  'compatibility_mode?': CompatibilityModeEnumSchema.describe(
    'Alter authentik behavior for vendor-specific SCIM implementations.',
  ),
  'service_provider_config_cache_timeout?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Cache duration for ServiceProviderConfig responses. Set minutes=0 to disable.'),
  'exclude_users_service_account?': 'boolean',
  'sync_page_size?': type('number.integer >= 1 & number.integer <= 2147483647').describe(
    'Controls the number of objects synced in a single task',
  ),
  'sync_page_timeout?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Timeout for synchronization of a single page'),
  'discovery_enabled?': type('boolean').describe(
    'When enabled, authentik will attempt to discover existing resources in the remote system.',
  ),
  'group_filters?': type('string.uuid[]').describe(
    'Group filters used to define sync-scope for groups.',
  ),
  'dry_run?': type('boolean').describe(
    'When enabled, provider will not modify or create objects in the remote system.',
  ),
})
  .describe('SCIMProvider Serializer')
  .configure({ ref: 'SCIMProviderRequest' })

export type SCIMProviderRequest = typeof SCIMProviderRequestSchema.infer

export const SCIMProviderUserRequestSchema = type({
  scim_id: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  user: 'number.integer',
  provider: 'number.integer',
})
  .describe('SCIMProviderUser Serializer')
  .configure({ ref: 'SCIMProviderUserRequest' })

export type SCIMProviderUserRequest = typeof SCIMProviderUserRequestSchema.infer

export const SCIMSourceGroupRequestSchema = type({
  'id?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  external_id: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  group: 'string.uuid',
  source: 'string.uuid',
  'attributes?': type({ '[string]': 'unknown' }),
})
  .describe('SCIMSourceGroup Serializer')
  .configure({ ref: 'SCIMSourceGroupRequest' })

export type SCIMSourceGroupRequest = typeof SCIMSourceGroupRequestSchema.infer

export const SCIMSourcePropertyMappingRequestSchema = type({
  'managed?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  )
    .or('null')
    .describe(
      'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
    ),
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  expression: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
})
  .describe('SCIMSourcePropertyMapping Serializer')
  .configure({ ref: 'SCIMSourcePropertyMappingRequest' })

export type SCIMSourcePropertyMappingRequest = typeof SCIMSourcePropertyMappingRequestSchema.infer

export const SCIMSourceRequestSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe("Source's display Name."),
  slug: type('string')
    .and(/^[-a-zA-Z0-9_]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Internal source name, used in URLs.'),
  'enabled?': 'boolean',
  'user_property_mappings?': 'string.uuid[]',
  'group_property_mappings?': 'string.uuid[]',
  'user_path_template?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
})
  .describe('SCIMSource Serializer')
  .configure({ ref: 'SCIMSourceRequest' })

export type SCIMSourceRequest = typeof SCIMSourceRequestSchema.infer

export const SCIMSourceUserRequestSchema = type({
  'id?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  external_id: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  user: 'number.integer',
  source: 'string.uuid',
  'attributes?': type({ '[string]': 'unknown' }),
})
  .describe('SCIMSourceUser Serializer')
  .configure({ ref: 'SCIMSourceUserRequest' })

export type SCIMSourceUserRequest = typeof SCIMSourceUserRequestSchema.infer

export const SMSDeviceRequestSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('The human-readable name of this device.'),
})
  .describe('Serializer for sms authenticator devices')
  .configure({ ref: 'SMSDeviceRequest' })

export type SMSDeviceRequest = typeof SMSDeviceRequestSchema.infer

export const SSFProviderRequestSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  signing_key: type('string.uuid').describe('Key used to sign the SSF Events.'),
  'oidc_auth_providers?': 'number.integer[]',
  'event_retention?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'push_verify_certificates?': 'boolean',
})
  .describe('SSFProvider Serializer')
  .configure({ ref: 'SSFProviderRequest' })

export type SSFProviderRequest = typeof SSFProviderRequestSchema.infer

export const ScheduleRequestSchema = type({
  'rel_obj_id?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  ).or('null'),
  crontab: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('When to schedule tasks'),
  'paused?': type('boolean').describe('Pause this schedule'),
}).configure({ ref: 'ScheduleRequest' })

export type ScheduleRequest = typeof ScheduleRequestSchema.infer

export const ScopeMappingRequestSchema = type({
  'managed?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  )
    .or('null')
    .describe(
      'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
    ),
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  expression: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  scope_name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Scope name requested by the client'),
  'description?': type('string').describe(
    "Description shown to the user when consenting. If left empty, the user won't be informed.",
  ),
})
  .describe('ScopeMapping Serializer')
  .configure({ ref: 'ScopeMappingRequest' })

export type ScopeMappingRequest = typeof ScopeMappingRequestSchema.infer

export const ServerLogRequestSchema = type({
  message: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
})
  .describe("Base serializer class which doesn't implement create/update methods")
  .configure({ ref: 'ServerLogRequest' })

export type ServerLogRequest = typeof ServerLogRequestSchema.infer

export const ServiceConnectionStateSchema = type({ healthy: 'boolean', version: 'string' })
  .describe('Serializer for Service connection state')
  .configure({ ref: 'ServiceConnectionState' })

export type ServiceConnectionState = typeof ServiceConnectionStateSchema.infer

export const UserSelfGroupsSchema = type({ name: 'string', pk: 'string' }).configure({
  ref: 'UserSelfGroups',
})

export type UserSelfGroups = typeof UserSelfGroupsSchema.infer

export const UserSelfRolesSchema = type({ name: 'string', pk: 'string' }).configure({
  ref: 'UserSelfRoles',
})

export type UserSelfRoles = typeof UserSelfRolesSchema.infer

export const UserSelfSchema = type({
  pk: 'number.integer',
  username: type('string')
    .and(/^[\w.@+-]+$/)
    .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'))
    .describe('Required. 150 characters or fewer. Letters, digits and @/./+/-/_ only.'),
  name: type('string').describe("User's display name."),
  is_active: type('boolean').describe(
    'Designates whether this user should be treated as active. Unselect this instead of deleting accounts.',
  ),
  is_superuser: 'boolean',
  is_current: type('boolean').describe(
    'Return whether this user owns the current browser session.',
  ),
  groups: type(UserSelfGroupsSchema).array(),
  roles: type(UserSelfRolesSchema).array(),
  'email?': type('string.email').narrow(
    (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
  ),
  avatar: type('string').describe("User's avatar, either a http/https URL or a data URI"),
  uid: 'string',
  settings: type({ '[string]': 'unknown' }).describe(
    'Get user settings with brand and group settings applied',
  ),
  'type?': UserTypeEnumSchema,
  system_permissions: type('string[]').describe('Get all system permissions assigned to the user'),
})
  .describe('User Serializer for information a user can retrieve about themselves')
  .configure({ ref: 'UserSelf' })

export type UserSelf = typeof UserSelfSchema.infer

export const SessionUserSchema = type({
  user: UserSelfSchema,
  'original?': UserSelfSchema,
  users: type(UserSelfSchema).array(),
})
  .describe(
    'Response for the /user/me endpoint, returns the currently active user (as `user` property)\nand, if this user is being impersonated, the original user in the `original` property.',
  )
  .configure({ ref: 'SessionUser' })

export type SessionUser = typeof SessionUserSchema.infer

export const SettingsSchema = type({
  'avatars?': type('string').describe('Configure how authentik should show avatars for users.'),
  'base_url?': type('string.url').describe(
    'Configure the base URL under which this authentik instance is reachable, e.g. https://authentik.company',
  ),
  'default_user_change_name?': type('boolean').describe(
    'Enable the ability for users to change their name.',
  ),
  'default_user_change_email?': type('boolean').describe(
    'Enable the ability for users to change their email address.',
  ),
  'default_user_change_username?': type('boolean').describe(
    'Enable the ability for users to change their username.',
  ),
  'event_retention?': type('string').describe(
    'Events will be deleted after this duration.(Format: weeks=3;days=2;hours=3,seconds=2).',
  ),
  'reputation_lower_limit?': type('number.integer >= -2147483648 & number.integer <= 0').describe(
    'Reputation cannot decrease lower than this value. Zero or negative.',
  ),
  'reputation_upper_limit?': type('number.integer >= 0 & number.integer <= 2147483647').describe(
    'Reputation cannot increase higher than this value. Zero or positive.',
  ),
  'footer_links?': 'unknown',
  'gdpr_compliance?': type('boolean').describe(
    "When enabled, all the events caused by a user will be deleted upon the user's deletion.",
  ),
  'impersonation?': type('boolean').describe('Globally enable/disable impersonation.'),
  'impersonation_require_reason?': type('boolean').describe(
    'Require administrators to provide a reason for impersonating a user.',
  ),
  'default_token_duration?': type('string').describe('Default token duration'),
  'default_token_length?': type('number.integer >= 1 & number.integer <= 2147483647').describe(
    'Default token length',
  ),
  'pagination_default_page_size?': type(
    'number.integer >= 0 & number.integer <= 2147483647',
  ).describe('Default page size for API responses, if no size was requested.'),
  'pagination_max_page_size?': type('number.integer >= 0 & number.integer <= 2147483647').describe(
    'Maximum page size',
  ),
  flags: type({
    core_default_app_access: type('boolean').describe(
      'Applications with no policies bound can be accessed by any user.',
    ),
    enterprise_audit_include_expanded_diff: type('boolean').describe(
      'Include additional information in audit logs, may incur a performance penalty.',
    ),
    flows_continuous_login: type('boolean').describe(
      'Upon successful authentication, re-start authentication in other open tabs.',
    ),
    rbac_custom_permissions: type('boolean').describe(
      'Let permission checks decide API access. While enabled, every API request costs an additional database query.',
    ),
  }),
})
  .describe('Settings Serializer')
  .configure({ ref: 'Settings' })

export type Settings = typeof SettingsSchema.infer

export const SettingsRequestSchema = type({
  'avatars?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Configure how authentik should show avatars for users.'),
  'base_url?': type('string.url')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      'Configure the base URL under which this authentik instance is reachable, e.g. https://authentik.company',
    ),
  'default_user_change_name?': type('boolean').describe(
    'Enable the ability for users to change their name.',
  ),
  'default_user_change_email?': type('boolean').describe(
    'Enable the ability for users to change their email address.',
  ),
  'default_user_change_username?': type('boolean').describe(
    'Enable the ability for users to change their username.',
  ),
  'event_retention?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      'Events will be deleted after this duration.(Format: weeks=3;days=2;hours=3,seconds=2).',
    ),
  'reputation_lower_limit?': type('number.integer >= -2147483648 & number.integer <= 0').describe(
    'Reputation cannot decrease lower than this value. Zero or negative.',
  ),
  'reputation_upper_limit?': type('number.integer >= 0 & number.integer <= 2147483647').describe(
    'Reputation cannot increase higher than this value. Zero or positive.',
  ),
  'footer_links?': 'unknown',
  'gdpr_compliance?': type('boolean').describe(
    "When enabled, all the events caused by a user will be deleted upon the user's deletion.",
  ),
  'impersonation?': type('boolean').describe('Globally enable/disable impersonation.'),
  'impersonation_require_reason?': type('boolean').describe(
    'Require administrators to provide a reason for impersonating a user.',
  ),
  'default_token_duration?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Default token duration'),
  'default_token_length?': type('number.integer >= 1 & number.integer <= 2147483647').describe(
    'Default token length',
  ),
  'pagination_default_page_size?': type(
    'number.integer >= 0 & number.integer <= 2147483647',
  ).describe('Default page size for API responses, if no size was requested.'),
  'pagination_max_page_size?': type('number.integer >= 0 & number.integer <= 2147483647').describe(
    'Maximum page size',
  ),
  flags: type({
    core_default_app_access: type('boolean').describe(
      'Applications with no policies bound can be accessed by any user.',
    ),
    enterprise_audit_include_expanded_diff: type('boolean').describe(
      'Include additional information in audit logs, may incur a performance penalty.',
    ),
    flows_continuous_login: type('boolean').describe(
      'Upon successful authentication, re-start authentication in other open tabs.',
    ),
    rbac_custom_permissions: type('boolean').describe(
      'Let permission checks decide API access. While enabled, every API request costs an additional database query.',
    ),
  }),
})
  .describe('Settings Serializer')
  .configure({ ref: 'SettingsRequest' })

export type SettingsRequest = typeof SettingsRequestSchema.infer

export const SourceStageRequestSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  source: 'string.uuid',
  'resume_timeout?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      'Amount of time a user can take to return from the source to continue the flow (Format: hours=-1;minutes=-2;seconds=-3)',
    ),
  'resume_on_match_failures?': type(ResumeOnMatchFailuresEnumSchema)
    .array()
    .describe('Source matching failure reasons for which the flow should resume.'),
})
  .describe('SourceStage Serializer')
  .configure({ ref: 'SourceStageRequest' })

export type SourceStageRequest = typeof SourceStageRequestSchema.infer

export const StaticDeviceRequestSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('The human-readable name of this device.'),
})
  .describe('Serializer for static authenticator devices')
  .configure({ ref: 'StaticDeviceRequest' })

export type StaticDeviceRequest = typeof StaticDeviceRequestSchema.infer

export const SyncObjectModelEnumSchema = type(
  "'authentik.core.models.User' | 'authentik.core.models.Group'",
).configure({ ref: 'SyncObjectModelEnum' })

export type SyncObjectModelEnum = typeof SyncObjectModelEnumSchema.infer

export const SyncObjectRequestSchema = type({
  sync_object_model: SyncObjectModelEnumSchema,
  sync_object_id: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'override_dry_run?': 'boolean',
})
  .describe('Sync object serializer')
  .configure({ ref: 'SyncObjectRequest' })

export type SyncObjectRequest = typeof SyncObjectRequestSchema.infer

export const SyncObjectResultSchema = type({ messages: type(LogEventSchema).array() })
  .describe('Result of a single object sync')
  .configure({ ref: 'SyncObjectResult' })

export type SyncObjectResult = typeof SyncObjectResultSchema.infer

export const SyncStatusSchema = type({
  is_running: 'boolean',
  'last_successful_sync?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'last_sync_status?': TaskAggregatedStatusEnumSchema,
})
  .describe('Provider/source sync status')
  .configure({ ref: 'SyncStatus' })

export type SyncStatus = typeof SyncStatusSchema.infer

export const SystemInfoSchema = type({
  http_headers: type({ '[string]': 'string' }).describe('Get HTTP Request headers'),
  http_host: type('string').describe('Get HTTP host'),
  http_is_secure: type('boolean').describe('Get HTTP Secure flag'),
  runtime: type({
    python_version: 'string',
    environment: 'string',
    architecture: 'string',
    platform: 'string',
    uname: 'string',
    openssl_version: 'string',
    openssl_fips_enabled: 'boolean | null',
    authentik_version: 'string',
  }).describe('Get versions'),
  brand: type('string').describe('Currently active brand'),
  server_time: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Current server time'),
  embedded_outpost_disabled: type('boolean').describe('Whether the embedded outpost is disabled'),
  embedded_outpost_host: type('string').describe('Get the FQDN configured on the embedded outpost'),
  base_url: type('string').describe('Configured external base URL. Can be empty'),
  postgresql: type(
    type({
      version: 'string',
      jit: 'string',
      jit_source: 'string',
      ssl: 'boolean',
      ssl_version: 'string | null',
      ssl_cipher: 'string | null',
    }),
  )
    .or('null')
    .describe("PostgreSQL information for this request's database connection"),
})
  .describe('Get system information.')
  .configure({ ref: 'SystemInfo' })

export type SystemInfo = typeof SystemInfoSchema.infer

export const TOTPDeviceRequestSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('The human-readable name of this device.'),
})
  .describe('Serializer for totp authenticator devices')
  .configure({ ref: 'TOTPDeviceRequest' })

export type TOTPDeviceRequest = typeof TOTPDeviceRequestSchema.infer

export const TelegramAuthRequestSchema = type({
  id: 'number.integer',
  'first_name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
  'last_name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
  'username?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
  'photo_url?': type('string.url').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  auth_date: 'number.integer',
  hash: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
}).configure({ ref: 'TelegramAuthRequest' })

export type TelegramAuthRequest = typeof TelegramAuthRequestSchema.infer

export const TelegramSourcePropertyMappingRequestSchema = type({
  'managed?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  )
    .or('null')
    .describe(
      'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
    ),
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  expression: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
})
  .describe('TelegramSourcePropertyMapping Serializer')
  .configure({ ref: 'TelegramSourcePropertyMappingRequest' })

export type TelegramSourcePropertyMappingRequest =
  typeof TelegramSourcePropertyMappingRequestSchema.infer

export const TelegramSourceRequestSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe("Source's display Name."),
  slug: type('string')
    .and(/^[-a-zA-Z0-9_]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Internal source name, used in URLs.'),
  'enabled?': 'boolean',
  'promoted?': type('boolean').describe(
    'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
  ),
  'authentication_flow?': type('string.uuid | null').describe(
    'Flow to use when authenticating existing users.',
  ),
  'enrollment_flow?': type('string.uuid | null').describe('Flow to use when enrolling new users.'),
  'user_property_mappings?': 'string.uuid[]',
  'group_property_mappings?': 'string.uuid[]',
  'policy_engine_mode?': PolicyEngineModeSchema,
  'user_matching_mode?': UserMatchingModeEnumSchema.describe(
    'How the source determines if an existing user should be authenticated or a new user enrolled.',
  ),
  'user_path_template?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'icon?': 'string',
  bot_username: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Telegram bot username'),
  bot_token: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Telegram bot token'),
  'request_message_access?': type('boolean').describe(
    'Request access to send messages from your bot.',
  ),
  pre_authentication_flow: type('string.uuid').describe('Flow used before authentication.'),
})
  .describe('Source Serializer')
  .configure({ ref: 'TelegramSourceRequest' })

export type TelegramSourceRequest = typeof TelegramSourceRequestSchema.infer

export const TokenRequestSchema = type({
  'managed?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  )
    .or('null')
    .describe(
      'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
    ),
  identifier: type('string')
    .and(/^[-a-zA-Z0-9_]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
  'intent?': IntentEnumSchema,
  'user?': 'number.integer',
  'description?': 'string',
  'expires?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'expiring?': 'boolean',
})
  .describe('Token Serializer')
  .configure({ ref: 'TokenRequest' })

export type TokenRequest = typeof TokenRequestSchema.infer

export const TokenSetKeyRequestSchema = type({
  key: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
})
  .describe("Set token's key")
  .configure({ ref: 'TokenSetKeyRequest' })

export type TokenSetKeyRequest = typeof TokenSetKeyRequestSchema.infer

export const TokenViewSchema = type({ key: 'string' })
  .describe("Show token's current key")
  .configure({ ref: 'TokenView' })

export type TokenView = typeof TokenViewSchema.infer

export const WSFederationProviderRequestSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'authentication_flow?': type('string.uuid | null').describe(
    'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
  ),
  authorization_flow: type('string.uuid').describe('Flow used when authorizing this provider.'),
  invalidation_flow: type('string.uuid').describe('Flow used ending the session from a provider.'),
  'property_mappings?': 'string.uuid[]',
  reply_url: type('string.url').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  wtrealm: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'assertion_valid_not_before?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      'Assertion valid not before current time + this value (Format: hours=-1;minutes=-2;seconds=-3).',
    ),
  'assertion_valid_not_on_or_after?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      'Assertion not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
    ),
  'session_valid_not_on_or_after?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      'Session not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
    ),
  'name_id_mapping?': type('string.uuid | null').describe(
    'Configure how the NameID value will be created. When left empty, the NameIDPolicy of the incoming request will be considered',
  ),
  'authn_context_class_ref_mapping?': type('string.uuid | null').describe(
    'Configure how the AuthnContextClassRef value will be created. When left empty, the AuthnContextClassRef will be set based on which authentication methods the user used to authenticate.',
  ),
  'saml_version?': WSFedSAMLVersionEnumSchema.describe(
    'SAML assertion version to issue in the security token. Microsoft Entra ID and classic ADFS-style relying parties typically require SAML 1.1.',
  ),
  'digest_algorithm?': DigestAlgorithmEnumSchema,
  'signature_algorithm?': SignatureAlgorithmEnumSchema,
  'signing_kp?': type('string.uuid | null').describe(
    'Keypair used to sign outgoing Responses going to the Service Provider.',
  ),
  'encryption_kp?': type('string.uuid | null').describe(
    'When selected, incoming assertions are encrypted by the IdP using the public key of the encryption keypair. The assertion is decrypted by the SP using the the private key.',
  ),
  'encryption_algorithm?': EncryptionAlgorithmEnumSchema.describe(
    'Block cipher used to encrypt the assertion.',
  ),
  'sign_assertion?': 'boolean',
  'sign_logout_request?': 'boolean',
  'default_name_id_policy?': SAMLNameIDPolicyEnumSchema,
})
  .describe('WSFederationProvider Serializer')
  .configure({ ref: 'WSFederationProviderRequest' })

export type WSFederationProviderRequest = typeof WSFederationProviderRequestSchema.infer

export const ModelRequestSchema = type(
  type(
    type(
      type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(GoogleWorkspaceProviderRequestSchema).and({
                      provider_model:
                        "'authentik_providers_google_workspace.googleworkspaceprovider'",
                    }),
                  ).or(
                    type(LDAPProviderRequestSchema).and({
                      provider_model: "'authentik_providers_ldap.ldapprovider'",
                    }),
                  ),
                ).or(
                  type(MicrosoftEntraProviderRequestSchema).and({
                    provider_model: "'authentik_providers_microsoft_entra.microsoftentraprovider'",
                  }),
                ),
              ).or(
                type(OAuth2ProviderRequestSchema).and({
                  provider_model: "'authentik_providers_oauth2.oauth2provider'",
                }),
              ),
            ).or(
              type(ProxyProviderRequestSchema).and({
                provider_model: "'authentik_providers_proxy.proxyprovider'",
              }),
            ),
          ).or(
            type(RACProviderRequestSchema).and({
              provider_model: "'authentik_providers_rac.racprovider'",
            }),
          ),
        ).or(
          type(RadiusProviderRequestSchema).and({
            provider_model: "'authentik_providers_radius.radiusprovider'",
          }),
        ),
      ).or(
        type(SAMLProviderRequestSchema).and({
          provider_model: "'authentik_providers_saml.samlprovider'",
        }),
      ),
    ).or(
      type(SCIMProviderRequestSchema).and({
        provider_model: "'authentik_providers_scim.scimprovider'",
      }),
    ),
  ).or(
    type(SSFProviderRequestSchema).and({ provider_model: "'authentik_providers_ssf.ssfprovider'" }),
  ),
)
  .or(
    type(WSFederationProviderRequestSchema).and({
      provider_model: "'authentik_providers_ws_federation.wsfederationprovider'",
    }),
  )
  .configure({ ref: 'modelRequest' })

export type ModelRequest = typeof ModelRequestSchema.infer

export const TransactionPolicyBindingRequestSchema = type({
  'policy?': 'string.uuid | null',
  'group?': 'string.uuid | null',
  'user?': 'number.integer | null',
  'negate?': type('boolean').describe(
    'Negates the outcome of the policy. Messages are unaffected.',
  ),
  'enabled?': 'boolean',
  'dry_run?': type('boolean').describe('Execute the policy but ignore its result.'),
  order: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'timeout?': type('number.integer >= 0 & number.integer <= 2147483647').describe(
    'Timeout after which Policy execution is terminated.',
  ),
  'failure_result?': type('boolean').describe('Result if the Policy execution fails.'),
})
  .describe('PolicyBindingSerializer which does not require target as target is set implicitly')
  .configure({ ref: 'TransactionPolicyBindingRequest' })

export type TransactionPolicyBindingRequest = typeof TransactionPolicyBindingRequestSchema.infer

export const TransactionApplicationRequestSchema = type({
  app: ApplicationRequestSchema,
  provider_model: ProviderModelEnumSchema,
  provider: ModelRequestSchema,
  'policy_bindings?': type(TransactionPolicyBindingRequestSchema).array(),
})
  .describe('Serializer for creating a provider and an application in one transaction')
  .configure({ ref: 'TransactionApplicationRequest' })

export type TransactionApplicationRequest = typeof TransactionApplicationRequestSchema.infer

export const TransactionApplicationResponseSchema = type({ applied: 'boolean', logs: 'string[]' })
  .describe('Transactional creation response')
  .configure({ ref: 'TransactionApplicationResponse' })

export type TransactionApplicationResponse = typeof TransactionApplicationResponseSchema.infer

export const TypeCreateSchema = type({
  name: 'string',
  description: 'string',
  component: 'string',
  model_name: 'string',
  'icon_url?': 'string',
  'icon_themed_urls?': type(ThemedUrlsSchema).or('null'),
  'requires_enterprise?': 'boolean',
  'deprecated?': 'boolean',
})
  .describe('Types of an object that can be created')
  .configure({ ref: 'TypeCreate' })

export type TypeCreate = typeof TypeCreateSchema.infer

export const UniquePasswordPolicyRequestSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'execution_logging?': type('boolean').describe(
    'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
  ),
  'password_field?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Field key to check, field keys defined in Prompt stages are available.'),
  'num_historical_passwords?': type('number.integer >= 0 & number.integer <= 2147483647').describe(
    'Number of passwords to check against.',
  ),
})
  .describe('Password Uniqueness Policy Serializer')
  .configure({ ref: 'UniquePasswordPolicyRequest' })

export type UniquePasswordPolicyRequest = typeof UniquePasswordPolicyRequestSchema.infer

export const UpdateVersionReasonSchema = type("'bugfix' | 'feature' | 'security' | 'other'")
  .describe('Reason why an authentik update was released')
  .configure({ ref: 'UpdateVersionReason' })

export type UpdateVersionReason = typeof UpdateVersionReasonSchema.infer

export const UpdateVersionInfoSchema = type({
  version: 'string',
  changelog: 'string',
  changelog_url: type('string.url')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 2083 || ctx.mustBe('at most 2083 characters')),
  reason: UpdateVersionReasonSchema,
  'valid?': 'boolean',
}).configure({ ref: 'UpdateVersionInfo' })

export type UpdateVersionInfo = typeof UpdateVersionInfoSchema.infer

export const UsageEnumSchema = type("'media'").configure({ ref: 'UsageEnum' })

export type UsageEnum = typeof UsageEnumSchema.infer

export const UsedByActionEnumSchema = type(
  "'cascade' | 'cascade_many' | 'set_null' | 'set_default' | 'left_dangling'",
).configure({ ref: 'UsedByActionEnum' })

export type UsedByActionEnum = typeof UsedByActionEnumSchema.infer

export const UsedBySchema = type({
  app: 'string',
  model_name: 'string',
  pk: 'string',
  name: 'string',
  action: UsedByActionEnumSchema,
})
  .describe('A list of all objects referencing the queried object')
  .configure({ ref: 'UsedBy' })

export type UsedBy = typeof UsedBySchema.infer

export const UserAccountLockdownRequestSchema = type({
  'user?': type('number.integer | null').describe(
    'User to lock. If omitted, locks the current user (self-service).',
  ),
})
  .describe('Choose the target account before starting the lockdown flow.')
  .configure({ ref: 'UserAccountLockdownRequest' })

export type UserAccountLockdownRequest = typeof UserAccountLockdownRequestSchema.infer

export const UserAccountRequestSchema = type({ pk: 'number.integer' })
  .describe('Account adding/removing operations')
  .configure({ ref: 'UserAccountRequest' })

export type UserAccountRequest = typeof UserAccountRequestSchema.infer

export const UserAccountSerializerForRoleRequestSchema = type({ pk: 'number.integer' })
  .describe('Account adding/removing operations')
  .configure({ ref: 'UserAccountSerializerForRoleRequest' })

export type UserAccountSerializerForRoleRequest =
  typeof UserAccountSerializerForRoleRequestSchema.infer

export const UserDeleteStageRequestSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
})
  .describe('UserDeleteStage Serializer')
  .configure({ ref: 'UserDeleteStageRequest' })

export type UserDeleteStageRequest = typeof UserDeleteStageRequestSchema.infer

export const UserExpirationRuleUserSchema = type({
  pk: 'number.integer',
  username: 'string',
  name: 'string',
})
  .describe("Base serializer class which doesn't implement create/update methods")
  .configure({ ref: 'UserExpirationRuleUser' })

export type UserExpirationRuleUser = typeof UserExpirationRuleUserSchema.infer

export const UserExpirationRulePendingPreviewSchema = type({
  id: 'string.uuid',
  user: UserExpirationRuleUserSchema,
  previous_action: OffboardingActionEnumSchema,
  action: type(OffboardingActionEnumSchema).or('null'),
  previous_scheduled_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  scheduled_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  previous_revoke_sessions: 'boolean',
  revoke_sessions: 'boolean | null',
  previous_revoke_tokens: 'boolean',
  revoke_tokens: 'boolean | null',
})
  .describe("Base serializer class which doesn't implement create/update methods")
  .configure({ ref: 'UserExpirationRulePendingPreview' })

export type UserExpirationRulePendingPreview = typeof UserExpirationRulePendingPreviewSchema.infer

export const UserExpirationRulePendingPreviewGroupSchema = type({
  count: 'number.integer',
  offboardings: type(UserExpirationRulePendingPreviewSchema).array(),
})
  .describe("Base serializer class which doesn't implement create/update methods")
  .configure({ ref: 'UserExpirationRulePendingPreviewGroup' })

export type UserExpirationRulePendingPreviewGroup =
  typeof UserExpirationRulePendingPreviewGroupSchema.infer

export const UserExpirationRulePreviewSchema = type({
  count: 'number.integer',
  users: type(UserExpirationRuleUserSchema).array(),
  updated: UserExpirationRulePendingPreviewGroupSchema,
  taken_over: UserExpirationRulePendingPreviewGroupSchema,
  removed: UserExpirationRulePendingPreviewGroupSchema,
})
  .describe("Base serializer class which doesn't implement create/update methods")
  .configure({ ref: 'UserExpirationRulePreview' })

export type UserExpirationRulePreview = typeof UserExpirationRulePreviewSchema.infer

export const UserExpirationRuleRequestSchema = type({
  'pk?': 'string.uuid',
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'enabled?': 'boolean',
  'activity_basis?': ActivityBasisEnumSchema.describe(
    'Measure inactivity from the last login or successful user activity.',
  ),
  'group?': type('string.uuid | null').describe(
    'Only expire members of this group (including descendant groups). Leave empty to apply to every user.',
  ),
  'user_types?': type(UserTypeEnumSchema)
    .array()
    .describe('Only expire users of these types. Service accounts are excluded by default.'),
  'inactivity_duration?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('How long a user may be inactive before they are expired.'),
  'action?': OffboardingActionEnumSchema,
  'revoke_sessions?': 'boolean',
  'revoke_tokens?': 'boolean',
  'warn_before?': type('string | null').describe(
    'Schedule the offboarding and notify the user this long before they expire. Leave empty to expire users without warning.',
  ),
  'notification_transports?': type('string.uuid[]').describe(
    'Select which transports should be used to warn the user. If none are selected, the notification will only be shown in the authentik UI.',
  ),
  'exclude_superusers?': type('boolean').describe('Never expire members of a superuser group.'),
  'policy_engine_mode?': PolicyEngineModeSchema,
})
  .describe(
    'Mixin to validate that a valid enterprise license\nexists before allowing to save the object',
  )
  .configure({ ref: 'UserExpirationRuleRequest' })

export type UserExpirationRuleRequest = typeof UserExpirationRuleRequestSchema.infer

export const UserKerberosSourceConnectionRequestSchema = type({
  source: 'string.uuid',
  identifier: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
})
  .describe('User source connection')
  .configure({ ref: 'UserKerberosSourceConnectionRequest' })

export type UserKerberosSourceConnectionRequest =
  typeof UserKerberosSourceConnectionRequestSchema.infer

export const UserLDAPSourceConnectionRequestSchema = type({
  source: 'string.uuid',
  identifier: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
})
  .describe('User source connection')
  .configure({ ref: 'UserLDAPSourceConnectionRequest' })

export type UserLDAPSourceConnectionRequest = typeof UserLDAPSourceConnectionRequestSchema.infer

export const UserLoginStageRequestSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'session_duration?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      'Determines how long a session lasts. Default of 0 means that the sessions lasts until the browser is closed. (Format: hours=-1;minutes=-2;seconds=-3)',
    ),
  'terminate_other_sessions?': type('boolean').describe(
    'Terminate all other sessions of the user logging in.',
  ),
  'remember_me_offset?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      'Offset the session will be extended by when the user picks the remember me option. Default of 0 means that the remember me option will not be shown. (Format: hours=-1;minutes=-2;seconds=-3)',
    ),
  'network_binding?': NetworkBindingEnumSchema.describe(
    'Bind sessions created by this stage to the configured network',
  ),
  'geoip_binding?': GeoipBindingEnumSchema.describe(
    'Bind sessions created by this stage to the configured GeoIP location',
  ),
  'remember_device?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      'When set to a non-zero value, authentik will save a cookie with a longer expiry,to remember the device the user is logging in from. (Format: hours=-1;minutes=-2;seconds=-3)',
    ),
})
  .describe('UserLoginStage Serializer')
  .configure({ ref: 'UserLoginStageRequest' })

export type UserLoginStageRequest = typeof UserLoginStageRequestSchema.infer

export const UserLogoutStageRequestSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
})
  .describe('UserLogoutStage Serializer')
  .configure({ ref: 'UserLogoutStageRequest' })

export type UserLogoutStageRequest = typeof UserLogoutStageRequestSchema.infer

export const UserOAuthSourceConnectionRequestSchema = type({
  source: 'string.uuid',
  identifier: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'access_token?': 'string | null',
  'expires?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})
  .describe('User source connection')
  .configure({ ref: 'UserOAuthSourceConnectionRequest' })

export type UserOAuthSourceConnectionRequest = typeof UserOAuthSourceConnectionRequestSchema.infer

export const UserOffboardingRequestSchema = type({
  user: 'number.integer',
  scheduled_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Absolute time at which the offboarding action is executed.'),
  'action?': OffboardingActionEnumSchema,
  'revoke_sessions?': type('boolean').describe(
    "Revoke all of the user's sessions when offboarding.",
  ),
  'revoke_tokens?': type('boolean').describe("Revoke all of the user's tokens when offboarding."),
})
  .describe(
    'Mixin to validate that a valid enterprise license\nexists before allowing to save the object',
  )
  .configure({ ref: 'UserOffboardingRequest' })

export type UserOffboardingRequest = typeof UserOffboardingRequestSchema.infer

export const UserPasswordHashSetRequestSchema = type({
  password: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'override?': type('boolean').describe(
    "Import a valid password hash even when its parameters do not match authentik's current password hashing settings.",
  ),
})
  .describe("Payload to set a users' password hash directly")
  .configure({ ref: 'UserPasswordHashSetRequest' })

export type UserPasswordHashSetRequest = typeof UserPasswordHashSetRequestSchema.infer

export const UserPasswordSetRequestSchema = type({
  password: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
})
  .describe("Payload to set a users' password directly")
  .configure({ ref: 'UserPasswordSetRequest' })

export type UserPasswordSetRequest = typeof UserPasswordSetRequestSchema.infer

export const UserPathSchema = type({ paths: 'string[]' }).configure({ ref: 'UserPath' })

export type UserPath = typeof UserPathSchema.infer

export const UserPlexSourceConnectionRequestSchema = type({
  source: 'string.uuid',
  identifier: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  plex_token: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
})
  .describe('User source connection')
  .configure({ ref: 'UserPlexSourceConnectionRequest' })

export type UserPlexSourceConnectionRequest = typeof UserPlexSourceConnectionRequestSchema.infer

export const UserRecoveryEmailRequestSchema = type({
  'token_duration?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  email_stage: 'string.uuid',
})
  .describe('Payload to create and email a recovery link')
  .configure({ ref: 'UserRecoveryEmailRequest' })

export type UserRecoveryEmailRequest = typeof UserRecoveryEmailRequestSchema.infer

export const UserRecoveryLinkRequestSchema = type({
  'token_duration?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
})
  .describe('Payload to create a recovery link')
  .configure({ ref: 'UserRecoveryLinkRequest' })

export type UserRecoveryLinkRequest = typeof UserRecoveryLinkRequestSchema.infer

export const UserRequestSchema = type({
  username: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters')),
  name: type('string').describe("User's display name."),
  'is_active?': type('boolean').describe(
    'Designates whether this user should be treated as active. Unselect this instead of deleting accounts.',
  ),
  'last_login?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'groups?': 'string.uuid[]',
  'roles?': 'string.uuid[]',
  'email?': type('string.email').narrow(
    (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
  ),
  'attributes?': type({ '[string]': 'unknown' }),
  'path?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'type?': UserTypeEnumSchema,
})
  .describe('User Serializer')
  .configure({ ref: 'UserRequest' })

export type UserRequest = typeof UserRequestSchema.infer

export const UserSAMLSourceConnectionRequestSchema = type({
  source: 'string.uuid',
  identifier: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
})
  .describe('User source connection')
  .configure({ ref: 'UserSAMLSourceConnectionRequest' })

export type UserSAMLSourceConnectionRequest = typeof UserSAMLSourceConnectionRequestSchema.infer

export const UserServiceAccountRequestSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'create_group?': 'boolean',
  'expiring?': 'boolean',
  'expires?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('If not provided, valid for 360 days'),
})
  .describe('Payload to create a service account')
  .configure({ ref: 'UserServiceAccountRequest' })

export type UserServiceAccountRequest = typeof UserServiceAccountRequestSchema.infer

export const UserServiceAccountResponseSchema = type({
  username: 'string',
  token: 'string',
  user_uid: 'string',
  user_pk: 'number.integer',
  'group_pk?': 'string',
}).configure({ ref: 'UserServiceAccountResponse' })

export type UserServiceAccountResponse = typeof UserServiceAccountResponseSchema.infer

export const UserSettingSchema = type({
  object_uid: 'string',
  component: 'string',
  title: 'string',
  'configure_url?': 'string',
  'icon_url?': 'string',
  'icon_themed_urls?': type(ThemedUrlsSchema).or('null'),
})
  .describe('Serializer for User settings for stages and sources')
  .configure({ ref: 'UserSetting' })

export type UserSetting = typeof UserSettingSchema.infer

export const UserSourceConnectionRequestSchema = type({
  source: 'string.uuid',
  identifier: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
})
  .describe('User source connection')
  .configure({ ref: 'UserSourceConnectionRequest' })

export type UserSourceConnectionRequest = typeof UserSourceConnectionRequestSchema.infer

export const UserSwitchActionEnumSchema = type("'add' | 'switch'").configure({
  ref: 'UserSwitchActionEnum',
})

export type UserSwitchActionEnum = typeof UserSwitchActionEnumSchema.infer

export const UserSwitchRequestSchema = type({
  'action?': UserSwitchActionEnumSchema,
  'user_pk?': 'number.integer',
})
  .describe('Request to add or switch users in the current browser.')
  .configure({ ref: 'UserSwitchRequest' })

export type UserSwitchRequest = typeof UserSwitchRequestSchema.infer

export const UserSwitchResponseSchema = type({ redirect: 'string' })
  .describe('Redirect returned after planning a user switch.')
  .configure({ ref: 'UserSwitchResponse' })

export type UserSwitchResponse = typeof UserSwitchResponseSchema.infer

export const UserTelegramSourceConnectionRequestSchema = type({
  source: 'string.uuid',
  identifier: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
})
  .describe('User source connection')
  .configure({ ref: 'UserTelegramSourceConnectionRequest' })

export type UserTelegramSourceConnectionRequest =
  typeof UserTelegramSourceConnectionRequestSchema.infer

export const UserWriteStageRequestSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'user_creation_mode?': UserCreationModeEnumSchema,
  'create_users_as_inactive?': type('boolean').describe(
    'When set, newly created users are inactive and cannot login.',
  ),
  'create_users_group?': type('string.uuid | null').describe(
    'Optionally add newly created users to this group.',
  ),
  'user_type?': UserTypeEnumSchema,
  'user_path_template?': 'string',
})
  .describe('UserWriteStage Serializer')
  .configure({ ref: 'UserWriteStageRequest' })

export type UserWriteStageRequest = typeof UserWriteStageRequestSchema.infer

export const ValidationErrorSchema = type({ 'non_field_errors?': 'string[]', 'code?': 'string' })
  .narrow((data) =>
    Object.entries(data).every(
      ([key, value]) => ['non_field_errors', 'code'].includes(key) || type('unknown').allows(value),
    ),
  )
  .describe('Validation Error')
  .configure({ ref: 'ValidationError' })

export type ValidationError = typeof ValidationErrorSchema.infer

export const VersionSchema = type({
  version_current: type('string').describe('Get current version'),
  version_latest: UpdateVersionInfoSchema,
  build_hash: type('string').describe('Get build hash, if version is not latest or released'),
  outdated: type('boolean').describe("Check if we're running the latest version"),
  outpost_outdated: type('boolean').describe(
    'Check if any outpost is outdated/has a version mismatch',
  ),
})
  .describe('Get running and latest version.')
  .configure({ ref: 'Version' })

export type Version = typeof VersionSchema.infer

export const VersionHistorySchema = type({
  id: 'number.integer',
  timestamp: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  version: 'string',
  build: 'string',
})
  .describe('VersionHistory Serializer')
  .configure({ ref: 'VersionHistory' })

export type VersionHistory = typeof VersionHistorySchema.infer

export const WebAuthnDeviceRequestSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters')),
})
  .describe('Serializer for WebAuthn authenticator devices')
  .configure({ ref: 'WebAuthnDeviceRequest' })

export type WebAuthnDeviceRequest = typeof WebAuthnDeviceRequestSchema.infer

export const WorkerSchema = type({
  worker_id: 'string',
  version: 'string',
  version_matching: 'boolean',
}).configure({ ref: 'Worker' })

export type Worker = typeof WorkerSchema.infer

export const QueryNameParamsSchema = resolver(type('string'))
export const QueryPaginationOrderingParamsSchema = resolver(type('string'))
export const QueryPaginationPageParamsSchema = resolver(
  type('string').pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  }),
)
export const QueryPaginationPageSizeParamsSchema = resolver(
  type('string').pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  }),
)
export const QuerySearchParamsSchema = resolver(type('string'))

export const AuthentikSecurityScheme = { type: 'http', scheme: 'bearer' }
export const AuthentikDeviceAuthSecurityScheme = { type: 'http', scheme: 'bearer+agent' }
export const AuthentikDeviceEnrollSecurityScheme = { type: 'http', scheme: 'bearer' }
export const AuthentikDeviceFederationSecurityScheme = { type: 'http', scheme: 'bearer' }

export const GenericErrorResponseResponse = {
  content: { 'application/json': { schema: resolver(GenericErrorSchema) } },
  description: '',
}
export const ValidationErrorResponseResponse = {
  content: { 'application/json': { schema: resolver(ValidationErrorSchema) } },
  description: '',
}
