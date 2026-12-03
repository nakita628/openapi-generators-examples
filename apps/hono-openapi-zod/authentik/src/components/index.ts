import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const ThemedUrlsSchema = z
  .object({
    light: z.string().nullable().exactOptional(),
    dark: z.string().nullable().exactOptional(),
  })
  .meta({ description: 'Themed URLs - maps theme names to URLs for light and dark themes' })
  .meta({ ref: 'ThemedUrls' })

export type ThemedUrls = z.infer<typeof ThemedUrlsSchema>

export const ContextualFlowInfoLayoutEnumSchema = z
  .enum([
    'stacked',
    'content_left',
    'content_right',
    'sidebar_left',
    'sidebar_right',
    'sidebar_left_frame_background',
    'sidebar_right_frame_background',
  ])
  .meta({ ref: 'ContextualFlowInfoLayoutEnum' })

export type ContextualFlowInfoLayoutEnum = z.infer<typeof ContextualFlowInfoLayoutEnumSchema>

export const FlowMessageLevelEnumSchema = z
  .enum(['debug', 'info', 'success', 'warning', 'error'])
  .meta({ ref: 'FlowMessageLevelEnum' })

export type FlowMessageLevelEnum = z.infer<typeof FlowMessageLevelEnumSchema>

export const FlowMessageSchema = z
  .object({ level: FlowMessageLevelEnumSchema, message: z.string() })
  .meta({ description: 'Serializer for a django.contrib.messages message' })
  .meta({ ref: 'FlowMessage' })

export type FlowMessage = z.infer<typeof FlowMessageSchema>

export const ContextualFlowInfoSchema = z
  .object({
    title: z.string().exactOptional(),
    background: z.string().exactOptional(),
    background_themed_urls: ThemedUrlsSchema.nullable().exactOptional(),
    cancel_url: z.string(),
    layout: ContextualFlowInfoLayoutEnumSchema,
    messages: z.array(FlowMessageSchema).exactOptional(),
    continuous_login_hold: z.boolean().exactOptional(),
  })
  .meta({ description: 'Contextual flow information for a challenge' })
  .meta({ ref: 'ContextualFlowInfo' })

export type ContextualFlowInfo = z.infer<typeof ContextualFlowInfoSchema>

export const ErrorDetailSchema = z
  .object({ string: z.string(), code: z.string() })
  .meta({ description: "Serializer for rest_framework's error messages" })
  .meta({ ref: 'ErrorDetail' })

export type ErrorDetail = z.infer<typeof ErrorDetailSchema>

export const AccessDeniedChallengeSchema = z
  .object({
    flow_info: ContextualFlowInfoSchema.exactOptional(),
    component: z.string().default('ak-stage-access-denied').exactOptional(),
    response_errors: z.record(z.string(), z.array(ErrorDetailSchema)).exactOptional(),
    pending_user: z.string(),
    pending_user_avatar: z.string(),
    error_message: z.string().exactOptional(),
  })
  .meta({ description: "Challenge when a flow's active stage calls `stage_invalid()`." })
  .meta({ ref: 'AccessDeniedChallenge' })

export type AccessDeniedChallenge = z.infer<typeof AccessDeniedChallengeSchema>

export const FlowDesignationEnumSchema = z
  .enum([
    'authentication',
    'authorization',
    'invalidation',
    'enrollment',
    'unenrollment',
    'recovery',
    'stage_configuration',
  ])
  .meta({ ref: 'FlowDesignationEnum' })

export type FlowDesignationEnum = z.infer<typeof FlowDesignationEnumSchema>

export const PolicyEngineModeSchema = z.enum(['all', 'any']).meta({ ref: 'PolicyEngineMode' })

export type PolicyEngineMode = z.infer<typeof PolicyEngineModeSchema>

export const FlowLayoutEnumSchema = z
  .enum([
    'stacked',
    'content_left',
    'content_right',
    'sidebar_left',
    'sidebar_right',
    'sidebar_left_frame_background',
    'sidebar_right_frame_background',
  ])
  .meta({ ref: 'FlowLayoutEnum' })

export type FlowLayoutEnum = z.infer<typeof FlowLayoutEnumSchema>

export const DeniedActionEnumSchema = z
  .enum(['message_continue', 'message', 'continue'])
  .meta({ ref: 'DeniedActionEnum' })

export type DeniedActionEnum = z.infer<typeof DeniedActionEnumSchema>

export const FlowSetSchema = z
  .object({
    pk: z.uuid().meta({ readOnly: true }),
    policybindingmodel_ptr_id: z.uuid().meta({ readOnly: true }),
    name: z.string(),
    slug: z
      .string()
      .regex(/^[-a-zA-Z0-9_]+$/)
      .meta({ description: 'Visible in the URL.' }),
    title: z.string().meta({ description: 'Shown as the Title in Flow pages.' }),
    designation: FlowDesignationEnumSchema.meta({
      description:
        'Decides what this Flow is used for. For example, the Authentication flow is redirect to when an un-authenticated user visits authentik.',
    }),
    background_url: z
      .string()
      .meta({ description: 'Get the URL to the background image', readOnly: true }),
    policy_engine_mode: PolicyEngineModeSchema.exactOptional(),
    compatibility_mode: z
      .boolean()
      .meta({
        description:
          'Enable compatibility mode, increases compatibility with password managers on mobile devices.',
      })
      .exactOptional(),
    export_url: z.string().meta({ description: 'Get export URL for flow', readOnly: true }),
    layout: FlowLayoutEnumSchema.exactOptional(),
    denied_action: DeniedActionEnumSchema.meta({
      description: 'Configure what should happen when a flow denies access to a user.',
    }).exactOptional(),
  })
  .meta({ description: 'Stripped down flow serializer' })
  .meta({ ref: 'FlowSet' })

export type FlowSet = z.infer<typeof FlowSetSchema>

export const AccountLockdownStageSchema = z
  .object({
    pk: z.uuid().meta({ readOnly: true }),
    name: z.string(),
    component: z
      .string()
      .meta({
        description: 'Get object type so that we know how to edit the object',
        readOnly: true,
      }),
    verbose_name: z.string().meta({ description: "Return object's verbose_name", readOnly: true }),
    verbose_name_plural: z
      .string()
      .meta({ description: "Return object's plural verbose_name", readOnly: true }),
    meta_model_name: z.string().meta({ description: 'Return internal model name', readOnly: true }),
    flow_set: z.array(FlowSetSchema).meta({ readOnly: true }),
    deactivate_user: z
      .boolean()
      .meta({ description: 'Deactivate the user account (set is_active to False)' })
      .exactOptional(),
    set_unusable_password: z
      .boolean()
      .meta({ description: 'Set an unusable password for the user' })
      .exactOptional(),
    delete_sessions: z
      .boolean()
      .meta({ description: 'Delete all active sessions for the user' })
      .exactOptional(),
    revoke_tokens: z
      .boolean()
      .meta({
        description:
          'Revoke all tokens for the user (API, app password, recovery, verification, OAuth)',
      })
      .exactOptional(),
    self_service_completion_flow: z
      .uuid()
      .nullable()
      .meta({
        description:
          "Flow to redirect users to after self-service lockdown. This flow should not require authentication since the user's session is deleted.",
      })
      .exactOptional(),
  })
  .meta({ description: 'AccountLockdownStage Serializer' })
  .meta({ ref: 'AccountLockdownStage' })

export type AccountLockdownStage = z.infer<typeof AccountLockdownStageSchema>

export const AccountLockdownStageRequestSchema = z
  .object({
    name: z.string().min(1),
    deactivate_user: z
      .boolean()
      .meta({ description: 'Deactivate the user account (set is_active to False)' })
      .exactOptional(),
    set_unusable_password: z
      .boolean()
      .meta({ description: 'Set an unusable password for the user' })
      .exactOptional(),
    delete_sessions: z
      .boolean()
      .meta({ description: 'Delete all active sessions for the user' })
      .exactOptional(),
    revoke_tokens: z
      .boolean()
      .meta({
        description:
          'Revoke all tokens for the user (API, app password, recovery, verification, OAuth)',
      })
      .exactOptional(),
    self_service_completion_flow: z
      .uuid()
      .nullable()
      .meta({
        description:
          "Flow to redirect users to after self-service lockdown. This flow should not require authentication since the user's session is deleted.",
      })
      .exactOptional(),
  })
  .meta({ description: 'AccountLockdownStage Serializer' })
  .meta({ ref: 'AccountLockdownStageRequest' })

export type AccountLockdownStageRequest = z.infer<typeof AccountLockdownStageRequestSchema>

export const ActivityBasisEnumSchema = z
  .enum(['last_login', 'successful_events'])
  .meta({ ref: 'ActivityBasisEnum' })

export type ActivityBasisEnum = z.infer<typeof ActivityBasisEnumSchema>

export const PartialUserSchema = z
  .object({
    pk: z.int().meta({ readOnly: true }),
    username: z
      .string()
      .regex(/^[\w.@+-]+$/)
      .max(150)
      .meta({
        description: 'Required. 150 characters or fewer. Letters, digits and @/./+/-/_ only.',
      }),
    name: z.string().meta({ description: "User's display name." }),
    is_active: z
      .boolean()
      .meta({
        description:
          'Designates whether this user should be treated as active. Unselect this instead of deleting accounts.',
      })
      .exactOptional(),
    last_login: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    email: z.email().max(254).exactOptional(),
    attributes: z.record(z.string(), z.any()).exactOptional(),
    uid: z.string().meta({ readOnly: true }),
  })
  .meta({ description: 'Partial User Serializer, does not include child relations.' })
  .meta({ ref: 'PartialUser' })

export type PartialUser = z.infer<typeof PartialUserSchema>

export const PolicyBehaviorEnumSchema = z
  .enum(['mirror', 'copy', 'none'])
  .meta({ ref: 'PolicyBehaviorEnum' })

export type PolicyBehaviorEnum = z.infer<typeof PolicyBehaviorEnumSchema>

export const AgentSchema = z
  .object({
    pk: z.int().meta({ readOnly: true }),
    username: z
      .string()
      .regex(/^[\w.@+-]+$/)
      .max(150)
      .meta({
        description: 'Required. 150 characters or fewer. Letters, digits and @/./+/-/_ only.',
      }),
    name: z.string().meta({ description: "User's display name." }),
    is_active: z
      .boolean()
      .meta({
        description:
          'Designates whether this user should be treated as active. Unselect this instead of deleting accounts.',
      })
      .exactOptional(),
    last_login: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    email: z.email().max(254).exactOptional(),
    attributes: z.record(z.string(), z.any()).exactOptional(),
    uid: z.string().meta({ readOnly: true }),
    uuid: z.uuid().meta({ readOnly: true }),
    expiring: z.boolean().exactOptional(),
    expires: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    parent: PartialUserSchema.meta({ readOnly: true }),
    policy_behavior: PolicyBehaviorEnumSchema.meta({ readOnly: true }),
    token_identifier: z
      .string()
      .nullable()
      .meta({
        description:
          "Identifier of the agent's API token, so its key can be retrieved/copied later.",
        readOnly: true,
      }),
  })
  .meta({
    description:
      'Mixin to validate that a valid enterprise license\nexists before allowing to save the object',
  })
  .meta({ ref: 'Agent' })

export type Agent = z.infer<typeof AgentSchema>

export const AgentAuthenticationResponseSchema = z
  .object({ url: z.string() })
  .meta({ description: "Base serializer class which doesn't implement create/update methods" })
  .meta({ ref: 'AgentAuthenticationResponse' })

export type AgentAuthenticationResponse = z.infer<typeof AgentAuthenticationResponseSchema>

export const ErrorReportingConfigSchema = z
  .object({
    enabled: z.boolean().meta({ readOnly: true }),
    sentry_dsn: z.string().meta({ readOnly: true }),
    environment: z.string().meta({ readOnly: true }),
    send_pii: z.boolean().meta({ readOnly: true }),
    traces_sample_rate: z.number().meta({ readOnly: true }),
  })
  .meta({ description: 'Config for error reporting' })
  .meta({ ref: 'ErrorReportingConfig' })

export type ErrorReportingConfig = z.infer<typeof ErrorReportingConfigSchema>

export const CapabilitiesEnumSchema = z
  .enum([
    'can_save_media',
    'can_save_reports',
    'can_geo_ip',
    'can_asn',
    'can_impersonate',
    'can_debug',
    'is_enterprise',
    'can_request',
    'can_agent_self_service',
  ])
  .meta({ ref: 'CapabilitiesEnum' })

export type CapabilitiesEnum = z.infer<typeof CapabilitiesEnumSchema>

export const ConfigSchema = z
  .object({
    error_reporting: ErrorReportingConfigSchema,
    capabilities: z.array(CapabilitiesEnumSchema),
    cache_timeout: z.int(),
    cache_timeout_flows: z.int(),
    cache_timeout_policies: z.int(),
    cache_timeout_brands: z.int(),
    cache_timeout_system_settings: z.int(),
  })
  .meta({ description: 'Serialize authentik Config into DRF Object' })
  .meta({ ref: 'Config' })

export type Config = z.infer<typeof ConfigSchema>

export const LicenseStatusEnumSchema = z
  .enum([
    'unlicensed',
    'valid',
    'expired',
    'expiry_soon',
    'limit_exceeded_admin',
    'limit_exceeded_user',
    'read_only',
  ])
  .meta({ ref: 'LicenseStatusEnum' })

export type LicenseStatusEnum = z.infer<typeof LicenseStatusEnumSchema>

export const AgentConfigSchema = z
  .object({
    device_id: z.string().meta({ readOnly: true }),
    refresh_interval: z.int().meta({ readOnly: true }),
    authorization_flow: z.string().nullable().meta({ readOnly: true }),
    jwks_auth: z.record(z.string(), z.any()).meta({ readOnly: true }),
    jwks_challenge: z.record(z.string(), z.any()).nullable().meta({ readOnly: true }),
    nss_uid_offset: z.int(),
    nss_gid_offset: z.int(),
    auth_terminate_session_on_expiry: z.boolean(),
    system_config: ConfigSchema.meta({ readOnly: true }),
    license_status: LicenseStatusEnumSchema.nullable().meta({ readOnly: true }),
  })
  .meta({ description: "Base serializer class which doesn't implement create/update methods" })
  .meta({ ref: 'AgentConfig' })

export type AgentConfig = z.infer<typeof AgentConfigSchema>

export const AgentConnectorSchema = z
  .object({
    connector_uuid: z.uuid().exactOptional(),
    name: z.string(),
    enabled: z.boolean().exactOptional(),
    component: z
      .string()
      .meta({
        description: 'Get object component so that we know how to edit the object',
        readOnly: true,
      }),
    verbose_name: z.string().meta({ description: "Return object's verbose_name", readOnly: true }),
    verbose_name_plural: z
      .string()
      .meta({ description: "Return object's plural verbose_name", readOnly: true }),
    meta_model_name: z.string().meta({ description: 'Return internal model name', readOnly: true }),
    snapshot_expiry: z.string().exactOptional(),
    auth_session_duration: z.string().exactOptional(),
    auth_terminate_session_on_expiry: z.boolean().exactOptional(),
    refresh_interval: z.string().exactOptional(),
    authorization_flow: z.uuid().nullable().exactOptional(),
    nss_uid_offset: z.int().min(0).max(2147483647).exactOptional(),
    nss_gid_offset: z.int().min(0).max(2147483647).exactOptional(),
    challenge_key: z.uuid().nullable().exactOptional(),
    challenge_idle_timeout: z.string().exactOptional(),
    challenge_trigger_check_in: z.boolean().exactOptional(),
    jwt_federation_providers: z.array(z.int()).exactOptional(),
  })
  .meta({ ref: 'AgentConnector' })

export type AgentConnector = z.infer<typeof AgentConnectorSchema>

export const AgentConnectorRequestSchema = z
  .object({
    connector_uuid: z.uuid().exactOptional(),
    name: z.string().min(1),
    enabled: z.boolean().exactOptional(),
    snapshot_expiry: z.string().min(1).exactOptional(),
    auth_session_duration: z.string().min(1).exactOptional(),
    auth_terminate_session_on_expiry: z.boolean().exactOptional(),
    refresh_interval: z.string().min(1).exactOptional(),
    authorization_flow: z.uuid().nullable().exactOptional(),
    nss_uid_offset: z.int().min(0).max(2147483647).exactOptional(),
    nss_gid_offset: z.int().min(0).max(2147483647).exactOptional(),
    challenge_key: z.uuid().nullable().exactOptional(),
    challenge_idle_timeout: z.string().min(1).exactOptional(),
    challenge_trigger_check_in: z.boolean().exactOptional(),
    jwt_federation_providers: z.array(z.int()).exactOptional(),
  })
  .meta({ ref: 'AgentConnectorRequest' })

export type AgentConnectorRequest = z.infer<typeof AgentConnectorRequestSchema>

export const AgentCreateRequestSchema = z
  .object({
    parent: z.int().nullable().exactOptional(),
    label: z.string().exactOptional(),
    expiring: z.boolean().default(false).exactOptional(),
    expires: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    policy_behavior: PolicyBehaviorEnumSchema.default('mirror').exactOptional(),
  })
  .meta({ description: "Base serializer class which doesn't implement create/update methods" })
  .meta({ ref: 'AgentCreateRequest' })

export type AgentCreateRequest = z.infer<typeof AgentCreateRequestSchema>

export const AgentCreatedSchema = z
  .object({
    agent: AgentSchema.meta({ readOnly: true }),
    token: z.string().meta({ readOnly: true }),
  })
  .meta({
    description:
      'Response returned once when an agent is created, carrying the one-time API token.',
  })
  .meta({ ref: 'AgentCreated' })

export type AgentCreated = z.infer<typeof AgentCreatedSchema>

export const AgentGrantRequestCreateRequestSchema = z
  .object({ pbms: z.array(z.uuid()) })
  .meta({
    description:
      "Body for an agent requesting access for itself. Deliberately narrower than\n`GrantRequestCreateSerializer`: an agent may not pick its own expiry, which is\nderived from the granting rules and capped by the agent's own lifetime.",
  })
  .meta({ ref: 'AgentGrantRequestCreateRequest' })

export type AgentGrantRequestCreateRequest = z.infer<typeof AgentGrantRequestCreateRequestSchema>

export const RequestStatusSchema = z
  .enum(['created', 'approved', 'denied', 'revoked'])
  .meta({ ref: 'RequestStatus' })

export type RequestStatus = z.infer<typeof RequestStatusSchema>

export const ProviderSchema = z
  .object({
    pk: z.int().meta({ readOnly: true }),
    name: z.string(),
    authentication_flow: z
      .uuid()
      .nullable()
      .meta({
        description:
          'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
      })
      .exactOptional(),
    authorization_flow: z
      .uuid()
      .nullable()
      .meta({ description: 'Flow used when authorizing this provider.' })
      .exactOptional(),
    invalidation_flow: z
      .uuid()
      .nullable()
      .meta({ description: 'Flow used ending the session from a provider.' })
      .exactOptional(),
    property_mappings: z.array(z.uuid()).exactOptional(),
    component: z
      .string()
      .meta({
        description: 'Get object component so that we know how to edit the object',
        readOnly: true,
      }),
    assigned_application_slug: z
      .string()
      .nullable()
      .meta({ description: 'Internal application name, used in URLs.', readOnly: true }),
    assigned_application_name: z
      .string()
      .nullable()
      .meta({ description: "Application's display Name.", readOnly: true }),
    assigned_backchannel_application_slug: z
      .string()
      .nullable()
      .meta({ description: 'Internal application name, used in URLs.', readOnly: true }),
    assigned_backchannel_application_name: z
      .string()
      .nullable()
      .meta({ description: "Application's display Name.", readOnly: true }),
    verbose_name: z.string().meta({ description: "Return object's verbose_name", readOnly: true }),
    verbose_name_plural: z
      .string()
      .meta({ description: "Return object's plural verbose_name", readOnly: true }),
    meta_model_name: z.string().meta({ description: 'Return internal model name', readOnly: true }),
  })
  .meta({ description: 'Provider Serializer' })
  .meta({ ref: 'Provider' })

export type Provider = z.infer<typeof ProviderSchema>

export const ApplicationSchema = z
  .object({
    pk: z.uuid().meta({ readOnly: true }),
    pbm_uuid: z.uuid().meta({ readOnly: true }),
    name: z.string().meta({ description: "Application's display Name." }),
    slug: z
      .string()
      .regex(/^[-a-zA-Z0-9_]+$/)
      .meta({ description: 'Internal application name, used in URLs.' }),
    provider: z.int().nullable().exactOptional(),
    provider_obj: ProviderSchema.nullable().meta({ readOnly: true }),
    backchannel_providers: z.array(z.int()).exactOptional(),
    backchannel_providers_obj: z.array(ProviderSchema).meta({ readOnly: true }),
    launch_url: z
      .string()
      .nullable()
      .meta({
        description:
          'Format the launch URL for the user given as `for_user` in the context, or else the\nrequesting user',
        readOnly: true,
      }),
    open_in_new_tab: z
      .boolean()
      .meta({ description: 'Open launch URL in a new browser tab or window.' })
      .exactOptional(),
    meta_launch_url: z.url().exactOptional(),
    meta_icon: z.string().exactOptional(),
    meta_icon_url: z
      .string()
      .nullable()
      .meta({ description: 'Get the URL to the App Icon image', readOnly: true }),
    meta_icon_themed_urls: ThemedUrlsSchema.nullable().meta({ readOnly: true }),
    meta_description: z.string().exactOptional(),
    meta_publisher: z.string().exactOptional(),
    policy_engine_mode: PolicyEngineModeSchema.exactOptional(),
    group: z.string().exactOptional(),
    meta_hide: z
      .boolean()
      .meta({ description: "Hide this application from the user's My applications page." })
      .exactOptional(),
  })
  .meta({ description: 'Application Serializer' })
  .meta({ ref: 'Application' })

export type Application = z.infer<typeof ApplicationSchema>

export const RequestableTargetSchema = z
  .object({
    verbose_name: z.string().meta({ description: "Return object's verbose_name", readOnly: true }),
    verbose_name_plural: z
      .string()
      .meta({ description: "Return object's plural verbose_name", readOnly: true }),
    meta_model_name: z.string().meta({ description: 'Return internal model name', readOnly: true }),
    pbm_uuid: z.string().meta({ readOnly: true }),
    label: z.string().meta({ readOnly: true }),
    parent: ApplicationSchema.nullable().meta({ readOnly: true }),
  })
  .meta({
    description:
      'Generic representation of a single request target: whatever was actually\nrequested (an Application, an Application Entitlement, ...), always paired with the\nparent it belongs to, so the UI/audit trail has that context even when the\nrequest itself was scoped narrower than the whole app.',
  })
  .meta({ ref: 'RequestableTarget' })

export type RequestableTarget = z.infer<typeof RequestableTargetSchema>

export const GrantRequestSchema = z
  .object({
    created: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    created_by: PartialUserSchema.meta({ readOnly: true }),
    requester_data: z.record(z.string(), z.any()).exactOptional(),
    fulfiller_data: z.record(z.string(), z.any()).exactOptional(),
    revoked_by: PartialUserSchema.nullable().meta({ readOnly: true }),
    agent_owner: PartialUserSchema.nullable().meta({ readOnly: true }),
    is_active: z.boolean().meta({ readOnly: true }),
    expires: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    status: RequestStatusSchema.meta({ readOnly: true }),
    targets: z.array(z.uuid()).meta({ readOnly: true }),
    target_objs: z.array(RequestableTargetSchema).meta({ readOnly: true }),
    uuid: z.uuid().exactOptional(),
  })
  .meta({
    description:
      'Mixin to validate that a valid enterprise license\nexists before allowing to save the object',
  })
  .meta({ ref: 'GrantRequest' })

export type GrantRequest = z.infer<typeof GrantRequestSchema>

export const AgentGrantRequestCreatedSchema = z
  .object({
    grant_request: GrantRequestSchema.meta({ readOnly: true }),
    fulfill_url: z.string().meta({ readOnly: true }),
  })
  .meta({
    description:
      "Response to an agent's access request: the request it created, plus the URL to hand to\nthe human it acts for. An agent has no browser, so it cannot run the approval itself --\n`fulfill_url` is what its owner opens to approve or deny.",
  })
  .meta({ ref: 'AgentGrantRequestCreated' })

export type AgentGrantRequestCreated = z.infer<typeof AgentGrantRequestCreatedSchema>

export const AgentPSSODeviceRegistrationRequestSchema = z
  .object({
    device_signing_key: z.string().min(1),
    device_encryption_key: z.string().min(1),
    sign_key_id: z.string().min(1),
    enc_key_id: z.string().min(1),
  })
  .meta({ description: 'Register Apple device via Platform SSO' })
  .meta({ ref: 'AgentPSSODeviceRegistrationRequest' })

export type AgentPSSODeviceRegistrationRequest = z.infer<
  typeof AgentPSSODeviceRegistrationRequestSchema
>

export const AgentPSSODeviceRegistrationResponseSchema = z
  .object({
    client_id: z.string(),
    issuer: z.string(),
    token_endpoint: z.string(),
    jwks_endpoint: z.string(),
    audience: z.string(),
    nonce_endpoint: z.string(),
    authorization_endpoint: z.string(),
  })
  .meta({ description: 'authentik settings for Platform SSO tokens' })
  .meta({ ref: 'AgentPSSODeviceRegistrationResponse' })

export type AgentPSSODeviceRegistrationResponse = z.infer<
  typeof AgentPSSODeviceRegistrationResponseSchema
>

export const AgentPSSODeviceStateUserSchema = z
  .object({ username: z.string(), enclave_key_id: z.string() })
  .meta({ description: 'A user currently registered for Platform SSO on this device' })
  .meta({ ref: 'AgentPSSODeviceStateUser' })

export type AgentPSSODeviceStateUser = z.infer<typeof AgentPSSODeviceStateUserSchema>

export const AgentPSSODeviceStateSchema = z
  .object({
    device_registered: z.boolean(),
    sign_key_id: z.string(),
    enc_key_id: z.string(),
    users: z.array(AgentPSSODeviceStateUserSchema),
  })
  .meta({
    description:
      "What authentik currently has stored for this device's Platform SSO\nregistration, so the client can detect drift and repair it",
  })
  .meta({ ref: 'AgentPSSODeviceState' })

export type AgentPSSODeviceState = z.infer<typeof AgentPSSODeviceStateSchema>

export const AgentPSSOUserRegistrationRequestSchema = z
  .object({
    user_auth: z.string().min(1),
    user_secure_enclave_key: z.string().min(1),
    enclave_key_id: z.string().min(1),
  })
  .meta({ description: 'Register Apple device user via Platform SSO' })
  .meta({ ref: 'AgentPSSOUserRegistrationRequest' })

export type AgentPSSOUserRegistrationRequest = z.infer<
  typeof AgentPSSOUserRegistrationRequestSchema
>

export const AgentRequestSchema = z
  .object({
    username: z
      .string()
      .regex(/^[\w.@+-]+$/)
      .min(1)
      .max(150)
      .meta({
        description: 'Required. 150 characters or fewer. Letters, digits and @/./+/-/_ only.',
      }),
    name: z.string().min(1).meta({ description: "User's display name." }),
    is_active: z
      .boolean()
      .meta({
        description:
          'Designates whether this user should be treated as active. Unselect this instead of deleting accounts.',
      })
      .exactOptional(),
    last_login: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    email: z.email().max(254).exactOptional(),
    attributes: z.record(z.string(), z.any()).exactOptional(),
    expiring: z.boolean().exactOptional(),
    expires: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  })
  .meta({
    description:
      'Mixin to validate that a valid enterprise license\nexists before allowing to save the object',
  })
  .meta({ ref: 'AgentRequest' })

export type AgentRequest = z.infer<typeof AgentRequestSchema>

export const AgentTokenResponseSchema = z
  .object({ token: z.string(), expires_in: z.int().exactOptional() })
  .meta({ description: "Base serializer class which doesn't implement create/update methods" })
  .meta({ ref: 'AgentTokenResponse' })

export type AgentTokenResponse = z.infer<typeof AgentTokenResponseSchema>

export const AlgEnumSchema = z
  .enum(['rsa', 'ecdsa', 'ed25519', 'ed448', 'mldsa44', 'mldsa65', 'mldsa87'])
  .meta({ ref: 'AlgEnum' })

export type AlgEnum = z.infer<typeof AlgEnumSchema>

export const AppSchema = z
  .object({ name: z.string(), label: z.string() })
  .meta({ description: 'Serialize Application info' })
  .meta({ ref: 'App' })

export type App = z.infer<typeof AppSchema>

export const AppEnumSchema = z
  .enum([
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
  ])
  .meta({ ref: 'AppEnum' })

export type AppEnum = z.infer<typeof AppEnumSchema>

export const AppleChallengeResponseRequestSchema = z
  .object({ component: z.string().min(1).default('ak-source-oauth-apple').exactOptional() })
  .meta({ description: 'Pseudo class for apple response' })
  .meta({ ref: 'AppleChallengeResponseRequest' })

export type AppleChallengeResponseRequest = z.infer<typeof AppleChallengeResponseRequestSchema>

export const AppleIndependentSecureEnclaveSchema = z
  .object({
    uuid: z.uuid().exactOptional(),
    user: z.int().meta({ description: 'The user that this device belongs to.' }),
    apple_secure_enclave_key: z.string(),
    apple_enclave_key_id: z.string(),
    device_type: z.string(),
  })
  .meta({ ref: 'AppleIndependentSecureEnclave' })

export type AppleIndependentSecureEnclave = z.infer<typeof AppleIndependentSecureEnclaveSchema>

export const AppleIndependentSecureEnclaveRequestSchema = z
  .object({
    uuid: z.uuid().exactOptional(),
    user: z.int().meta({ description: 'The user that this device belongs to.' }),
    apple_secure_enclave_key: z.string().min(1),
    apple_enclave_key_id: z.string().min(1),
    device_type: z.string().min(1),
  })
  .meta({ ref: 'AppleIndependentSecureEnclaveRequest' })

export type AppleIndependentSecureEnclaveRequest = z.infer<
  typeof AppleIndependentSecureEnclaveRequestSchema
>

export const AppleLoginChallengeSchema = z
  .object({
    flow_info: ContextualFlowInfoSchema.exactOptional(),
    component: z.string().default('ak-source-oauth-apple').exactOptional(),
    response_errors: z.record(z.string(), z.array(ErrorDetailSchema)).exactOptional(),
    client_id: z.string(),
    scope: z.string(),
    redirect_uri: z.string(),
    state: z.string(),
  })
  .meta({
    description:
      'Special challenge for apple-native authentication flow, which happens on the client.',
  })
  .meta({ ref: 'AppleLoginChallenge' })

export type AppleLoginChallenge = z.infer<typeof AppleLoginChallengeSchema>

export const ApplicationEntitlementSchema = z
  .object({
    pbm_uuid: z.uuid().meta({ readOnly: true }),
    name: z.string(),
    app: z.uuid(),
    app_name: z.string().meta({ description: "Application's display Name.", readOnly: true }),
    app_slug: z
      .string()
      .meta({ description: 'Internal application name, used in URLs.', readOnly: true }),
    attributes: z.record(z.string(), z.any()).exactOptional(),
  })
  .meta({ description: 'ApplicationEntitlement Serializer' })
  .meta({ ref: 'ApplicationEntitlement' })

export type ApplicationEntitlement = z.infer<typeof ApplicationEntitlementSchema>

export const ApplicationEntitlementRequestSchema = z
  .object({
    name: z.string().min(1),
    app: z.uuid(),
    attributes: z.record(z.string(), z.any()).exactOptional(),
  })
  .meta({ description: 'ApplicationEntitlement Serializer' })
  .meta({ ref: 'ApplicationEntitlementRequest' })

export type ApplicationEntitlementRequest = z.infer<typeof ApplicationEntitlementRequestSchema>

export const ApplicationRequestSchema = z
  .object({
    name: z.string().min(1).meta({ description: "Application's display Name." }),
    slug: z
      .string()
      .regex(/^[-a-zA-Z0-9_]+$/)
      .min(1)
      .meta({ description: 'Internal application name, used in URLs.' }),
    provider: z.int().nullable().exactOptional(),
    backchannel_providers: z.array(z.int()).exactOptional(),
    open_in_new_tab: z
      .boolean()
      .meta({ description: 'Open launch URL in a new browser tab or window.' })
      .exactOptional(),
    meta_launch_url: z.url().exactOptional(),
    meta_icon: z.string().exactOptional(),
    meta_description: z.string().exactOptional(),
    meta_publisher: z.string().exactOptional(),
    policy_engine_mode: PolicyEngineModeSchema.exactOptional(),
    group: z.string().exactOptional(),
    meta_hide: z
      .boolean()
      .meta({ description: "Hide this application from the user's My applications page." })
      .exactOptional(),
  })
  .meta({ description: 'Application Serializer' })
  .meta({ ref: 'ApplicationRequest' })

export type ApplicationRequest = z.infer<typeof ApplicationRequestSchema>

export const AuthTypeEnumSchema = z.enum(['basic', 'bearer']).meta({ ref: 'AuthTypeEnum' })

export type AuthTypeEnum = z.infer<typeof AuthTypeEnumSchema>

export const AuthenticatedSessionSchema = z
  .object({
    uuid: z.uuid().exactOptional(),
    current: z
      .boolean()
      .meta({ description: 'Check if session is currently active session', readOnly: true }),
    user_agent: z
      .object({
        device: z
          .object({
            brand: z.string().nullable(),
            family: z.string(),
            model: z.string().nullable(),
          })
          .meta({ description: 'User agent device' }),
        os: z
          .object({
            family: z.string(),
            major: z.string().nullable(),
            minor: z.string().nullable(),
            patch: z.string().nullable(),
            patch_minor: z.string().nullable(),
          })
          .meta({ description: 'User agent os' }),
        user_agent: z
          .object({ family: z.string(), major: z.string(), minor: z.string(), patch: z.string() })
          .meta({ description: 'User agent browser' }),
        string: z.string(),
      })
      .meta({ description: 'Get parsed user agent', readOnly: true }),
    geo_ip: z
      .object({
        continent: z.string().nullable(),
        country: z.string().nullable(),
        lat: z.number().nullable(),
        long: z.number().nullable(),
        city: z.string(),
      })
      .nullable()
      .meta({ description: 'Get GeoIP Data', readOnly: true }),
    asn: z
      .object({
        asn: z.int().nullable(),
        as_org: z.string().nullable(),
        network: z.string().nullable(),
      })
      .nullable()
      .meta({ description: 'Get ASN Data', readOnly: true }),
    user: z.int(),
    last_ip: z.string().meta({ readOnly: true }),
    last_user_agent: z.string().meta({ readOnly: true }),
    last_used: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    expires: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  })
  .meta({ description: 'AuthenticatedSession Serializer' })
  .meta({ ref: 'AuthenticatedSession' })

export type AuthenticatedSession = z.infer<typeof AuthenticatedSessionSchema>

export const AuthenticationEnumSchema = z
  .enum([
    'none',
    'require_authenticated',
    'require_unauthenticated',
    'require_superuser',
    'require_redirect',
    'require_outpost',
    'require_token',
  ])
  .meta({ ref: 'AuthenticationEnum' })

export type AuthenticationEnum = z.infer<typeof AuthenticationEnumSchema>

export const AuthenticatorAttachmentEnumSchema = z
  .enum(['platform', 'cross-platform'])
  .meta({ ref: 'AuthenticatorAttachmentEnum' })

export type AuthenticatorAttachmentEnum = z.infer<typeof AuthenticatorAttachmentEnumSchema>

export const AuthenticatorDuoChallengeSchema = z
  .object({
    flow_info: ContextualFlowInfoSchema.exactOptional(),
    component: z.string().default('ak-stage-authenticator-duo').exactOptional(),
    response_errors: z.record(z.string(), z.array(ErrorDetailSchema)).exactOptional(),
    pending_user: z.string(),
    pending_user_avatar: z.string(),
    activation_barcode: z.string(),
    activation_code: z.string(),
    stage_uuid: z.string(),
  })
  .meta({ description: 'Duo Challenge' })
  .meta({ ref: 'AuthenticatorDuoChallenge' })

export type AuthenticatorDuoChallenge = z.infer<typeof AuthenticatorDuoChallengeSchema>

export const AuthenticatorDuoChallengeResponseRequestSchema = z
  .object({ component: z.string().min(1).default('ak-stage-authenticator-duo').exactOptional() })
  .meta({ description: 'Pseudo class for duo response' })
  .meta({ ref: 'AuthenticatorDuoChallengeResponseRequest' })

export type AuthenticatorDuoChallengeResponseRequest = z.infer<
  typeof AuthenticatorDuoChallengeResponseRequestSchema
>

export const AuthenticatorDuoStageSchema = z
  .object({
    pk: z.uuid().meta({ readOnly: true }),
    name: z.string(),
    component: z
      .string()
      .meta({
        description: 'Get object type so that we know how to edit the object',
        readOnly: true,
      }),
    verbose_name: z.string().meta({ description: "Return object's verbose_name", readOnly: true }),
    verbose_name_plural: z
      .string()
      .meta({ description: "Return object's plural verbose_name", readOnly: true }),
    meta_model_name: z.string().meta({ description: 'Return internal model name', readOnly: true }),
    flow_set: z.array(FlowSetSchema).meta({ readOnly: true }),
    configure_flow: z
      .uuid()
      .nullable()
      .meta({
        description:
          'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
      })
      .exactOptional(),
    friendly_name: z.string().exactOptional(),
    client_id: z.string(),
    api_hostname: z.string(),
    admin_integration_key: z.string().exactOptional(),
  })
  .meta({ description: 'AuthenticatorDuoStage Serializer' })
  .meta({ ref: 'AuthenticatorDuoStage' })

export type AuthenticatorDuoStage = z.infer<typeof AuthenticatorDuoStageSchema>

export const AuthenticatorDuoStageDeviceImportResponseSchema = z
  .object({ count: z.int().meta({ readOnly: true }), error: z.string().meta({ readOnly: true }) })
  .meta({ ref: 'AuthenticatorDuoStageDeviceImportResponse' })

export type AuthenticatorDuoStageDeviceImportResponse = z.infer<
  typeof AuthenticatorDuoStageDeviceImportResponseSchema
>

export const AuthenticatorDuoStageManualDeviceImportRequestSchema = z
  .object({ duo_user_id: z.string().min(1), username: z.string().min(1) })
  .meta({ ref: 'AuthenticatorDuoStageManualDeviceImportRequest' })

export type AuthenticatorDuoStageManualDeviceImportRequest = z.infer<
  typeof AuthenticatorDuoStageManualDeviceImportRequestSchema
>

export const AuthenticatorDuoStageRequestSchema = z
  .object({
    name: z.string().min(1),
    configure_flow: z
      .uuid()
      .nullable()
      .meta({
        description:
          'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
      })
      .exactOptional(),
    friendly_name: z.string().exactOptional(),
    client_id: z.string().min(1),
    client_secret: z.string().min(1).meta({ writeOnly: true }),
    api_hostname: z.string().min(1),
    admin_integration_key: z.string().exactOptional(),
    admin_secret_key: z.string().meta({ writeOnly: true }).exactOptional(),
  })
  .meta({ description: 'AuthenticatorDuoStage Serializer' })
  .meta({ ref: 'AuthenticatorDuoStageRequest' })

export type AuthenticatorDuoStageRequest = z.infer<typeof AuthenticatorDuoStageRequestSchema>

export const AuthenticatorEmailChallengeSchema = z
  .object({
    flow_info: ContextualFlowInfoSchema.exactOptional(),
    component: z.string().default('ak-stage-authenticator-email').exactOptional(),
    response_errors: z.record(z.string(), z.array(ErrorDetailSchema)).exactOptional(),
    pending_user: z.string(),
    pending_user_avatar: z.string(),
    email: z.string().nullable().exactOptional(),
    email_required: z.boolean().default(true).exactOptional(),
  })
  .meta({ description: 'Authenticator Email Setup challenge' })
  .meta({ ref: 'AuthenticatorEmailChallenge' })

export type AuthenticatorEmailChallenge = z.infer<typeof AuthenticatorEmailChallengeSchema>

export const AuthenticatorEmailChallengeResponseRequestSchema = z
  .object({
    component: z.string().min(1).default('ak-stage-authenticator-email').exactOptional(),
    code: z.string().min(1).exactOptional(),
    email: z.string().min(1).exactOptional(),
  })
  .meta({
    description: 'Authenticator Email Challenge response, device is set by get_response_instance',
  })
  .meta({ ref: 'AuthenticatorEmailChallengeResponseRequest' })

export type AuthenticatorEmailChallengeResponseRequest = z.infer<
  typeof AuthenticatorEmailChallengeResponseRequestSchema
>

export const AuthenticatorEmailStageSchema = z
  .object({
    pk: z.uuid().meta({ readOnly: true }),
    name: z.string(),
    component: z
      .string()
      .meta({
        description: 'Get object type so that we know how to edit the object',
        readOnly: true,
      }),
    verbose_name: z.string().meta({ description: "Return object's verbose_name", readOnly: true }),
    verbose_name_plural: z
      .string()
      .meta({ description: "Return object's plural verbose_name", readOnly: true }),
    meta_model_name: z.string().meta({ description: 'Return internal model name', readOnly: true }),
    flow_set: z.array(FlowSetSchema).meta({ readOnly: true }),
    configure_flow: z
      .uuid()
      .nullable()
      .meta({
        description:
          'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
      })
      .exactOptional(),
    friendly_name: z.string().exactOptional(),
    use_global_settings: z
      .boolean()
      .meta({
        description:
          'When enabled, global Email connection settings will be used and connection settings below will be ignored.',
      })
      .exactOptional(),
    host: z.string().exactOptional(),
    port: z.int().min(-2147483648).max(2147483647).exactOptional(),
    username: z.string().exactOptional(),
    use_tls: z.boolean().exactOptional(),
    use_ssl: z.boolean().exactOptional(),
    timeout: z.int().min(-2147483648).max(2147483647).exactOptional(),
    from_address: z.email().max(254).exactOptional(),
    subject: z.string().exactOptional(),
    token_expiry: z
      .string()
      .meta({
        description: 'Time the token sent is valid (Format: hours=3,minutes=17,seconds=300).',
      })
      .exactOptional(),
    template: z.string().exactOptional(),
  })
  .meta({ description: 'AuthenticatorEmailStage Serializer' })
  .meta({ ref: 'AuthenticatorEmailStage' })

export type AuthenticatorEmailStage = z.infer<typeof AuthenticatorEmailStageSchema>

export const AuthenticatorEmailStageRequestSchema = z
  .object({
    name: z.string().min(1),
    configure_flow: z
      .uuid()
      .nullable()
      .meta({
        description:
          'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
      })
      .exactOptional(),
    friendly_name: z.string().exactOptional(),
    use_global_settings: z
      .boolean()
      .meta({
        description:
          'When enabled, global Email connection settings will be used and connection settings below will be ignored.',
      })
      .exactOptional(),
    host: z.string().min(1).exactOptional(),
    port: z.int().min(-2147483648).max(2147483647).exactOptional(),
    username: z.string().exactOptional(),
    password: z.string().meta({ writeOnly: true }).exactOptional(),
    use_tls: z.boolean().exactOptional(),
    use_ssl: z.boolean().exactOptional(),
    timeout: z.int().min(-2147483648).max(2147483647).exactOptional(),
    from_address: z.email().min(1).max(254).exactOptional(),
    subject: z.string().min(1).exactOptional(),
    token_expiry: z
      .string()
      .min(1)
      .meta({
        description: 'Time the token sent is valid (Format: hours=3,minutes=17,seconds=300).',
      })
      .exactOptional(),
    template: z.string().min(1).exactOptional(),
  })
  .meta({ description: 'AuthenticatorEmailStage Serializer' })
  .meta({ ref: 'AuthenticatorEmailStageRequest' })

export type AuthenticatorEmailStageRequest = z.infer<typeof AuthenticatorEmailStageRequestSchema>

export const AuthenticatorEndpointGDTCStageSchema = z
  .object({
    pk: z.uuid().meta({ readOnly: true }),
    name: z.string(),
    component: z
      .string()
      .meta({
        description: 'Get object type so that we know how to edit the object',
        readOnly: true,
      }),
    verbose_name: z.string().meta({ description: "Return object's verbose_name", readOnly: true }),
    verbose_name_plural: z
      .string()
      .meta({ description: "Return object's plural verbose_name", readOnly: true }),
    meta_model_name: z.string().meta({ description: 'Return internal model name', readOnly: true }),
    flow_set: z.array(FlowSetSchema).meta({ readOnly: true }),
    configure_flow: z
      .uuid()
      .nullable()
      .meta({
        description:
          'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
      })
      .exactOptional(),
    friendly_name: z.string().exactOptional(),
    credentials: z.record(z.string(), z.any()),
  })
  .meta({ description: 'AuthenticatorEndpointGDTCStage Serializer' })
  .meta({ ref: 'AuthenticatorEndpointGDTCStage' })

export type AuthenticatorEndpointGDTCStage = z.infer<typeof AuthenticatorEndpointGDTCStageSchema>

export const AuthenticatorEndpointGDTCStageRequestSchema = z
  .object({
    name: z.string().min(1),
    configure_flow: z
      .uuid()
      .nullable()
      .meta({
        description:
          'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
      })
      .exactOptional(),
    friendly_name: z.string().exactOptional(),
    credentials: z.record(z.string(), z.any()),
  })
  .meta({ description: 'AuthenticatorEndpointGDTCStage Serializer' })
  .meta({ ref: 'AuthenticatorEndpointGDTCStageRequest' })

export type AuthenticatorEndpointGDTCStageRequest = z.infer<
  typeof AuthenticatorEndpointGDTCStageRequestSchema
>

export const AuthenticatorSMSChallengeSchema = z
  .object({
    flow_info: ContextualFlowInfoSchema.exactOptional(),
    component: z.string().default('ak-stage-authenticator-sms').exactOptional(),
    response_errors: z.record(z.string(), z.array(ErrorDetailSchema)).exactOptional(),
    pending_user: z.string(),
    pending_user_avatar: z.string(),
    phone_number_required: z.boolean().default(true).exactOptional(),
  })
  .meta({ description: 'SMS Setup challenge' })
  .meta({ ref: 'AuthenticatorSMSChallenge' })

export type AuthenticatorSMSChallenge = z.infer<typeof AuthenticatorSMSChallengeSchema>

export const AuthenticatorSMSChallengeResponseRequestSchema = z
  .object({
    component: z.string().min(1).default('ak-stage-authenticator-sms').exactOptional(),
    code: z.string().min(1).exactOptional(),
    phone_number: z.string().min(1).exactOptional(),
  })
  .meta({ description: 'SMS Challenge response, device is set by get_response_instance' })
  .meta({ ref: 'AuthenticatorSMSChallengeResponseRequest' })

export type AuthenticatorSMSChallengeResponseRequest = z.infer<
  typeof AuthenticatorSMSChallengeResponseRequestSchema
>

export const ProviderEnumSchema = z.enum(['twilio', 'generic']).meta({ ref: 'ProviderEnum' })

export type ProviderEnum = z.infer<typeof ProviderEnumSchema>

export const AuthenticatorSMSStageSchema = z
  .object({
    pk: z.uuid().meta({ readOnly: true }),
    name: z.string(),
    component: z
      .string()
      .meta({
        description: 'Get object type so that we know how to edit the object',
        readOnly: true,
      }),
    verbose_name: z.string().meta({ description: "Return object's verbose_name", readOnly: true }),
    verbose_name_plural: z
      .string()
      .meta({ description: "Return object's plural verbose_name", readOnly: true }),
    meta_model_name: z.string().meta({ description: 'Return internal model name', readOnly: true }),
    flow_set: z.array(FlowSetSchema).meta({ readOnly: true }),
    configure_flow: z
      .uuid()
      .nullable()
      .meta({
        description:
          'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
      })
      .exactOptional(),
    friendly_name: z.string().exactOptional(),
    provider: ProviderEnumSchema,
    from_number: z.string(),
    account_sid: z.string(),
    auth_type: AuthTypeEnumSchema.exactOptional(),
    verify_only: z
      .boolean()
      .meta({
        description:
          'When enabled, the Phone number is only used during enrollment to verify the users authenticity. Only a hash of the phone number is saved to ensure it is not reused in the future.',
      })
      .exactOptional(),
    mapping: z
      .uuid()
      .nullable()
      .meta({ description: 'Optionally modify the payload being sent to custom providers.' })
      .exactOptional(),
  })
  .meta({ description: 'AuthenticatorSMSStage Serializer' })
  .meta({ ref: 'AuthenticatorSMSStage' })

export type AuthenticatorSMSStage = z.infer<typeof AuthenticatorSMSStageSchema>

export const AuthenticatorSMSStageRequestSchema = z
  .object({
    name: z.string().min(1),
    configure_flow: z
      .uuid()
      .nullable()
      .meta({
        description:
          'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
      })
      .exactOptional(),
    friendly_name: z.string().exactOptional(),
    provider: ProviderEnumSchema,
    from_number: z.string().min(1),
    account_sid: z.string().min(1),
    auth: z.string().min(1).meta({ writeOnly: true }),
    auth_password: z.string().meta({ writeOnly: true }).exactOptional(),
    auth_type: AuthTypeEnumSchema.exactOptional(),
    verify_only: z
      .boolean()
      .meta({
        description:
          'When enabled, the Phone number is only used during enrollment to verify the users authenticity. Only a hash of the phone number is saved to ensure it is not reused in the future.',
      })
      .exactOptional(),
    mapping: z
      .uuid()
      .nullable()
      .meta({ description: 'Optionally modify the payload being sent to custom providers.' })
      .exactOptional(),
  })
  .meta({ description: 'AuthenticatorSMSStage Serializer' })
  .meta({ ref: 'AuthenticatorSMSStageRequest' })

export type AuthenticatorSMSStageRequest = z.infer<typeof AuthenticatorSMSStageRequestSchema>

export const AuthenticatorStaticChallengeSchema = z
  .object({
    flow_info: ContextualFlowInfoSchema.exactOptional(),
    component: z.string().default('ak-stage-authenticator-static').exactOptional(),
    response_errors: z.record(z.string(), z.array(ErrorDetailSchema)).exactOptional(),
    pending_user: z.string(),
    pending_user_avatar: z.string(),
    codes: z.array(z.string()),
  })
  .meta({ description: 'Static authenticator challenge' })
  .meta({ ref: 'AuthenticatorStaticChallenge' })

export type AuthenticatorStaticChallenge = z.infer<typeof AuthenticatorStaticChallengeSchema>

export const AuthenticatorStaticChallengeResponseRequestSchema = z
  .object({ component: z.string().min(1).default('ak-stage-authenticator-static').exactOptional() })
  .meta({ description: 'Pseudo class for static response' })
  .meta({ ref: 'AuthenticatorStaticChallengeResponseRequest' })

export type AuthenticatorStaticChallengeResponseRequest = z.infer<
  typeof AuthenticatorStaticChallengeResponseRequestSchema
>

export const AuthenticatorStaticStageSchema = z
  .object({
    pk: z.uuid().meta({ readOnly: true }),
    name: z.string(),
    component: z
      .string()
      .meta({
        description: 'Get object type so that we know how to edit the object',
        readOnly: true,
      }),
    verbose_name: z.string().meta({ description: "Return object's verbose_name", readOnly: true }),
    verbose_name_plural: z
      .string()
      .meta({ description: "Return object's plural verbose_name", readOnly: true }),
    meta_model_name: z.string().meta({ description: 'Return internal model name', readOnly: true }),
    flow_set: z.array(FlowSetSchema).meta({ readOnly: true }),
    configure_flow: z
      .uuid()
      .nullable()
      .meta({
        description:
          'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
      })
      .exactOptional(),
    friendly_name: z.string().exactOptional(),
    token_count: z.int().min(0).max(2147483647).exactOptional(),
    token_length: z.int().min(0).max(100).exactOptional(),
  })
  .meta({ description: 'AuthenticatorStaticStage Serializer' })
  .meta({ ref: 'AuthenticatorStaticStage' })

export type AuthenticatorStaticStage = z.infer<typeof AuthenticatorStaticStageSchema>

export const AuthenticatorStaticStageRequestSchema = z
  .object({
    name: z.string().min(1),
    configure_flow: z
      .uuid()
      .nullable()
      .meta({
        description:
          'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
      })
      .exactOptional(),
    friendly_name: z.string().exactOptional(),
    token_count: z.int().min(0).max(2147483647).exactOptional(),
    token_length: z.int().min(0).max(100).exactOptional(),
  })
  .meta({ description: 'AuthenticatorStaticStage Serializer' })
  .meta({ ref: 'AuthenticatorStaticStageRequest' })

export type AuthenticatorStaticStageRequest = z.infer<typeof AuthenticatorStaticStageRequestSchema>

export const AuthenticatorTOTPChallengeSchema = z
  .object({
    flow_info: ContextualFlowInfoSchema.exactOptional(),
    component: z.string().default('ak-stage-authenticator-totp').exactOptional(),
    response_errors: z.record(z.string(), z.array(ErrorDetailSchema)).exactOptional(),
    pending_user: z.string(),
    pending_user_avatar: z.string(),
    config_url: z.string(),
  })
  .meta({ description: 'TOTP Setup challenge' })
  .meta({ ref: 'AuthenticatorTOTPChallenge' })

export type AuthenticatorTOTPChallenge = z.infer<typeof AuthenticatorTOTPChallengeSchema>

export const AuthenticatorTOTPChallengeResponseRequestSchema = z
  .object({
    component: z.string().min(1).default('ak-stage-authenticator-totp').exactOptional(),
    code: z.string().min(1),
  })
  .meta({ description: 'TOTP Challenge response, device is set by get_response_instance' })
  .meta({ ref: 'AuthenticatorTOTPChallengeResponseRequest' })

export type AuthenticatorTOTPChallengeResponseRequest = z.infer<
  typeof AuthenticatorTOTPChallengeResponseRequestSchema
>

export const DigitsEnumSchema = z.enum(['6', '8']).meta({ ref: 'DigitsEnum' })

export type DigitsEnum = z.infer<typeof DigitsEnumSchema>

export const AuthenticatorTOTPStageSchema = z
  .object({
    pk: z.uuid().meta({ readOnly: true }),
    name: z.string(),
    component: z
      .string()
      .meta({
        description: 'Get object type so that we know how to edit the object',
        readOnly: true,
      }),
    verbose_name: z.string().meta({ description: "Return object's verbose_name", readOnly: true }),
    verbose_name_plural: z
      .string()
      .meta({ description: "Return object's plural verbose_name", readOnly: true }),
    meta_model_name: z.string().meta({ description: 'Return internal model name', readOnly: true }),
    flow_set: z.array(FlowSetSchema).meta({ readOnly: true }),
    configure_flow: z
      .uuid()
      .nullable()
      .meta({
        description:
          'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
      })
      .exactOptional(),
    friendly_name: z.string().exactOptional(),
    digits: DigitsEnumSchema,
  })
  .meta({ description: 'AuthenticatorTOTPStage Serializer' })
  .meta({ ref: 'AuthenticatorTOTPStage' })

export type AuthenticatorTOTPStage = z.infer<typeof AuthenticatorTOTPStageSchema>

export const AuthenticatorTOTPStageRequestSchema = z
  .object({
    name: z.string().min(1),
    configure_flow: z
      .uuid()
      .nullable()
      .meta({
        description:
          'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
      })
      .exactOptional(),
    friendly_name: z.string().exactOptional(),
    digits: DigitsEnumSchema,
  })
  .meta({ description: 'AuthenticatorTOTPStage Serializer' })
  .meta({ ref: 'AuthenticatorTOTPStageRequest' })

export type AuthenticatorTOTPStageRequest = z.infer<typeof AuthenticatorTOTPStageRequestSchema>

export const NotConfiguredActionEnumSchema = z
  .enum(['skip', 'deny', 'configure'])
  .meta({ ref: 'NotConfiguredActionEnum' })

export type NotConfiguredActionEnum = z.infer<typeof NotConfiguredActionEnumSchema>

export const DeviceClassesEnumSchema = z
  .enum(['static', 'totp', 'webauthn', 'duo', 'sms', 'email'])
  .meta({ ref: 'DeviceClassesEnum' })

export type DeviceClassesEnum = z.infer<typeof DeviceClassesEnumSchema>

export const UserVerificationEnumSchema = z
  .enum(['required', 'preferred', 'discouraged'])
  .meta({ ref: 'UserVerificationEnum' })

export type UserVerificationEnum = z.infer<typeof UserVerificationEnumSchema>

export const WebAuthnHintEnumSchema = z
  .enum(['security-key', 'client-device', 'hybrid'])
  .meta({ ref: 'WebAuthnHintEnum' })

export type WebAuthnHintEnum = z.infer<typeof WebAuthnHintEnumSchema>

export const WebAuthnDeviceTypeSchema = z
  .object({ aaguid: z.uuid(), description: z.string() })
  .meta({ description: 'WebAuthnDeviceType Serializer' })
  .meta({ ref: 'WebAuthnDeviceType' })

export type WebAuthnDeviceType = z.infer<typeof WebAuthnDeviceTypeSchema>

export const AuthenticatorValidateStageSchema = z
  .object({
    pk: z.uuid().meta({ readOnly: true }),
    name: z.string(),
    component: z
      .string()
      .meta({
        description: 'Get object type so that we know how to edit the object',
        readOnly: true,
      }),
    verbose_name: z.string().meta({ description: "Return object's verbose_name", readOnly: true }),
    verbose_name_plural: z
      .string()
      .meta({ description: "Return object's plural verbose_name", readOnly: true }),
    meta_model_name: z.string().meta({ description: 'Return internal model name', readOnly: true }),
    flow_set: z.array(FlowSetSchema).meta({ readOnly: true }),
    not_configured_action: NotConfiguredActionEnumSchema.exactOptional(),
    device_classes: z
      .array(DeviceClassesEnumSchema)
      .meta({ description: 'Device classes which can be used to authenticate' })
      .exactOptional(),
    configuration_stages: z
      .array(z.uuid())
      .meta({
        description:
          "Stages used to configure Authenticator when user doesn't have any compatible devices. After this configuration Stage passes, the user is not prompted again.",
      })
      .exactOptional(),
    last_auth_threshold: z
      .string()
      .meta({
        description:
          "If any of the user's device has been used within this threshold, this stage will be skipped",
      })
      .exactOptional(),
    webauthn_user_verification: UserVerificationEnumSchema.meta({
      description: 'Enforce user verification for WebAuthn devices.',
    }).exactOptional(),
    webauthn_hints: z.array(WebAuthnHintEnumSchema).exactOptional(),
    webauthn_additional_accepted_origins: z
      .array(z.string())
      .meta({
        description: 'Additional trusted origins for WebAuthn authentication. Matched exactly.',
      })
      .exactOptional(),
    webauthn_allowed_device_types: z.array(z.uuid()).exactOptional(),
    webauthn_allowed_device_types_obj: z.array(WebAuthnDeviceTypeSchema).meta({ readOnly: true }),
    email_otp_throttling_factor: z.number().exactOptional(),
    sms_otp_throttling_factor: z.number().exactOptional(),
    totp_otp_throttling_factor: z.number().exactOptional(),
    static_otp_throttling_factor: z.number().exactOptional(),
  })
  .meta({ description: 'AuthenticatorValidateStage Serializer' })
  .meta({ ref: 'AuthenticatorValidateStage' })

export type AuthenticatorValidateStage = z.infer<typeof AuthenticatorValidateStageSchema>

export const AuthenticatorValidateStageRequestSchema = z
  .object({
    name: z.string().min(1),
    not_configured_action: NotConfiguredActionEnumSchema.exactOptional(),
    device_classes: z
      .array(DeviceClassesEnumSchema)
      .meta({ description: 'Device classes which can be used to authenticate' })
      .exactOptional(),
    configuration_stages: z
      .array(z.uuid())
      .meta({
        description:
          "Stages used to configure Authenticator when user doesn't have any compatible devices. After this configuration Stage passes, the user is not prompted again.",
      })
      .exactOptional(),
    last_auth_threshold: z
      .string()
      .min(1)
      .meta({
        description:
          "If any of the user's device has been used within this threshold, this stage will be skipped",
      })
      .exactOptional(),
    webauthn_user_verification: UserVerificationEnumSchema.meta({
      description: 'Enforce user verification for WebAuthn devices.',
    }).exactOptional(),
    webauthn_hints: z.array(WebAuthnHintEnumSchema).exactOptional(),
    webauthn_additional_accepted_origins: z
      .array(z.string().min(1))
      .meta({
        description: 'Additional trusted origins for WebAuthn authentication. Matched exactly.',
      })
      .exactOptional(),
    webauthn_allowed_device_types: z.array(z.uuid()).exactOptional(),
    email_otp_throttling_factor: z.number().exactOptional(),
    sms_otp_throttling_factor: z.number().exactOptional(),
    totp_otp_throttling_factor: z.number().exactOptional(),
    static_otp_throttling_factor: z.number().exactOptional(),
  })
  .meta({ description: 'AuthenticatorValidateStage Serializer' })
  .meta({ ref: 'AuthenticatorValidateStageRequest' })

export type AuthenticatorValidateStageRequest = z.infer<
  typeof AuthenticatorValidateStageRequestSchema
>

export const DeviceChallengeSchema = z
  .object({
    device_class: DeviceClassesEnumSchema,
    device_uid: z.string(),
    challenge: z.record(z.string(), z.any()),
    last_used: z.iso.datetime({ offset: true }).nullable(),
  })
  .meta({ description: 'Single device challenge' })
  .meta({ ref: 'DeviceChallenge' })

export type DeviceChallenge = z.infer<typeof DeviceChallengeSchema>

export const SelectableStageSchema = z
  .object({ pk: z.uuid(), name: z.string(), verbose_name: z.string(), meta_model_name: z.string() })
  .meta({ description: 'Serializer for stages which can be selected by users' })
  .meta({ ref: 'SelectableStage' })

export type SelectableStage = z.infer<typeof SelectableStageSchema>

export const AuthenticatorValidationChallengeSchema = z
  .object({
    flow_info: ContextualFlowInfoSchema.exactOptional(),
    component: z.string().default('ak-stage-authenticator-validate').exactOptional(),
    response_errors: z.record(z.string(), z.array(ErrorDetailSchema)).exactOptional(),
    pending_user: z.string(),
    pending_user_avatar: z.string(),
    device_challenges: z.array(DeviceChallengeSchema),
    configuration_stages: z.array(SelectableStageSchema),
  })
  .meta({ description: 'Authenticator challenge' })
  .meta({ ref: 'AuthenticatorValidationChallenge' })

export type AuthenticatorValidationChallenge = z.infer<
  typeof AuthenticatorValidationChallengeSchema
>

export const DeviceChallengeRequestSchema = z
  .object({
    device_class: DeviceClassesEnumSchema,
    device_uid: z.string().min(1),
    challenge: z.record(z.string(), z.any()),
    last_used: z.iso.datetime({ offset: true }).nullable(),
  })
  .meta({ description: 'Single device challenge' })
  .meta({ ref: 'DeviceChallengeRequest' })

export type DeviceChallengeRequest = z.infer<typeof DeviceChallengeRequestSchema>

export const AuthenticatorValidationChallengeResponseRequestSchema = z
  .object({
    component: z.string().min(1).default('ak-stage-authenticator-validate').exactOptional(),
    selected_challenge: DeviceChallengeRequestSchema.exactOptional(),
    selected_stage: z.string().min(1).exactOptional(),
    code: z.string().min(1).exactOptional(),
    webauthn: z.record(z.string(), z.any()).exactOptional(),
    duo: z.int().exactOptional(),
  })
  .meta({ description: 'Challenge used for Code-based and WebAuthn authenticators' })
  .meta({ ref: 'AuthenticatorValidationChallengeResponseRequest' })

export type AuthenticatorValidationChallengeResponseRequest = z.infer<
  typeof AuthenticatorValidationChallengeResponseRequestSchema
>

export const AuthenticatorWebAuthnChallengeSchema = z
  .object({
    flow_info: ContextualFlowInfoSchema.exactOptional(),
    component: z.string().default('ak-stage-authenticator-webauthn').exactOptional(),
    response_errors: z.record(z.string(), z.array(ErrorDetailSchema)).exactOptional(),
    pending_user: z.string(),
    pending_user_avatar: z.string(),
    registration: z.record(z.string(), z.any()),
  })
  .meta({ description: 'WebAuthn Challenge' })
  .meta({ ref: 'AuthenticatorWebAuthnChallenge' })

export type AuthenticatorWebAuthnChallenge = z.infer<typeof AuthenticatorWebAuthnChallengeSchema>

export const AuthenticatorWebAuthnChallengeResponseRequestSchema = z
  .object({
    component: z.string().min(1).default('ak-stage-authenticator-webauthn').exactOptional(),
    response: z.record(z.string(), z.any()),
  })
  .meta({ description: 'WebAuthn Challenge response' })
  .meta({ ref: 'AuthenticatorWebAuthnChallengeResponseRequest' })

export type AuthenticatorWebAuthnChallengeResponseRequest = z.infer<
  typeof AuthenticatorWebAuthnChallengeResponseRequestSchema
>

export const AuthenticatorWebAuthnStageSchema = z
  .object({
    pk: z.uuid().meta({ readOnly: true }),
    name: z.string(),
    component: z
      .string()
      .meta({
        description: 'Get object type so that we know how to edit the object',
        readOnly: true,
      }),
    verbose_name: z.string().meta({ description: "Return object's verbose_name", readOnly: true }),
    verbose_name_plural: z
      .string()
      .meta({ description: "Return object's plural verbose_name", readOnly: true }),
    meta_model_name: z.string().meta({ description: 'Return internal model name', readOnly: true }),
    flow_set: z.array(FlowSetSchema).meta({ readOnly: true }),
    configure_flow: z
      .uuid()
      .nullable()
      .meta({
        description:
          'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
      })
      .exactOptional(),
    friendly_name: z.string().exactOptional(),
    user_verification: UserVerificationEnumSchema.exactOptional(),
    authenticator_attachment: AuthenticatorAttachmentEnumSchema.nullable().exactOptional(),
    resident_key_requirement: UserVerificationEnumSchema.exactOptional(),
    hints: z.array(WebAuthnHintEnumSchema).exactOptional(),
    additional_accepted_origins: z
      .array(z.string())
      .meta({
        description: 'Additional trusted origins for WebAuthn registration. Matched exactly.',
      })
      .exactOptional(),
    device_type_restrictions: z.array(z.uuid()).exactOptional(),
    device_type_restrictions_obj: z.array(WebAuthnDeviceTypeSchema).meta({ readOnly: true }),
    max_attempts: z.int().min(0).max(2147483647).exactOptional(),
  })
  .meta({ description: 'AuthenticatorWebAuthnStage Serializer' })
  .meta({ ref: 'AuthenticatorWebAuthnStage' })

export type AuthenticatorWebAuthnStage = z.infer<typeof AuthenticatorWebAuthnStageSchema>

export const AuthenticatorWebAuthnStageRequestSchema = z
  .object({
    name: z.string().min(1),
    configure_flow: z
      .uuid()
      .nullable()
      .meta({
        description:
          'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
      })
      .exactOptional(),
    friendly_name: z.string().exactOptional(),
    user_verification: UserVerificationEnumSchema.exactOptional(),
    authenticator_attachment: AuthenticatorAttachmentEnumSchema.nullable().exactOptional(),
    resident_key_requirement: UserVerificationEnumSchema.exactOptional(),
    hints: z.array(WebAuthnHintEnumSchema).exactOptional(),
    additional_accepted_origins: z
      .array(z.string().min(1))
      .meta({
        description: 'Additional trusted origins for WebAuthn registration. Matched exactly.',
      })
      .exactOptional(),
    device_type_restrictions: z.array(z.uuid()).exactOptional(),
    max_attempts: z.int().min(0).max(2147483647).exactOptional(),
  })
  .meta({ description: 'AuthenticatorWebAuthnStage Serializer' })
  .meta({ ref: 'AuthenticatorWebAuthnStageRequest' })

export type AuthenticatorWebAuthnStageRequest = z.infer<
  typeof AuthenticatorWebAuthnStageRequestSchema
>

export const AuthorizationCodeAuthMethodEnumSchema = z
  .enum(['basic_auth', 'post_body'])
  .meta({ ref: 'AuthorizationCodeAuthMethodEnum' })

export type AuthorizationCodeAuthMethodEnum = z.infer<typeof AuthorizationCodeAuthMethodEnumSchema>

export const AutoSubmitChallengeResponseRequestSchema = z
  .object({ component: z.string().min(1).default('ak-stage-autosubmit').exactOptional() })
  .meta({ description: 'Pseudo class for autosubmit response' })
  .meta({ ref: 'AutoSubmitChallengeResponseRequest' })

export type AutoSubmitChallengeResponseRequest = z.infer<
  typeof AutoSubmitChallengeResponseRequestSchema
>

export const AutocompleteSchema = z.record(z.string(), z.any()).meta({ ref: 'Autocomplete' })

export type Autocomplete = z.infer<typeof AutocompleteSchema>

export const AutosubmitChallengeSchema = z
  .object({
    flow_info: ContextualFlowInfoSchema.exactOptional(),
    component: z.string().default('ak-stage-autosubmit').exactOptional(),
    response_errors: z.record(z.string(), z.array(ErrorDetailSchema)).exactOptional(),
    url: z.string(),
    attrs: z.record(z.string(), z.string()),
    title: z.string().exactOptional(),
  })
  .meta({ description: 'Autosubmit challenge used to send and navigate a POST request' })
  .meta({ ref: 'AutosubmitChallenge' })

export type AutosubmitChallenge = z.infer<typeof AutosubmitChallengeSchema>

export const BackendsEnumSchema = z
  .enum([
    'authentik.core.auth.InbuiltBackend',
    'authentik.core.auth.TokenBackend',
    'authentik.sources.ldap.auth.LDAPBackend',
    'authentik.sources.kerberos.auth.KerberosBackend',
  ])
  .meta({ ref: 'BackendsEnum' })

export type BackendsEnum = z.infer<typeof BackendsEnumSchema>

export const BindingTypeEnumSchema = z
  .enum(['REDIRECT', 'POST', 'POST_AUTO'])
  .meta({ ref: 'BindingTypeEnum' })

export type BindingTypeEnum = z.infer<typeof BindingTypeEnumSchema>

export const MetadataSchema = z
  .object({ name: z.string(), labels: z.record(z.string(), z.any()) })
  .meta({ description: 'Serializer for blueprint metadata' })
  .meta({ ref: 'Metadata' })

export type Metadata = z.infer<typeof MetadataSchema>

export const BlueprintFileSchema = z
  .object({
    path: z.string(),
    last_m: z.iso.datetime({ offset: true }),
    hash: z.string(),
    meta: MetadataSchema.meta({ readOnly: true }),
  })
  .meta({ ref: 'BlueprintFile' })

export type BlueprintFile = z.infer<typeof BlueprintFileSchema>

export const LogLevelEnumSchema = z
  .enum(['critical', 'exception', 'error', 'warn', 'warning', 'info', 'debug', 'notset'])
  .meta({ ref: 'LogLevelEnum' })

export type LogLevelEnum = z.infer<typeof LogLevelEnumSchema>

export const LogEventSchema = z
  .object({
    timestamp: z.iso.datetime({ offset: true }),
    log_level: LogLevelEnumSchema,
    logger: z.string(),
    event: z.string(),
    attributes: z.record(z.string(), z.any()),
  })
  .meta({ description: 'Single log message with all context logged.' })
  .meta({ ref: 'LogEvent' })

export type LogEvent = z.infer<typeof LogEventSchema>

export const BlueprintImportResultSchema = z
  .object({
    logs: z.array(LogEventSchema).meta({ readOnly: true }),
    success: z.boolean().meta({ readOnly: true }),
    imported: z.boolean().meta({ readOnly: true }),
  })
  .meta({ description: 'Logs of an attempted blueprint import' })
  .meta({ ref: 'BlueprintImportResult' })

export type BlueprintImportResult = z.infer<typeof BlueprintImportResultSchema>

export const BlueprintInstanceStatusEnumSchema = z
  .enum(['successful', 'warning', 'error', 'orphaned', 'unknown'])
  .meta({ ref: 'BlueprintInstanceStatusEnum' })

export type BlueprintInstanceStatusEnum = z.infer<typeof BlueprintInstanceStatusEnumSchema>

export const BlueprintInstanceSchema = z
  .object({
    pk: z.uuid().meta({ readOnly: true }),
    name: z.string(),
    path: z.string().default('').exactOptional(),
    context: z.record(z.string(), z.any()).exactOptional(),
    last_applied: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    last_applied_hash: z.string().meta({ readOnly: true }),
    status: BlueprintInstanceStatusEnumSchema.meta({ readOnly: true }),
    enabled: z.boolean().exactOptional(),
    managed_models: z.array(z.string()).meta({ readOnly: true }),
    metadata: z.record(z.string(), z.any()).meta({ readOnly: true }),
    content: z.string().exactOptional(),
  })
  .meta({ description: 'Info about a single blueprint instance file' })
  .meta({ ref: 'BlueprintInstance' })

export type BlueprintInstance = z.infer<typeof BlueprintInstanceSchema>

export const BlueprintInstanceRequestSchema = z
  .object({
    name: z.string().min(1),
    path: z.string().default('').exactOptional(),
    context: z.record(z.string(), z.any()).exactOptional(),
    enabled: z.boolean().exactOptional(),
    content: z.string().exactOptional(),
  })
  .meta({ description: 'Info about a single blueprint instance file' })
  .meta({ ref: 'BlueprintInstanceRequest' })

export type BlueprintInstanceRequest = z.infer<typeof BlueprintInstanceRequestSchema>

export const BlueprintUploadRequestSchema = z
  .object({
    file: z.file().exactOptional(),
    path: z.string().min(1).exactOptional(),
    context: z.string().exactOptional(),
  })
  .meta({ description: 'Serializer to upload file' })
  .meta({ ref: 'BlueprintUploadRequest' })

export type BlueprintUploadRequest = z.infer<typeof BlueprintUploadRequestSchema>

export const BrandSchema = z
  .object({
    brand_uuid: z.uuid().meta({ readOnly: true }),
    domain: z
      .string()
      .meta({
        description:
          'Domain that activates this brand. Can be a superset, i.e. `a.b` for `aa.b` and `ba.b`',
      }),
    default: z.boolean().exactOptional(),
    branding_title: z.string().exactOptional(),
    branding_logo: z.string().exactOptional(),
    branding_favicon: z.string().exactOptional(),
    branding_custom_css: z.string().exactOptional(),
    branding_default_flow_background: z.string().exactOptional(),
    branding_map_tiles: z
      .string()
      .meta({
        description:
          'URL template for the vector tile source used by the events map. Supports XYZ templates with {z}, {x} and {y} placeholders, or pmtiles:// archive URLs. When empty, the frontend uses the bundled hexworld basemap. This value is part of the brand information served to unauthenticated clients; do not embed API keys or other credentials in it.',
      })
      .exactOptional(),
    flow_authentication: z.uuid().nullable().exactOptional(),
    flow_user_switch: z.uuid().nullable().exactOptional(),
    flow_invalidation: z.uuid().nullable().exactOptional(),
    flow_recovery: z.uuid().nullable().exactOptional(),
    flow_unenrollment: z.uuid().nullable().exactOptional(),
    flow_user_settings: z.uuid().nullable().exactOptional(),
    flow_device_code: z.uuid().nullable().exactOptional(),
    flow_lockdown: z.uuid().nullable().exactOptional(),
    flow_request: z.uuid().nullable().exactOptional(),
    default_application: z
      .uuid()
      .nullable()
      .meta({
        description:
          'When set, external users will be redirected to this application after authenticating.',
      })
      .exactOptional(),
    web_certificate: z
      .uuid()
      .nullable()
      .meta({ description: 'Web Certificate used by the authentik Core webserver.' })
      .exactOptional(),
    client_certificates: z
      .array(z.uuid())
      .meta({ description: 'Certificates used for client authentication.' })
      .exactOptional(),
    attributes: z.record(z.string(), z.any()).exactOptional(),
  })
  .meta({ description: 'Brand Serializer' })
  .meta({ ref: 'Brand' })

export type Brand = z.infer<typeof BrandSchema>

export const BrandRequestSchema = z
  .object({
    domain: z
      .string()
      .min(1)
      .meta({
        description:
          'Domain that activates this brand. Can be a superset, i.e. `a.b` for `aa.b` and `ba.b`',
      }),
    default: z.boolean().exactOptional(),
    branding_title: z.string().min(1).exactOptional(),
    branding_logo: z.string().min(1).exactOptional(),
    branding_favicon: z.string().min(1).exactOptional(),
    branding_custom_css: z.string().exactOptional(),
    branding_default_flow_background: z.string().min(1).exactOptional(),
    branding_map_tiles: z
      .string()
      .meta({
        description:
          'URL template for the vector tile source used by the events map. Supports XYZ templates with {z}, {x} and {y} placeholders, or pmtiles:// archive URLs. When empty, the frontend uses the bundled hexworld basemap. This value is part of the brand information served to unauthenticated clients; do not embed API keys or other credentials in it.',
      })
      .exactOptional(),
    flow_authentication: z.uuid().nullable().exactOptional(),
    flow_user_switch: z.uuid().nullable().exactOptional(),
    flow_invalidation: z.uuid().nullable().exactOptional(),
    flow_recovery: z.uuid().nullable().exactOptional(),
    flow_unenrollment: z.uuid().nullable().exactOptional(),
    flow_user_settings: z.uuid().nullable().exactOptional(),
    flow_device_code: z.uuid().nullable().exactOptional(),
    flow_lockdown: z.uuid().nullable().exactOptional(),
    flow_request: z.uuid().nullable().exactOptional(),
    default_application: z
      .uuid()
      .nullable()
      .meta({
        description:
          'When set, external users will be redirected to this application after authenticating.',
      })
      .exactOptional(),
    web_certificate: z
      .uuid()
      .nullable()
      .meta({ description: 'Web Certificate used by the authentik Core webserver.' })
      .exactOptional(),
    client_certificates: z
      .array(z.uuid())
      .meta({ description: 'Certificates used for client authentication.' })
      .exactOptional(),
    attributes: z.record(z.string(), z.any()).exactOptional(),
  })
  .meta({ description: 'Brand Serializer' })
  .meta({ ref: 'BrandRequest' })

export type BrandRequest = z.infer<typeof BrandRequestSchema>

export const BulkDeleteSessionResponseSchema = z
  .object({ deleted: z.int() })
  .meta({ ref: 'BulkDeleteSessionResponse' })

export type BulkDeleteSessionResponse = z.infer<typeof BulkDeleteSessionResponseSchema>

export const CacheSchema = z
  .object({ count: z.int().meta({ readOnly: true }) })
  .meta({ description: 'Generic cache stats for an object' })
  .meta({ ref: 'Cache' })

export type Cache = z.infer<typeof CacheSchema>

export const CaptchaChallengeSchema = z
  .object({
    flow_info: ContextualFlowInfoSchema.exactOptional(),
    component: z.string().default('ak-stage-captcha').exactOptional(),
    response_errors: z.record(z.string(), z.array(ErrorDetailSchema)).exactOptional(),
    pending_user: z.string(),
    pending_user_avatar: z.string(),
    site_key: z.string(),
    js_url: z.string(),
    interactive: z.boolean(),
  })
  .meta({ description: 'Site public key' })
  .meta({ ref: 'CaptchaChallenge' })

export type CaptchaChallenge = z.infer<typeof CaptchaChallengeSchema>

export const CaptchaChallengeResponseRequestSchema = z
  .object({
    component: z.string().min(1).default('ak-stage-captcha').exactOptional(),
    token: z.string().min(1),
  })
  .meta({ description: 'Validate captcha token' })
  .meta({ ref: 'CaptchaChallengeResponseRequest' })

export type CaptchaChallengeResponseRequest = z.infer<typeof CaptchaChallengeResponseRequestSchema>

export const RequestContentTypeEnumSchema = z
  .enum(['application/x-www-form-urlencoded', 'application/json'])
  .meta({ ref: 'RequestContentTypeEnum' })

export type RequestContentTypeEnum = z.infer<typeof RequestContentTypeEnumSchema>

export const CaptchaStageSchema = z
  .object({
    pk: z.uuid().meta({ readOnly: true }),
    name: z.string(),
    component: z
      .string()
      .meta({
        description: 'Get object type so that we know how to edit the object',
        readOnly: true,
      }),
    verbose_name: z.string().meta({ description: "Return object's verbose_name", readOnly: true }),
    verbose_name_plural: z
      .string()
      .meta({ description: "Return object's plural verbose_name", readOnly: true }),
    meta_model_name: z.string().meta({ description: 'Return internal model name', readOnly: true }),
    flow_set: z.array(FlowSetSchema).meta({ readOnly: true }),
    public_key: z.string().meta({ description: 'Public key, acquired your captcha Provider.' }),
    js_url: z.string().exactOptional(),
    api_url: z.string().exactOptional(),
    request_content_type: RequestContentTypeEnumSchema.exactOptional(),
    interactive: z.boolean().exactOptional(),
    score_min_threshold: z.number().exactOptional(),
    score_max_threshold: z.number().exactOptional(),
    error_on_invalid_score: z
      .boolean()
      .meta({
        description:
          'When enabled and the received captcha score is outside of the given threshold, the stage will show an error message. When not enabled, the flow will continue, but the data from the captcha will be available in the context for policy decisions',
      })
      .exactOptional(),
  })
  .meta({ description: 'CaptchaStage Serializer' })
  .meta({ ref: 'CaptchaStage' })

export type CaptchaStage = z.infer<typeof CaptchaStageSchema>

export const CaptchaStageRequestSchema = z
  .object({
    name: z.string().min(1),
    public_key: z
      .string()
      .min(1)
      .meta({ description: 'Public key, acquired your captcha Provider.' }),
    private_key: z
      .string()
      .min(1)
      .meta({ description: 'Private key, acquired your captcha Provider.', writeOnly: true }),
    js_url: z.string().min(1).exactOptional(),
    api_url: z.string().min(1).exactOptional(),
    request_content_type: RequestContentTypeEnumSchema.exactOptional(),
    interactive: z.boolean().exactOptional(),
    score_min_threshold: z.number().exactOptional(),
    score_max_threshold: z.number().exactOptional(),
    error_on_invalid_score: z
      .boolean()
      .meta({
        description:
          'When enabled and the received captcha score is outside of the given threshold, the stage will show an error message. When not enabled, the flow will continue, but the data from the captcha will be available in the context for policy decisions',
      })
      .exactOptional(),
  })
  .meta({ description: 'CaptchaStage Serializer' })
  .meta({ ref: 'CaptchaStageRequest' })

export type CaptchaStageRequest = z.infer<typeof CaptchaStageRequestSchema>

export const CertAttributeEnumSchema = z
  .enum(['subject', 'common_name', 'email'])
  .meta({ ref: 'CertAttributeEnum' })

export type CertAttributeEnum = z.infer<typeof CertAttributeEnumSchema>

export const CertificateDataSchema = z
  .object({ data: z.string().meta({ readOnly: true }) })
  .meta({ description: "Get CertificateKeyPair's data" })
  .meta({ ref: 'CertificateData' })

export type CertificateData = z.infer<typeof CertificateDataSchema>

export const CertificateGenerationRequestSchema = z
  .object({
    common_name: z.string().min(1),
    subject_alt_name: z.string().exactOptional(),
    validity_days: z.int(),
    alg: AlgEnumSchema.default('rsa').exactOptional(),
  })
  .meta({ description: 'Certificate generation parameters' })
  .meta({ ref: 'CertificateGenerationRequest' })

export type CertificateGenerationRequest = z.infer<typeof CertificateGenerationRequestSchema>

export const CertificateKeyPairKeyTypeEnumSchema = z
  .enum(['rsa', 'ec', 'dsa', 'ed25519', 'ed448', 'mldsa44', 'mldsa65', 'mldsa87'])
  .meta({ ref: 'CertificateKeyPairKeyTypeEnum' })

export type CertificateKeyPairKeyTypeEnum = z.infer<typeof CertificateKeyPairKeyTypeEnumSchema>

export const CertificateKeyPairSchema = z
  .object({
    pk: z.uuid().meta({ readOnly: true }),
    name: z.string(),
    fingerprint_sha256: z
      .string()
      .nullable()
      .meta({ description: 'SHA256 fingerprint of the certificate', readOnly: true }),
    fingerprint_sha1: z
      .string()
      .nullable()
      .meta({ description: 'SHA1 fingerprint of the certificate', readOnly: true }),
    cert_expiry: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'Certificate expiry date', readOnly: true }),
    cert_subject: z
      .string()
      .nullable()
      .meta({ description: 'Certificate subject as RFC4514 string', readOnly: true }),
    private_key_available: z
      .boolean()
      .meta({
        description: 'Show if this keypair has a private key configured or not',
        readOnly: true,
      }),
    key_type: CertificateKeyPairKeyTypeEnumSchema.nullable().meta({
      description: "Key algorithm type detected from the certificate's public key",
      readOnly: true,
    }),
    certificate_download_url: z
      .string()
      .meta({ description: 'Get URL to download certificate', readOnly: true }),
    private_key_download_url: z
      .string()
      .meta({ description: 'Get URL to download private key', readOnly: true }),
    managed: z
      .string()
      .nullable()
      .meta({
        description:
          'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
        readOnly: true,
      }),
  })
  .meta({ description: 'CertificateKeyPair Serializer' })
  .meta({ ref: 'CertificateKeyPair' })

export type CertificateKeyPair = z.infer<typeof CertificateKeyPairSchema>

export const CertificateKeyPairRequestSchema = z
  .object({
    name: z.string().min(1),
    certificate_data: z
      .string()
      .min(1)
      .meta({ description: 'PEM-encoded Certificate data', writeOnly: true }),
    key_data: z
      .string()
      .meta({
        description:
          'Optional Private Key. If this is set, you can use this keypair for encryption.',
        writeOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'CertificateKeyPair Serializer' })
  .meta({ ref: 'CertificateKeyPairRequest' })

export type CertificateKeyPairRequest = z.infer<typeof CertificateKeyPairRequestSchema>

export const ConsentPermissionSchema = z
  .object({ name: z.string(), id: z.string() })
  .meta({ description: 'Permission used for consent' })
  .meta({ ref: 'ConsentPermission' })

export type ConsentPermission = z.infer<typeof ConsentPermissionSchema>

export const ConsentChallengeSchema = z
  .object({
    flow_info: ContextualFlowInfoSchema.exactOptional(),
    component: z.string().default('ak-stage-consent').exactOptional(),
    response_errors: z.record(z.string(), z.array(ErrorDetailSchema)).exactOptional(),
    pending_user: z.string(),
    pending_user_avatar: z.string(),
    header_text: z.string().exactOptional(),
    permissions: z.array(ConsentPermissionSchema),
    additional_permissions: z.array(ConsentPermissionSchema),
    token: z.string(),
  })
  .meta({ description: 'Challenge info for consent screens' })
  .meta({ ref: 'ConsentChallenge' })

export type ConsentChallenge = z.infer<typeof ConsentChallengeSchema>

export const DummyChallengeSchema = z
  .object({
    flow_info: ContextualFlowInfoSchema.exactOptional(),
    component: z.string().default('ak-stage-dummy').exactOptional(),
    response_errors: z.record(z.string(), z.array(ErrorDetailSchema)).exactOptional(),
    name: z.string(),
  })
  .meta({ description: 'Dummy challenge' })
  .meta({ ref: 'DummyChallenge' })

export type DummyChallenge = z.infer<typeof DummyChallengeSchema>

export const EmailChallengeSchema = z
  .object({
    flow_info: ContextualFlowInfoSchema.exactOptional(),
    component: z.string().default('ak-stage-email').exactOptional(),
    response_errors: z.record(z.string(), z.array(ErrorDetailSchema)).exactOptional(),
  })
  .meta({ description: 'Email challenge' })
  .meta({ ref: 'EmailChallenge' })

export type EmailChallenge = z.infer<typeof EmailChallengeSchema>

export const EndpointAgentChallengeSchema = z
  .object({
    flow_info: ContextualFlowInfoSchema.exactOptional(),
    component: z.string().default('ak-stage-endpoint-agent').exactOptional(),
    response_errors: z.record(z.string(), z.array(ErrorDetailSchema)).exactOptional(),
    challenge: z.string(),
    challenge_idle_timeout: z.int(),
  })
  .meta({ description: 'Signed challenge for authentik agent to respond to' })
  .meta({ ref: 'EndpointAgentChallenge' })

export type EndpointAgentChallenge = z.infer<typeof EndpointAgentChallengeSchema>

export const FlowErrorChallengeSchema = z
  .object({
    flow_info: ContextualFlowInfoSchema.exactOptional(),
    component: z.string().default('ak-stage-flow-error').exactOptional(),
    response_errors: z.record(z.string(), z.array(ErrorDetailSchema)).exactOptional(),
    request_id: z.string(),
    error: z.string().exactOptional(),
    traceback: z.string().exactOptional(),
  })
  .meta({
    description:
      'Challenge class when an unhandled error occurs during a stage. Normal users\nare shown an error message, superusers are shown a full stacktrace.',
  })
  .meta({ ref: 'FlowErrorChallenge' })

export type FlowErrorChallenge = z.infer<typeof FlowErrorChallengeSchema>

export const FrameChallengeSchema = z
  .object({
    flow_info: ContextualFlowInfoSchema.exactOptional(),
    component: z.string().default('xak-flow-frame').exactOptional(),
    response_errors: z.record(z.string(), z.array(ErrorDetailSchema)).exactOptional(),
    url: z.string(),
    loading_overlay: z.boolean().default(false).exactOptional(),
    loading_text: z.string(),
  })
  .meta({ description: 'Challenge type to render a frame' })
  .meta({ ref: 'FrameChallenge' })

export type FrameChallenge = z.infer<typeof FrameChallengeSchema>

export const RedirectChallengeSchema = z
  .object({
    flow_info: ContextualFlowInfoSchema.exactOptional(),
    component: z.string().default('xak-flow-redirect').exactOptional(),
    response_errors: z.record(z.string(), z.array(ErrorDetailSchema)).exactOptional(),
    to: z.string(),
    final_redirect: z.boolean().default(false).exactOptional(),
    continuous_login_hold: z.boolean().exactOptional(),
  })
  .meta({ description: 'Challenge type to redirect the client' })
  .meta({ ref: 'RedirectChallenge' })

export type RedirectChallenge = z.infer<typeof RedirectChallengeSchema>

export const PlexAuthenticationChallengeSchema = z
  .object({
    flow_info: ContextualFlowInfoSchema.exactOptional(),
    component: z.string().default('ak-source-plex').exactOptional(),
    response_errors: z.record(z.string(), z.array(ErrorDetailSchema)).exactOptional(),
    client_id: z.string(),
    slug: z.string(),
  })
  .meta({ description: 'Challenge shown to the user in identification stage' })
  .meta({ ref: 'PlexAuthenticationChallenge' })

export type PlexAuthenticationChallenge = z.infer<typeof PlexAuthenticationChallengeSchema>

export const TelegramLoginChallengeSchema = z
  .object({
    flow_info: ContextualFlowInfoSchema.exactOptional(),
    component: z.string().default('ak-source-telegram').exactOptional(),
    response_errors: z.record(z.string(), z.array(ErrorDetailSchema)).exactOptional(),
    bot_username: z.string().meta({ description: 'Telegram bot username' }),
    request_message_access: z.boolean(),
  })
  .meta({ description: 'Base login challenge for Identification stage' })
  .meta({ ref: 'TelegramLoginChallenge' })

export type TelegramLoginChallenge = z.infer<typeof TelegramLoginChallengeSchema>

export const LoginChallengeTypesSchema = z
  .xor([
    z.intersection(
      RedirectChallengeSchema,
      z.object({ component: z.literal('xak-flow-redirect') }),
    ),
    z.intersection(
      AppleLoginChallengeSchema,
      z.object({ component: z.literal('ak-source-oauth-apple') }),
    ),
    z.intersection(
      PlexAuthenticationChallengeSchema,
      z.object({ component: z.literal('ak-source-plex') }),
    ),
    z.intersection(
      TelegramLoginChallengeSchema,
      z.object({ component: z.literal('ak-source-telegram') }),
    ),
  ])
  .meta({ ref: 'LoginChallengeTypes' })

export type LoginChallengeTypes = z.infer<typeof LoginChallengeTypesSchema>

export const LoginSourceSchema = z
  .object({
    name: z.string(),
    icon_url: z.string().nullable().exactOptional(),
    icon_themed_urls: ThemedUrlsSchema.nullable().exactOptional(),
    promoted: z.boolean().default(false).exactOptional(),
    challenge: LoginChallengeTypesSchema,
  })
  .meta({ description: 'Serializer for Login buttons of sources' })
  .meta({ ref: 'LoginSource' })

export type LoginSource = z.infer<typeof LoginSourceSchema>

export const IdentificationChallengeSchema = z
  .object({
    flow_info: ContextualFlowInfoSchema.exactOptional(),
    component: z.string().default('ak-stage-identification').exactOptional(),
    response_errors: z.record(z.string(), z.array(ErrorDetailSchema)).exactOptional(),
    user_fields: z.array(z.string()).nullable(),
    pending_user_identifier: z.string().nullable().exactOptional(),
    password_fields: z.boolean(),
    allow_show_password: z.boolean().default(false).exactOptional(),
    application_pre: z.string().exactOptional(),
    application_pre_launch: z.string().exactOptional(),
    flow_designation: FlowDesignationEnumSchema,
    captcha_stage: CaptchaChallengeSchema.nullable().exactOptional(),
    enroll_url: z.string().exactOptional(),
    recovery_url: z.string().exactOptional(),
    passwordless_url: z.string().exactOptional(),
    primary_action: z.string(),
    sources: z.array(LoginSourceSchema).exactOptional(),
    show_source_labels: z.boolean(),
    enable_remember_me: z.boolean().default(true).exactOptional(),
    passkey_challenge: z.record(z.string(), z.any()).nullable().exactOptional(),
  })
  .meta({ description: 'Identification challenges with all UI elements' })
  .meta({ ref: 'IdentificationChallenge' })

export type IdentificationChallenge = z.infer<typeof IdentificationChallengeSchema>

export const LogoutURLSchema = z
  .object({
    url: z.string(),
    provider_name: z.string().nullable().exactOptional(),
    binding: z.string().nullable().exactOptional(),
    saml_request: z.string().nullable().exactOptional(),
    saml_response: z.string().nullable().exactOptional(),
    saml_relay_state: z.string().nullable().exactOptional(),
  })
  .meta({ description: 'Data for a single logout URL' })
  .meta({ ref: 'LogoutURL' })

export type LogoutURL = z.infer<typeof LogoutURLSchema>

export const IframeLogoutChallengeSchema = z
  .object({
    flow_info: ContextualFlowInfoSchema.exactOptional(),
    component: z.string().default('ak-provider-iframe-logout').exactOptional(),
    response_errors: z.record(z.string(), z.array(ErrorDetailSchema)).exactOptional(),
    logout_urls: z.array(LogoutURLSchema).exactOptional(),
  })
  .meta({ description: 'Challenge for iframe logout' })
  .meta({ ref: 'IframeLogoutChallenge' })

export type IframeLogoutChallenge = z.infer<typeof IframeLogoutChallengeSchema>

export const SAMLBindingsEnumSchema = z.enum(['redirect', 'post']).meta({ ref: 'SAMLBindingsEnum' })

export type SAMLBindingsEnum = z.infer<typeof SAMLBindingsEnumSchema>

export const NativeLogoutChallengeSchema = z
  .object({
    flow_info: ContextualFlowInfoSchema.exactOptional(),
    component: z.string().default('ak-provider-saml-native-logout').exactOptional(),
    response_errors: z.record(z.string(), z.array(ErrorDetailSchema)).exactOptional(),
    provider_name: z.string().exactOptional(),
    is_complete: z.boolean().default(false).exactOptional(),
    post_url: z.string().exactOptional(),
    redirect_url: z.string().exactOptional(),
    saml_binding: SAMLBindingsEnumSchema.exactOptional(),
    saml_request: z.string().exactOptional(),
    saml_response: z.string().exactOptional(),
    saml_relay_state: z.string().exactOptional(),
  })
  .meta({ description: 'Challenge for native browser logout' })
  .meta({ ref: 'NativeLogoutChallenge' })

export type NativeLogoutChallenge = z.infer<typeof NativeLogoutChallengeSchema>

export const OAuthDeviceCodeChallengeSchema = z
  .object({
    flow_info: ContextualFlowInfoSchema.exactOptional(),
    component: z.string().default('ak-provider-oauth2-device-code').exactOptional(),
    response_errors: z.record(z.string(), z.array(ErrorDetailSchema)).exactOptional(),
  })
  .meta({ description: 'OAuth Device code challenge' })
  .meta({ ref: 'OAuthDeviceCodeChallenge' })

export type OAuthDeviceCodeChallenge = z.infer<typeof OAuthDeviceCodeChallengeSchema>

export const OAuthDeviceCodeFinishChallengeSchema = z
  .object({
    flow_info: ContextualFlowInfoSchema.exactOptional(),
    component: z.string().default('ak-provider-oauth2-device-code-finish').exactOptional(),
    response_errors: z.record(z.string(), z.array(ErrorDetailSchema)).exactOptional(),
  })
  .meta({ description: 'Final challenge after user enters their code' })
  .meta({ ref: 'OAuthDeviceCodeFinishChallenge' })

export type OAuthDeviceCodeFinishChallenge = z.infer<typeof OAuthDeviceCodeFinishChallengeSchema>

export const PasswordChallengeSchema = z
  .object({
    flow_info: ContextualFlowInfoSchema.exactOptional(),
    component: z.string().default('ak-stage-password').exactOptional(),
    response_errors: z.record(z.string(), z.array(ErrorDetailSchema)).exactOptional(),
    pending_user: z.string(),
    pending_user_avatar: z.string(),
    recovery_url: z.string().exactOptional(),
    allow_show_password: z.boolean().default(false).exactOptional(),
  })
  .meta({ description: 'Password challenge UI fields' })
  .meta({ ref: 'PasswordChallenge' })

export type PasswordChallenge = z.infer<typeof PasswordChallengeSchema>

export const PromptTypeEnumSchema = z
  .enum([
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
  ])
  .meta({ ref: 'PromptTypeEnum' })

export type PromptTypeEnum = z.infer<typeof PromptTypeEnumSchema>

export const PromptChoiceSchema = z
  .object({ value: z.string(), label: z.string() })
  .meta({ description: 'Serializer for a single Choice field' })
  .meta({ ref: 'PromptChoice' })

export type PromptChoice = z.infer<typeof PromptChoiceSchema>

export const StagePromptSchema = z
  .object({
    field_key: z.string(),
    label: z.string(),
    type: PromptTypeEnumSchema,
    required: z.boolean(),
    placeholder: z.string(),
    initial_value: z.string(),
    order: z.int(),
    sub_text: z.string(),
    choices: z.array(PromptChoiceSchema).nullable(),
  })
  .meta({ description: 'Serializer for a single Prompt field' })
  .meta({ ref: 'StagePrompt' })

export type StagePrompt = z.infer<typeof StagePromptSchema>

export const PromptChallengeSchema = z
  .object({
    flow_info: ContextualFlowInfoSchema.exactOptional(),
    component: z.string().default('ak-stage-prompt').exactOptional(),
    response_errors: z.record(z.string(), z.array(ErrorDetailSchema)).exactOptional(),
    fields: z.array(StagePromptSchema),
  })
  .meta({ description: 'Initial challenge being sent, define fields' })
  .meta({ ref: 'PromptChallenge' })

export type PromptChallenge = z.infer<typeof PromptChallengeSchema>

export const SessionEndChallengeSchema = z
  .object({
    flow_info: ContextualFlowInfoSchema.exactOptional(),
    component: z.string().default('ak-stage-session-end').exactOptional(),
    response_errors: z.record(z.string(), z.array(ErrorDetailSchema)).exactOptional(),
    pending_user: z.string(),
    pending_user_avatar: z.string(),
    application_name: z.string().exactOptional(),
    application_launch_url: z.string().exactOptional(),
    invalidation_flow_url: z.string().exactOptional(),
    overview_url: z.string().exactOptional(),
    brand_name: z.string(),
  })
  .meta({ description: 'Challenge for ending a session' })
  .meta({ ref: 'SessionEndChallenge' })

export type SessionEndChallenge = z.infer<typeof SessionEndChallengeSchema>

export const ShellChallengeSchema = z
  .object({
    flow_info: ContextualFlowInfoSchema.exactOptional(),
    component: z.string().default('xak-flow-shell').exactOptional(),
    response_errors: z.record(z.string(), z.array(ErrorDetailSchema)).exactOptional(),
    body: z.string(),
  })
  .meta({ description: 'challenge type to render HTML as-is' })
  .meta({ ref: 'ShellChallenge' })

export type ShellChallenge = z.infer<typeof ShellChallengeSchema>

export const UserLoginChallengeSchema = z
  .object({
    flow_info: ContextualFlowInfoSchema.exactOptional(),
    component: z.string().default('ak-stage-user-login').exactOptional(),
    response_errors: z.record(z.string(), z.array(ErrorDetailSchema)).exactOptional(),
    pending_user: z.string(),
    pending_user_avatar: z.string(),
  })
  .meta({ description: 'Empty challenge' })
  .meta({ ref: 'UserLoginChallenge' })

export type UserLoginChallenge = z.infer<typeof UserLoginChallengeSchema>

export const ChallengeTypesSchema = z
  .xor([
    z.intersection(
      AccessDeniedChallengeSchema,
      z.object({ component: z.literal('ak-stage-access-denied') }),
    ),
    z.intersection(
      AppleLoginChallengeSchema,
      z.object({ component: z.literal('ak-source-oauth-apple') }),
    ),
    z.intersection(
      AuthenticatorDuoChallengeSchema,
      z.object({ component: z.literal('ak-stage-authenticator-duo') }),
    ),
    z.intersection(
      AuthenticatorEmailChallengeSchema,
      z.object({ component: z.literal('ak-stage-authenticator-email') }),
    ),
    z.intersection(
      AuthenticatorSMSChallengeSchema,
      z.object({ component: z.literal('ak-stage-authenticator-sms') }),
    ),
    z.intersection(
      AuthenticatorStaticChallengeSchema,
      z.object({ component: z.literal('ak-stage-authenticator-static') }),
    ),
    z.intersection(
      AuthenticatorTOTPChallengeSchema,
      z.object({ component: z.literal('ak-stage-authenticator-totp') }),
    ),
    z.intersection(
      AuthenticatorValidationChallengeSchema,
      z.object({ component: z.literal('ak-stage-authenticator-validate') }),
    ),
    z.intersection(
      AuthenticatorWebAuthnChallengeSchema,
      z.object({ component: z.literal('ak-stage-authenticator-webauthn') }),
    ),
    z.intersection(
      AutosubmitChallengeSchema,
      z.object({ component: z.literal('ak-stage-autosubmit') }),
    ),
    z.intersection(CaptchaChallengeSchema, z.object({ component: z.literal('ak-stage-captcha') })),
    z.intersection(ConsentChallengeSchema, z.object({ component: z.literal('ak-stage-consent') })),
    z.intersection(DummyChallengeSchema, z.object({ component: z.literal('ak-stage-dummy') })),
    z.intersection(EmailChallengeSchema, z.object({ component: z.literal('ak-stage-email') })),
    z.intersection(
      EndpointAgentChallengeSchema,
      z.object({ component: z.literal('ak-stage-endpoint-agent') }),
    ),
    z.intersection(
      FlowErrorChallengeSchema,
      z.object({ component: z.literal('ak-stage-flow-error') }),
    ),
    z.intersection(FrameChallengeSchema, z.object({ component: z.literal('xak-flow-frame') })),
    z.intersection(
      IdentificationChallengeSchema,
      z.object({ component: z.literal('ak-stage-identification') }),
    ),
    z.intersection(
      IframeLogoutChallengeSchema,
      z.object({ component: z.literal('ak-provider-iframe-logout') }),
    ),
    z.intersection(
      NativeLogoutChallengeSchema,
      z.object({ component: z.literal('ak-provider-saml-native-logout') }),
    ),
    z.intersection(
      OAuthDeviceCodeChallengeSchema,
      z.object({ component: z.literal('ak-provider-oauth2-device-code') }),
    ),
    z.intersection(
      OAuthDeviceCodeFinishChallengeSchema,
      z.object({ component: z.literal('ak-provider-oauth2-device-code-finish') }),
    ),
    z.intersection(
      PasswordChallengeSchema,
      z.object({ component: z.literal('ak-stage-password') }),
    ),
    z.intersection(
      PlexAuthenticationChallengeSchema,
      z.object({ component: z.literal('ak-source-plex') }),
    ),
    z.intersection(PromptChallengeSchema, z.object({ component: z.literal('ak-stage-prompt') })),
    z.intersection(
      RedirectChallengeSchema,
      z.object({ component: z.literal('xak-flow-redirect') }),
    ),
    z.intersection(
      SessionEndChallengeSchema,
      z.object({ component: z.literal('ak-stage-session-end') }),
    ),
    z.intersection(ShellChallengeSchema, z.object({ component: z.literal('xak-flow-shell') })),
    z.intersection(
      TelegramLoginChallengeSchema,
      z.object({ component: z.literal('ak-source-telegram') }),
    ),
    z.intersection(
      UserLoginChallengeSchema,
      z.object({ component: z.literal('ak-stage-user-login') }),
    ),
  ])
  .meta({ ref: 'ChallengeTypes' })

export type ChallengeTypes = z.infer<typeof ChallengeTypesSchema>

export const ClientTypeEnumSchema = z
  .enum(['confidential', 'public'])
  .meta({ ref: 'ClientTypeEnum' })

export type ClientTypeEnum = z.infer<typeof ClientTypeEnumSchema>

export const CompatibilityModeEnumSchema = z
  .enum(['default', 'aws', 'slack', 'sfdc', 'gitlab', 'webex', 'vcenter'])
  .meta({ ref: 'CompatibilityModeEnum' })

export type CompatibilityModeEnum = z.infer<typeof CompatibilityModeEnumSchema>

export const RACProviderAuthModeEnumSchema = z
  .enum(['static', 'prompt'])
  .meta({ ref: 'RACProviderAuthModeEnum' })

export type RACProviderAuthModeEnum = z.infer<typeof RACProviderAuthModeEnumSchema>

export const RACProviderSchema = z
  .object({
    pk: z.int().meta({ readOnly: true }),
    name: z.string(),
    authentication_flow: z
      .uuid()
      .nullable()
      .meta({
        description:
          'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
      })
      .exactOptional(),
    authorization_flow: z.uuid().meta({ description: 'Flow used when authorizing this provider.' }),
    property_mappings: z.array(z.uuid()).exactOptional(),
    component: z
      .string()
      .meta({
        description: 'Get object component so that we know how to edit the object',
        readOnly: true,
      }),
    assigned_application_slug: z
      .string()
      .nullable()
      .meta({ description: 'Internal application name, used in URLs.', readOnly: true }),
    assigned_application_name: z
      .string()
      .nullable()
      .meta({ description: "Application's display Name.", readOnly: true }),
    assigned_backchannel_application_slug: z
      .string()
      .nullable()
      .meta({ description: 'Internal application name, used in URLs.', readOnly: true }),
    assigned_backchannel_application_name: z
      .string()
      .nullable()
      .meta({ description: "Application's display Name.", readOnly: true }),
    verbose_name: z.string().meta({ description: "Return object's verbose_name", readOnly: true }),
    verbose_name_plural: z
      .string()
      .meta({ description: "Return object's plural verbose_name", readOnly: true }),
    meta_model_name: z.string().meta({ description: 'Return internal model name', readOnly: true }),
    settings: z.record(z.string(), z.any()).exactOptional(),
    outpost_set: z.array(z.string()).meta({ readOnly: true }),
    access_group: z
      .uuid()
      .nullable()
      .meta({
        description:
          'Only devices in this access group can be accessed through this provider. When left empty, every device the user has access to can be accessed.',
      })
      .exactOptional(),
    maximum_connections: z
      .int()
      .min(-2147483648)
      .max(2147483647)
      .meta({
        description:
          'Maximum concurrent connections to a single device. Can be set to -1 to disable the limit.',
      })
      .exactOptional(),
    auth_mode: RACProviderAuthModeEnumSchema.exactOptional(),
    connection_expiry: z
      .string()
      .meta({
        description:
          'Determines how long a session lasts. Default of 0 means that the sessions lasts until the browser is closed. (Format: hours=-1;minutes=-2;seconds=-3)',
      })
      .exactOptional(),
    delete_token_on_disconnect: z
      .boolean()
      .meta({ description: 'When set to true, connection tokens will be deleted upon disconnect.' })
      .exactOptional(),
  })
  .meta({ description: 'RACProvider Serializer' })
  .meta({ ref: 'RACProvider' })

export type RACProvider = z.infer<typeof RACProviderSchema>

export const ConnectionTokenSchema = z
  .object({
    pk: z.uuid().exactOptional(),
    provider: z.int(),
    provider_obj: RACProviderSchema.meta({ readOnly: true }),
    device: z.uuid(),
    device_name: z.string().meta({ readOnly: true }),
    user: PartialUserSchema.meta({ readOnly: true }),
  })
  .meta({ description: 'ConnectionToken Serializer' })
  .meta({ ref: 'ConnectionToken' })

export type ConnectionToken = z.infer<typeof ConnectionTokenSchema>

export const ConnectionTokenRequestSchema = z
  .object({ pk: z.uuid().exactOptional(), provider: z.int(), device: z.uuid() })
  .meta({ description: 'ConnectionToken Serializer' })
  .meta({ ref: 'ConnectionTokenRequest' })

export type ConnectionTokenRequest = z.infer<typeof ConnectionTokenRequestSchema>

export const ConnectorSchema = z
  .object({
    connector_uuid: z.uuid().exactOptional(),
    name: z.string(),
    enabled: z.boolean().exactOptional(),
    component: z
      .string()
      .meta({
        description: 'Get object component so that we know how to edit the object',
        readOnly: true,
      }),
    verbose_name: z.string().meta({ description: "Return object's verbose_name", readOnly: true }),
    verbose_name_plural: z
      .string()
      .meta({ description: "Return object's plural verbose_name", readOnly: true }),
    meta_model_name: z.string().meta({ description: 'Return internal model name', readOnly: true }),
  })
  .meta({ ref: 'Connector' })

export type Connector = z.infer<typeof ConnectorSchema>

export const ConsentChallengeResponseRequestSchema = z
  .object({
    component: z.string().min(1).default('ak-stage-consent').exactOptional(),
    token: z.string().min(1),
  })
  .meta({ description: 'Consent challenge response, any valid response request is valid' })
  .meta({ ref: 'ConsentChallengeResponseRequest' })

export type ConsentChallengeResponseRequest = z.infer<typeof ConsentChallengeResponseRequestSchema>

export const ConsentModeEnumSchema = z
  .enum(['always_require', 'permanent', 'expiring'])
  .meta({ ref: 'ConsentModeEnum' })

export type ConsentModeEnum = z.infer<typeof ConsentModeEnumSchema>

export const ConsentStageSchema = z
  .object({
    pk: z.uuid().meta({ readOnly: true }),
    name: z.string(),
    component: z
      .string()
      .meta({
        description: 'Get object type so that we know how to edit the object',
        readOnly: true,
      }),
    verbose_name: z.string().meta({ description: "Return object's verbose_name", readOnly: true }),
    verbose_name_plural: z
      .string()
      .meta({ description: "Return object's plural verbose_name", readOnly: true }),
    meta_model_name: z.string().meta({ description: 'Return internal model name', readOnly: true }),
    flow_set: z.array(FlowSetSchema).meta({ readOnly: true }),
    mode: ConsentModeEnumSchema.exactOptional(),
    consent_expire_in: z
      .string()
      .meta({
        description: 'Offset after which consent expires. (Format: hours=1;minutes=2;seconds=3).',
      })
      .exactOptional(),
  })
  .meta({ description: 'ConsentStage Serializer' })
  .meta({ ref: 'ConsentStage' })

export type ConsentStage = z.infer<typeof ConsentStageSchema>

export const ConsentStageRequestSchema = z
  .object({
    name: z.string().min(1),
    mode: ConsentModeEnumSchema.exactOptional(),
    consent_expire_in: z
      .string()
      .min(1)
      .meta({
        description: 'Offset after which consent expires. (Format: hours=1;minutes=2;seconds=3).',
      })
      .exactOptional(),
  })
  .meta({ description: 'ConsentStage Serializer' })
  .meta({ ref: 'ConsentStageRequest' })

export type ConsentStageRequest = z.infer<typeof ConsentStageRequestSchema>

export const ContentTypeSchema = z
  .object({
    id: z.int().meta({ readOnly: true }),
    app_label: z.string().meta({ readOnly: true }),
    model: z.string().meta({ readOnly: true }),
    verbose_name_plural: z.string().meta({ readOnly: true }),
    fully_qualified_model: z.string().meta({ readOnly: true }),
  })
  .meta({ ref: 'ContentType' })

export type ContentType = z.infer<typeof ContentTypeSchema>

export const ContentTypeEnumSchema = z
  .enum(['authentik_core.application', 'authentik_core.group', 'authentik_rbac.role'])
  .meta({ ref: 'ContentTypeEnum' })

export type ContentTypeEnum = z.infer<typeof ContentTypeEnumSchema>

export const CountryCodeEnumSchema = z
  .enum([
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
  ])
  .meta({ ref: 'CountryCodeEnum' })

export type CountryCodeEnum = z.infer<typeof CountryCodeEnumSchema>

export const FooterLinkSchema = z
  .object({
    href: z.string().nullable().meta({ readOnly: true }),
    name: z.string().meta({ readOnly: true }),
  })
  .meta({ description: 'Links returned in Config API' })
  .meta({ ref: 'FooterLink' })

export type FooterLink = z.infer<typeof FooterLinkSchema>

export const UiThemeEnumSchema = z.enum(['automatic', 'light', 'dark']).meta({ ref: 'UiThemeEnum' })

export type UiThemeEnum = z.infer<typeof UiThemeEnumSchema>

export const CurrentBrandSchema = z
  .object({
    matched_domain: z.string(),
    branding_title: z.string(),
    branding_logo: z.string(),
    branding_logo_themed_urls: ThemedUrlsSchema.nullable().meta({ readOnly: true }),
    branding_favicon: z.string(),
    branding_favicon_themed_urls: ThemedUrlsSchema.nullable().meta({ readOnly: true }),
    branding_custom_css: z.string(),
    branding_map_tiles: z.string(),
    ui_footer_links: z.array(FooterLinkSchema).meta({ readOnly: true }),
    ui_theme: UiThemeEnumSchema.default('automatic').meta({ readOnly: true }),
    flow_authentication: z.string().exactOptional(),
    flow_user_switch: z.string().exactOptional(),
    flow_invalidation: z.string().exactOptional(),
    flow_recovery: z.string().exactOptional(),
    flow_unenrollment: z.string().exactOptional(),
    flow_user_settings: z.string().exactOptional(),
    flow_device_code: z.string().exactOptional(),
    flow_lockdown: z.string().exactOptional(),
    flow_request: z.string().exactOptional(),
    default_locale: z.string().meta({ readOnly: true }),
    flags: z
      .object({
        flows_continuous_login: z
          .boolean()
          .meta({
            description:
              'Upon successful authentication, re-start authentication in other open tabs.',
          }),
      })
      .meta({ readOnly: true }),
  })
  .meta({ description: 'Partial brand information for styling' })
  .meta({ ref: 'CurrentBrand' })

export type CurrentBrand = z.infer<typeof CurrentBrandSchema>

export const CustomPermissionSchema = z
  .object({
    pk: z.int().meta({ readOnly: true }),
    codename: z.string().max(100),
    name: z.string().max(255),
    model: z.string(),
    permission: z.string().meta({ readOnly: true }),
  })
  .meta({ ref: 'CustomPermission' })

export type CustomPermission = z.infer<typeof CustomPermissionSchema>

export const CustomPermissionRequestSchema = z
  .object({
    codename: z.string().min(1).max(100),
    name: z.string().min(1).max(255),
    model: z.string().min(1),
  })
  .meta({ ref: 'CustomPermissionRequest' })

export type CustomPermissionRequest = z.infer<typeof CustomPermissionRequestSchema>

export const DataExportSchema = z
  .object({
    id: z.uuid().meta({ readOnly: true }),
    requested_by: PartialUserSchema.meta({ readOnly: true }),
    requested_on: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    content_type: ContentTypeSchema.meta({ readOnly: true }),
    query_params: z.record(z.string(), z.any()),
    file_url: z.string().meta({ readOnly: true }),
    completed: z.boolean().meta({ readOnly: true }),
  })
  .meta({
    description:
      'Mixin to validate that a valid enterprise license\nexists before allowing to save the object',
  })
  .meta({ ref: 'DataExport' })

export type DataExport = z.infer<typeof DataExportSchema>

export const DeliveryMethodEnumSchema = z
  .enum([
    'https://schemas.openid.net/secevent/risc/delivery-method/push',
    'https://schemas.openid.net/secevent/risc/delivery-method/poll',
    'urn:ietf:rfc:8935',
    'urn:ietf:rfc:8936',
  ])
  .meta({ ref: 'DeliveryMethodEnum' })

export type DeliveryMethodEnum = z.infer<typeof DeliveryMethodEnumSchema>

export const DenyStageSchema = z
  .object({
    pk: z.uuid().meta({ readOnly: true }),
    name: z.string(),
    component: z
      .string()
      .meta({
        description: 'Get object type so that we know how to edit the object',
        readOnly: true,
      }),
    verbose_name: z.string().meta({ description: "Return object's verbose_name", readOnly: true }),
    verbose_name_plural: z
      .string()
      .meta({ description: "Return object's plural verbose_name", readOnly: true }),
    meta_model_name: z.string().meta({ description: 'Return internal model name', readOnly: true }),
    flow_set: z.array(FlowSetSchema).meta({ readOnly: true }),
    deny_message: z.string().exactOptional(),
  })
  .meta({ description: 'DenyStage Serializer' })
  .meta({ ref: 'DenyStage' })

export type DenyStage = z.infer<typeof DenyStageSchema>

export const DenyStageRequestSchema = z
  .object({ name: z.string().min(1), deny_message: z.string().exactOptional() })
  .meta({ description: 'DenyStage Serializer' })
  .meta({ ref: 'DenyStageRequest' })

export type DenyStageRequest = z.infer<typeof DenyStageRequestSchema>

export const DetailedCountrySchema = z
  .object({ code: CountryCodeEnumSchema, name: z.string() })
  .meta({ ref: 'DetailedCountry' })

export type DetailedCountry = z.infer<typeof DetailedCountrySchema>

export const DeviceSchema = z
  .object({
    verbose_name: z.string().meta({ description: "Return object's verbose_name", readOnly: true }),
    verbose_name_plural: z
      .string()
      .meta({ description: "Return object's plural verbose_name", readOnly: true }),
    meta_model_name: z.string().meta({ description: 'Return internal model name', readOnly: true }),
    pk: z.string(),
    name: z.string(),
    type: z.string().meta({ description: 'Get type of device', readOnly: true }),
    confirmed: z.boolean(),
    created: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    last_updated: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    last_used: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }),
    extra_description: z
      .string()
      .nullable()
      .meta({ description: 'Get extra description', readOnly: true }),
    external_id: z
      .string()
      .nullable()
      .meta({ description: 'Get external Device ID', readOnly: true }),
  })
  .meta({ description: 'Serializer for authenticator devices' })
  .meta({ ref: 'Device' })

export type Device = z.infer<typeof DeviceSchema>

export const DeviceAccessGroupSchema = z
  .object({
    pbm_uuid: z.uuid().meta({ readOnly: true }),
    name: z.string(),
    attributes: z.record(z.string(), z.any()).exactOptional(),
  })
  .meta({ ref: 'DeviceAccessGroup' })

export type DeviceAccessGroup = z.infer<typeof DeviceAccessGroupSchema>

export const DeviceAccessGroupRequestSchema = z
  .object({ name: z.string().min(1), attributes: z.record(z.string(), z.any()).exactOptional() })
  .meta({ ref: 'DeviceAccessGroupRequest' })

export type DeviceAccessGroupRequest = z.infer<typeof DeviceAccessGroupRequestSchema>

export const DeviceFactsOSFamilySchema = z
  .enum(['linux', 'unix', 'bsd', 'windows', 'mac_os', 'android', 'i_os', 'other'])
  .meta({ ref: 'DeviceFactsOSFamily' })

export type DeviceFactsOSFamily = z.infer<typeof DeviceFactsOSFamilySchema>

export const OperatingSystemSchema = z
  .object({
    family: DeviceFactsOSFamilySchema,
    name: z
      .string()
      .meta({ description: "Operating System name, such as 'Server 2022' or 'Ubuntu'" })
      .exactOptional(),
    version: z
      .string()
      .meta({
        description:
          'Operating System version, must always be the version number but may contain build name',
      })
      .exactOptional(),
    arch: z.string().exactOptional(),
  })
  .meta({
    description:
      'For example:\n{"family":"linux","name":"Ubuntu","version":"24.04.3 LTS (Noble Numbat)","arch":"amd64"}\n{"family": "windows","name":"Server 2022 Datacenter","version":"10.0.20348.4405","arch":"amd64"}\n{"family": "windows","name":"Server 2022 Datacenter","version":"10.0.20348.4405","arch":"amd64"}\n{"family": "mac_os", "name": "", "version": "26.2", "arch": "arm64"}',
  })
  .meta({ ref: 'OperatingSystem' })

export type OperatingSystem = z.infer<typeof OperatingSystemSchema>

export const DiskSchema = z
  .object({
    name: z.string(),
    mountpoint: z.string(),
    label: z.string().exactOptional(),
    capacity_total_bytes: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    capacity_used_bytes: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    encryption_enabled: z.boolean().default(false).exactOptional(),
  })
  .meta({ ref: 'Disk' })

export type Disk = z.infer<typeof DiskSchema>

export const NetworkInterfaceSchema = z
  .object({
    name: z.string(),
    hardware_address: z.string(),
    ip_addresses: z.array(z.string()).exactOptional(),
    dns_servers: z.array(z.string()).exactOptional(),
  })
  .meta({ ref: 'NetworkInterface' })

export type NetworkInterface = z.infer<typeof NetworkInterfaceSchema>

export const NetworkSchema = z
  .object({
    hostname: z.string(),
    firewall_enabled: z.boolean().exactOptional(),
    interfaces: z.array(NetworkInterfaceSchema),
    gateway: z.string().exactOptional(),
  })
  .meta({ ref: 'Network' })

export type Network = z.infer<typeof NetworkSchema>

export const HardwareSchema = z
  .object({
    model: z.string().exactOptional(),
    manufacturer: z.string().exactOptional(),
    serial: z.string(),
    cpu_name: z.string().exactOptional(),
    cpu_count: z.int().exactOptional(),
    memory_bytes: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
  })
  .meta({ ref: 'Hardware' })

export type Hardware = z.infer<typeof HardwareSchema>

export const SoftwareSchema = z
  .object({
    name: z.string(),
    version: z.string().exactOptional(),
    source: z.string(),
    path: z.string().exactOptional(),
  })
  .meta({ ref: 'Software' })

export type Software = z.infer<typeof SoftwareSchema>

export const ProcessSchema = z
  .object({ id: z.int(), name: z.string(), user: z.string().exactOptional() })
  .meta({ ref: 'Process' })

export type Process = z.infer<typeof ProcessSchema>

export const DeviceUserSchema = z
  .object({
    id: z.string(),
    username: z.string().exactOptional(),
    name: z.string().exactOptional(),
    home: z.string().exactOptional(),
  })
  .meta({ ref: 'DeviceUser' })

export type DeviceUser = z.infer<typeof DeviceUserSchema>

export const DeviceGroupSchema = z
  .object({ id: z.string(), name: z.string().exactOptional() })
  .meta({ ref: 'DeviceGroup' })

export type DeviceGroup = z.infer<typeof DeviceGroupSchema>

export const DeviceFactsSchema = z
  .object({
    os: OperatingSystemSchema.nullable().exactOptional(),
    disks: z.array(DiskSchema).nullable().exactOptional(),
    network: NetworkSchema.nullable().exactOptional(),
    hardware: HardwareSchema.nullable().exactOptional(),
    software: z.array(SoftwareSchema).nullable().exactOptional(),
    processes: z.array(ProcessSchema).nullable().exactOptional(),
    users: z.array(DeviceUserSchema).nullable().exactOptional(),
    groups: z.array(DeviceGroupSchema).nullable().exactOptional(),
    vendor: z.record(z.string(), z.any()).exactOptional(),
  })
  .meta({ ref: 'DeviceFacts' })

export type DeviceFacts = z.infer<typeof DeviceFactsSchema>

export const VendorEnumSchema = z
  .enum([
    'goauthentik.io/@merged',
    'goauthentik.io/platform',
    'fleetdm.com',
    'chrome.google.com',
    'intune.microsoft.com',
  ])
  .meta({ ref: 'VendorEnum' })

export type VendorEnum = z.infer<typeof VendorEnumSchema>

export const DeviceFactSnapshotSchema = z
  .object({
    data: DeviceFactsSchema,
    connection: z.uuid(),
    created: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    expires: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }),
    vendor: VendorEnumSchema.meta({ readOnly: true }),
  })
  .meta({ ref: 'DeviceFactSnapshot' })

export type DeviceFactSnapshot = z.infer<typeof DeviceFactSnapshotSchema>

export const DeviceConnectionSchema = z
  .object({
    device: z.uuid(),
    connector: z.uuid(),
    connector_obj: ConnectorSchema.meta({ readOnly: true }),
    latest_snapshot: DeviceFactSnapshotSchema.nullable().meta({ readOnly: true }),
  })
  .meta({ ref: 'DeviceConnection' })

export type DeviceConnection = z.infer<typeof DeviceConnectionSchema>

export const OperatingSystemRequestSchema = z
  .object({
    family: DeviceFactsOSFamilySchema,
    name: z
      .string()
      .min(1)
      .meta({ description: "Operating System name, such as 'Server 2022' or 'Ubuntu'" })
      .exactOptional(),
    version: z
      .string()
      .min(1)
      .meta({
        description:
          'Operating System version, must always be the version number but may contain build name',
      })
      .exactOptional(),
    arch: z.string().min(1).exactOptional(),
  })
  .meta({
    description:
      'For example:\n{"family":"linux","name":"Ubuntu","version":"24.04.3 LTS (Noble Numbat)","arch":"amd64"}\n{"family": "windows","name":"Server 2022 Datacenter","version":"10.0.20348.4405","arch":"amd64"}\n{"family": "windows","name":"Server 2022 Datacenter","version":"10.0.20348.4405","arch":"amd64"}\n{"family": "mac_os", "name": "", "version": "26.2", "arch": "arm64"}',
  })
  .meta({ ref: 'OperatingSystemRequest' })

export type OperatingSystemRequest = z.infer<typeof OperatingSystemRequestSchema>

export const DiskRequestSchema = z
  .object({
    name: z.string().min(1),
    mountpoint: z.string().min(1),
    label: z.string().exactOptional(),
    capacity_total_bytes: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    capacity_used_bytes: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    encryption_enabled: z.boolean().default(false).exactOptional(),
  })
  .meta({ ref: 'DiskRequest' })

export type DiskRequest = z.infer<typeof DiskRequestSchema>

export const NetworkInterfaceRequestSchema = z
  .object({
    name: z.string().min(1),
    hardware_address: z.string().min(1),
    ip_addresses: z.array(z.string().min(1)).exactOptional(),
    dns_servers: z.array(z.string().min(1)).exactOptional(),
  })
  .meta({ ref: 'NetworkInterfaceRequest' })

export type NetworkInterfaceRequest = z.infer<typeof NetworkInterfaceRequestSchema>

export const NetworkRequestSchema = z
  .object({
    hostname: z.string().min(1),
    firewall_enabled: z.boolean().exactOptional(),
    interfaces: z.array(NetworkInterfaceRequestSchema),
    gateway: z.string().min(1).exactOptional(),
  })
  .meta({ ref: 'NetworkRequest' })

export type NetworkRequest = z.infer<typeof NetworkRequestSchema>

export const HardwareRequestSchema = z
  .object({
    model: z.string().min(1).exactOptional(),
    manufacturer: z.string().min(1).exactOptional(),
    serial: z.string().min(1),
    cpu_name: z.string().min(1).exactOptional(),
    cpu_count: z.int().exactOptional(),
    memory_bytes: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
  })
  .meta({ ref: 'HardwareRequest' })

export type HardwareRequest = z.infer<typeof HardwareRequestSchema>

export const SoftwareRequestSchema = z
  .object({
    name: z.string().min(1),
    version: z.string().exactOptional(),
    source: z.string().min(1),
    path: z.string().min(1).exactOptional(),
  })
  .meta({ ref: 'SoftwareRequest' })

export type SoftwareRequest = z.infer<typeof SoftwareRequestSchema>

export const ProcessRequestSchema = z
  .object({ id: z.int(), name: z.string().min(1), user: z.string().min(1).exactOptional() })
  .meta({ ref: 'ProcessRequest' })

export type ProcessRequest = z.infer<typeof ProcessRequestSchema>

export const DeviceUserRequestSchema = z
  .object({
    id: z.string().min(1),
    username: z.string().min(1).exactOptional(),
    name: z.string().min(1).exactOptional(),
    home: z.string().min(1).exactOptional(),
  })
  .meta({ ref: 'DeviceUserRequest' })

export type DeviceUserRequest = z.infer<typeof DeviceUserRequestSchema>

export const DeviceGroupRequestSchema = z
  .object({ id: z.string().min(1), name: z.string().min(1).exactOptional() })
  .meta({ ref: 'DeviceGroupRequest' })

export type DeviceGroupRequest = z.infer<typeof DeviceGroupRequestSchema>

export const DeviceFactsRequestSchema = z
  .object({
    os: OperatingSystemRequestSchema.nullable().exactOptional(),
    disks: z.array(DiskRequestSchema).nullable().exactOptional(),
    network: NetworkRequestSchema.nullable().exactOptional(),
    hardware: HardwareRequestSchema.nullable().exactOptional(),
    software: z.array(SoftwareRequestSchema).nullable().exactOptional(),
    processes: z.array(ProcessRequestSchema).nullable().exactOptional(),
    users: z.array(DeviceUserRequestSchema).nullable().exactOptional(),
    groups: z.array(DeviceGroupRequestSchema).nullable().exactOptional(),
    vendor: z.record(z.string(), z.any()).exactOptional(),
  })
  .meta({ ref: 'DeviceFactsRequest' })

export type DeviceFactsRequest = z.infer<typeof DeviceFactsRequestSchema>

export const DeviceSummarySchema = z
  .object({ total_count: z.int(), unreachable_count: z.int(), outdated_agent_count: z.int() })
  .meta({ description: 'Summary of registered devices' })
  .meta({ ref: 'DeviceSummary' })

export type DeviceSummary = z.infer<typeof DeviceSummarySchema>

export const PolicySchema = z
  .object({
    pk: z.uuid().meta({ readOnly: true }),
    name: z.string(),
    execution_logging: z
      .boolean()
      .meta({
        description:
          'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
      })
      .exactOptional(),
    component: z
      .string()
      .meta({
        description: 'Get object component so that we know how to edit the object',
        readOnly: true,
      }),
    verbose_name: z.string().meta({ description: "Return object's verbose_name", readOnly: true }),
    verbose_name_plural: z
      .string()
      .meta({ description: "Return object's plural verbose_name", readOnly: true }),
    meta_model_name: z.string().meta({ description: 'Return internal model name', readOnly: true }),
    bound_to: z.int().meta({ description: 'Return objects policy is bound to', readOnly: true }),
    last_updated: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    created: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  })
  .meta({ description: 'Policy Serializer' })
  .meta({ ref: 'Policy' })

export type Policy = z.infer<typeof PolicySchema>

export const PartialGroupSchema = z
  .object({
    pk: z.uuid().meta({ readOnly: true }),
    num_pk: z
      .int()
      .meta({ description: 'Get a numerical, int32 ID for the group', readOnly: true }),
    name: z.string(),
    is_superuser: z
      .boolean()
      .meta({ description: 'Users added to this group will be superusers.' })
      .exactOptional(),
    attributes: z.record(z.string(), z.any()).exactOptional(),
  })
  .meta({ description: 'Partial Group Serializer, does not include child relations.' })
  .meta({ ref: 'PartialGroup' })

export type PartialGroup = z.infer<typeof PartialGroupSchema>

export const DeviceUserBindingSchema = z
  .object({
    pk: z.uuid().meta({ readOnly: true }),
    policy: z.uuid().nullable().exactOptional(),
    group: z.uuid().nullable().exactOptional(),
    user: z.int().nullable().exactOptional(),
    policy_obj: PolicySchema.nullable().meta({ readOnly: true }),
    group_obj: PartialGroupSchema.nullable().meta({ readOnly: true }),
    user_obj: PartialUserSchema.nullable().meta({ readOnly: true }),
    target: z.uuid(),
    negate: z
      .boolean()
      .meta({ description: 'Negates the outcome of the policy. Messages are unaffected.' })
      .exactOptional(),
    enabled: z.boolean().exactOptional(),
    dry_run: z
      .boolean()
      .meta({ description: 'Execute the policy but ignore its result.' })
      .exactOptional(),
    order: z.int().min(-2147483648).max(2147483647),
    timeout: z
      .int()
      .min(0)
      .max(2147483647)
      .meta({ description: 'Timeout after which Policy execution is terminated.' })
      .exactOptional(),
    failure_result: z
      .boolean()
      .meta({ description: 'Result if the Policy execution fails.' })
      .exactOptional(),
    expires: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }),
    expiring: z.boolean().meta({ readOnly: true }),
    is_primary: z.boolean().exactOptional(),
    connector: z.uuid().nullable().meta({ readOnly: true }),
    connector_obj: ConnectorSchema.meta({ readOnly: true }),
  })
  .meta({ description: 'PolicyBinding Serializer' })
  .meta({ ref: 'DeviceUserBinding' })

export type DeviceUserBinding = z.infer<typeof DeviceUserBindingSchema>

export const DeviceUserBindingRequestSchema = z
  .object({
    policy: z.uuid().nullable().exactOptional(),
    group: z.uuid().nullable().exactOptional(),
    user: z.int().nullable().exactOptional(),
    target: z.uuid(),
    negate: z
      .boolean()
      .meta({ description: 'Negates the outcome of the policy. Messages are unaffected.' })
      .exactOptional(),
    enabled: z.boolean().exactOptional(),
    dry_run: z
      .boolean()
      .meta({ description: 'Execute the policy but ignore its result.' })
      .exactOptional(),
    order: z.int().min(-2147483648).max(2147483647),
    timeout: z
      .int()
      .min(0)
      .max(2147483647)
      .meta({ description: 'Timeout after which Policy execution is terminated.' })
      .exactOptional(),
    failure_result: z
      .boolean()
      .meta({ description: 'Result if the Policy execution fails.' })
      .exactOptional(),
    is_primary: z.boolean().exactOptional(),
  })
  .meta({ description: 'PolicyBinding Serializer' })
  .meta({ ref: 'DeviceUserBindingRequest' })

export type DeviceUserBindingRequest = z.infer<typeof DeviceUserBindingRequestSchema>

export const DiagramEdgeTypeEnumSchema = z
  .enum([
    'proceed',
    'binding',
    'policy-passed',
    'policy-denied',
    'requirement-fulfilled',
    'requirement-unfulfilled',
  ])
  .meta({ ref: 'DiagramEdgeTypeEnum' })

export type DiagramEdgeTypeEnum = z.infer<typeof DiagramEdgeTypeEnumSchema>

export const DiagramEdgeSchema = z
  .object({
    origin: z.string().meta({ readOnly: true }),
    target: z.string().meta({ readOnly: true }),
    type: DiagramEdgeTypeEnumSchema.meta({ readOnly: true }),
  })
  .meta({ description: "Base serializer class which doesn't implement create/update methods" })
  .meta({ ref: 'DiagramEdge' })

export type DiagramEdge = z.infer<typeof DiagramEdgeSchema>

export const DiagramNodeTypeEnumSchema = z
  .enum([
    'flow-start',
    'pre-flow-policies',
    'authentication-requirement',
    'stage',
    'policy',
    'flow-end',
  ])
  .meta({ ref: 'DiagramNodeTypeEnum' })

export type DiagramNodeTypeEnum = z.infer<typeof DiagramNodeTypeEnumSchema>

export const DiagramNodeSchema = z
  .object({
    identifier: z.string().meta({ readOnly: true }),
    type: DiagramNodeTypeEnumSchema.meta({ readOnly: true }),
    name: z.string().meta({ readOnly: true }),
    verbose_name: z.string().meta({ readOnly: true }),
    model: z.string().meta({ readOnly: true }),
    pk: z.string().meta({ readOnly: true }),
    component: z.string().meta({ readOnly: true }),
    binding_model: z.string().meta({ readOnly: true }),
    binding_pk: z.string().meta({ readOnly: true }),
    binding_order: z.int().nullable().meta({ readOnly: true }),
  })
  .meta({ description: "Base serializer class which doesn't implement create/update methods" })
  .meta({ ref: 'DiagramNode' })

export type DiagramNode = z.infer<typeof DiagramNodeSchema>

export const DigestAlgorithmEnumSchema = z
  .enum([
    'http://www.w3.org/2000/09/xmldsig#sha1',
    'http://www.w3.org/2001/04/xmlenc#sha256',
    'http://www.w3.org/2001/04/xmldsig-more#sha384',
    'http://www.w3.org/2001/04/xmlenc#sha512',
  ])
  .meta({ ref: 'DigestAlgorithmEnum' })

export type DigestAlgorithmEnum = z.infer<typeof DigestAlgorithmEnumSchema>

export const DockerServiceConnectionSchema = z
  .object({
    pk: z.uuid().meta({ readOnly: true }),
    name: z.string(),
    local: z
      .boolean()
      .meta({
        description:
          'If enabled, use the local connection. Required Docker socket/Kubernetes Integration',
      })
      .exactOptional(),
    component: z.string().meta({ readOnly: true }),
    verbose_name: z.string().meta({ description: "Return object's verbose_name", readOnly: true }),
    verbose_name_plural: z
      .string()
      .meta({ description: "Return object's plural verbose_name", readOnly: true }),
    meta_model_name: z.string().meta({ description: 'Return internal model name', readOnly: true }),
    url: z
      .string()
      .meta({
        description:
          "Can be in the format of 'unix://<path>' when connecting to a local docker daemon, or 'https://<hostname>:2376' when connecting to a remote system.",
      }),
    tls_verification: z
      .uuid()
      .nullable()
      .meta({
        description:
          "CA which the endpoint's Certificate is verified against. Can be left empty for no validation.",
      })
      .exactOptional(),
    tls_authentication: z
      .uuid()
      .nullable()
      .meta({
        description:
          'Certificate/Key used for authentication. Can be left empty for no authentication.',
      })
      .exactOptional(),
  })
  .meta({ description: 'DockerServiceConnection Serializer' })
  .meta({ ref: 'DockerServiceConnection' })

export type DockerServiceConnection = z.infer<typeof DockerServiceConnectionSchema>

export const DockerServiceConnectionRequestSchema = z
  .object({
    name: z.string().min(1),
    local: z
      .boolean()
      .meta({
        description:
          'If enabled, use the local connection. Required Docker socket/Kubernetes Integration',
      })
      .exactOptional(),
    url: z
      .string()
      .min(1)
      .meta({
        description:
          "Can be in the format of 'unix://<path>' when connecting to a local docker daemon, or 'https://<hostname>:2376' when connecting to a remote system.",
      }),
    tls_verification: z
      .uuid()
      .nullable()
      .meta({
        description:
          "CA which the endpoint's Certificate is verified against. Can be left empty for no validation.",
      })
      .exactOptional(),
    tls_authentication: z
      .uuid()
      .nullable()
      .meta({
        description:
          'Certificate/Key used for authentication. Can be left empty for no authentication.',
      })
      .exactOptional(),
  })
  .meta({ description: 'DockerServiceConnection Serializer' })
  .meta({ ref: 'DockerServiceConnectionRequest' })

export type DockerServiceConnectionRequest = z.infer<typeof DockerServiceConnectionRequestSchema>

export const DummyChallengeResponseRequestSchema = z
  .object({ component: z.string().min(1).default('ak-stage-dummy').exactOptional() })
  .meta({ description: 'Dummy challenge response' })
  .meta({ ref: 'DummyChallengeResponseRequest' })

export type DummyChallengeResponseRequest = z.infer<typeof DummyChallengeResponseRequestSchema>

export const DummyPolicySchema = z
  .object({
    pk: z.uuid().meta({ readOnly: true }),
    name: z.string(),
    execution_logging: z
      .boolean()
      .meta({
        description:
          'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
      })
      .exactOptional(),
    component: z
      .string()
      .meta({
        description: 'Get object component so that we know how to edit the object',
        readOnly: true,
      }),
    verbose_name: z.string().meta({ description: "Return object's verbose_name", readOnly: true }),
    verbose_name_plural: z
      .string()
      .meta({ description: "Return object's plural verbose_name", readOnly: true }),
    meta_model_name: z.string().meta({ description: 'Return internal model name', readOnly: true }),
    bound_to: z.int().meta({ description: 'Return objects policy is bound to', readOnly: true }),
    last_updated: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    created: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    result: z.boolean().exactOptional(),
    wait_min: z.int().min(-2147483648).max(2147483647).exactOptional(),
    wait_max: z.int().min(-2147483648).max(2147483647).exactOptional(),
  })
  .meta({ description: 'Dummy Policy Serializer' })
  .meta({ ref: 'DummyPolicy' })

export type DummyPolicy = z.infer<typeof DummyPolicySchema>

export const DummyPolicyRequestSchema = z
  .object({
    name: z.string().min(1),
    execution_logging: z
      .boolean()
      .meta({
        description:
          'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
      })
      .exactOptional(),
    result: z.boolean().exactOptional(),
    wait_min: z.int().min(-2147483648).max(2147483647).exactOptional(),
    wait_max: z.int().min(-2147483648).max(2147483647).exactOptional(),
  })
  .meta({ description: 'Dummy Policy Serializer' })
  .meta({ ref: 'DummyPolicyRequest' })

export type DummyPolicyRequest = z.infer<typeof DummyPolicyRequestSchema>

export const DummyStageSchema = z
  .object({
    pk: z.uuid().meta({ readOnly: true }),
    name: z.string(),
    component: z
      .string()
      .meta({
        description: 'Get object type so that we know how to edit the object',
        readOnly: true,
      }),
    verbose_name: z.string().meta({ description: "Return object's verbose_name", readOnly: true }),
    verbose_name_plural: z
      .string()
      .meta({ description: "Return object's plural verbose_name", readOnly: true }),
    meta_model_name: z.string().meta({ description: 'Return internal model name', readOnly: true }),
    flow_set: z.array(FlowSetSchema).meta({ readOnly: true }),
    throw_error: z.boolean().exactOptional(),
  })
  .meta({ description: 'DummyStage Serializer' })
  .meta({ ref: 'DummyStage' })

export type DummyStage = z.infer<typeof DummyStageSchema>

export const DummyStageRequestSchema = z
  .object({ name: z.string().min(1), throw_error: z.boolean().exactOptional() })
  .meta({ description: 'DummyStage Serializer' })
  .meta({ ref: 'DummyStageRequest' })

export type DummyStageRequest = z.infer<typeof DummyStageRequestSchema>

export const DuoDeviceSchema = z
  .object({
    pk: z.int().meta({ readOnly: true }),
    name: z.string().max(64).meta({ description: 'The human-readable name of this device.' }),
    user: PartialUserSchema.meta({ readOnly: true }),
  })
  .meta({ description: 'Serializer for Duo authenticator devices' })
  .meta({ ref: 'DuoDevice' })

export type DuoDevice = z.infer<typeof DuoDeviceSchema>

export const DuoResponseEnumSchema = z
  .enum(['success', 'waiting', 'invalid'])
  .meta({ ref: 'DuoResponseEnum' })

export type DuoResponseEnum = z.infer<typeof DuoResponseEnumSchema>

export const DuoDeviceEnrollmentStatusSchema = z
  .object({ duo_response: DuoResponseEnumSchema })
  .meta({ ref: 'DuoDeviceEnrollmentStatus' })

export type DuoDeviceEnrollmentStatus = z.infer<typeof DuoDeviceEnrollmentStatusSchema>

export const DuoDeviceRequestSchema = z
  .object({
    name: z
      .string()
      .min(1)
      .max(64)
      .meta({ description: 'The human-readable name of this device.' }),
  })
  .meta({ description: 'Serializer for Duo authenticator devices' })
  .meta({ ref: 'DuoDeviceRequest' })

export type DuoDeviceRequest = z.infer<typeof DuoDeviceRequestSchema>

export const EmailChallengeResponseRequestSchema = z
  .object({ component: z.string().min(1).default('ak-stage-email').exactOptional() })
  .meta({
    description:
      'Email challenge resposen. No fields. This challenge is\nalways declared invalid to give the user a chance to retry',
  })
  .meta({ ref: 'EmailChallengeResponseRequest' })

export type EmailChallengeResponseRequest = z.infer<typeof EmailChallengeResponseRequestSchema>

export const EmailDeviceSchema = z
  .object({
    name: z.string().max(64).meta({ description: 'The human-readable name of this device.' }),
    pk: z.int().meta({ readOnly: true }),
    email: z.email().meta({ readOnly: true }),
    user: PartialUserSchema.meta({ readOnly: true }),
  })
  .meta({ description: 'Serializer for email authenticator devices' })
  .meta({ ref: 'EmailDevice' })

export type EmailDevice = z.infer<typeof EmailDeviceSchema>

export const EmailDeviceRequestSchema = z
  .object({
    name: z
      .string()
      .min(1)
      .max(64)
      .meta({ description: 'The human-readable name of this device.' }),
  })
  .meta({ description: 'Serializer for email authenticator devices' })
  .meta({ ref: 'EmailDeviceRequest' })

export type EmailDeviceRequest = z.infer<typeof EmailDeviceRequestSchema>

export const EmailStageSchema = z
  .object({
    pk: z.uuid().meta({ readOnly: true }),
    name: z.string(),
    component: z
      .string()
      .meta({
        description: 'Get object type so that we know how to edit the object',
        readOnly: true,
      }),
    verbose_name: z.string().meta({ description: "Return object's verbose_name", readOnly: true }),
    verbose_name_plural: z
      .string()
      .meta({ description: "Return object's plural verbose_name", readOnly: true }),
    meta_model_name: z.string().meta({ description: 'Return internal model name', readOnly: true }),
    flow_set: z.array(FlowSetSchema).meta({ readOnly: true }),
    use_global_settings: z
      .boolean()
      .meta({
        description:
          'When enabled, global Email connection settings will be used and connection settings below will be ignored.',
      })
      .exactOptional(),
    host: z.string().exactOptional(),
    port: z.int().min(-2147483648).max(2147483647).exactOptional(),
    username: z.string().exactOptional(),
    use_tls: z.boolean().exactOptional(),
    use_ssl: z.boolean().exactOptional(),
    timeout: z.int().min(-2147483648).max(2147483647).exactOptional(),
    from_address: z.email().max(254).exactOptional(),
    token_expiry: z
      .string()
      .meta({
        description: 'Time the token sent is valid (Format: hours=3,minutes=17,seconds=300).',
      })
      .exactOptional(),
    subject: z.string().exactOptional(),
    template: z.string().exactOptional(),
    activate_user_on_success: z
      .boolean()
      .meta({ description: 'Activate users upon completion of stage.' })
      .exactOptional(),
    recovery_max_attempts: z.int().min(0).max(2147483647).exactOptional(),
    recovery_cache_timeout: z
      .string()
      .meta({
        description:
          'The time window used to count recent account recovery attempts. If the number of attempts exceed recovery_max_attempts within this period, further attempts will be rate-limited. (Format: hours=1;minutes=2;seconds=3).',
      })
      .exactOptional(),
  })
  .meta({ description: 'EmailStage Serializer' })
  .meta({ ref: 'EmailStage' })

export type EmailStage = z.infer<typeof EmailStageSchema>

export const EmailStageRequestSchema = z
  .object({
    name: z.string().min(1),
    use_global_settings: z
      .boolean()
      .meta({
        description:
          'When enabled, global Email connection settings will be used and connection settings below will be ignored.',
      })
      .exactOptional(),
    host: z.string().min(1).exactOptional(),
    port: z.int().min(-2147483648).max(2147483647).exactOptional(),
    username: z.string().exactOptional(),
    password: z.string().meta({ writeOnly: true }).exactOptional(),
    use_tls: z.boolean().exactOptional(),
    use_ssl: z.boolean().exactOptional(),
    timeout: z.int().min(-2147483648).max(2147483647).exactOptional(),
    from_address: z.email().min(1).max(254).exactOptional(),
    token_expiry: z
      .string()
      .min(1)
      .meta({
        description: 'Time the token sent is valid (Format: hours=3,minutes=17,seconds=300).',
      })
      .exactOptional(),
    subject: z.string().min(1).exactOptional(),
    template: z.string().min(1).exactOptional(),
    activate_user_on_success: z
      .boolean()
      .meta({ description: 'Activate users upon completion of stage.' })
      .exactOptional(),
    recovery_max_attempts: z.int().min(0).max(2147483647).exactOptional(),
    recovery_cache_timeout: z
      .string()
      .min(1)
      .meta({
        description:
          'The time window used to count recent account recovery attempts. If the number of attempts exceed recovery_max_attempts within this period, further attempts will be rate-limited. (Format: hours=1;minutes=2;seconds=3).',
      })
      .exactOptional(),
  })
  .meta({ description: 'EmailStage Serializer' })
  .meta({ ref: 'EmailStageRequest' })

export type EmailStageRequest = z.infer<typeof EmailStageRequestSchema>

export const EncryptionAlgorithmEnumSchema = z
  .enum([
    'http://www.w3.org/2001/04/xmlenc#aes128-cbc',
    'http://www.w3.org/2001/04/xmlenc#aes256-cbc',
    'http://www.w3.org/2009/xmlenc11#aes128-gcm',
    'http://www.w3.org/2009/xmlenc11#aes256-gcm',
  ])
  .meta({ ref: 'EncryptionAlgorithmEnum' })

export type EncryptionAlgorithmEnum = z.infer<typeof EncryptionAlgorithmEnumSchema>

export const EndpointSchema = z
  .object({ id: z.string(), functions: z.array(z.string()) })
  .meta({ description: "Base serializer class which doesn't implement create/update methods" })
  .meta({ ref: 'Endpoint' })

export type Endpoint = z.infer<typeof EndpointSchema>

export const EndpointAgentChallengeResponseRequestSchema = z
  .object({
    component: z.string().min(1).default('ak-stage-endpoint-agent').exactOptional(),
    response: z.string().min(1).nullable().exactOptional(),
  })
  .meta({ description: 'Response to signed challenge' })
  .meta({ ref: 'EndpointAgentChallengeResponseRequest' })

export type EndpointAgentChallengeResponseRequest = z.infer<
  typeof EndpointAgentChallengeResponseRequestSchema
>

export const ProtocolEnumSchema = z.enum(['rdp', 'vnc', 'ssh']).meta({ ref: 'ProtocolEnum' })

export type ProtocolEnum = z.infer<typeof ProtocolEnumSchema>

export const RACConnectionOverrideSchema = z
  .object({
    host: z
      .string()
      .meta({ description: 'Hostname/IP to connect to. Optionally specify the port.' }),
    protocol: ProtocolEnumSchema,
  })
  .meta({ description: 'RACConnectionOverride Serializer' })
  .meta({ ref: 'RACConnectionOverride' })

export type RACConnectionOverride = z.infer<typeof RACConnectionOverrideSchema>

export const EndpointDeviceSchema = z
  .object({
    device_uuid: z.uuid().exactOptional(),
    pbm_uuid: z.uuid().meta({ readOnly: true }),
    name: z.string(),
    access_group: z.uuid().nullable().exactOptional(),
    access_group_obj: DeviceAccessGroupSchema.exactOptional(),
    expiring: z.boolean().exactOptional(),
    expires: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    facts: DeviceFactSnapshotSchema.nullable().meta({ readOnly: true }),
    attributes: z.record(z.string(), z.any()).exactOptional(),
    primary_binding_obj: DeviceUserBindingSchema.nullable().meta({ readOnly: true }),
    rac: RACConnectionOverrideSchema.nullable(),
  })
  .meta({ ref: 'EndpointDevice' })

export type EndpointDevice = z.infer<typeof EndpointDeviceSchema>

export const EndpointDeviceDetailsSchema = z
  .object({
    device_uuid: z.uuid().exactOptional(),
    pbm_uuid: z.uuid().meta({ readOnly: true }),
    name: z.string(),
    access_group: z.uuid().nullable().exactOptional(),
    access_group_obj: DeviceAccessGroupSchema.exactOptional(),
    expiring: z.boolean().exactOptional(),
    expires: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    facts: DeviceFactSnapshotSchema.nullable().meta({ readOnly: true }),
    attributes: z.record(z.string(), z.any()).exactOptional(),
    primary_binding_obj: DeviceUserBindingSchema.nullable().meta({ readOnly: true }),
    rac: RACConnectionOverrideSchema.nullable(),
    connections_obj: z.array(DeviceConnectionSchema),
    policies: z.array(z.uuid()).meta({ readOnly: true }),
    connections: z.array(z.uuid()).meta({ readOnly: true }),
  })
  .meta({ ref: 'EndpointDeviceDetails' })

export type EndpointDeviceDetails = z.infer<typeof EndpointDeviceDetailsSchema>

export const RACConnectionOverrideRequestSchema = z
  .object({
    host: z
      .string()
      .min(1)
      .meta({ description: 'Hostname/IP to connect to. Optionally specify the port.' }),
    protocol: ProtocolEnumSchema,
  })
  .meta({ description: 'RACConnectionOverride Serializer' })
  .meta({ ref: 'RACConnectionOverrideRequest' })

export type RACConnectionOverrideRequest = z.infer<typeof RACConnectionOverrideRequestSchema>

export const EndpointDeviceRequestSchema = z
  .object({
    device_uuid: z.uuid().exactOptional(),
    name: z.string().min(1),
    access_group: z.uuid().nullable().exactOptional(),
    access_group_obj: DeviceAccessGroupRequestSchema.exactOptional(),
    expiring: z.boolean().exactOptional(),
    expires: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    attributes: z.record(z.string(), z.any()).exactOptional(),
    rac: RACConnectionOverrideRequestSchema.nullable(),
  })
  .meta({ ref: 'EndpointDeviceRequest' })

export type EndpointDeviceRequest = z.infer<typeof EndpointDeviceRequestSchema>

export const StageModeEnumSchema = z.enum(['optional', 'required']).meta({ ref: 'StageModeEnum' })

export type StageModeEnum = z.infer<typeof StageModeEnumSchema>

export const EndpointStageSchema = z
  .object({
    pk: z.uuid().meta({ readOnly: true }),
    name: z.string(),
    component: z
      .string()
      .meta({
        description: 'Get object type so that we know how to edit the object',
        readOnly: true,
      }),
    verbose_name: z.string().meta({ description: "Return object's verbose_name", readOnly: true }),
    verbose_name_plural: z
      .string()
      .meta({ description: "Return object's plural verbose_name", readOnly: true }),
    meta_model_name: z.string().meta({ description: 'Return internal model name', readOnly: true }),
    flow_set: z.array(FlowSetSchema).meta({ readOnly: true }),
    connector: z.uuid(),
    connector_obj: ConnectorSchema.meta({ readOnly: true }),
    mode: StageModeEnumSchema.exactOptional(),
  })
  .meta({ description: 'EndpointStage Serializer' })
  .meta({ ref: 'EndpointStage' })

export type EndpointStage = z.infer<typeof EndpointStageSchema>

export const EndpointStageRequestSchema = z
  .object({
    name: z.string().min(1),
    connector: z.uuid(),
    mode: StageModeEnumSchema.exactOptional(),
  })
  .meta({ description: 'EndpointStage Serializer' })
  .meta({ ref: 'EndpointStageRequest' })

export type EndpointStageRequest = z.infer<typeof EndpointStageRequestSchema>

export const EnrollRequestSchema = z
  .object({ device_serial: z.string().min(1), device_name: z.string().min(1) })
  .meta({ description: "Base serializer class which doesn't implement create/update methods" })
  .meta({ ref: 'EnrollRequest' })

export type EnrollRequest = z.infer<typeof EnrollRequestSchema>

export const EnrollmentTokenSchema = z
  .object({
    token_uuid: z.uuid().meta({ readOnly: true }),
    device_group: z.uuid().nullable().exactOptional(),
    device_group_obj: DeviceAccessGroupSchema.nullable().meta({ readOnly: true }),
    connector: z.uuid(),
    name: z.string(),
    expiring: z.boolean().exactOptional(),
    expires: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  })
  .meta({ ref: 'EnrollmentToken' })

export type EnrollmentToken = z.infer<typeof EnrollmentTokenSchema>

export const EnrollmentTokenRequestSchema = z
  .object({
    device_group: z.uuid().nullable().exactOptional(),
    connector: z.uuid(),
    name: z.string().min(1),
    expiring: z.boolean().exactOptional(),
    expires: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  })
  .meta({ ref: 'EnrollmentTokenRequest' })

export type EnrollmentTokenRequest = z.infer<typeof EnrollmentTokenRequestSchema>

export const EventActionsSchema = z
  .enum([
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
  ])
  .meta({ ref: 'EventActions' })

export type EventActions = z.infer<typeof EventActionsSchema>

export const EventSchema = z
  .object({
    pk: z.uuid().meta({ readOnly: true }),
    user: z.record(z.string(), z.any()).exactOptional(),
    action: EventActionsSchema,
    app: z.string(),
    context: z.record(z.string(), z.any()).exactOptional(),
    client_ip: z.string().nullable().exactOptional(),
    created: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    expires: z.iso.datetime({ offset: true }).exactOptional(),
    brand: z.record(z.string(), z.any()).exactOptional(),
  })
  .meta({ description: 'Event Serializer' })
  .meta({ ref: 'Event' })

export type Event = z.infer<typeof EventSchema>

export const ModelEnumSchema = z
  .enum([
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
  ])
  .meta({ ref: 'ModelEnum' })

export type ModelEnum = z.infer<typeof ModelEnumSchema>

export const EventMatcherPolicySchema = z
  .object({
    pk: z.uuid().meta({ readOnly: true }),
    name: z.string(),
    execution_logging: z
      .boolean()
      .meta({
        description:
          'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
      })
      .exactOptional(),
    component: z
      .string()
      .meta({
        description: 'Get object component so that we know how to edit the object',
        readOnly: true,
      }),
    verbose_name: z.string().meta({ description: "Return object's verbose_name", readOnly: true }),
    verbose_name_plural: z
      .string()
      .meta({ description: "Return object's plural verbose_name", readOnly: true }),
    meta_model_name: z.string().meta({ description: 'Return internal model name', readOnly: true }),
    bound_to: z.int().meta({ description: 'Return objects policy is bound to', readOnly: true }),
    last_updated: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    created: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    action: EventActionsSchema.nullable()
      .meta({
        description:
          'Match created events with this action type. When left empty, all action types will be matched.',
      })
      .exactOptional(),
    client_ip: z
      .string()
      .nullable()
      .meta({
        description:
          "Matches Event's Client IP (strict matching, for network matching use an Expression Policy)",
      })
      .exactOptional(),
    app: AppEnumSchema.nullable()
      .meta({
        description:
          'Match events created by selected application. When left empty, all applications are matched.',
      })
      .exactOptional(),
    model: ModelEnumSchema.nullable()
      .meta({
        description:
          "Match events created by selected model. When left empty, all models are matched. When an app is selected, all the application's models are matched.",
      })
      .exactOptional(),
    query: z.string().nullable().exactOptional(),
  })
  .meta({ description: 'Event Matcher Policy Serializer' })
  .meta({ ref: 'EventMatcherPolicy' })

export type EventMatcherPolicy = z.infer<typeof EventMatcherPolicySchema>

export const EventMatcherPolicyRequestSchema = z
  .object({
    name: z.string().min(1),
    execution_logging: z
      .boolean()
      .meta({
        description:
          'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
      })
      .exactOptional(),
    action: EventActionsSchema.nullable()
      .meta({
        description:
          'Match created events with this action type. When left empty, all action types will be matched.',
      })
      .exactOptional(),
    client_ip: z
      .string()
      .min(1)
      .nullable()
      .meta({
        description:
          "Matches Event's Client IP (strict matching, for network matching use an Expression Policy)",
      })
      .exactOptional(),
    app: AppEnumSchema.nullable()
      .meta({
        description:
          'Match events created by selected application. When left empty, all applications are matched.',
      })
      .exactOptional(),
    model: ModelEnumSchema.nullable()
      .meta({
        description:
          "Match events created by selected model. When left empty, all models are matched. When an app is selected, all the application's models are matched.",
      })
      .exactOptional(),
    query: z.string().min(1).nullable().exactOptional(),
  })
  .meta({ description: 'Event Matcher Policy Serializer' })
  .meta({ ref: 'EventMatcherPolicyRequest' })

export type EventMatcherPolicyRequest = z.infer<typeof EventMatcherPolicyRequestSchema>

export const EventRequestSchema = z
  .object({
    user: z.record(z.string(), z.any()).exactOptional(),
    action: EventActionsSchema,
    app: z.string().min(1),
    context: z.record(z.string(), z.any()).exactOptional(),
    client_ip: z.string().min(1).nullable().exactOptional(),
    expires: z.iso.datetime({ offset: true }).exactOptional(),
    brand: z.record(z.string(), z.any()).exactOptional(),
  })
  .meta({ description: 'Event Serializer' })
  .meta({ ref: 'EventRequest' })

export type EventRequest = z.infer<typeof EventRequestSchema>

export const EventStatsSchema = z
  .object({ unique_users: z.int(), count_step: z.record(z.string(), z.any()) })
  .meta({
    description: 'Count of unique users in events and aggregated counts per specified deltas',
  })
  .meta({ ref: 'EventStats' })

export type EventStats = z.infer<typeof EventStatsSchema>

export const EventTopPerUserSchema = z
  .object({
    application: z.record(z.string(), z.any()),
    counted_events: z.int(),
    unique_users: z.int(),
  })
  .meta({ description: "Response object of Event's top_per_user" })
  .meta({ ref: 'EventTopPerUser' })

export type EventTopPerUser = z.infer<typeof EventTopPerUserSchema>

export const EventVolumeSchema = z
  .object({ action: EventActionsSchema, time: z.iso.datetime({ offset: true }), count: z.int() })
  .meta({ description: 'Count of events of action created on day for a single event action' })
  .meta({ ref: 'EventVolume' })

export type EventVolume = z.infer<typeof EventVolumeSchema>

export const EventsRequestedEnumSchema = z
  .enum([
    'https://schemas.openid.net/secevent/caep/event-type/session-revoked',
    'https://schemas.openid.net/secevent/caep/event-type/token-claims-change',
    'https://schemas.openid.net/secevent/caep/event-type/credential-change',
    'https://schemas.openid.net/secevent/caep/event-type/assurance-level-change',
    'https://schemas.openid.net/secevent/caep/event-type/device-compliance-change',
    'https://schemas.openid.net/secevent/caep/event-type/session-established',
    'https://schemas.openid.net/secevent/caep/event-type/session-presented',
    'https://schemas.openid.net/secevent/caep/event-type/risk-level-change',
    'https://schemas.openid.net/secevent/ssf/event-type/verification',
  ])
  .meta({ ref: 'EventsRequestedEnum' })

export type EventsRequestedEnum = z.infer<typeof EventsRequestedEnumSchema>

export const RoleSchema = z
  .object({ pk: z.uuid().meta({ readOnly: true }), name: z.string() })
  .meta({ description: 'Role serializer' })
  .meta({ ref: 'Role' })

export type Role = z.infer<typeof RoleSchema>

export const UserTypeEnumSchema = z
  .enum(['internal', 'external', 'service_account', 'internal_service_account'])
  .meta({ ref: 'UserTypeEnum' })

export type UserTypeEnum = z.infer<typeof UserTypeEnumSchema>

export const UserSchema = z
  .object({
    pk: z.int().meta({ readOnly: true }),
    username: z.string().max(150),
    name: z.string().meta({ description: "User's display name." }),
    is_active: z
      .boolean()
      .meta({
        description:
          'Designates whether this user should be treated as active. Unselect this instead of deleting accounts.',
      })
      .exactOptional(),
    last_login: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    date_joined: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    is_superuser: z.boolean().meta({ readOnly: true }),
    groups: z.array(z.uuid()).exactOptional(),
    groups_obj: z.array(PartialGroupSchema).nullable().meta({ readOnly: true }),
    roles: z.array(z.uuid()).exactOptional(),
    roles_obj: z.array(RoleSchema).nullable().meta({ readOnly: true }),
    email: z.email().max(254).exactOptional(),
    avatar: z
      .string()
      .meta({
        description: "User's avatar, either a http/https URL or a data URI",
        readOnly: true,
      }),
    attributes: z.record(z.string(), z.any()).exactOptional(),
    uid: z.string().meta({ readOnly: true }),
    path: z.string().exactOptional(),
    type: UserTypeEnumSchema.exactOptional(),
    uuid: z.uuid().meta({ readOnly: true }),
    password_change_date: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    password_locked: z
      .boolean()
      .meta({
        description: "Whether the user's password currently refuses authentication.",
        readOnly: true,
      }),
    password_device: z.int().nullable().meta({ readOnly: true }),
    last_updated: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  })
  .meta({ description: 'User Serializer' })
  .meta({ ref: 'User' })

export type User = z.infer<typeof UserSchema>

export const ExpiringBaseGrantModelSchema = z
  .object({
    pk: z.int().meta({ readOnly: true }),
    provider: ProviderSchema,
    user: UserSchema,
    is_expired: z.boolean().meta({ description: 'Check if token is expired yet.', readOnly: true }),
    expires: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    scope: z.array(z.string()),
  })
  .meta({ description: 'Serializer for BaseGrantModel and ExpiringBaseGrant' })
  .meta({ ref: 'ExpiringBaseGrantModel' })

export type ExpiringBaseGrantModel = z.infer<typeof ExpiringBaseGrantModelSchema>

export const ExpressionPolicySchema = z
  .object({
    pk: z.uuid().meta({ readOnly: true }),
    name: z.string(),
    execution_logging: z
      .boolean()
      .meta({
        description:
          'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
      })
      .exactOptional(),
    component: z
      .string()
      .meta({
        description: 'Get object component so that we know how to edit the object',
        readOnly: true,
      }),
    verbose_name: z.string().meta({ description: "Return object's verbose_name", readOnly: true }),
    verbose_name_plural: z
      .string()
      .meta({ description: "Return object's plural verbose_name", readOnly: true }),
    meta_model_name: z.string().meta({ description: 'Return internal model name', readOnly: true }),
    bound_to: z.int().meta({ description: 'Return objects policy is bound to', readOnly: true }),
    last_updated: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    created: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    expression: z.string(),
  })
  .meta({ description: 'Group Membership Policy Serializer' })
  .meta({ ref: 'ExpressionPolicy' })

export type ExpressionPolicy = z.infer<typeof ExpressionPolicySchema>

export const ExpressionPolicyRequestSchema = z
  .object({
    name: z.string().min(1),
    execution_logging: z
      .boolean()
      .meta({
        description:
          'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
      })
      .exactOptional(),
    expression: z.string().min(1),
  })
  .meta({ description: 'Group Membership Policy Serializer' })
  .meta({ ref: 'ExpressionPolicyRequest' })

export type ExpressionPolicyRequest = z.infer<typeof ExpressionPolicyRequestSchema>

export const ExtraRoleObjectPermissionSchema = z
  .object({
    id: z.int().meta({ readOnly: true }),
    codename: z.string().meta({ readOnly: true }),
    model: z.string().meta({ readOnly: true }),
    app_label: z.string().meta({ readOnly: true }),
    object_pk: z.string(),
    name: z.string().meta({ readOnly: true }),
    app_label_verbose: z
      .string()
      .meta({ description: "Get app label from permission's model", readOnly: true }),
    model_verbose: z
      .string()
      .meta({ description: "Get model label from permission's model", readOnly: true }),
    object_description: z
      .string()
      .nullable()
      .meta({
        description:
          'Get model description from attached model. This operation takes at least\none additional query, and the description is only shown if the role has the\nview_ permission on the object',
        readOnly: true,
      }),
  })
  .meta({ description: 'Role permission with additional object-related data' })
  .meta({ ref: 'ExtraRoleObjectPermission' })

export type ExtraRoleObjectPermission = z.infer<typeof ExtraRoleObjectPermissionSchema>

export const FileListSchema = z
  .object({
    name: z.string(),
    mime_type: z.string(),
    url: z.string(),
    themed_urls: ThemedUrlsSchema.nullable().exactOptional(),
  })
  .meta({ description: "Base serializer class which doesn't implement create/update methods" })
  .meta({ ref: 'FileList' })

export type FileList = z.infer<typeof FileListSchema>

export const FileUploadRequestSchema = z
  .object({
    file: z.file(),
    name: z.string().exactOptional(),
    usage: z.string().min(1).default('media').exactOptional(),
  })
  .meta({ description: "Base serializer class which doesn't implement create/update methods" })
  .meta({ ref: 'FileUploadRequest' })

export type FileUploadRequest = z.infer<typeof FileUploadRequestSchema>

export const FleetConnectorSchema = z
  .object({
    connector_uuid: z.uuid().exactOptional(),
    name: z.string(),
    enabled: z.boolean().exactOptional(),
    component: z
      .string()
      .meta({
        description: 'Get object component so that we know how to edit the object',
        readOnly: true,
      }),
    verbose_name: z.string().meta({ description: "Return object's verbose_name", readOnly: true }),
    verbose_name_plural: z
      .string()
      .meta({ description: "Return object's plural verbose_name", readOnly: true }),
    meta_model_name: z.string().meta({ description: 'Return internal model name', readOnly: true }),
    url: z.url().max(200),
    headers_mapping: z
      .uuid()
      .nullable()
      .meta({
        description:
          'Configure additional headers to be sent. Mapping should return a dictionary of key-value pairs',
      })
      .exactOptional(),
    map_users: z.boolean().exactOptional(),
    map_teams_access_group: z.boolean().exactOptional(),
  })
  .meta({ description: 'FleetConnector Serializer' })
  .meta({ ref: 'FleetConnector' })

export type FleetConnector = z.infer<typeof FleetConnectorSchema>

export const FleetConnectorRequestSchema = z
  .object({
    connector_uuid: z.uuid().exactOptional(),
    name: z.string().min(1),
    enabled: z.boolean().exactOptional(),
    url: z.url().min(1).max(200),
    token: z.string().min(1).meta({ writeOnly: true }),
    headers_mapping: z
      .uuid()
      .nullable()
      .meta({
        description:
          'Configure additional headers to be sent. Mapping should return a dictionary of key-value pairs',
      })
      .exactOptional(),
    map_users: z.boolean().exactOptional(),
    map_teams_access_group: z.boolean().exactOptional(),
  })
  .meta({ description: 'FleetConnector Serializer' })
  .meta({ ref: 'FleetConnectorRequest' })

export type FleetConnectorRequest = z.infer<typeof FleetConnectorRequestSchema>

export const FlowSchema = z
  .object({
    pk: z.uuid().meta({ readOnly: true }),
    policybindingmodel_ptr_id: z.uuid().meta({ readOnly: true }),
    name: z.string(),
    slug: z
      .string()
      .regex(/^[-a-zA-Z0-9_]+$/)
      .meta({ description: 'Visible in the URL.' }),
    title: z.string().meta({ description: 'Shown as the Title in Flow pages.' }),
    designation: FlowDesignationEnumSchema.meta({
      description:
        'Decides what this Flow is used for. For example, the Authentication flow is redirect to when an un-authenticated user visits authentik.',
    }),
    background: z
      .string()
      .meta({ description: 'Background shown during execution' })
      .exactOptional(),
    background_url: z
      .string()
      .meta({ description: 'Get the URL to the background image', readOnly: true }),
    background_themed_urls: ThemedUrlsSchema.nullable().meta({ readOnly: true }),
    stages: z.array(z.uuid()).meta({ readOnly: true }),
    policies: z.array(z.uuid()).meta({ readOnly: true }),
    cache_count: z.int().meta({ description: 'Get count of cached flows', readOnly: true }),
    policy_engine_mode: PolicyEngineModeSchema.exactOptional(),
    compatibility_mode: z
      .boolean()
      .meta({
        description:
          'Enable compatibility mode, increases compatibility with password managers on mobile devices.',
      })
      .exactOptional(),
    export_url: z.string().meta({ description: 'Get export URL for flow', readOnly: true }),
    layout: FlowLayoutEnumSchema.exactOptional(),
    denied_action: DeniedActionEnumSchema.meta({
      description: 'Configure what should happen when a flow denies access to a user.',
    }).exactOptional(),
    authentication: AuthenticationEnumSchema.meta({
      description: 'Required level of authentication and authorization to access a flow.',
    }).exactOptional(),
  })
  .meta({ description: 'Flow Serializer' })
  .meta({ ref: 'Flow' })

export type Flow = z.infer<typeof FlowSchema>

export const FrameChallengeResponseRequestSchema = z
  .object({ component: z.string().min(1).default('xak-flow-frame').exactOptional() })
  .meta({ description: 'Base class for all challenge responses' })
  .meta({ ref: 'FrameChallengeResponseRequest' })

export type FrameChallengeResponseRequest = z.infer<typeof FrameChallengeResponseRequestSchema>

export const IdentificationChallengeResponseRequestSchema = z
  .object({
    component: z.string().min(1).default('ak-stage-identification').exactOptional(),
    uid_field: z.string().nullable().exactOptional(),
    password: z.string().nullable().exactOptional(),
    captcha_token: z.string().nullable().exactOptional(),
    passkey: z.record(z.string(), z.any()).nullable().exactOptional(),
  })
  .meta({ description: 'Identification challenge' })
  .meta({ ref: 'IdentificationChallengeResponseRequest' })

export type IdentificationChallengeResponseRequest = z.infer<
  typeof IdentificationChallengeResponseRequestSchema
>

export const IframeLogoutChallengeResponseRequestSchema = z
  .object({ component: z.string().min(1).default('ak-provider-iframe-logout').exactOptional() })
  .meta({ description: 'Response for iframe logout' })
  .meta({ ref: 'IframeLogoutChallengeResponseRequest' })

export type IframeLogoutChallengeResponseRequest = z.infer<
  typeof IframeLogoutChallengeResponseRequestSchema
>

export const NativeLogoutChallengeResponseRequestSchema = z
  .object({
    component: z.string().min(1).default('ak-provider-saml-native-logout').exactOptional(),
  })
  .meta({ description: 'Response for native browser logout' })
  .meta({ ref: 'NativeLogoutChallengeResponseRequest' })

export type NativeLogoutChallengeResponseRequest = z.infer<
  typeof NativeLogoutChallengeResponseRequestSchema
>

export const OAuthDeviceCodeChallengeResponseRequestSchema = z
  .object({
    component: z.string().min(1).default('ak-provider-oauth2-device-code').exactOptional(),
    code: z.string().min(1),
  })
  .meta({ description: 'Response that includes the user-entered device code' })
  .meta({ ref: 'OAuthDeviceCodeChallengeResponseRequest' })

export type OAuthDeviceCodeChallengeResponseRequest = z.infer<
  typeof OAuthDeviceCodeChallengeResponseRequestSchema
>

export const OAuthDeviceCodeFinishChallengeResponseRequestSchema = z
  .object({
    component: z.string().min(1).default('ak-provider-oauth2-device-code-finish').exactOptional(),
  })
  .meta({ description: 'Response that device has been authenticated and tab can be closed' })
  .meta({ ref: 'OAuthDeviceCodeFinishChallengeResponseRequest' })

export type OAuthDeviceCodeFinishChallengeResponseRequest = z.infer<
  typeof OAuthDeviceCodeFinishChallengeResponseRequestSchema
>

export const PasswordChallengeResponseRequestSchema = z
  .object({
    component: z.string().min(1).default('ak-stage-password').exactOptional(),
    password: z.string().min(1),
  })
  .meta({ description: 'Password challenge response' })
  .meta({ ref: 'PasswordChallengeResponseRequest' })

export type PasswordChallengeResponseRequest = z.infer<
  typeof PasswordChallengeResponseRequestSchema
>

export const PlexAuthenticationChallengeResponseRequestSchema = z
  .object({ component: z.string().min(1).default('ak-source-plex').exactOptional() })
  .meta({ description: 'Pseudo class for plex response' })
  .meta({ ref: 'PlexAuthenticationChallengeResponseRequest' })

export type PlexAuthenticationChallengeResponseRequest = z.infer<
  typeof PlexAuthenticationChallengeResponseRequestSchema
>

export const PromptChallengeResponseRequestSchema = z
  .looseObject({ component: z.string().min(1).default('ak-stage-prompt').exactOptional() })
  .refine((val) =>
    Object.entries(val).every(
      ([key, value]) => ['component'].includes(key) || z.any().safeParse(value).success,
    ),
  )
  .meta({ description: 'Validate response, fields are dynamically created based\non the stage' })
  .meta({ ref: 'PromptChallengeResponseRequest' })

export type PromptChallengeResponseRequest = z.infer<typeof PromptChallengeResponseRequestSchema>

export const RedirectChallengeResponseRequestSchema = z
  .object({
    component: z.string().min(1).default('xak-flow-redirect').exactOptional(),
    to: z.string().min(1),
  })
  .meta({ description: 'Redirect challenge response' })
  .meta({ ref: 'RedirectChallengeResponseRequest' })

export type RedirectChallengeResponseRequest = z.infer<
  typeof RedirectChallengeResponseRequestSchema
>

export const TelegramChallengeResponseRequestSchema = z
  .object({
    id: z.int(),
    first_name: z.string().min(1).max(255).exactOptional(),
    last_name: z.string().min(1).max(255).exactOptional(),
    username: z.string().min(1).max(255).exactOptional(),
    photo_url: z.url().min(1).exactOptional(),
    auth_date: z.int(),
    hash: z.string().min(1).max(64),
    component: z.string().min(1).default('ak-source-telegram').exactOptional(),
  })
  .meta({ description: 'Base class for all challenge responses' })
  .meta({ ref: 'TelegramChallengeResponseRequest' })

export type TelegramChallengeResponseRequest = z.infer<
  typeof TelegramChallengeResponseRequestSchema
>

export const UserLoginChallengeResponseRequestSchema = z
  .object({
    component: z.string().min(1).default('ak-stage-user-login').exactOptional(),
    remember_me: z.boolean(),
  })
  .meta({ description: 'User login challenge' })
  .meta({ ref: 'UserLoginChallengeResponseRequest' })

export type UserLoginChallengeResponseRequest = z.infer<
  typeof UserLoginChallengeResponseRequestSchema
>

export const FlowChallengeResponseRequestSchema = z
  .xor([
    z.intersection(
      AppleChallengeResponseRequestSchema,
      z.object({ component: z.literal('ak-source-oauth-apple') }),
    ),
    z.intersection(
      AuthenticatorDuoChallengeResponseRequestSchema,
      z.object({ component: z.literal('ak-stage-authenticator-duo') }),
    ),
    z.intersection(
      AuthenticatorEmailChallengeResponseRequestSchema,
      z.object({ component: z.literal('ak-stage-authenticator-email') }),
    ),
    z.intersection(
      AuthenticatorSMSChallengeResponseRequestSchema,
      z.object({ component: z.literal('ak-stage-authenticator-sms') }),
    ),
    z.intersection(
      AuthenticatorStaticChallengeResponseRequestSchema,
      z.object({ component: z.literal('ak-stage-authenticator-static') }),
    ),
    z.intersection(
      AuthenticatorTOTPChallengeResponseRequestSchema,
      z.object({ component: z.literal('ak-stage-authenticator-totp') }),
    ),
    z.intersection(
      AuthenticatorValidationChallengeResponseRequestSchema,
      z.object({ component: z.literal('ak-stage-authenticator-validate') }),
    ),
    z.intersection(
      AuthenticatorWebAuthnChallengeResponseRequestSchema,
      z.object({ component: z.literal('ak-stage-authenticator-webauthn') }),
    ),
    z.intersection(
      AutoSubmitChallengeResponseRequestSchema,
      z.object({ component: z.literal('ak-stage-autosubmit') }),
    ),
    z.intersection(
      CaptchaChallengeResponseRequestSchema,
      z.object({ component: z.literal('ak-stage-captcha') }),
    ),
    z.intersection(
      ConsentChallengeResponseRequestSchema,
      z.object({ component: z.literal('ak-stage-consent') }),
    ),
    z.intersection(
      DummyChallengeResponseRequestSchema,
      z.object({ component: z.literal('ak-stage-dummy') }),
    ),
    z.intersection(
      EmailChallengeResponseRequestSchema,
      z.object({ component: z.literal('ak-stage-email') }),
    ),
    z.intersection(
      EndpointAgentChallengeResponseRequestSchema,
      z.object({ component: z.literal('ak-stage-endpoint-agent') }),
    ),
    z.intersection(
      FrameChallengeResponseRequestSchema,
      z.object({ component: z.literal('xak-flow-frame') }),
    ),
    z.intersection(
      IdentificationChallengeResponseRequestSchema,
      z.object({ component: z.literal('ak-stage-identification') }),
    ),
    z.intersection(
      IframeLogoutChallengeResponseRequestSchema,
      z.object({ component: z.literal('ak-provider-iframe-logout') }),
    ),
    z.intersection(
      NativeLogoutChallengeResponseRequestSchema,
      z.object({ component: z.literal('ak-provider-saml-native-logout') }),
    ),
    z.intersection(
      OAuthDeviceCodeChallengeResponseRequestSchema,
      z.object({ component: z.literal('ak-provider-oauth2-device-code') }),
    ),
    z.intersection(
      OAuthDeviceCodeFinishChallengeResponseRequestSchema,
      z.object({ component: z.literal('ak-provider-oauth2-device-code-finish') }),
    ),
    z.intersection(
      PasswordChallengeResponseRequestSchema,
      z.object({ component: z.literal('ak-stage-password') }),
    ),
    z.intersection(
      PlexAuthenticationChallengeResponseRequestSchema,
      z.object({ component: z.literal('ak-source-plex') }),
    ),
    z.intersection(
      PromptChallengeResponseRequestSchema,
      z.object({ component: z.literal('ak-stage-prompt') }),
    ),
    z.intersection(
      RedirectChallengeResponseRequestSchema,
      z.object({ component: z.literal('xak-flow-redirect') }),
    ),
    z.intersection(
      TelegramChallengeResponseRequestSchema,
      z.object({ component: z.literal('ak-source-telegram') }),
    ),
    z.intersection(
      UserLoginChallengeResponseRequestSchema,
      z.object({ component: z.literal('ak-stage-user-login') }),
    ),
  ])
  .meta({ ref: 'FlowChallengeResponseRequest' })

export type FlowChallengeResponseRequest = z.infer<typeof FlowChallengeResponseRequestSchema>

export const FlowDiagramSchema = z
  .object({
    nodes: z.array(DiagramNodeSchema).meta({ readOnly: true }),
    edges: z.array(DiagramEdgeSchema).meta({ readOnly: true }),
  })
  .meta({ description: "Base serializer class which doesn't implement create/update methods" })
  .meta({ ref: 'FlowDiagram' })

export type FlowDiagram = z.infer<typeof FlowDiagramSchema>

export const StageSchema = z
  .object({
    pk: z.uuid().meta({ readOnly: true }),
    name: z.string(),
    component: z
      .string()
      .meta({
        description: 'Get object type so that we know how to edit the object',
        readOnly: true,
      }),
    verbose_name: z.string().meta({ description: "Return object's verbose_name", readOnly: true }),
    verbose_name_plural: z
      .string()
      .meta({ description: "Return object's plural verbose_name", readOnly: true }),
    meta_model_name: z.string().meta({ description: 'Return internal model name', readOnly: true }),
    flow_set: z.array(FlowSetSchema).meta({ readOnly: true }),
  })
  .meta({ description: 'Stage Serializer' })
  .meta({ ref: 'Stage' })

export type Stage = z.infer<typeof StageSchema>

export const InvalidResponseActionEnumSchema = z
  .enum(['retry', 'restart', 'restart_with_context'])
  .meta({ ref: 'InvalidResponseActionEnum' })

export type InvalidResponseActionEnum = z.infer<typeof InvalidResponseActionEnumSchema>

export const FlowStageBindingSchema = z
  .object({
    pk: z.uuid().meta({ readOnly: true }),
    policybindingmodel_ptr_id: z.uuid().meta({ readOnly: true }),
    target: z.uuid(),
    stage: z.uuid(),
    stage_obj: StageSchema.meta({ readOnly: true }),
    evaluate_on_plan: z
      .boolean()
      .meta({ description: 'Evaluate policies during the Flow planning process.' })
      .exactOptional(),
    re_evaluate_policies: z
      .boolean()
      .meta({ description: 'Evaluate policies when the Stage is presented to the user.' })
      .exactOptional(),
    order: z.int().min(-2147483648).max(2147483647),
    policy_engine_mode: PolicyEngineModeSchema.exactOptional(),
    invalid_response_action: InvalidResponseActionEnumSchema.meta({
      description:
        'Configure how the flow executor should handle an invalid response to a challenge. RETRY returns the error message and a similar challenge to the executor. RESTART restarts the flow from the beginning, and RESTART_WITH_CONTEXT restarts the flow while keeping the current context.',
    }).exactOptional(),
  })
  .meta({ description: 'FlowStageBinding Serializer' })
  .meta({ ref: 'FlowStageBinding' })

export type FlowStageBinding = z.infer<typeof FlowStageBindingSchema>

export const FlowInspectorPlanSchema = z
  .object({
    current_stage: FlowStageBindingSchema.meta({ readOnly: true }),
    next_planned_stage: FlowStageBindingSchema.meta({ readOnly: true }),
    plan_context: z
      .record(z.string(), z.any())
      .meta({ description: "Get the plan's context, sanitized", readOnly: true }),
    session_id: z.string().meta({ description: 'Get a unique session ID', readOnly: true }),
  })
  .meta({ description: 'Serializer for an active FlowPlan' })
  .meta({ ref: 'FlowInspectorPlan' })

export type FlowInspectorPlan = z.infer<typeof FlowInspectorPlanSchema>

export const FlowInspectionSchema = z
  .object({
    plans: z.array(FlowInspectorPlanSchema),
    current_plan: FlowInspectorPlanSchema.exactOptional(),
    is_completed: z.boolean(),
  })
  .meta({ description: 'Serializer for inspect endpoint' })
  .meta({ ref: 'FlowInspection' })

export type FlowInspection = z.infer<typeof FlowInspectionSchema>

export const FlowRequestSchema = z
  .object({
    name: z.string().min(1),
    slug: z
      .string()
      .regex(/^[-a-zA-Z0-9_]+$/)
      .min(1)
      .meta({ description: 'Visible in the URL.' }),
    title: z.string().min(1).meta({ description: 'Shown as the Title in Flow pages.' }),
    designation: FlowDesignationEnumSchema.meta({
      description:
        'Decides what this Flow is used for. For example, the Authentication flow is redirect to when an un-authenticated user visits authentik.',
    }),
    background: z
      .string()
      .meta({ description: 'Background shown during execution' })
      .exactOptional(),
    policy_engine_mode: PolicyEngineModeSchema.exactOptional(),
    compatibility_mode: z
      .boolean()
      .meta({
        description:
          'Enable compatibility mode, increases compatibility with password managers on mobile devices.',
      })
      .exactOptional(),
    layout: FlowLayoutEnumSchema.exactOptional(),
    denied_action: DeniedActionEnumSchema.meta({
      description: 'Configure what should happen when a flow denies access to a user.',
    }).exactOptional(),
    authentication: AuthenticationEnumSchema.meta({
      description: 'Required level of authentication and authorization to access a flow.',
    }).exactOptional(),
  })
  .meta({ description: 'Flow Serializer' })
  .meta({ ref: 'FlowRequest' })

export type FlowRequest = z.infer<typeof FlowRequestSchema>

export const FlowStageBindingRequestSchema = z
  .object({
    target: z.uuid(),
    stage: z.uuid(),
    evaluate_on_plan: z
      .boolean()
      .meta({ description: 'Evaluate policies during the Flow planning process.' })
      .exactOptional(),
    re_evaluate_policies: z
      .boolean()
      .meta({ description: 'Evaluate policies when the Stage is presented to the user.' })
      .exactOptional(),
    order: z.int().min(-2147483648).max(2147483647),
    policy_engine_mode: PolicyEngineModeSchema.exactOptional(),
    invalid_response_action: InvalidResponseActionEnumSchema.meta({
      description:
        'Configure how the flow executor should handle an invalid response to a challenge. RETRY returns the error message and a similar challenge to the executor. RESTART restarts the flow from the beginning, and RESTART_WITH_CONTEXT restarts the flow while keeping the current context.',
    }).exactOptional(),
  })
  .meta({ description: 'FlowStageBinding Serializer' })
  .meta({ ref: 'FlowStageBindingRequest' })

export type FlowStageBindingRequest = z.infer<typeof FlowStageBindingRequestSchema>

export const ForceBindingEnumSchema = z
  .enum([
    'urn:oasis:names:tc:SAML:2.0:bindings:HTTP-POST',
    'urn:oasis:names:tc:SAML:2.0:bindings:HTTP-Redirect',
  ])
  .meta({ ref: 'ForceBindingEnum' })

export type ForceBindingEnum = z.infer<typeof ForceBindingEnumSchema>

export const FormatEnumSchema = z.enum(['json', 'yaml']).meta({ ref: 'FormatEnum' })

export type FormatEnum = z.infer<typeof FormatEnumSchema>

export const GenericErrorSchema = z
  .object({ detail: z.string(), code: z.string().exactOptional() })
  .meta({ description: 'Generic API Error' })
  .meta({ ref: 'GenericError' })

export type GenericError = z.infer<typeof GenericErrorSchema>

export const GeoIPPolicySchema = z
  .object({
    pk: z.uuid().meta({ readOnly: true }),
    name: z.string(),
    execution_logging: z
      .boolean()
      .meta({
        description:
          'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
      })
      .exactOptional(),
    component: z
      .string()
      .meta({
        description: 'Get object component so that we know how to edit the object',
        readOnly: true,
      }),
    verbose_name: z.string().meta({ description: "Return object's verbose_name", readOnly: true }),
    verbose_name_plural: z
      .string()
      .meta({ description: "Return object's plural verbose_name", readOnly: true }),
    meta_model_name: z.string().meta({ description: 'Return internal model name', readOnly: true }),
    bound_to: z.int().meta({ description: 'Return objects policy is bound to', readOnly: true }),
    last_updated: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    created: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    asns: z.array(z.int().min(-2147483648).max(2147483647)).exactOptional(),
    countries: z.array(CountryCodeEnumSchema).max(249),
    countries_obj: z
      .array(z.object({ code: z.string().length(2), name: z.string() }))
      .meta({ readOnly: true }),
    check_history_distance: z.boolean().exactOptional(),
    history_max_distance_km: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(0n).max(9223372036854775808n))
      .exactOptional(),
    distance_tolerance_km: z.int().min(0).max(2147483647).exactOptional(),
    history_login_count: z.int().min(0).max(2147483647).exactOptional(),
    check_impossible_travel: z.boolean().exactOptional(),
    impossible_tolerance_km: z.int().min(0).max(2147483647).exactOptional(),
  })
  .meta({ description: 'GeoIP Policy Serializer' })
  .meta({ ref: 'GeoIPPolicy' })

export type GeoIPPolicy = z.infer<typeof GeoIPPolicySchema>

export const GeoIPPolicyRequestSchema = z
  .object({
    name: z.string().min(1),
    execution_logging: z
      .boolean()
      .meta({
        description:
          'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
      })
      .exactOptional(),
    asns: z.array(z.int().min(-2147483648).max(2147483647)).exactOptional(),
    countries: z.array(CountryCodeEnumSchema).max(249),
    check_history_distance: z.boolean().exactOptional(),
    history_max_distance_km: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(0n).max(9223372036854775808n))
      .exactOptional(),
    distance_tolerance_km: z.int().min(0).max(2147483647).exactOptional(),
    history_login_count: z.int().min(0).max(2147483647).exactOptional(),
    check_impossible_travel: z.boolean().exactOptional(),
    impossible_tolerance_km: z.int().min(0).max(2147483647).exactOptional(),
  })
  .meta({ description: 'GeoIP Policy Serializer' })
  .meta({ ref: 'GeoIPPolicyRequest' })

export type GeoIPPolicyRequest = z.infer<typeof GeoIPPolicyRequestSchema>

export const GeoipBindingEnumSchema = z
  .enum(['no_binding', 'bind_continent', 'bind_continent_country', 'bind_continent_country_city'])
  .meta({ ref: 'GeoipBindingEnum' })

export type GeoipBindingEnum = z.infer<typeof GeoipBindingEnumSchema>

export const GlobalTaskStatusSchema = z
  .object({
    queued: z.int().meta({ readOnly: true }),
    consumed: z.int().meta({ readOnly: true }),
    preprocess: z.int().meta({ readOnly: true }),
    running: z.int().meta({ readOnly: true }),
    postprocess: z.int().meta({ readOnly: true }),
    rejected: z.int().meta({ readOnly: true }),
    done: z.int().meta({ readOnly: true }),
    info: z.int().meta({ readOnly: true }),
    warning: z.int().meta({ readOnly: true }),
    error: z.int().meta({ readOnly: true }),
  })
  .meta({ ref: 'GlobalTaskStatus' })

export type GlobalTaskStatus = z.infer<typeof GlobalTaskStatusSchema>

export const GoogleChromeConnectorSchema = z
  .object({
    connector_uuid: z.uuid().exactOptional(),
    name: z.string(),
    enabled: z.boolean().exactOptional(),
    component: z
      .string()
      .meta({
        description: 'Get object component so that we know how to edit the object',
        readOnly: true,
      }),
    verbose_name: z.string().meta({ description: "Return object's verbose_name", readOnly: true }),
    verbose_name_plural: z
      .string()
      .meta({ description: "Return object's plural verbose_name", readOnly: true }),
    meta_model_name: z.string().meta({ description: 'Return internal model name', readOnly: true }),
    credentials: z.record(z.string(), z.any()),
    chrome_url: z
      .string()
      .nullable()
      .meta({
        description: 'Full URL to be used in Google Workspace configuration',
        readOnly: true,
      }),
  })
  .meta({ description: 'GoogleChromeConnector Serializer' })
  .meta({ ref: 'GoogleChromeConnector' })

export type GoogleChromeConnector = z.infer<typeof GoogleChromeConnectorSchema>

export const GoogleChromeConnectorRequestSchema = z
  .object({
    connector_uuid: z.uuid().exactOptional(),
    name: z.string().min(1),
    enabled: z.boolean().exactOptional(),
    credentials: z.record(z.string(), z.any()),
  })
  .meta({ description: 'GoogleChromeConnector Serializer' })
  .meta({ ref: 'GoogleChromeConnectorRequest' })

export type GoogleChromeConnectorRequest = z.infer<typeof GoogleChromeConnectorRequestSchema>

export const GoogleEndpointDeviceSchema = z
  .object({
    pk: z.uuid().exactOptional(),
    name: z.string().max(64).meta({ description: 'The human-readable name of this device.' }),
  })
  .meta({ description: 'Serializer for Endpoint authenticator devices' })
  .meta({ ref: 'GoogleEndpointDevice' })

export type GoogleEndpointDevice = z.infer<typeof GoogleEndpointDeviceSchema>

export const GoogleEndpointDeviceRequestSchema = z
  .object({
    pk: z.uuid().exactOptional(),
    name: z
      .string()
      .min(1)
      .max(64)
      .meta({ description: 'The human-readable name of this device.' }),
  })
  .meta({ description: 'Serializer for Endpoint authenticator devices' })
  .meta({ ref: 'GoogleEndpointDeviceRequest' })

export type GoogleEndpointDeviceRequest = z.infer<typeof GoogleEndpointDeviceRequestSchema>

export const OutgoingSyncDeleteActionSchema = z
  .enum(['do_nothing', 'delete', 'suspend'])
  .meta({ ref: 'OutgoingSyncDeleteAction' })

export type OutgoingSyncDeleteAction = z.infer<typeof OutgoingSyncDeleteActionSchema>

export const GoogleWorkspaceProviderSchema = z
  .object({
    pk: z.int().meta({ readOnly: true }),
    name: z.string(),
    property_mappings: z.array(z.uuid()).exactOptional(),
    property_mappings_group: z
      .array(z.uuid())
      .meta({ description: 'Property mappings used for group creation/updating.' })
      .exactOptional(),
    component: z
      .string()
      .meta({
        description: 'Get object component so that we know how to edit the object',
        readOnly: true,
      }),
    assigned_backchannel_application_slug: z
      .string()
      .nullable()
      .meta({ description: 'Internal application name, used in URLs.', readOnly: true }),
    assigned_backchannel_application_name: z
      .string()
      .nullable()
      .meta({ description: "Application's display Name.", readOnly: true }),
    verbose_name: z.string().meta({ description: "Return object's verbose_name", readOnly: true }),
    verbose_name_plural: z
      .string()
      .meta({ description: "Return object's plural verbose_name", readOnly: true }),
    meta_model_name: z.string().meta({ description: 'Return internal model name', readOnly: true }),
    delegated_subject: z.email().max(254),
    credentials: z.record(z.string(), z.any()),
    scopes: z.string().exactOptional(),
    exclude_users_service_account: z.boolean().exactOptional(),
    group_filters: z
      .array(z.uuid())
      .meta({ description: 'Group filters used to define sync-scope for groups.' })
      .exactOptional(),
    user_delete_action: OutgoingSyncDeleteActionSchema.exactOptional(),
    group_delete_action: OutgoingSyncDeleteActionSchema.exactOptional(),
    default_group_email_domain: z.string(),
    sync_page_size: z
      .int()
      .min(1)
      .max(2147483647)
      .meta({ description: 'Controls the number of objects synced in a single task' })
      .exactOptional(),
    sync_page_timeout: z
      .string()
      .meta({ description: 'Timeout for synchronization of a single page' })
      .exactOptional(),
    dry_run: z
      .boolean()
      .meta({
        description:
          'When enabled, provider will not modify or create objects in the remote system.',
      })
      .exactOptional(),
    discovery_enabled: z
      .boolean()
      .meta({
        description:
          'When enabled, authentik will attempt to discover existing resources in the remote system.',
      })
      .exactOptional(),
  })
  .meta({ description: 'GoogleWorkspaceProvider Serializer' })
  .meta({ ref: 'GoogleWorkspaceProvider' })

export type GoogleWorkspaceProvider = z.infer<typeof GoogleWorkspaceProviderSchema>

export const GoogleWorkspaceProviderGroupSchema = z
  .object({
    id: z.uuid().meta({ readOnly: true }),
    google_id: z.string(),
    group: z.uuid(),
    group_obj: PartialGroupSchema.meta({ readOnly: true }),
    provider: z.int(),
    attributes: z.record(z.string(), z.any()).meta({ readOnly: true }),
  })
  .meta({ description: 'GoogleWorkspaceProviderGroup Serializer' })
  .meta({ ref: 'GoogleWorkspaceProviderGroup' })

export type GoogleWorkspaceProviderGroup = z.infer<typeof GoogleWorkspaceProviderGroupSchema>

export const GoogleWorkspaceProviderGroupRequestSchema = z
  .object({ google_id: z.string().min(1), group: z.uuid(), provider: z.int() })
  .meta({ description: 'GoogleWorkspaceProviderGroup Serializer' })
  .meta({ ref: 'GoogleWorkspaceProviderGroupRequest' })

export type GoogleWorkspaceProviderGroupRequest = z.infer<
  typeof GoogleWorkspaceProviderGroupRequestSchema
>

export const GoogleWorkspaceProviderMappingSchema = z
  .object({
    pk: z.uuid().meta({ readOnly: true }),
    managed: z
      .string()
      .nullable()
      .meta({
        description:
          'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
      })
      .exactOptional(),
    name: z.string(),
    expression: z.string(),
    component: z
      .string()
      .meta({
        description: "Get object's component so that we know how to edit the object",
        readOnly: true,
      }),
    verbose_name: z.string().meta({ description: "Return object's verbose_name", readOnly: true }),
    verbose_name_plural: z
      .string()
      .meta({ description: "Return object's plural verbose_name", readOnly: true }),
    meta_model_name: z.string().meta({ description: 'Return internal model name', readOnly: true }),
  })
  .meta({ description: 'GoogleWorkspaceProviderMapping Serializer' })
  .meta({ ref: 'GoogleWorkspaceProviderMapping' })

export type GoogleWorkspaceProviderMapping = z.infer<typeof GoogleWorkspaceProviderMappingSchema>

export const GoogleWorkspaceProviderMappingRequestSchema = z
  .object({
    managed: z
      .string()
      .min(1)
      .nullable()
      .meta({
        description:
          'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
      })
      .exactOptional(),
    name: z.string().min(1),
    expression: z.string().min(1),
  })
  .meta({ description: 'GoogleWorkspaceProviderMapping Serializer' })
  .meta({ ref: 'GoogleWorkspaceProviderMappingRequest' })

export type GoogleWorkspaceProviderMappingRequest = z.infer<
  typeof GoogleWorkspaceProviderMappingRequestSchema
>

export const GoogleWorkspaceProviderRequestSchema = z
  .object({
    name: z.string().min(1),
    property_mappings: z.array(z.uuid()).exactOptional(),
    property_mappings_group: z
      .array(z.uuid())
      .meta({ description: 'Property mappings used for group creation/updating.' })
      .exactOptional(),
    delegated_subject: z.email().min(1).max(254),
    credentials: z.record(z.string(), z.any()),
    scopes: z.string().min(1).exactOptional(),
    exclude_users_service_account: z.boolean().exactOptional(),
    group_filters: z
      .array(z.uuid())
      .meta({ description: 'Group filters used to define sync-scope for groups.' })
      .exactOptional(),
    user_delete_action: OutgoingSyncDeleteActionSchema.exactOptional(),
    group_delete_action: OutgoingSyncDeleteActionSchema.exactOptional(),
    default_group_email_domain: z.string().min(1),
    sync_page_size: z
      .int()
      .min(1)
      .max(2147483647)
      .meta({ description: 'Controls the number of objects synced in a single task' })
      .exactOptional(),
    sync_page_timeout: z
      .string()
      .min(1)
      .meta({ description: 'Timeout for synchronization of a single page' })
      .exactOptional(),
    dry_run: z
      .boolean()
      .meta({
        description:
          'When enabled, provider will not modify or create objects in the remote system.',
      })
      .exactOptional(),
    discovery_enabled: z
      .boolean()
      .meta({
        description:
          'When enabled, authentik will attempt to discover existing resources in the remote system.',
      })
      .exactOptional(),
  })
  .meta({ description: 'GoogleWorkspaceProvider Serializer' })
  .meta({ ref: 'GoogleWorkspaceProviderRequest' })

export type GoogleWorkspaceProviderRequest = z.infer<typeof GoogleWorkspaceProviderRequestSchema>

export const GoogleWorkspaceProviderUserSchema = z
  .object({
    id: z.uuid().meta({ readOnly: true }),
    google_id: z.string(),
    user: z.int(),
    user_obj: PartialUserSchema.meta({ readOnly: true }),
    provider: z.int(),
    attributes: z.record(z.string(), z.any()).meta({ readOnly: true }),
  })
  .meta({ description: 'GoogleWorkspaceProviderUser Serializer' })
  .meta({ ref: 'GoogleWorkspaceProviderUser' })

export type GoogleWorkspaceProviderUser = z.infer<typeof GoogleWorkspaceProviderUserSchema>

export const GoogleWorkspaceProviderUserRequestSchema = z
  .object({ google_id: z.string().min(1), user: z.int(), provider: z.int() })
  .meta({ description: 'GoogleWorkspaceProviderUser Serializer' })
  .meta({ ref: 'GoogleWorkspaceProviderUserRequest' })

export type GoogleWorkspaceProviderUserRequest = z.infer<
  typeof GoogleWorkspaceProviderUserRequestSchema
>

export const GrantRequestCreateRequestSchema = z
  .object({
    pbms: z.array(z.uuid()),
    expiry: z
      .string()
      .meta({
        description:
          "Optional override for how long the grant should last once approved. Clamped to the granting rule binding(s)' expiry_granted_max.",
      })
      .exactOptional(),
  })
  .meta({ description: "Base serializer class which doesn't implement create/update methods" })
  .meta({ ref: 'GrantRequestCreateRequest' })

export type GrantRequestCreateRequest = z.infer<typeof GrantRequestCreateRequestSchema>

export const GrantTypeEnumSchema = z
  .enum([
    'authorization_code',
    'implicit',
    'hybrid',
    'refresh_token',
    'client_credentials',
    'password',
    'urn:ietf:params:oauth:grant-type:device_code',
    'urn:ietf:params:oauth:grant-type:token-exchange',
  ])
  .meta({ ref: 'GrantTypeEnum' })

export type GrantTypeEnum = z.infer<typeof GrantTypeEnumSchema>

export const RelatedGroupSchema = z
  .object({
    pk: z.uuid().meta({ readOnly: true }),
    name: z.string(),
    is_superuser: z
      .boolean()
      .meta({ description: 'Users added to this group will be superusers.' })
      .exactOptional(),
    attributes: z.record(z.string(), z.any()).exactOptional(),
    group_uuid: z.uuid().meta({ readOnly: true }),
  })
  .meta({
    description: 'Stripped down group serializer to show relevant children/parents for groups',
  })
  .meta({ ref: 'RelatedGroup' })

export type RelatedGroup = z.infer<typeof RelatedGroupSchema>

export const GroupSchema = z
  .object({
    pk: z.uuid().meta({ readOnly: true }),
    num_pk: z.int().meta({ readOnly: true }),
    name: z.string(),
    is_superuser: z
      .boolean()
      .meta({ description: 'Users added to this group will be superusers.' })
      .exactOptional(),
    parents: z.array(z.uuid()).exactOptional(),
    parents_obj: z.array(RelatedGroupSchema).nullable().meta({ readOnly: true }),
    users: z.array(z.int()).exactOptional(),
    users_obj: z.array(PartialUserSchema).nullable().meta({ readOnly: true }),
    attributes: z.record(z.string(), z.any()).exactOptional(),
    roles: z.array(z.uuid()).exactOptional(),
    roles_obj: z.array(RoleSchema).meta({ readOnly: true }),
    inherited_roles_obj: z.array(RoleSchema).nullable().meta({ readOnly: true }),
    children: z.array(z.uuid()).meta({ readOnly: true }),
    children_obj: z.array(RelatedGroupSchema).nullable().meta({ readOnly: true }),
  })
  .meta({ description: 'Group Serializer' })
  .meta({ ref: 'Group' })

export type Group = z.infer<typeof GroupSchema>

export const UserMatchingModeEnumSchema = z
  .enum(['identifier', 'email_link', 'email_deny', 'username_link', 'username_deny'])
  .meta({ ref: 'UserMatchingModeEnum' })

export type UserMatchingModeEnum = z.infer<typeof UserMatchingModeEnumSchema>

export const SourceSchema = z
  .object({
    pk: z.uuid().meta({ readOnly: true }),
    name: z.string().meta({ description: "Source's display Name." }),
    slug: z
      .string()
      .regex(/^[-a-zA-Z0-9_]+$/)
      .meta({ description: 'Internal source name, used in URLs.' }),
    enabled: z.boolean().exactOptional(),
    promoted: z
      .boolean()
      .meta({
        description:
          'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
      })
      .exactOptional(),
    authentication_flow: z
      .uuid()
      .nullable()
      .meta({ description: 'Flow to use when authenticating existing users.' })
      .exactOptional(),
    enrollment_flow: z
      .uuid()
      .nullable()
      .meta({ description: 'Flow to use when enrolling new users.' })
      .exactOptional(),
    user_property_mappings: z.array(z.uuid()).exactOptional(),
    group_property_mappings: z.array(z.uuid()).exactOptional(),
    component: z
      .string()
      .meta({
        description: 'Get object component so that we know how to edit the object',
        readOnly: true,
      }),
    verbose_name: z.string().meta({ description: "Return object's verbose_name", readOnly: true }),
    verbose_name_plural: z
      .string()
      .meta({ description: "Return object's plural verbose_name", readOnly: true }),
    meta_model_name: z.string().meta({ description: 'Return internal model name', readOnly: true }),
    policy_engine_mode: PolicyEngineModeSchema.exactOptional(),
    user_matching_mode: UserMatchingModeEnumSchema.meta({
      description:
        'How the source determines if an existing user should be authenticated or a new user enrolled.',
    }).exactOptional(),
    managed: z
      .string()
      .nullable()
      .meta({
        description:
          'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
        readOnly: true,
      }),
    user_path_template: z.string().exactOptional(),
    icon: z.string().exactOptional(),
    icon_url: z
      .string()
      .nullable()
      .meta({ description: 'Get the URL to the source icon', readOnly: true }),
    icon_themed_urls: ThemedUrlsSchema.nullable().meta({ readOnly: true }),
  })
  .meta({ description: 'Source Serializer' })
  .meta({ ref: 'Source' })

export type Source = z.infer<typeof SourceSchema>

export const GroupKerberosSourceConnectionSchema = z
  .object({
    pk: z.int().meta({ readOnly: true }),
    group: z.uuid().meta({ readOnly: true }),
    source: z.uuid(),
    source_obj: SourceSchema.meta({ readOnly: true }),
    identifier: z.string(),
    created: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    last_updated: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  })
  .meta({ description: 'Group Source Connection' })
  .meta({ ref: 'GroupKerberosSourceConnection' })

export type GroupKerberosSourceConnection = z.infer<typeof GroupKerberosSourceConnectionSchema>

export const GroupKerberosSourceConnectionRequestSchema = z
  .object({ source: z.uuid(), identifier: z.string().min(1) })
  .meta({ description: 'Group Source Connection' })
  .meta({ ref: 'GroupKerberosSourceConnectionRequest' })

export type GroupKerberosSourceConnectionRequest = z.infer<
  typeof GroupKerberosSourceConnectionRequestSchema
>

export const GroupLDAPSourceConnectionSchema = z
  .object({
    pk: z.int().meta({ readOnly: true }),
    group: z.uuid().meta({ readOnly: true }),
    source: z.uuid(),
    source_obj: SourceSchema.meta({ readOnly: true }),
    identifier: z.string(),
    created: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    last_updated: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    group_obj: PartialGroupSchema.meta({ readOnly: true }),
  })
  .meta({ description: 'Group Source Connection' })
  .meta({ ref: 'GroupLDAPSourceConnection' })

export type GroupLDAPSourceConnection = z.infer<typeof GroupLDAPSourceConnectionSchema>

export const GroupLDAPSourceConnectionRequestSchema = z
  .object({ source: z.uuid(), identifier: z.string().min(1) })
  .meta({ description: 'Group Source Connection' })
  .meta({ ref: 'GroupLDAPSourceConnectionRequest' })

export type GroupLDAPSourceConnectionRequest = z.infer<
  typeof GroupLDAPSourceConnectionRequestSchema
>

export const GroupMatchingModeEnumSchema = z
  .enum(['identifier', 'name_link', 'name_deny'])
  .meta({ ref: 'GroupMatchingModeEnum' })

export type GroupMatchingModeEnum = z.infer<typeof GroupMatchingModeEnumSchema>

export const GroupOAuthSourceConnectionSchema = z
  .object({
    pk: z.int().meta({ readOnly: true }),
    group: z.uuid().meta({ readOnly: true }),
    source: z.uuid(),
    source_obj: SourceSchema.meta({ readOnly: true }),
    identifier: z.string(),
    created: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    last_updated: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  })
  .meta({ description: 'Group Source Connection' })
  .meta({ ref: 'GroupOAuthSourceConnection' })

export type GroupOAuthSourceConnection = z.infer<typeof GroupOAuthSourceConnectionSchema>

export const GroupOAuthSourceConnectionRequestSchema = z
  .object({ source: z.uuid(), identifier: z.string().min(1) })
  .meta({ description: 'Group Source Connection' })
  .meta({ ref: 'GroupOAuthSourceConnectionRequest' })

export type GroupOAuthSourceConnectionRequest = z.infer<
  typeof GroupOAuthSourceConnectionRequestSchema
>

export const GroupPlexSourceConnectionSchema = z
  .object({
    pk: z.int().meta({ readOnly: true }),
    group: z.uuid().meta({ readOnly: true }),
    source: z.uuid(),
    source_obj: SourceSchema.meta({ readOnly: true }),
    identifier: z.string(),
    created: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    last_updated: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  })
  .meta({ description: 'Group Source Connection' })
  .meta({ ref: 'GroupPlexSourceConnection' })

export type GroupPlexSourceConnection = z.infer<typeof GroupPlexSourceConnectionSchema>

export const GroupPlexSourceConnectionRequestSchema = z
  .object({ source: z.uuid(), identifier: z.string().min(1) })
  .meta({ description: 'Group Source Connection' })
  .meta({ ref: 'GroupPlexSourceConnectionRequest' })

export type GroupPlexSourceConnectionRequest = z.infer<
  typeof GroupPlexSourceConnectionRequestSchema
>

export const GroupRequestSchema = z
  .object({
    name: z.string().min(1),
    is_superuser: z
      .boolean()
      .meta({ description: 'Users added to this group will be superusers.' })
      .exactOptional(),
    parents: z.array(z.uuid()).exactOptional(),
    users: z.array(z.int()).exactOptional(),
    attributes: z.record(z.string(), z.any()).exactOptional(),
    roles: z.array(z.uuid()).exactOptional(),
  })
  .meta({ description: 'Group Serializer' })
  .meta({ ref: 'GroupRequest' })

export type GroupRequest = z.infer<typeof GroupRequestSchema>

export const GroupSAMLSourceConnectionSchema = z
  .object({
    pk: z.int().meta({ readOnly: true }),
    group: z.uuid().meta({ readOnly: true }),
    source: z.uuid(),
    source_obj: SourceSchema.meta({ readOnly: true }),
    identifier: z.string(),
    created: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    last_updated: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  })
  .meta({ description: 'Group Source Connection' })
  .meta({ ref: 'GroupSAMLSourceConnection' })

export type GroupSAMLSourceConnection = z.infer<typeof GroupSAMLSourceConnectionSchema>

export const GroupSAMLSourceConnectionRequestSchema = z
  .object({ source: z.uuid(), identifier: z.string().min(1) })
  .meta({ description: 'Group Source Connection' })
  .meta({ ref: 'GroupSAMLSourceConnectionRequest' })

export type GroupSAMLSourceConnectionRequest = z.infer<
  typeof GroupSAMLSourceConnectionRequestSchema
>

export const GroupSourceConnectionSchema = z
  .object({
    pk: z.int().meta({ readOnly: true }),
    group: z.uuid().meta({ readOnly: true }),
    source: z.uuid(),
    source_obj: SourceSchema.meta({ readOnly: true }),
    identifier: z.string(),
    created: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    last_updated: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  })
  .meta({ description: 'Group Source Connection' })
  .meta({ ref: 'GroupSourceConnection' })

export type GroupSourceConnection = z.infer<typeof GroupSourceConnectionSchema>

export const GroupSourceConnectionRequestSchema = z
  .object({ source: z.uuid(), identifier: z.string().min(1) })
  .meta({ description: 'Group Source Connection' })
  .meta({ ref: 'GroupSourceConnectionRequest' })

export type GroupSourceConnectionRequest = z.infer<typeof GroupSourceConnectionRequestSchema>

export const GroupTelegramSourceConnectionSchema = z
  .object({
    pk: z.int().meta({ readOnly: true }),
    group: z.uuid().meta({ readOnly: true }),
    source: z.uuid(),
    source_obj: SourceSchema.meta({ readOnly: true }),
    identifier: z.string(),
    created: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    last_updated: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  })
  .meta({ description: 'Group Source Connection' })
  .meta({ ref: 'GroupTelegramSourceConnection' })

export type GroupTelegramSourceConnection = z.infer<typeof GroupTelegramSourceConnectionSchema>

export const GroupTelegramSourceConnectionRequestSchema = z
  .object({ source: z.uuid(), identifier: z.string().min(1) })
  .meta({ description: 'Group Source Connection' })
  .meta({ ref: 'GroupTelegramSourceConnectionRequest' })

export type GroupTelegramSourceConnectionRequest = z.infer<
  typeof GroupTelegramSourceConnectionRequestSchema
>

export const UserFieldsEnumSchema = z
  .enum(['email', 'username', 'upn'])
  .meta({ ref: 'UserFieldsEnum' })

export type UserFieldsEnum = z.infer<typeof UserFieldsEnumSchema>

export const IdentificationStageSchema = z
  .object({
    pk: z.uuid().meta({ readOnly: true }),
    name: z.string(),
    component: z
      .string()
      .meta({
        description: 'Get object type so that we know how to edit the object',
        readOnly: true,
      }),
    verbose_name: z.string().meta({ description: "Return object's verbose_name", readOnly: true }),
    verbose_name_plural: z
      .string()
      .meta({ description: "Return object's plural verbose_name", readOnly: true }),
    meta_model_name: z.string().meta({ description: 'Return internal model name', readOnly: true }),
    flow_set: z.array(FlowSetSchema).meta({ readOnly: true }),
    user_fields: z
      .array(UserFieldsEnumSchema)
      .meta({
        description:
          'Fields of the user object to match against. (Hold shift to select multiple options)',
      })
      .exactOptional(),
    password_stage: z
      .uuid()
      .nullable()
      .meta({
        description:
          'When set, shows a password field, instead of showing the password field as separate step.',
      })
      .exactOptional(),
    captcha_stage: z
      .uuid()
      .nullable()
      .meta({
        description:
          'When set, adds functionality exactly like a Captcha stage, but baked into the Identification stage.',
      })
      .exactOptional(),
    case_insensitive_matching: z
      .boolean()
      .meta({ description: 'When enabled, user fields are matched regardless of their casing.' })
      .exactOptional(),
    show_matched_user: z
      .boolean()
      .meta({
        description:
          "When a valid username/email has been entered, and this option is enabled, the user's username and avatar will be shown. Otherwise, the text that the user entered will be shown",
      })
      .exactOptional(),
    enrollment_flow: z
      .uuid()
      .nullable()
      .meta({ description: 'Optional enrollment flow, which is linked at the bottom of the page.' })
      .exactOptional(),
    recovery_flow: z
      .uuid()
      .nullable()
      .meta({ description: 'Optional recovery flow, which is linked at the bottom of the page.' })
      .exactOptional(),
    passwordless_flow: z
      .uuid()
      .nullable()
      .meta({
        description: 'Optional passwordless flow, which is linked at the bottom of the page.',
      })
      .exactOptional(),
    sources: z
      .array(z.uuid())
      .meta({ description: 'Specify which sources should be shown.' })
      .exactOptional(),
    show_source_labels: z.boolean().exactOptional(),
    pretend_user_exists: z
      .boolean()
      .meta({
        description:
          'When enabled, the stage will succeed and continue even when incorrect user info is entered.',
      })
      .exactOptional(),
    enable_remember_me: z
      .boolean()
      .meta({
        description:
          "Show the user the 'Remember me on this device' toggle, allowing repeat users to skip straight to entering their password.",
      })
      .exactOptional(),
    webauthn_stage: z
      .uuid()
      .nullable()
      .meta({
        description:
          'When set, and conditional WebAuthn is available, allow the user to use their passkey as a first factor.',
      })
      .exactOptional(),
  })
  .meta({ description: 'IdentificationStage Serializer' })
  .meta({ ref: 'IdentificationStage' })

export type IdentificationStage = z.infer<typeof IdentificationStageSchema>

export const IdentificationStageRequestSchema = z
  .object({
    name: z.string().min(1),
    user_fields: z
      .array(UserFieldsEnumSchema)
      .meta({
        description:
          'Fields of the user object to match against. (Hold shift to select multiple options)',
      })
      .exactOptional(),
    password_stage: z
      .uuid()
      .nullable()
      .meta({
        description:
          'When set, shows a password field, instead of showing the password field as separate step.',
      })
      .exactOptional(),
    captcha_stage: z
      .uuid()
      .nullable()
      .meta({
        description:
          'When set, adds functionality exactly like a Captcha stage, but baked into the Identification stage.',
      })
      .exactOptional(),
    case_insensitive_matching: z
      .boolean()
      .meta({ description: 'When enabled, user fields are matched regardless of their casing.' })
      .exactOptional(),
    show_matched_user: z
      .boolean()
      .meta({
        description:
          "When a valid username/email has been entered, and this option is enabled, the user's username and avatar will be shown. Otherwise, the text that the user entered will be shown",
      })
      .exactOptional(),
    enrollment_flow: z
      .uuid()
      .nullable()
      .meta({ description: 'Optional enrollment flow, which is linked at the bottom of the page.' })
      .exactOptional(),
    recovery_flow: z
      .uuid()
      .nullable()
      .meta({ description: 'Optional recovery flow, which is linked at the bottom of the page.' })
      .exactOptional(),
    passwordless_flow: z
      .uuid()
      .nullable()
      .meta({
        description: 'Optional passwordless flow, which is linked at the bottom of the page.',
      })
      .exactOptional(),
    sources: z
      .array(z.uuid())
      .meta({ description: 'Specify which sources should be shown.' })
      .exactOptional(),
    show_source_labels: z.boolean().exactOptional(),
    pretend_user_exists: z
      .boolean()
      .meta({
        description:
          'When enabled, the stage will succeed and continue even when incorrect user info is entered.',
      })
      .exactOptional(),
    enable_remember_me: z
      .boolean()
      .meta({
        description:
          "Show the user the 'Remember me on this device' toggle, allowing repeat users to skip straight to entering their password.",
      })
      .exactOptional(),
    webauthn_stage: z
      .uuid()
      .nullable()
      .meta({
        description:
          'When set, and conditional WebAuthn is available, allow the user to use their passkey as a first factor.',
      })
      .exactOptional(),
  })
  .meta({ description: 'IdentificationStage Serializer' })
  .meta({ ref: 'IdentificationStageRequest' })

export type IdentificationStageRequest = z.infer<typeof IdentificationStageRequestSchema>

export const ImpersonationRequestSchema = z
  .object({ reason: z.string().min(1) })
  .meta({ ref: 'ImpersonationRequest' })

export type ImpersonationRequest = z.infer<typeof ImpersonationRequestSchema>

export const PermissionSchema = z
  .object({
    id: z.int().meta({ readOnly: true }),
    name: z.string().max(255),
    codename: z.string().max(100),
    model: z.string().meta({ readOnly: true }),
    app_label: z.string().meta({ readOnly: true }),
    app_label_verbose: z.string().meta({ description: 'Human-readable app label', readOnly: true }),
    model_verbose: z.string().meta({ description: 'Human-readable model name', readOnly: true }),
  })
  .meta({ description: 'Global permission' })
  .meta({ ref: 'Permission' })

export type Permission = z.infer<typeof PermissionSchema>

export const InitialPermissionsSchema = z
  .object({
    pk: z.int().meta({ readOnly: true }),
    name: z.string().max(150),
    role: z.uuid(),
    permissions: z.array(z.int()).exactOptional(),
    permissions_obj: z.array(PermissionSchema).meta({ readOnly: true }),
  })
  .meta({ description: 'InitialPermissions serializer' })
  .meta({ ref: 'InitialPermissions' })

export type InitialPermissions = z.infer<typeof InitialPermissionsSchema>

export const InitialPermissionsRequestSchema = z
  .object({
    name: z.string().min(1).max(150),
    role: z.uuid(),
    permissions: z.array(z.int()).exactOptional(),
  })
  .meta({ description: 'InitialPermissions serializer' })
  .meta({ ref: 'InitialPermissionsRequest' })

export type InitialPermissionsRequest = z.infer<typeof InitialPermissionsRequestSchema>

export const InstallIDSchema = z.object({ install_id: z.string() }).meta({ ref: 'InstallID' })

export type InstallID = z.infer<typeof InstallIDSchema>

export const IntentEnumSchema = z
  .enum(['verification', 'api', 'recovery', 'app_password'])
  .meta({ ref: 'IntentEnum' })

export type IntentEnum = z.infer<typeof IntentEnumSchema>

export const InvitationSchema = z
  .object({
    pk: z.uuid().meta({ readOnly: true }),
    name: z.string().regex(/^[-a-zA-Z0-9_]+$/),
    expires: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    fixed_data: z.record(z.string(), z.any()).exactOptional(),
    created_by: PartialUserSchema.meta({ readOnly: true }),
    single_use: z
      .boolean()
      .meta({ description: 'When enabled, the invitation will be deleted after usage.' })
      .exactOptional(),
    flow: z
      .uuid()
      .nullable()
      .meta({ description: 'When set, only the configured flow can use this invitation.' })
      .exactOptional(),
    flow_obj: FlowSchema.meta({ readOnly: true }),
  })
  .meta({ description: 'Invitation Serializer' })
  .meta({ ref: 'Invitation' })

export type Invitation = z.infer<typeof InvitationSchema>

export const InvitationRequestSchema = z
  .object({
    name: z
      .string()
      .regex(/^[-a-zA-Z0-9_]+$/)
      .min(1),
    expires: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    fixed_data: z.record(z.string(), z.any()).exactOptional(),
    single_use: z
      .boolean()
      .meta({ description: 'When enabled, the invitation will be deleted after usage.' })
      .exactOptional(),
    flow: z
      .uuid()
      .nullable()
      .meta({ description: 'When set, only the configured flow can use this invitation.' })
      .exactOptional(),
  })
  .meta({ description: 'Invitation Serializer' })
  .meta({ ref: 'InvitationRequest' })

export type InvitationRequest = z.infer<typeof InvitationRequestSchema>

export const InvitationSendEmailRequestSchema = z
  .object({
    email_addresses: z.array(z.any()),
    cc_addresses: z.array(z.any()).exactOptional(),
    bcc_addresses: z.array(z.any()).exactOptional(),
    template: z.string().min(1).default('invitation').exactOptional(),
  })
  .meta({ description: 'Serializer for sending invitation emails' })
  .meta({ ref: 'InvitationSendEmailRequest' })

export type InvitationSendEmailRequest = z.infer<typeof InvitationSendEmailRequestSchema>

export const InvitationStageSchema = z
  .object({
    pk: z.uuid().meta({ readOnly: true }),
    name: z.string(),
    component: z
      .string()
      .meta({
        description: 'Get object type so that we know how to edit the object',
        readOnly: true,
      }),
    verbose_name: z.string().meta({ description: "Return object's verbose_name", readOnly: true }),
    verbose_name_plural: z
      .string()
      .meta({ description: "Return object's plural verbose_name", readOnly: true }),
    meta_model_name: z.string().meta({ description: 'Return internal model name', readOnly: true }),
    flow_set: z.array(FlowSetSchema).meta({ readOnly: true }),
    continue_flow_without_invitation: z
      .boolean()
      .meta({
        description:
          'If this flag is set, this Stage will jump to the next Stage when no Invitation is given. By default this Stage will cancel the Flow when no invitation is given.',
      })
      .exactOptional(),
  })
  .meta({ description: 'InvitationStage Serializer' })
  .meta({ ref: 'InvitationStage' })

export type InvitationStage = z.infer<typeof InvitationStageSchema>

export const InvitationStageRequestSchema = z
  .object({
    name: z.string().min(1),
    continue_flow_without_invitation: z
      .boolean()
      .meta({
        description:
          'If this flag is set, this Stage will jump to the next Stage when no Invitation is given. By default this Stage will cancel the Flow when no invitation is given.',
      })
      .exactOptional(),
  })
  .meta({ description: 'InvitationStage Serializer' })
  .meta({ ref: 'InvitationStageRequest' })

export type InvitationStageRequest = z.infer<typeof InvitationStageRequestSchema>

export const IssuerModeEnumSchema = z
  .enum(['global', 'per_provider'])
  .meta({ ref: 'IssuerModeEnum' })

export type IssuerModeEnum = z.infer<typeof IssuerModeEnumSchema>

export const KadminTypeEnumSchema = z.enum(['MIT', 'Heimdal']).meta({ ref: 'KadminTypeEnum' })

export type KadminTypeEnum = z.infer<typeof KadminTypeEnumSchema>

export const SyncOutgoingTriggerModeEnumSchema = z
  .enum(['none', 'immediate', 'deferred_end'])
  .meta({ ref: 'SyncOutgoingTriggerModeEnum' })

export type SyncOutgoingTriggerModeEnum = z.infer<typeof SyncOutgoingTriggerModeEnumSchema>

export const KerberosSourceSchema = z
  .object({
    pk: z.uuid().meta({ readOnly: true }),
    name: z.string().meta({ description: "Source's display Name." }),
    slug: z
      .string()
      .regex(/^[-a-zA-Z0-9_]+$/)
      .meta({ description: 'Internal source name, used in URLs.' }),
    enabled: z.boolean().exactOptional(),
    promoted: z
      .boolean()
      .meta({
        description:
          'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
      })
      .exactOptional(),
    authentication_flow: z
      .uuid()
      .nullable()
      .meta({ description: 'Flow to use when authenticating existing users.' })
      .exactOptional(),
    enrollment_flow: z
      .uuid()
      .nullable()
      .meta({ description: 'Flow to use when enrolling new users.' })
      .exactOptional(),
    user_property_mappings: z.array(z.uuid()).exactOptional(),
    group_property_mappings: z.array(z.uuid()).exactOptional(),
    component: z
      .string()
      .meta({
        description: 'Get object component so that we know how to edit the object',
        readOnly: true,
      }),
    verbose_name: z.string().meta({ description: "Return object's verbose_name", readOnly: true }),
    verbose_name_plural: z
      .string()
      .meta({ description: "Return object's plural verbose_name", readOnly: true }),
    meta_model_name: z.string().meta({ description: 'Return internal model name', readOnly: true }),
    policy_engine_mode: PolicyEngineModeSchema.exactOptional(),
    user_matching_mode: UserMatchingModeEnumSchema.meta({
      description:
        'How the source determines if an existing user should be authenticated or a new user enrolled.',
    }).exactOptional(),
    managed: z
      .string()
      .nullable()
      .meta({
        description:
          'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
        readOnly: true,
      }),
    user_path_template: z.string().exactOptional(),
    icon: z.string().exactOptional(),
    icon_url: z.string().meta({ readOnly: true }),
    icon_themed_urls: ThemedUrlsSchema.nullable().meta({ readOnly: true }),
    group_matching_mode: GroupMatchingModeEnumSchema.meta({
      description:
        'How the source determines if an existing group should be used or a new group created.',
    }).exactOptional(),
    realm: z.string().meta({ description: 'Kerberos realm' }),
    krb5_conf: z
      .string()
      .meta({ description: 'Custom krb5.conf to use. Uses the system one by default' })
      .exactOptional(),
    kadmin_type: KadminTypeEnumSchema.meta({ description: 'KAdmin server type' }).exactOptional(),
    sync_users: z
      .boolean()
      .meta({ description: 'Sync users from Kerberos into authentik' })
      .exactOptional(),
    sync_users_password: z
      .boolean()
      .meta({ description: 'When a user changes their password, sync it back to Kerberos' })
      .exactOptional(),
    sync_principal: z
      .string()
      .meta({ description: 'Principal to authenticate to kadmin for sync.' })
      .exactOptional(),
    connectivity: z
      .record(z.string(), z.string())
      .nullable()
      .meta({ description: 'Get cached source connectivity', readOnly: true }),
    spnego_server_name: z
      .string()
      .meta({
        description:
          'Force the use of a specific server name for SPNEGO. Must be in the form HTTP@hostname',
      })
      .exactOptional(),
    password_login_update_internal_password: z
      .boolean()
      .meta({
        description:
          'If enabled, the authentik-stored password will be updated upon login with the Kerberos password backend',
      })
      .exactOptional(),
    sync_outgoing_trigger_mode: SyncOutgoingTriggerModeEnumSchema.meta({
      description: 'When to trigger sync for outgoing providers',
    }).exactOptional(),
  })
  .meta({ description: 'Kerberos Source Serializer' })
  .meta({ ref: 'KerberosSource' })

export type KerberosSource = z.infer<typeof KerberosSourceSchema>

export const KerberosSourcePropertyMappingSchema = z
  .object({
    pk: z.uuid().meta({ readOnly: true }),
    managed: z
      .string()
      .nullable()
      .meta({
        description:
          'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
      })
      .exactOptional(),
    name: z.string(),
    expression: z.string(),
    component: z
      .string()
      .meta({
        description: "Get object's component so that we know how to edit the object",
        readOnly: true,
      }),
    verbose_name: z.string().meta({ description: "Return object's verbose_name", readOnly: true }),
    verbose_name_plural: z
      .string()
      .meta({ description: "Return object's plural verbose_name", readOnly: true }),
    meta_model_name: z.string().meta({ description: 'Return internal model name', readOnly: true }),
  })
  .meta({ description: 'Kerberos PropertyMapping Serializer' })
  .meta({ ref: 'KerberosSourcePropertyMapping' })

export type KerberosSourcePropertyMapping = z.infer<typeof KerberosSourcePropertyMappingSchema>

export const KerberosSourcePropertyMappingRequestSchema = z
  .object({
    managed: z
      .string()
      .min(1)
      .nullable()
      .meta({
        description:
          'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
      })
      .exactOptional(),
    name: z.string().min(1),
    expression: z.string().min(1),
  })
  .meta({ description: 'Kerberos PropertyMapping Serializer' })
  .meta({ ref: 'KerberosSourcePropertyMappingRequest' })

export type KerberosSourcePropertyMappingRequest = z.infer<
  typeof KerberosSourcePropertyMappingRequestSchema
>

export const KerberosSourceRequestSchema = z
  .object({
    name: z.string().min(1).meta({ description: "Source's display Name." }),
    slug: z
      .string()
      .regex(/^[-a-zA-Z0-9_]+$/)
      .min(1)
      .meta({ description: 'Internal source name, used in URLs.' }),
    enabled: z.boolean().exactOptional(),
    promoted: z
      .boolean()
      .meta({
        description:
          'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
      })
      .exactOptional(),
    authentication_flow: z
      .uuid()
      .nullable()
      .meta({ description: 'Flow to use when authenticating existing users.' })
      .exactOptional(),
    enrollment_flow: z
      .uuid()
      .nullable()
      .meta({ description: 'Flow to use when enrolling new users.' })
      .exactOptional(),
    user_property_mappings: z.array(z.uuid()).exactOptional(),
    group_property_mappings: z.array(z.uuid()).exactOptional(),
    policy_engine_mode: PolicyEngineModeSchema.exactOptional(),
    user_matching_mode: UserMatchingModeEnumSchema.meta({
      description:
        'How the source determines if an existing user should be authenticated or a new user enrolled.',
    }).exactOptional(),
    user_path_template: z.string().min(1).exactOptional(),
    icon: z.string().exactOptional(),
    group_matching_mode: GroupMatchingModeEnumSchema.meta({
      description:
        'How the source determines if an existing group should be used or a new group created.',
    }).exactOptional(),
    realm: z.string().min(1).meta({ description: 'Kerberos realm' }),
    krb5_conf: z
      .string()
      .meta({ description: 'Custom krb5.conf to use. Uses the system one by default' })
      .exactOptional(),
    kadmin_type: KadminTypeEnumSchema.meta({ description: 'KAdmin server type' }).exactOptional(),
    sync_users: z
      .boolean()
      .meta({ description: 'Sync users from Kerberos into authentik' })
      .exactOptional(),
    sync_users_password: z
      .boolean()
      .meta({ description: 'When a user changes their password, sync it back to Kerberos' })
      .exactOptional(),
    sync_principal: z
      .string()
      .meta({ description: 'Principal to authenticate to kadmin for sync.' })
      .exactOptional(),
    sync_password: z
      .string()
      .meta({ description: 'Password to authenticate to kadmin for sync', writeOnly: true })
      .exactOptional(),
    sync_keytab: z
      .string()
      .meta({
        description:
          'Keytab to authenticate to kadmin for sync. Must be base64-encoded or in the form TYPE:residual',
        writeOnly: true,
      })
      .exactOptional(),
    sync_ccache: z
      .string()
      .meta({
        description:
          'Credentials cache to authenticate to kadmin for sync. Must be in the form TYPE:residual',
        writeOnly: true,
      })
      .exactOptional(),
    spnego_server_name: z
      .string()
      .meta({
        description:
          'Force the use of a specific server name for SPNEGO. Must be in the form HTTP@hostname',
      })
      .exactOptional(),
    spnego_keytab: z
      .string()
      .meta({
        description: 'SPNEGO keytab base64-encoded or path to keytab in the form FILE:path',
        writeOnly: true,
      })
      .exactOptional(),
    spnego_ccache: z
      .string()
      .meta({
        description: 'Credential cache to use for SPNEGO in form type:residual',
        writeOnly: true,
      })
      .exactOptional(),
    password_login_update_internal_password: z
      .boolean()
      .meta({
        description:
          'If enabled, the authentik-stored password will be updated upon login with the Kerberos password backend',
      })
      .exactOptional(),
    sync_outgoing_trigger_mode: SyncOutgoingTriggerModeEnumSchema.meta({
      description: 'When to trigger sync for outgoing providers',
    }).exactOptional(),
  })
  .meta({ description: 'Kerberos Source Serializer' })
  .meta({ ref: 'KerberosSourceRequest' })

export type KerberosSourceRequest = z.infer<typeof KerberosSourceRequestSchema>

export const KeyTypeEnumSchema = z
  .enum(['dsa', 'ec', 'ed25519', 'ed448', 'mldsa44', 'mldsa65', 'mldsa87', 'rsa'])
  .meta({ ref: 'KeyTypeEnum' })

export type KeyTypeEnum = z.infer<typeof KeyTypeEnumSchema>

export const KubernetesServiceConnectionSchema = z
  .object({
    pk: z.uuid().meta({ readOnly: true }),
    name: z.string(),
    local: z
      .boolean()
      .meta({
        description:
          'If enabled, use the local connection. Required Docker socket/Kubernetes Integration',
      })
      .exactOptional(),
    component: z.string().meta({ readOnly: true }),
    verbose_name: z.string().meta({ description: "Return object's verbose_name", readOnly: true }),
    verbose_name_plural: z
      .string()
      .meta({ description: "Return object's plural verbose_name", readOnly: true }),
    meta_model_name: z.string().meta({ description: 'Return internal model name', readOnly: true }),
    kubeconfig: z
      .record(z.string(), z.any())
      .meta({
        description:
          'Paste your kubeconfig here. authentik will automatically use the currently selected context.',
      })
      .exactOptional(),
    verify_ssl: z
      .boolean()
      .meta({ description: 'Verify SSL Certificates of the Kubernetes API endpoint' })
      .exactOptional(),
  })
  .meta({ description: 'KubernetesServiceConnection Serializer' })
  .meta({ ref: 'KubernetesServiceConnection' })

export type KubernetesServiceConnection = z.infer<typeof KubernetesServiceConnectionSchema>

export const KubernetesServiceConnectionRequestSchema = z
  .object({
    name: z.string().min(1),
    local: z
      .boolean()
      .meta({
        description:
          'If enabled, use the local connection. Required Docker socket/Kubernetes Integration',
      })
      .exactOptional(),
    kubeconfig: z
      .record(z.string(), z.any())
      .meta({
        description:
          'Paste your kubeconfig here. authentik will automatically use the currently selected context.',
      })
      .exactOptional(),
    verify_ssl: z
      .boolean()
      .meta({ description: 'Verify SSL Certificates of the Kubernetes API endpoint' })
      .exactOptional(),
  })
  .meta({ description: 'KubernetesServiceConnection Serializer' })
  .meta({ ref: 'KubernetesServiceConnectionRequest' })

export type KubernetesServiceConnectionRequest = z.infer<
  typeof KubernetesServiceConnectionRequestSchema
>

export const LDAPAPIAccessModeSchema = z
  .enum(['direct', 'cached'])
  .meta({ ref: 'LDAPAPIAccessMode' })

export type LDAPAPIAccessMode = z.infer<typeof LDAPAPIAccessModeSchema>

export const PolicyTestResultSchema = z
  .object({
    passing: z.boolean(),
    messages: z.array(z.string()).meta({ readOnly: true }),
    log_messages: z.array(LogEventSchema).meta({ readOnly: true }),
  })
  .meta({ description: 'result of a policy test' })
  .meta({ ref: 'PolicyTestResult' })

export type PolicyTestResult = z.infer<typeof PolicyTestResultSchema>

export const LDAPCheckAccessSchema = z
  .object({ has_search_permission: z.boolean().exactOptional(), access: PolicyTestResultSchema })
  .meta({ description: "Base serializer class which doesn't implement create/update methods" })
  .meta({ ref: 'LDAPCheckAccess' })

export type LDAPCheckAccess = z.infer<typeof LDAPCheckAccessSchema>

export const LDAPDebugSchema = z
  .object({
    user: z.array(z.record(z.string(), z.any())).meta({ readOnly: true }),
    group: z.array(z.record(z.string(), z.any())).meta({ readOnly: true }),
    membership: z.array(z.record(z.string(), z.any())).meta({ readOnly: true }),
  })
  .meta({ ref: 'LDAPDebug' })

export type LDAPDebug = z.infer<typeof LDAPDebugSchema>

export const LDAPOutpostConfigSchema = z
  .object({
    pk: z.int().meta({ readOnly: true }),
    name: z.string(),
    base_dn: z
      .string()
      .meta({ description: 'DN under which objects are accessible.' })
      .exactOptional(),
    bind_flow_slug: z.string(),
    unbind_flow_slug: z
      .string()
      .nullable()
      .meta({
        description: "Get slug for unbind flow, defaulting to brand's default flow.",
        readOnly: true,
      }),
    application_slug: z
      .string()
      .meta({
        description: 'Prioritize backchannel slug over direct application slug',
        readOnly: true,
      }),
    certificate: z.uuid().nullable().exactOptional(),
    tls_server_name: z.string().exactOptional(),
    uid_start_number: z
      .int()
      .min(-2147483648)
      .max(2147483647)
      .meta({
        description:
          "The start for uidNumbers, this number is added to the user.pk to make sure that the numbers aren't too low for POSIX users. Default is 2000 to ensure that we don't collide with local users uidNumber",
      })
      .exactOptional(),
    gid_start_number: z
      .int()
      .min(-2147483648)
      .max(2147483647)
      .meta({
        description:
          "The start for gidNumbers, this number is added to a number generated from the group.pk to make sure that the numbers aren't too low for POSIX groups. Default is 4000 to ensure that we don't collide with local groups or users primary groups gidNumber",
      })
      .exactOptional(),
    search_mode: LDAPAPIAccessModeSchema.exactOptional(),
    bind_mode: LDAPAPIAccessModeSchema.exactOptional(),
    mfa_support: z
      .boolean()
      .meta({
        description:
          'When enabled, code-based multi-factor authentication can be used by appending a semicolon and the TOTP code to the password. This should only be enabled if all users that will bind to this provider have a TOTP device configured, as otherwise a password may incorrectly be rejected if it contains a semicolon.',
      })
      .exactOptional(),
  })
  .meta({ description: 'LDAPProvider Serializer' })
  .meta({ ref: 'LDAPOutpostConfig' })

export type LDAPOutpostConfig = z.infer<typeof LDAPOutpostConfigSchema>

export const LDAPProviderSchema = z
  .object({
    pk: z.int().meta({ readOnly: true }),
    name: z.string(),
    authentication_flow: z
      .uuid()
      .nullable()
      .meta({
        description:
          'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
      })
      .exactOptional(),
    authorization_flow: z.uuid().meta({ description: 'Flow used when authorizing this provider.' }),
    invalidation_flow: z
      .uuid()
      .meta({ description: 'Flow used ending the session from a provider.' }),
    property_mappings: z.array(z.uuid()).exactOptional(),
    component: z
      .string()
      .meta({
        description: 'Get object component so that we know how to edit the object',
        readOnly: true,
      }),
    assigned_application_slug: z
      .string()
      .nullable()
      .meta({ description: 'Internal application name, used in URLs.', readOnly: true }),
    assigned_application_name: z
      .string()
      .nullable()
      .meta({ description: "Application's display Name.", readOnly: true }),
    assigned_backchannel_application_slug: z
      .string()
      .nullable()
      .meta({ description: 'Internal application name, used in URLs.', readOnly: true }),
    assigned_backchannel_application_name: z
      .string()
      .nullable()
      .meta({ description: "Application's display Name.", readOnly: true }),
    verbose_name: z.string().meta({ description: "Return object's verbose_name", readOnly: true }),
    verbose_name_plural: z
      .string()
      .meta({ description: "Return object's plural verbose_name", readOnly: true }),
    meta_model_name: z.string().meta({ description: 'Return internal model name', readOnly: true }),
    base_dn: z
      .string()
      .meta({ description: 'DN under which objects are accessible.' })
      .exactOptional(),
    certificate: z.uuid().nullable().exactOptional(),
    tls_server_name: z.string().exactOptional(),
    uid_start_number: z
      .int()
      .min(-2147483648)
      .max(2147483647)
      .meta({
        description:
          "The start for uidNumbers, this number is added to the user.pk to make sure that the numbers aren't too low for POSIX users. Default is 2000 to ensure that we don't collide with local users uidNumber",
      })
      .exactOptional(),
    gid_start_number: z
      .int()
      .min(-2147483648)
      .max(2147483647)
      .meta({
        description:
          "The start for gidNumbers, this number is added to a number generated from the group.pk to make sure that the numbers aren't too low for POSIX groups. Default is 4000 to ensure that we don't collide with local groups or users primary groups gidNumber",
      })
      .exactOptional(),
    outpost_set: z.array(z.string()).meta({ readOnly: true }),
    search_mode: LDAPAPIAccessModeSchema.exactOptional(),
    bind_mode: LDAPAPIAccessModeSchema.exactOptional(),
    mfa_support: z
      .boolean()
      .meta({
        description:
          'When enabled, code-based multi-factor authentication can be used by appending a semicolon and the TOTP code to the password. This should only be enabled if all users that will bind to this provider have a TOTP device configured, as otherwise a password may incorrectly be rejected if it contains a semicolon.',
      })
      .exactOptional(),
  })
  .meta({ description: 'LDAPProvider Serializer' })
  .meta({ ref: 'LDAPProvider' })

export type LDAPProvider = z.infer<typeof LDAPProviderSchema>

export const LDAPProviderRequestSchema = z
  .object({
    name: z.string().min(1),
    authentication_flow: z
      .uuid()
      .nullable()
      .meta({
        description:
          'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
      })
      .exactOptional(),
    authorization_flow: z.uuid().meta({ description: 'Flow used when authorizing this provider.' }),
    invalidation_flow: z
      .uuid()
      .meta({ description: 'Flow used ending the session from a provider.' }),
    property_mappings: z.array(z.uuid()).exactOptional(),
    base_dn: z
      .string()
      .min(1)
      .meta({ description: 'DN under which objects are accessible.' })
      .exactOptional(),
    certificate: z.uuid().nullable().exactOptional(),
    tls_server_name: z.string().exactOptional(),
    uid_start_number: z
      .int()
      .min(-2147483648)
      .max(2147483647)
      .meta({
        description:
          "The start for uidNumbers, this number is added to the user.pk to make sure that the numbers aren't too low for POSIX users. Default is 2000 to ensure that we don't collide with local users uidNumber",
      })
      .exactOptional(),
    gid_start_number: z
      .int()
      .min(-2147483648)
      .max(2147483647)
      .meta({
        description:
          "The start for gidNumbers, this number is added to a number generated from the group.pk to make sure that the numbers aren't too low for POSIX groups. Default is 4000 to ensure that we don't collide with local groups or users primary groups gidNumber",
      })
      .exactOptional(),
    search_mode: LDAPAPIAccessModeSchema.exactOptional(),
    bind_mode: LDAPAPIAccessModeSchema.exactOptional(),
    mfa_support: z
      .boolean()
      .meta({
        description:
          'When enabled, code-based multi-factor authentication can be used by appending a semicolon and the TOTP code to the password. This should only be enabled if all users that will bind to this provider have a TOTP device configured, as otherwise a password may incorrectly be rejected if it contains a semicolon.',
      })
      .exactOptional(),
  })
  .meta({ description: 'LDAPProvider Serializer' })
  .meta({ ref: 'LDAPProviderRequest' })

export type LDAPProviderRequest = z.infer<typeof LDAPProviderRequestSchema>

export const ServiceBindMethodEnumSchema = z
  .enum(['simple', 'sasl_external'])
  .meta({ ref: 'ServiceBindMethodEnum' })

export type ServiceBindMethodEnum = z.infer<typeof ServiceBindMethodEnumSchema>

export const LDAPSourceSchema = z
  .object({
    pk: z.uuid().meta({ readOnly: true }),
    name: z.string().meta({ description: "Source's display Name." }),
    slug: z
      .string()
      .regex(/^[-a-zA-Z0-9_]+$/)
      .meta({ description: 'Internal source name, used in URLs.' }),
    enabled: z.boolean().exactOptional(),
    promoted: z
      .boolean()
      .meta({
        description:
          'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
      })
      .exactOptional(),
    authentication_flow: z
      .uuid()
      .nullable()
      .meta({ description: 'Flow to use when authenticating existing users.' })
      .exactOptional(),
    enrollment_flow: z
      .uuid()
      .nullable()
      .meta({ description: 'Flow to use when enrolling new users.' })
      .exactOptional(),
    user_property_mappings: z.array(z.uuid()).exactOptional(),
    group_property_mappings: z.array(z.uuid()).exactOptional(),
    component: z
      .string()
      .meta({
        description: 'Get object component so that we know how to edit the object',
        readOnly: true,
      }),
    verbose_name: z.string().meta({ description: "Return object's verbose_name", readOnly: true }),
    verbose_name_plural: z
      .string()
      .meta({ description: "Return object's plural verbose_name", readOnly: true }),
    meta_model_name: z.string().meta({ description: 'Return internal model name', readOnly: true }),
    policy_engine_mode: PolicyEngineModeSchema.exactOptional(),
    user_matching_mode: UserMatchingModeEnumSchema.meta({
      description:
        'How the source determines if an existing user should be authenticated or a new user enrolled.',
    }).exactOptional(),
    managed: z
      .string()
      .nullable()
      .meta({
        description:
          'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
        readOnly: true,
      }),
    user_path_template: z.string().exactOptional(),
    icon: z.string().exactOptional(),
    icon_url: z.string().meta({ readOnly: true }),
    icon_themed_urls: ThemedUrlsSchema.nullable().meta({ readOnly: true }),
    server_uri: z.url(),
    peer_certificate: z
      .uuid()
      .nullable()
      .meta({
        description:
          "Optionally verify the LDAP Server's Certificate against the CA Chain in this keypair.",
      })
      .exactOptional(),
    client_certificate: z
      .uuid()
      .nullable()
      .meta({
        description: "Client certificate to authenticate against the LDAP Server's Certificate.",
      })
      .exactOptional(),
    bind_cn: z.string().exactOptional(),
    service_bind_method: ServiceBindMethodEnumSchema.meta({
      description: 'Authentication method used for LDAP synchronization and writeback.',
    }).exactOptional(),
    start_tls: z.boolean().exactOptional(),
    sni: z.boolean().exactOptional(),
    base_dn: z.string(),
    additional_user_dn: z
      .string()
      .meta({ description: 'Prepended to Base DN for User-queries.' })
      .exactOptional(),
    additional_group_dn: z
      .string()
      .meta({ description: 'Prepended to Base DN for Group-queries.' })
      .exactOptional(),
    user_object_filter: z
      .string()
      .meta({ description: 'Consider Objects matching this filter to be Users.' })
      .exactOptional(),
    group_object_filter: z
      .string()
      .meta({ description: 'Consider Objects matching this filter to be Groups.' })
      .exactOptional(),
    group_membership_field: z
      .string()
      .meta({ description: 'Field which contains members of a group.' })
      .exactOptional(),
    user_membership_attribute: z
      .string()
      .meta({ description: 'Attribute which matches the value of `group_membership_field`.' })
      .exactOptional(),
    object_uniqueness_field: z
      .string()
      .meta({ description: 'Field which contains a unique Identifier.' })
      .exactOptional(),
    password_login_update_internal_password: z
      .boolean()
      .meta({ description: 'Update internal authentik password when login succeeds with LDAP' })
      .exactOptional(),
    sync_users: z.boolean().exactOptional(),
    sync_users_password: z
      .boolean()
      .meta({
        description:
          'When a user changes their password, sync it back to LDAP. This can only be enabled on a single LDAP source.',
      })
      .exactOptional(),
    sync_groups: z.boolean().exactOptional(),
    sync_parent_group: z.uuid().nullable().exactOptional(),
    connectivity: z
      .record(z.string(), z.record(z.string(), z.string()))
      .nullable()
      .meta({ description: 'Get cached source connectivity', readOnly: true }),
    lookup_groups_from_user: z
      .boolean()
      .meta({
        description:
          'Lookup group membership based on a user attribute instead of a group attribute. This allows nested group resolution on systems like FreeIPA and Active Directory',
      })
      .exactOptional(),
    delete_not_found_objects: z
      .boolean()
      .meta({
        description:
          'Delete authentik users and groups which were previously supplied by this source, but are now missing from it.',
      })
      .exactOptional(),
    sync_outgoing_trigger_mode: SyncOutgoingTriggerModeEnumSchema.meta({
      description: 'When to trigger sync for outgoing providers',
    }).exactOptional(),
    sync_group_hierarchy: z
      .boolean()
      .meta({ description: 'Sync group parentage/hierarchy from LDAP directories.' })
      .exactOptional(),
  })
  .meta({ description: 'LDAP Source Serializer' })
  .meta({ ref: 'LDAPSource' })

export type LDAPSource = z.infer<typeof LDAPSourceSchema>

export const LDAPSourcePropertyMappingSchema = z
  .object({
    pk: z.uuid().meta({ readOnly: true }),
    managed: z
      .string()
      .nullable()
      .meta({
        description:
          'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
      })
      .exactOptional(),
    name: z.string(),
    expression: z.string(),
    component: z
      .string()
      .meta({
        description: "Get object's component so that we know how to edit the object",
        readOnly: true,
      }),
    verbose_name: z.string().meta({ description: "Return object's verbose_name", readOnly: true }),
    verbose_name_plural: z
      .string()
      .meta({ description: "Return object's plural verbose_name", readOnly: true }),
    meta_model_name: z.string().meta({ description: 'Return internal model name', readOnly: true }),
  })
  .meta({ description: 'LDAP PropertyMapping Serializer' })
  .meta({ ref: 'LDAPSourcePropertyMapping' })

export type LDAPSourcePropertyMapping = z.infer<typeof LDAPSourcePropertyMappingSchema>

export const LDAPSourcePropertyMappingRequestSchema = z
  .object({
    managed: z
      .string()
      .min(1)
      .nullable()
      .meta({
        description:
          'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
      })
      .exactOptional(),
    name: z.string().min(1),
    expression: z.string().min(1),
  })
  .meta({ description: 'LDAP PropertyMapping Serializer' })
  .meta({ ref: 'LDAPSourcePropertyMappingRequest' })

export type LDAPSourcePropertyMappingRequest = z.infer<
  typeof LDAPSourcePropertyMappingRequestSchema
>

export const LDAPSourceRequestSchema = z
  .object({
    name: z.string().min(1).meta({ description: "Source's display Name." }),
    slug: z
      .string()
      .regex(/^[-a-zA-Z0-9_]+$/)
      .min(1)
      .meta({ description: 'Internal source name, used in URLs.' }),
    enabled: z.boolean().exactOptional(),
    promoted: z
      .boolean()
      .meta({
        description:
          'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
      })
      .exactOptional(),
    authentication_flow: z
      .uuid()
      .nullable()
      .meta({ description: 'Flow to use when authenticating existing users.' })
      .exactOptional(),
    enrollment_flow: z
      .uuid()
      .nullable()
      .meta({ description: 'Flow to use when enrolling new users.' })
      .exactOptional(),
    user_property_mappings: z.array(z.uuid()).exactOptional(),
    group_property_mappings: z.array(z.uuid()).exactOptional(),
    policy_engine_mode: PolicyEngineModeSchema.exactOptional(),
    user_matching_mode: UserMatchingModeEnumSchema.meta({
      description:
        'How the source determines if an existing user should be authenticated or a new user enrolled.',
    }).exactOptional(),
    user_path_template: z.string().min(1).exactOptional(),
    icon: z.string().exactOptional(),
    server_uri: z.url().min(1),
    peer_certificate: z
      .uuid()
      .nullable()
      .meta({
        description:
          "Optionally verify the LDAP Server's Certificate against the CA Chain in this keypair.",
      })
      .exactOptional(),
    client_certificate: z
      .uuid()
      .nullable()
      .meta({
        description: "Client certificate to authenticate against the LDAP Server's Certificate.",
      })
      .exactOptional(),
    bind_cn: z.string().exactOptional(),
    bind_password: z.string().meta({ writeOnly: true }).exactOptional(),
    service_bind_method: ServiceBindMethodEnumSchema.meta({
      description: 'Authentication method used for LDAP synchronization and writeback.',
    }).exactOptional(),
    start_tls: z.boolean().exactOptional(),
    sni: z.boolean().exactOptional(),
    base_dn: z.string().min(1),
    additional_user_dn: z
      .string()
      .meta({ description: 'Prepended to Base DN for User-queries.' })
      .exactOptional(),
    additional_group_dn: z
      .string()
      .meta({ description: 'Prepended to Base DN for Group-queries.' })
      .exactOptional(),
    user_object_filter: z
      .string()
      .min(1)
      .meta({ description: 'Consider Objects matching this filter to be Users.' })
      .exactOptional(),
    group_object_filter: z
      .string()
      .min(1)
      .meta({ description: 'Consider Objects matching this filter to be Groups.' })
      .exactOptional(),
    group_membership_field: z
      .string()
      .min(1)
      .meta({ description: 'Field which contains members of a group.' })
      .exactOptional(),
    user_membership_attribute: z
      .string()
      .min(1)
      .meta({ description: 'Attribute which matches the value of `group_membership_field`.' })
      .exactOptional(),
    object_uniqueness_field: z
      .string()
      .min(1)
      .meta({ description: 'Field which contains a unique Identifier.' })
      .exactOptional(),
    password_login_update_internal_password: z
      .boolean()
      .meta({ description: 'Update internal authentik password when login succeeds with LDAP' })
      .exactOptional(),
    sync_users: z.boolean().exactOptional(),
    sync_users_password: z
      .boolean()
      .meta({
        description:
          'When a user changes their password, sync it back to LDAP. This can only be enabled on a single LDAP source.',
      })
      .exactOptional(),
    sync_groups: z.boolean().exactOptional(),
    sync_parent_group: z.uuid().nullable().exactOptional(),
    lookup_groups_from_user: z
      .boolean()
      .meta({
        description:
          'Lookup group membership based on a user attribute instead of a group attribute. This allows nested group resolution on systems like FreeIPA and Active Directory',
      })
      .exactOptional(),
    delete_not_found_objects: z
      .boolean()
      .meta({
        description:
          'Delete authentik users and groups which were previously supplied by this source, but are now missing from it.',
      })
      .exactOptional(),
    sync_outgoing_trigger_mode: SyncOutgoingTriggerModeEnumSchema.meta({
      description: 'When to trigger sync for outgoing providers',
    }).exactOptional(),
    sync_group_hierarchy: z
      .boolean()
      .meta({ description: 'Sync group parentage/hierarchy from LDAP directories.' })
      .exactOptional(),
  })
  .meta({ description: 'LDAP Source Serializer' })
  .meta({ ref: 'LDAPSourceRequest' })

export type LDAPSourceRequest = z.infer<typeof LDAPSourceRequestSchema>

export const LangEnumSchema = z
  .enum([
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
  ])
  .meta({ ref: 'LangEnum' })

export type LangEnum = z.infer<typeof LangEnumSchema>

export const LastTaskStatusEnumSchema = z
  .enum([
    'waiting_for_dependencies',
    'queued',
    'consumed',
    'preprocess',
    'running',
    'postprocess',
    'rejected',
    'done',
    'info',
    'warning',
    'error',
  ])
  .meta({ ref: 'LastTaskStatusEnum' })

export type LastTaskStatusEnum = z.infer<typeof LastTaskStatusEnumSchema>

export const LicenseSchema = z
  .object({
    license_uuid: z.uuid().meta({ readOnly: true }),
    name: z.string().meta({ readOnly: true }),
    key: z.string(),
    expiry: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    internal_users: z.int().meta({ readOnly: true }),
    external_users: z.int().meta({ readOnly: true }),
  })
  .meta({ description: 'License Serializer' })
  .meta({ ref: 'License' })

export type License = z.infer<typeof LicenseSchema>

export const LicenseFlagsEnumSchema = z
  .enum(['trial', 'non_production'])
  .meta({ ref: 'LicenseFlagsEnum' })

export type LicenseFlagsEnum = z.infer<typeof LicenseFlagsEnumSchema>

export const LicenseRequestSchema = z
  .object({ key: z.string().min(1) })
  .meta({ description: 'License Serializer' })
  .meta({ ref: 'LicenseRequest' })

export type LicenseRequest = z.infer<typeof LicenseRequestSchema>

export const LicenseSummaryStatusEnumSchema = z
  .enum([
    'unlicensed',
    'valid',
    'expired',
    'expiry_soon',
    'limit_exceeded_admin',
    'limit_exceeded_user',
    'read_only',
  ])
  .meta({ ref: 'LicenseSummaryStatusEnum' })

export type LicenseSummaryStatusEnum = z.infer<typeof LicenseSummaryStatusEnumSchema>

export const LicenseSummarySchema = z
  .object({
    internal_users: z.int(),
    external_users: z.int(),
    status: LicenseSummaryStatusEnumSchema,
    latest_valid: z.iso.datetime({ offset: true }),
    license_flags: z.array(LicenseFlagsEnumSchema),
  })
  .meta({ description: 'Serializer for license status' })
  .meta({ ref: 'LicenseSummary' })

export type LicenseSummary = z.infer<typeof LicenseSummarySchema>

export const LicenseUserCountRangeSchema = z
  .object({
    start: z.iso.datetime({ offset: true }),
    end: z.iso.datetime({ offset: true }),
    interval: z.string().nullable(),
    internal_users_added: z.int(),
    external_users_added: z.int(),
  })
  .meta({ description: 'Counts of active users added within a date range.' })
  .meta({ ref: 'LicenseUserCountRange' })

export type LicenseUserCountRange = z.infer<typeof LicenseUserCountRangeSchema>

export const LicenseUserCountsSchema = z
  .object({
    active_internal_users: z.int(),
    active_external_users: z.int(),
    ranges: z.array(LicenseUserCountRangeSchema),
  })
  .meta({ description: 'Current active user totals and counts for requested date ranges.' })
  .meta({ ref: 'LicenseUserCounts' })

export type LicenseUserCounts = z.infer<typeof LicenseUserCountsSchema>

export const LifecycleIterationStateEnumSchema = z
  .enum(['REVIEWED', 'PENDING', 'OVERDUE', 'CANCELED'])
  .meta({ ref: 'LifecycleIterationStateEnum' })

export type LifecycleIterationStateEnum = z.infer<typeof LifecycleIterationStateEnumSchema>

export const ReviewSchema = z
  .object({
    id: z.uuid().meta({ readOnly: true }),
    iteration: z.uuid(),
    reviewer: PartialUserSchema.meta({ readOnly: true }),
    timestamp: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    note: z.string().nullable().exactOptional(),
  })
  .meta({
    description:
      'Mixin to validate that a valid enterprise license\nexists before allowing to save the object',
  })
  .meta({ ref: 'Review' })

export type Review = z.infer<typeof ReviewSchema>

export const RelatedRuleSchema = z
  .object({
    id: z.uuid().exactOptional(),
    name: z.string(),
    reviewer_groups: z.array(PartialGroupSchema).meta({ readOnly: true }),
    min_reviewers: z.int().meta({ readOnly: true }),
    reviewers: z.array(PartialUserSchema).meta({ readOnly: true }),
  })
  .meta({
    description:
      'Mixin to validate that a valid enterprise license\nexists before allowing to save the object',
  })
  .meta({ ref: 'RelatedRule' })

export type RelatedRule = z.infer<typeof RelatedRuleSchema>

export const LifecycleIterationSchema = z
  .object({
    id: z.uuid().meta({ readOnly: true }),
    content_type: ContentTypeEnumSchema,
    object_id: z.string().meta({ readOnly: true }),
    object_verbose: z.string().meta({ readOnly: true }),
    object_admin_url: z.string().meta({ readOnly: true }),
    state: LifecycleIterationStateEnumSchema.meta({ readOnly: true }),
    opened_on: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    grace_period_end: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    next_review_date: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    reviews: z.array(ReviewSchema).meta({ readOnly: true }),
    rule: RelatedRuleSchema.meta({ readOnly: true }),
    user_can_review: z.boolean().meta({ readOnly: true }),
  })
  .meta({
    description:
      'Mixin to validate that a valid enterprise license\nexists before allowing to save the object',
  })
  .meta({ ref: 'LifecycleIteration' })

export type LifecycleIteration = z.infer<typeof LifecycleIterationSchema>

export const LifecycleIterationRequestSchema = z
  .object({ content_type: ContentTypeEnumSchema })
  .meta({
    description:
      'Mixin to validate that a valid enterprise license\nexists before allowing to save the object',
  })
  .meta({ ref: 'LifecycleIterationRequest' })

export type LifecycleIterationRequest = z.infer<typeof LifecycleIterationRequestSchema>

export const LifecycleRuleSchema = z
  .object({
    id: z.uuid().meta({ readOnly: true }),
    name: z.string(),
    content_type: ContentTypeEnumSchema,
    object_id: z.string().nullable().exactOptional(),
    interval: z.string().exactOptional(),
    grace_period: z.string().exactOptional(),
    reviewer_groups: z.array(z.uuid()).exactOptional(),
    reviewer_groups_obj: z.array(PartialGroupSchema).meta({ readOnly: true }),
    min_reviewers: z.int().min(0).max(32767).exactOptional(),
    min_reviewers_is_per_group: z.boolean().exactOptional(),
    reviewers: z.array(z.uuid()),
    reviewers_obj: z.array(PartialUserSchema).meta({ readOnly: true }),
    notification_transports: z
      .array(z.uuid())
      .meta({
        description:
          'Select which transports should be used to notify the reviewers. If none are selected, the notification will only be shown in the authentik UI.',
      })
      .exactOptional(),
    target_verbose: z.string().meta({ readOnly: true }),
  })
  .meta({
    description:
      'Mixin to validate that a valid enterprise license\nexists before allowing to save the object',
  })
  .meta({ ref: 'LifecycleRule' })

export type LifecycleRule = z.infer<typeof LifecycleRuleSchema>

export const LifecycleRuleRequestSchema = z
  .object({
    name: z.string().min(1),
    content_type: ContentTypeEnumSchema,
    object_id: z.string().min(1).nullable().exactOptional(),
    interval: z.string().min(1).exactOptional(),
    grace_period: z.string().min(1).exactOptional(),
    reviewer_groups: z.array(z.uuid()).exactOptional(),
    min_reviewers: z.int().min(0).max(32767).exactOptional(),
    min_reviewers_is_per_group: z.boolean().exactOptional(),
    reviewers: z.array(z.uuid()),
    notification_transports: z
      .array(z.uuid())
      .meta({
        description:
          'Select which transports should be used to notify the reviewers. If none are selected, the notification will only be shown in the authentik UI.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Mixin to validate that a valid enterprise license\nexists before allowing to save the object',
  })
  .meta({ ref: 'LifecycleRuleRequest' })

export type LifecycleRuleRequest = z.infer<typeof LifecycleRuleRequestSchema>

export const LinkSchema = z
  .object({ link: z.string() })
  .meta({ description: 'Returns a single link' })
  .meta({ ref: 'Link' })

export type Link = z.infer<typeof LinkSchema>

export const MDMConfigRequestSchema = z
  .object({ platform: DeviceFactsOSFamilySchema, enrollment_token: z.uuid() })
  .meta({ description: "Base serializer class which doesn't implement create/update methods" })
  .meta({ ref: 'MDMConfigRequest' })

export type MDMConfigRequest = z.infer<typeof MDMConfigRequestSchema>

export const MDMConfigResponseSchema = z
  .object({ config: z.string(), mime_type: z.string(), filename: z.string() })
  .meta({ description: "Base serializer class which doesn't implement create/update methods" })
  .meta({ ref: 'MDMConfigResponse' })

export type MDMConfigResponse = z.infer<typeof MDMConfigResponseSchema>

export const MatchingModeEnumSchema = z.enum(['strict', 'regex']).meta({ ref: 'MatchingModeEnum' })

export type MatchingModeEnum = z.infer<typeof MatchingModeEnumSchema>

export const MicrosoftEntraProviderSchema = z
  .object({
    pk: z.int().meta({ readOnly: true }),
    name: z.string(),
    property_mappings: z.array(z.uuid()).exactOptional(),
    property_mappings_group: z
      .array(z.uuid())
      .meta({ description: 'Property mappings used for group creation/updating.' })
      .exactOptional(),
    component: z
      .string()
      .meta({
        description: 'Get object component so that we know how to edit the object',
        readOnly: true,
      }),
    assigned_backchannel_application_slug: z
      .string()
      .nullable()
      .meta({ description: 'Internal application name, used in URLs.', readOnly: true }),
    assigned_backchannel_application_name: z
      .string()
      .nullable()
      .meta({ description: "Application's display Name.", readOnly: true }),
    verbose_name: z.string().meta({ description: "Return object's verbose_name", readOnly: true }),
    verbose_name_plural: z
      .string()
      .meta({ description: "Return object's plural verbose_name", readOnly: true }),
    meta_model_name: z.string().meta({ description: 'Return internal model name', readOnly: true }),
    client_id: z.string(),
    tenant_id: z.string(),
    exclude_users_service_account: z.boolean().exactOptional(),
    group_filters: z
      .array(z.uuid())
      .meta({ description: 'Group filters used to define sync-scope for groups.' })
      .exactOptional(),
    user_delete_action: OutgoingSyncDeleteActionSchema.exactOptional(),
    group_delete_action: OutgoingSyncDeleteActionSchema.exactOptional(),
    sync_page_size: z
      .int()
      .min(1)
      .max(2147483647)
      .meta({ description: 'Controls the number of objects synced in a single task' })
      .exactOptional(),
    discovery_enabled: z
      .boolean()
      .meta({
        description:
          'When enabled, authentik will attempt to discover existing resources in the remote system.',
      })
      .exactOptional(),
    sync_page_timeout: z
      .string()
      .meta({ description: 'Timeout for synchronization of a single page' })
      .exactOptional(),
    dry_run: z
      .boolean()
      .meta({
        description:
          'When enabled, provider will not modify or create objects in the remote system.',
      })
      .exactOptional(),
  })
  .meta({ description: 'MicrosoftEntraProvider Serializer' })
  .meta({ ref: 'MicrosoftEntraProvider' })

export type MicrosoftEntraProvider = z.infer<typeof MicrosoftEntraProviderSchema>

export const MicrosoftEntraProviderGroupSchema = z
  .object({
    id: z.uuid().meta({ readOnly: true }),
    microsoft_id: z.string(),
    group: z.uuid(),
    group_obj: PartialGroupSchema.meta({ readOnly: true }),
    provider: z.int(),
    attributes: z.record(z.string(), z.any()).meta({ readOnly: true }),
  })
  .meta({ description: 'MicrosoftEntraProviderGroup Serializer' })
  .meta({ ref: 'MicrosoftEntraProviderGroup' })

export type MicrosoftEntraProviderGroup = z.infer<typeof MicrosoftEntraProviderGroupSchema>

export const MicrosoftEntraProviderGroupRequestSchema = z
  .object({ microsoft_id: z.string().min(1), group: z.uuid(), provider: z.int() })
  .meta({ description: 'MicrosoftEntraProviderGroup Serializer' })
  .meta({ ref: 'MicrosoftEntraProviderGroupRequest' })

export type MicrosoftEntraProviderGroupRequest = z.infer<
  typeof MicrosoftEntraProviderGroupRequestSchema
>

export const MicrosoftEntraProviderMappingSchema = z
  .object({
    pk: z.uuid().meta({ readOnly: true }),
    managed: z
      .string()
      .nullable()
      .meta({
        description:
          'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
      })
      .exactOptional(),
    name: z.string(),
    expression: z.string(),
    component: z
      .string()
      .meta({
        description: "Get object's component so that we know how to edit the object",
        readOnly: true,
      }),
    verbose_name: z.string().meta({ description: "Return object's verbose_name", readOnly: true }),
    verbose_name_plural: z
      .string()
      .meta({ description: "Return object's plural verbose_name", readOnly: true }),
    meta_model_name: z.string().meta({ description: 'Return internal model name', readOnly: true }),
  })
  .meta({ description: 'MicrosoftEntraProviderMapping Serializer' })
  .meta({ ref: 'MicrosoftEntraProviderMapping' })

export type MicrosoftEntraProviderMapping = z.infer<typeof MicrosoftEntraProviderMappingSchema>

export const MicrosoftEntraProviderMappingRequestSchema = z
  .object({
    managed: z
      .string()
      .min(1)
      .nullable()
      .meta({
        description:
          'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
      })
      .exactOptional(),
    name: z.string().min(1),
    expression: z.string().min(1),
  })
  .meta({ description: 'MicrosoftEntraProviderMapping Serializer' })
  .meta({ ref: 'MicrosoftEntraProviderMappingRequest' })

export type MicrosoftEntraProviderMappingRequest = z.infer<
  typeof MicrosoftEntraProviderMappingRequestSchema
>

export const MicrosoftEntraProviderRequestSchema = z
  .object({
    name: z.string().min(1),
    property_mappings: z.array(z.uuid()).exactOptional(),
    property_mappings_group: z
      .array(z.uuid())
      .meta({ description: 'Property mappings used for group creation/updating.' })
      .exactOptional(),
    client_id: z.string().min(1),
    client_secret: z.string().min(1).meta({ writeOnly: true }),
    tenant_id: z.string().min(1),
    exclude_users_service_account: z.boolean().exactOptional(),
    group_filters: z
      .array(z.uuid())
      .meta({ description: 'Group filters used to define sync-scope for groups.' })
      .exactOptional(),
    user_delete_action: OutgoingSyncDeleteActionSchema.exactOptional(),
    group_delete_action: OutgoingSyncDeleteActionSchema.exactOptional(),
    sync_page_size: z
      .int()
      .min(1)
      .max(2147483647)
      .meta({ description: 'Controls the number of objects synced in a single task' })
      .exactOptional(),
    discovery_enabled: z
      .boolean()
      .meta({
        description:
          'When enabled, authentik will attempt to discover existing resources in the remote system.',
      })
      .exactOptional(),
    sync_page_timeout: z
      .string()
      .min(1)
      .meta({ description: 'Timeout for synchronization of a single page' })
      .exactOptional(),
    dry_run: z
      .boolean()
      .meta({
        description:
          'When enabled, provider will not modify or create objects in the remote system.',
      })
      .exactOptional(),
  })
  .meta({ description: 'MicrosoftEntraProvider Serializer' })
  .meta({ ref: 'MicrosoftEntraProviderRequest' })

export type MicrosoftEntraProviderRequest = z.infer<typeof MicrosoftEntraProviderRequestSchema>

export const MicrosoftEntraProviderUserSchema = z
  .object({
    id: z.uuid().meta({ readOnly: true }),
    microsoft_id: z.string(),
    user: z.int(),
    user_obj: PartialUserSchema.meta({ readOnly: true }),
    provider: z.int(),
    attributes: z.record(z.string(), z.any()).meta({ readOnly: true }),
  })
  .meta({ description: 'MicrosoftEntraProviderUser Serializer' })
  .meta({ ref: 'MicrosoftEntraProviderUser' })

export type MicrosoftEntraProviderUser = z.infer<typeof MicrosoftEntraProviderUserSchema>

export const MicrosoftEntraProviderUserRequestSchema = z
  .object({ microsoft_id: z.string().min(1), user: z.int(), provider: z.int() })
  .meta({ description: 'MicrosoftEntraProviderUser Serializer' })
  .meta({ ref: 'MicrosoftEntraProviderUserRequest' })

export type MicrosoftEntraProviderUserRequest = z.infer<
  typeof MicrosoftEntraProviderUserRequestSchema
>

export const MicrosoftIntuneConnectorSchema = z
  .object({
    connector_uuid: z.uuid().exactOptional(),
    name: z.string(),
    enabled: z.boolean().exactOptional(),
    component: z
      .string()
      .meta({
        description: 'Get object component so that we know how to edit the object',
        readOnly: true,
      }),
    verbose_name: z.string().meta({ description: "Return object's verbose_name", readOnly: true }),
    verbose_name_plural: z
      .string()
      .meta({ description: "Return object's plural verbose_name", readOnly: true }),
    meta_model_name: z.string().meta({ description: 'Return internal model name', readOnly: true }),
    client_id: z.string(),
    tenant_id: z.string(),
    certificate_authorities: z
      .array(z.uuid())
      .meta({
        description:
          'Certificate authorities which issue device certificates via Intune (Cloud PKI, SCEP or PKCS profiles), used by the endpoint stage to validate certificates. This option has a higher priority than the `client_certificate` option on `Brand`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'MicrosoftIntuneConnector Serializer' })
  .meta({ ref: 'MicrosoftIntuneConnector' })

export type MicrosoftIntuneConnector = z.infer<typeof MicrosoftIntuneConnectorSchema>

export const MicrosoftIntuneConnectorRequestSchema = z
  .object({
    connector_uuid: z.uuid().exactOptional(),
    name: z.string().min(1),
    enabled: z.boolean().exactOptional(),
    client_id: z.string().min(1),
    client_secret: z.string().min(1).meta({ writeOnly: true }),
    tenant_id: z.string().min(1),
    certificate_authorities: z
      .array(z.uuid())
      .meta({
        description:
          'Certificate authorities which issue device certificates via Intune (Cloud PKI, SCEP or PKCS profiles), used by the endpoint stage to validate certificates. This option has a higher priority than the `client_certificate` option on `Brand`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'MicrosoftIntuneConnector Serializer' })
  .meta({ ref: 'MicrosoftIntuneConnectorRequest' })

export type MicrosoftIntuneConnectorRequest = z.infer<typeof MicrosoftIntuneConnectorRequestSchema>

export const UserAttributeEnumSchema = z
  .enum(['username', 'email'])
  .meta({ ref: 'UserAttributeEnum' })

export type UserAttributeEnum = z.infer<typeof UserAttributeEnumSchema>

export const MutualTLSStageSchema = z
  .object({
    pk: z.uuid().meta({ readOnly: true }),
    name: z.string(),
    component: z
      .string()
      .meta({
        description: 'Get object type so that we know how to edit the object',
        readOnly: true,
      }),
    verbose_name: z.string().meta({ description: "Return object's verbose_name", readOnly: true }),
    verbose_name_plural: z
      .string()
      .meta({ description: "Return object's plural verbose_name", readOnly: true }),
    meta_model_name: z.string().meta({ description: 'Return internal model name', readOnly: true }),
    flow_set: z.array(FlowSetSchema).meta({ readOnly: true }),
    mode: StageModeEnumSchema,
    certificate_authorities: z
      .array(z.uuid())
      .meta({
        description:
          'Configure certificate authorities to validate the certificate against. This option has a higher priority than the `client_certificate` option on `Brand`.',
      })
      .exactOptional(),
    cert_attribute: CertAttributeEnumSchema,
    user_attribute: UserAttributeEnumSchema,
  })
  .meta({ description: 'MutualTLSStage Serializer' })
  .meta({ ref: 'MutualTLSStage' })

export type MutualTLSStage = z.infer<typeof MutualTLSStageSchema>

export const MutualTLSStageRequestSchema = z
  .object({
    name: z.string().min(1),
    mode: StageModeEnumSchema,
    certificate_authorities: z
      .array(z.uuid())
      .meta({
        description:
          'Configure certificate authorities to validate the certificate against. This option has a higher priority than the `client_certificate` option on `Brand`.',
      })
      .exactOptional(),
    cert_attribute: CertAttributeEnumSchema,
    user_attribute: UserAttributeEnumSchema,
  })
  .meta({ description: 'MutualTLSStage Serializer' })
  .meta({ ref: 'MutualTLSStageRequest' })

export type MutualTLSStageRequest = z.infer<typeof MutualTLSStageRequestSchema>

export const NetworkBindingEnumSchema = z
  .enum(['no_binding', 'bind_asn', 'bind_asn_network', 'bind_asn_network_ip'])
  .meta({ ref: 'NetworkBindingEnum' })

export type NetworkBindingEnum = z.infer<typeof NetworkBindingEnumSchema>

export const SeverityEnumSchema = z
  .enum(['notice', 'warning', 'alert'])
  .meta({ ref: 'SeverityEnum' })

export type SeverityEnum = z.infer<typeof SeverityEnumSchema>

export const NotificationSchema = z
  .object({
    pk: z.uuid().meta({ readOnly: true }),
    severity: SeverityEnumSchema.meta({ readOnly: true }),
    body: z.string().meta({ readOnly: true }),
    hyperlink: z.string().max(4096).nullable().exactOptional(),
    hyperlink_label: z.string().nullable().exactOptional(),
    created: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    event: EventSchema.exactOptional(),
    seen: z.boolean().exactOptional(),
  })
  .meta({ description: 'Notification Serializer' })
  .meta({ ref: 'Notification' })

export type Notification = z.infer<typeof NotificationSchema>

export const NotificationModeEnumSchema = z
  .enum(['all', 'direct', 'random_min_reviewers'])
  .meta({ ref: 'NotificationModeEnum' })

export type NotificationModeEnum = z.infer<typeof NotificationModeEnumSchema>

export const NotificationRequestSchema = z
  .object({
    hyperlink: z.string().max(4096).nullable().exactOptional(),
    hyperlink_label: z.string().nullable().exactOptional(),
    event: EventRequestSchema.exactOptional(),
    seen: z.boolean().exactOptional(),
  })
  .meta({ description: 'Notification Serializer' })
  .meta({ ref: 'NotificationRequest' })

export type NotificationRequest = z.infer<typeof NotificationRequestSchema>

export const NotificationRuleSchema = z
  .object({
    pk: z.uuid().meta({ readOnly: true }),
    name: z.string(),
    transports: z
      .array(z.uuid())
      .meta({
        description:
          'Select which transports should be used to notify the user. If none are selected, the notification will only be shown in the authentik UI.',
      })
      .exactOptional(),
    severity: SeverityEnumSchema.meta({
      description: 'Controls which severity level the created notifications will have.',
    }).exactOptional(),
    destination_group: z
      .uuid()
      .nullable()
      .meta({
        description:
          "Define which group of users this notification should be sent and shown to. If left empty, Notification won't ben sent.",
      })
      .exactOptional(),
    destination_group_obj: GroupSchema.nullable().meta({ readOnly: true }),
    destination_event_user: z
      .boolean()
      .meta({
        description:
          'When enabled, notification will be sent to user the user that triggered the event.When destination_group is configured, notification is sent to both.',
      })
      .exactOptional(),
  })
  .meta({ description: 'NotificationRule Serializer' })
  .meta({ ref: 'NotificationRule' })

export type NotificationRule = z.infer<typeof NotificationRuleSchema>

export const NotificationRuleRequestSchema = z
  .object({
    name: z.string().min(1),
    transports: z
      .array(z.uuid())
      .meta({
        description:
          'Select which transports should be used to notify the user. If none are selected, the notification will only be shown in the authentik UI.',
      })
      .exactOptional(),
    severity: SeverityEnumSchema.meta({
      description: 'Controls which severity level the created notifications will have.',
    }).exactOptional(),
    destination_group: z
      .uuid()
      .nullable()
      .meta({
        description:
          "Define which group of users this notification should be sent and shown to. If left empty, Notification won't ben sent.",
      })
      .exactOptional(),
    destination_event_user: z
      .boolean()
      .meta({
        description:
          'When enabled, notification will be sent to user the user that triggered the event.When destination_group is configured, notification is sent to both.',
      })
      .exactOptional(),
  })
  .meta({ description: 'NotificationRule Serializer' })
  .meta({ ref: 'NotificationRuleRequest' })

export type NotificationRuleRequest = z.infer<typeof NotificationRuleRequestSchema>

export const TransportModeEnumSchema = z
  .enum(['local', 'webhook', 'webhook_slack', 'email'])
  .meta({ ref: 'TransportModeEnum' })

export type TransportModeEnum = z.infer<typeof TransportModeEnumSchema>

export const NotificationTransportSchema = z
  .object({
    pk: z.uuid().meta({ readOnly: true }),
    name: z.string(),
    mode: TransportModeEnumSchema.exactOptional(),
    mode_verbose: z
      .string()
      .meta({ description: 'Return selected mode with a UI Label', readOnly: true }),
    webhook_url: z.url().exactOptional(),
    webhook_ca: z
      .uuid()
      .nullable()
      .meta({
        description:
          'When set, the selected certificate is used to validate the certificate of the webhook server.',
      })
      .exactOptional(),
    webhook_mapping_body: z
      .uuid()
      .nullable()
      .meta({
        description:
          'Customize the body of the request. Mapping should return data that is JSON-serializable.',
      })
      .exactOptional(),
    webhook_mapping_headers: z
      .uuid()
      .nullable()
      .meta({
        description:
          'Configure additional headers to be sent. Mapping should return a dictionary of key-value pairs',
      })
      .exactOptional(),
    email_subject_prefix: z.string().exactOptional(),
    email_template: z.string().exactOptional(),
    send_once: z
      .boolean()
      .meta({
        description:
          'Only send notification once, for example when sending a webhook into a chat channel.',
      })
      .exactOptional(),
  })
  .meta({ description: 'NotificationTransport Serializer' })
  .meta({ ref: 'NotificationTransport' })

export type NotificationTransport = z.infer<typeof NotificationTransportSchema>

export const NotificationTransportRequestSchema = z
  .object({
    name: z.string().min(1),
    mode: TransportModeEnumSchema.exactOptional(),
    webhook_url: z.url().exactOptional(),
    webhook_ca: z
      .uuid()
      .nullable()
      .meta({
        description:
          'When set, the selected certificate is used to validate the certificate of the webhook server.',
      })
      .exactOptional(),
    webhook_mapping_body: z
      .uuid()
      .nullable()
      .meta({
        description:
          'Customize the body of the request. Mapping should return data that is JSON-serializable.',
      })
      .exactOptional(),
    webhook_mapping_headers: z
      .uuid()
      .nullable()
      .meta({
        description:
          'Configure additional headers to be sent. Mapping should return a dictionary of key-value pairs',
      })
      .exactOptional(),
    email_subject_prefix: z.string().exactOptional(),
    email_template: z.string().min(1).exactOptional(),
    send_once: z
      .boolean()
      .meta({
        description:
          'Only send notification once, for example when sending a webhook into a chat channel.',
      })
      .exactOptional(),
  })
  .meta({ description: 'NotificationTransport Serializer' })
  .meta({ ref: 'NotificationTransportRequest' })

export type NotificationTransportRequest = z.infer<typeof NotificationTransportRequestSchema>

export const NotificationTransportTestSchema = z
  .object({ messages: z.array(z.string()) })
  .meta({ description: 'Notification test serializer' })
  .meta({ ref: 'NotificationTransportTest' })

export type NotificationTransportTest = z.infer<typeof NotificationTransportTestSchema>

export const NotificationWebhookMappingSchema = z
  .object({ pk: z.uuid().meta({ readOnly: true }), name: z.string(), expression: z.string() })
  .meta({ description: 'NotificationWebhookMapping Serializer' })
  .meta({ ref: 'NotificationWebhookMapping' })

export type NotificationWebhookMapping = z.infer<typeof NotificationWebhookMappingSchema>

export const NotificationWebhookMappingRequestSchema = z
  .object({ name: z.string().min(1), expression: z.string().min(1) })
  .meta({ description: 'NotificationWebhookMapping Serializer' })
  .meta({ ref: 'NotificationWebhookMappingRequest' })

export type NotificationWebhookMappingRequest = z.infer<
  typeof NotificationWebhookMappingRequestSchema
>

export const OAuth2DynamicClientRegistrationSchema = z
  .object({
    pbm_uuid: z.uuid().meta({ readOnly: true }),
    provider: z.int(),
    default_application_group: z
      .string()
      .meta({ description: 'Group to assign to automatically created applications.' })
      .exactOptional(),
    override_authorization_flow: z
      .uuid()
      .nullable()
      .meta({ description: 'Authorization flow applied to dynamically registered clients.' })
      .exactOptional(),
    override_invalidation_flow: z.uuid().nullable().exactOptional(),
    override_property_mappings: z
      .array(z.uuid())
      .meta({ description: 'Scope mappings applied to dynamically registered clients.' })
      .exactOptional(),
    access_token_validity: z
      .string()
      .meta({
        description:
          'Maximum access token validity for registered clients (Format: hours=1;minutes=2;seconds=3).',
      })
      .exactOptional(),
    refresh_token_validity: z
      .string()
      .meta({
        description:
          'Maximum refresh token validity for registered clients (Format: hours=1;minutes=2;seconds=3).',
      })
      .exactOptional(),
    allowed_grant_types: z
      .array(GrantTypeEnumSchema)
      .meta({ description: 'If empty, all grant types are allowed.' })
      .exactOptional(),
    policy_engine_mode: PolicyEngineModeSchema.exactOptional(),
  })
  .meta({ description: 'Serializer for OAuth2DynamicClientRegistration' })
  .meta({ ref: 'OAuth2DynamicClientRegistration' })

export type OAuth2DynamicClientRegistration = z.infer<typeof OAuth2DynamicClientRegistrationSchema>

export const OAuth2DynamicClientRegistrationRequestSchema = z
  .object({
    provider: z.int(),
    default_application_group: z
      .string()
      .meta({ description: 'Group to assign to automatically created applications.' })
      .exactOptional(),
    override_authorization_flow: z
      .uuid()
      .nullable()
      .meta({ description: 'Authorization flow applied to dynamically registered clients.' })
      .exactOptional(),
    override_invalidation_flow: z.uuid().nullable().exactOptional(),
    override_property_mappings: z
      .array(z.uuid())
      .meta({ description: 'Scope mappings applied to dynamically registered clients.' })
      .exactOptional(),
    access_token_validity: z
      .string()
      .min(1)
      .meta({
        description:
          'Maximum access token validity for registered clients (Format: hours=1;minutes=2;seconds=3).',
      })
      .exactOptional(),
    refresh_token_validity: z
      .string()
      .min(1)
      .meta({
        description:
          'Maximum refresh token validity for registered clients (Format: hours=1;minutes=2;seconds=3).',
      })
      .exactOptional(),
    allowed_grant_types: z
      .array(GrantTypeEnumSchema)
      .meta({ description: 'If empty, all grant types are allowed.' })
      .exactOptional(),
    policy_engine_mode: PolicyEngineModeSchema.exactOptional(),
  })
  .meta({ description: 'Serializer for OAuth2DynamicClientRegistration' })
  .meta({ ref: 'OAuth2DynamicClientRegistrationRequest' })

export type OAuth2DynamicClientRegistrationRequest = z.infer<
  typeof OAuth2DynamicClientRegistrationRequestSchema
>

export const RedirectURITypeEnumSchema = z
  .enum(['authorization', 'logout'])
  .meta({ ref: 'RedirectURITypeEnum' })

export type RedirectURITypeEnum = z.infer<typeof RedirectURITypeEnumSchema>

export const RedirectURISchema = z
  .object({
    matching_mode: MatchingModeEnumSchema,
    url: z.string(),
    redirect_uri_type: RedirectURITypeEnumSchema.default('authorization').exactOptional(),
  })
  .meta({ description: 'A single allowed redirect URI entry' })
  .meta({ ref: 'RedirectURI' })

export type RedirectURI = z.infer<typeof RedirectURISchema>

export const OAuth2ProviderLogoutMethodEnumSchema = z
  .enum(['backchannel', 'frontchannel'])
  .meta({ ref: 'OAuth2ProviderLogoutMethodEnum' })

export type OAuth2ProviderLogoutMethodEnum = z.infer<typeof OAuth2ProviderLogoutMethodEnumSchema>

export const SubModeEnumSchema = z
  .enum(['hashed_user_id', 'user_id', 'user_uuid', 'user_username', 'user_email', 'user_upn'])
  .meta({ ref: 'SubModeEnum' })

export type SubModeEnum = z.infer<typeof SubModeEnumSchema>

export const OAuth2ProviderSchema = z
  .object({
    pk: z.int().meta({ readOnly: true }),
    name: z.string(),
    authentication_flow: z
      .uuid()
      .nullable()
      .meta({
        description:
          'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
      })
      .exactOptional(),
    authorization_flow: z.uuid().meta({ description: 'Flow used when authorizing this provider.' }),
    invalidation_flow: z
      .uuid()
      .meta({ description: 'Flow used ending the session from a provider.' }),
    property_mappings: z.array(z.uuid()).exactOptional(),
    component: z
      .string()
      .meta({
        description: 'Get object component so that we know how to edit the object',
        readOnly: true,
      }),
    assigned_application_slug: z
      .string()
      .nullable()
      .meta({ description: 'Internal application name, used in URLs.', readOnly: true }),
    assigned_application_name: z
      .string()
      .nullable()
      .meta({ description: "Application's display Name.", readOnly: true }),
    assigned_backchannel_application_slug: z
      .string()
      .nullable()
      .meta({ description: 'Internal application name, used in URLs.', readOnly: true }),
    assigned_backchannel_application_name: z
      .string()
      .nullable()
      .meta({ description: "Application's display Name.", readOnly: true }),
    verbose_name: z.string().meta({ description: "Return object's verbose_name", readOnly: true }),
    verbose_name_plural: z
      .string()
      .meta({ description: "Return object's plural verbose_name", readOnly: true }),
    meta_model_name: z.string().meta({ description: 'Return internal model name', readOnly: true }),
    client_type: ClientTypeEnumSchema.meta({
      description:
        'Confidential clients are capable of maintaining the confidentiality of their credentials. Public clients are incapable',
    }).exactOptional(),
    grant_types: z.array(GrantTypeEnumSchema).exactOptional(),
    client_id: z.string().max(255).exactOptional(),
    client_secret: z.string().max(255).exactOptional(),
    access_code_validity: z
      .string()
      .meta({
        description:
          'Access codes not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
      })
      .exactOptional(),
    access_token_validity: z
      .string()
      .meta({
        description:
          'Tokens not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
      })
      .exactOptional(),
    refresh_token_validity: z
      .string()
      .meta({
        description:
          'Tokens not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
      })
      .exactOptional(),
    refresh_token_threshold: z
      .string()
      .meta({
        description:
          'When refreshing a token, if the refresh token is valid for less than this duration, it will be renewed. When set to seconds=0, token will always be renewed. (Format: hours=1;minutes=2;seconds=3).',
      })
      .exactOptional(),
    include_claims_in_id_token: z
      .boolean()
      .meta({
        description:
          "Include User claims from scopes in the id_token, for applications that don't access the userinfo endpoint.",
      })
      .exactOptional(),
    signing_key: z
      .uuid()
      .nullable()
      .meta({ description: 'Key used to sign the tokens.' })
      .exactOptional(),
    encryption_key: z
      .uuid()
      .nullable()
      .meta({
        description:
          'Key used to encrypt the tokens. When set, tokens will be encrypted and returned as JWEs.',
      })
      .exactOptional(),
    redirect_uris: z.array(RedirectURISchema),
    logout_uri: z.url().exactOptional(),
    logout_method: OAuth2ProviderLogoutMethodEnumSchema.meta({
      description:
        'Backchannel logs out with server to server calls. Frontchannel uses iframes in your browser',
    }).exactOptional(),
    sub_mode: SubModeEnumSchema.meta({
      description:
        'Configure what data should be used as unique User Identifier. For most cases, the default should be fine.',
    }).exactOptional(),
    issuer_mode: IssuerModeEnumSchema.meta({
      description: 'Configure how the issuer field of the ID Token should be filled.',
    }).exactOptional(),
    jwt_federation_sources: z.array(z.uuid()).exactOptional(),
    jwt_federation_providers: z.array(z.int()).exactOptional(),
  })
  .meta({ description: 'OAuth2Provider Serializer' })
  .meta({ ref: 'OAuth2Provider' })

export type OAuth2Provider = z.infer<typeof OAuth2ProviderSchema>

export const RedirectURIRequestSchema = z
  .object({
    matching_mode: MatchingModeEnumSchema,
    url: z.string().min(1),
    redirect_uri_type: RedirectURITypeEnumSchema.default('authorization').exactOptional(),
  })
  .meta({ description: 'A single allowed redirect URI entry' })
  .meta({ ref: 'RedirectURIRequest' })

export type RedirectURIRequest = z.infer<typeof RedirectURIRequestSchema>

export const OAuth2ProviderRequestSchema = z
  .object({
    name: z.string().min(1),
    authentication_flow: z
      .uuid()
      .nullable()
      .meta({
        description:
          'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
      })
      .exactOptional(),
    authorization_flow: z.uuid().meta({ description: 'Flow used when authorizing this provider.' }),
    invalidation_flow: z
      .uuid()
      .meta({ description: 'Flow used ending the session from a provider.' }),
    property_mappings: z.array(z.uuid()).exactOptional(),
    client_type: ClientTypeEnumSchema.meta({
      description:
        'Confidential clients are capable of maintaining the confidentiality of their credentials. Public clients are incapable',
    }).exactOptional(),
    grant_types: z.array(GrantTypeEnumSchema).exactOptional(),
    client_id: z.string().min(1).max(255).exactOptional(),
    client_secret: z.string().max(255).exactOptional(),
    access_code_validity: z
      .string()
      .min(1)
      .meta({
        description:
          'Access codes not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
      })
      .exactOptional(),
    access_token_validity: z
      .string()
      .min(1)
      .meta({
        description:
          'Tokens not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
      })
      .exactOptional(),
    refresh_token_validity: z
      .string()
      .min(1)
      .meta({
        description:
          'Tokens not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
      })
      .exactOptional(),
    refresh_token_threshold: z
      .string()
      .min(1)
      .meta({
        description:
          'When refreshing a token, if the refresh token is valid for less than this duration, it will be renewed. When set to seconds=0, token will always be renewed. (Format: hours=1;minutes=2;seconds=3).',
      })
      .exactOptional(),
    include_claims_in_id_token: z
      .boolean()
      .meta({
        description:
          "Include User claims from scopes in the id_token, for applications that don't access the userinfo endpoint.",
      })
      .exactOptional(),
    signing_key: z
      .uuid()
      .nullable()
      .meta({ description: 'Key used to sign the tokens.' })
      .exactOptional(),
    encryption_key: z
      .uuid()
      .nullable()
      .meta({
        description:
          'Key used to encrypt the tokens. When set, tokens will be encrypted and returned as JWEs.',
      })
      .exactOptional(),
    redirect_uris: z.array(RedirectURIRequestSchema),
    logout_uri: z.url().exactOptional(),
    logout_method: OAuth2ProviderLogoutMethodEnumSchema.meta({
      description:
        'Backchannel logs out with server to server calls. Frontchannel uses iframes in your browser',
    }).exactOptional(),
    sub_mode: SubModeEnumSchema.meta({
      description:
        'Configure what data should be used as unique User Identifier. For most cases, the default should be fine.',
    }).exactOptional(),
    issuer_mode: IssuerModeEnumSchema.meta({
      description: 'Configure how the issuer field of the ID Token should be filled.',
    }).exactOptional(),
    jwt_federation_sources: z.array(z.uuid()).exactOptional(),
    jwt_federation_providers: z.array(z.int()).exactOptional(),
  })
  .meta({ description: 'OAuth2Provider Serializer' })
  .meta({ ref: 'OAuth2ProviderRequest' })

export type OAuth2ProviderRequest = z.infer<typeof OAuth2ProviderRequestSchema>

export const OAuth2ProviderSetupURLsSchema = z
  .object({
    issuer: z.string().meta({ readOnly: true }),
    authorize: z.string().meta({ readOnly: true }),
    token: z.string().meta({ readOnly: true }),
    user_info: z.string().meta({ readOnly: true }),
    provider_info: z.string().meta({ readOnly: true }),
    logout: z.string().meta({ readOnly: true }),
    jwks: z.string().meta({ readOnly: true }),
    dcr_registration: z.string().nullable().meta({ readOnly: true }),
  })
  .meta({ description: 'OAuth2 Provider Metadata serializer' })
  .meta({ ref: 'OAuth2ProviderSetupURLs' })

export type OAuth2ProviderSetupURLs = z.infer<typeof OAuth2ProviderSetupURLsSchema>

export const ProviderTypeEnumSchema = z
  .enum([
    'openidconnect',
    'apple',
    'discord',
    'entraid',
    'facebook',
    'github',
    'gitlab',
    'google',
    'mailcow',
    'okta',
    'patreon',
    'reddit',
    'slack',
    'twitch',
    'twitter',
    'wechat',
  ])
  .meta({ ref: 'ProviderTypeEnum' })

export type ProviderTypeEnum = z.infer<typeof ProviderTypeEnumSchema>

export const PKCEMethodEnumSchema = z
  .enum(['none', 'plain', 'S256'])
  .meta({ ref: 'PKCEMethodEnum' })

export type PKCEMethodEnum = z.infer<typeof PKCEMethodEnumSchema>

export const SourceTypeSchema = z
  .object({
    name: z.string(),
    verbose_name: z.string(),
    urls_customizable: z.boolean(),
    request_token_url: z.string().nullable().meta({ readOnly: true }),
    authorization_url: z.string().nullable().meta({ readOnly: true }),
    access_token_url: z.string().nullable().meta({ readOnly: true }),
    profile_url: z.string().nullable().meta({ readOnly: true }),
    oidc_well_known_url: z.string().nullable().meta({ readOnly: true }),
    oidc_jwks_url: z.string().nullable().meta({ readOnly: true }),
  })
  .meta({ description: 'Serializer for SourceType' })
  .meta({ ref: 'SourceType' })

export type SourceType = z.infer<typeof SourceTypeSchema>

export const OAuthSourceSchema = z
  .object({
    pk: z.uuid().meta({ readOnly: true }),
    name: z.string().meta({ description: "Source's display Name." }),
    slug: z
      .string()
      .regex(/^[-a-zA-Z0-9_]+$/)
      .meta({ description: 'Internal source name, used in URLs.' }),
    enabled: z.boolean().exactOptional(),
    promoted: z
      .boolean()
      .meta({
        description:
          'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
      })
      .exactOptional(),
    authentication_flow: z
      .uuid()
      .nullable()
      .meta({ description: 'Flow to use when authenticating existing users.' })
      .exactOptional(),
    enrollment_flow: z
      .uuid()
      .nullable()
      .meta({ description: 'Flow to use when enrolling new users.' })
      .exactOptional(),
    user_property_mappings: z.array(z.uuid()).exactOptional(),
    group_property_mappings: z.array(z.uuid()).exactOptional(),
    component: z
      .string()
      .meta({
        description: 'Get object component so that we know how to edit the object',
        readOnly: true,
      }),
    verbose_name: z.string().meta({ description: "Return object's verbose_name", readOnly: true }),
    verbose_name_plural: z
      .string()
      .meta({ description: "Return object's plural verbose_name", readOnly: true }),
    meta_model_name: z.string().meta({ description: 'Return internal model name', readOnly: true }),
    policy_engine_mode: PolicyEngineModeSchema.exactOptional(),
    user_matching_mode: UserMatchingModeEnumSchema.meta({
      description:
        'How the source determines if an existing user should be authenticated or a new user enrolled.',
    }).exactOptional(),
    managed: z
      .string()
      .nullable()
      .meta({
        description:
          'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
        readOnly: true,
      }),
    user_path_template: z.string().exactOptional(),
    icon: z.string().exactOptional(),
    icon_url: z.string().nullable().meta({ readOnly: true }),
    icon_themed_urls: ThemedUrlsSchema.nullable().meta({ readOnly: true }),
    group_matching_mode: GroupMatchingModeEnumSchema.meta({
      description:
        'How the source determines if an existing group should be used or a new group created.',
    }).exactOptional(),
    provider_type: ProviderTypeEnumSchema,
    request_token_url: z
      .string()
      .nullable()
      .meta({
        description:
          'URL used to request the initial token. This URL is only required for OAuth 1.',
      })
      .exactOptional(),
    authorization_url: z
      .string()
      .nullable()
      .meta({ description: 'URL the user is redirect to to conest the flow.' })
      .exactOptional(),
    access_token_url: z
      .string()
      .nullable()
      .meta({ description: 'URL used by authentik to retrieve tokens.' })
      .exactOptional(),
    profile_url: z
      .string()
      .nullable()
      .meta({ description: 'URL used by authentik to get user information.' })
      .exactOptional(),
    pkce: PKCEMethodEnumSchema.exactOptional(),
    consumer_key: z.string(),
    callback_url: z.string().meta({ description: 'Get OAuth Callback URL', readOnly: true }),
    additional_scopes: z.string().exactOptional(),
    type: SourceTypeSchema.meta({ readOnly: true }),
    oidc_well_known_url: z.string().exactOptional(),
    oidc_jwks_url: z.string().exactOptional(),
    oidc_jwks: z.record(z.string(), z.any()).exactOptional(),
    authorization_code_auth_method: AuthorizationCodeAuthMethodEnumSchema.meta({
      description: 'How to perform authentication during an authorization_code token request flow',
    }).exactOptional(),
  })
  .meta({ description: 'OAuth Source Serializer' })
  .meta({ ref: 'OAuthSource' })

export type OAuthSource = z.infer<typeof OAuthSourceSchema>

export const OAuthSourcePropertyMappingSchema = z
  .object({
    pk: z.uuid().meta({ readOnly: true }),
    managed: z
      .string()
      .nullable()
      .meta({
        description:
          'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
      })
      .exactOptional(),
    name: z.string(),
    expression: z.string(),
    component: z
      .string()
      .meta({
        description: "Get object's component so that we know how to edit the object",
        readOnly: true,
      }),
    verbose_name: z.string().meta({ description: "Return object's verbose_name", readOnly: true }),
    verbose_name_plural: z
      .string()
      .meta({ description: "Return object's plural verbose_name", readOnly: true }),
    meta_model_name: z.string().meta({ description: 'Return internal model name', readOnly: true }),
  })
  .meta({ description: 'OAuthSourcePropertyMapping Serializer' })
  .meta({ ref: 'OAuthSourcePropertyMapping' })

export type OAuthSourcePropertyMapping = z.infer<typeof OAuthSourcePropertyMappingSchema>

export const OAuthSourcePropertyMappingRequestSchema = z
  .object({
    managed: z
      .string()
      .min(1)
      .nullable()
      .meta({
        description:
          'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
      })
      .exactOptional(),
    name: z.string().min(1),
    expression: z.string().min(1),
  })
  .meta({ description: 'OAuthSourcePropertyMapping Serializer' })
  .meta({ ref: 'OAuthSourcePropertyMappingRequest' })

export type OAuthSourcePropertyMappingRequest = z.infer<
  typeof OAuthSourcePropertyMappingRequestSchema
>

export const OAuthSourceRequestSchema = z
  .object({
    name: z.string().min(1).meta({ description: "Source's display Name." }),
    slug: z
      .string()
      .regex(/^[-a-zA-Z0-9_]+$/)
      .min(1)
      .meta({ description: 'Internal source name, used in URLs.' }),
    enabled: z.boolean().exactOptional(),
    promoted: z
      .boolean()
      .meta({
        description:
          'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
      })
      .exactOptional(),
    authentication_flow: z
      .uuid()
      .nullable()
      .meta({ description: 'Flow to use when authenticating existing users.' })
      .exactOptional(),
    enrollment_flow: z
      .uuid()
      .nullable()
      .meta({ description: 'Flow to use when enrolling new users.' })
      .exactOptional(),
    user_property_mappings: z.array(z.uuid()).exactOptional(),
    group_property_mappings: z.array(z.uuid()).exactOptional(),
    policy_engine_mode: PolicyEngineModeSchema.exactOptional(),
    user_matching_mode: UserMatchingModeEnumSchema.meta({
      description:
        'How the source determines if an existing user should be authenticated or a new user enrolled.',
    }).exactOptional(),
    user_path_template: z.string().min(1).exactOptional(),
    icon: z.string().exactOptional(),
    group_matching_mode: GroupMatchingModeEnumSchema.meta({
      description:
        'How the source determines if an existing group should be used or a new group created.',
    }).exactOptional(),
    provider_type: ProviderTypeEnumSchema,
    request_token_url: z
      .string()
      .nullable()
      .meta({
        description:
          'URL used to request the initial token. This URL is only required for OAuth 1.',
      })
      .exactOptional(),
    authorization_url: z
      .string()
      .nullable()
      .meta({ description: 'URL the user is redirect to to conest the flow.' })
      .exactOptional(),
    access_token_url: z
      .string()
      .nullable()
      .meta({ description: 'URL used by authentik to retrieve tokens.' })
      .exactOptional(),
    profile_url: z
      .string()
      .nullable()
      .meta({ description: 'URL used by authentik to get user information.' })
      .exactOptional(),
    pkce: PKCEMethodEnumSchema.exactOptional(),
    consumer_key: z.string().min(1),
    consumer_secret: z.string().meta({ writeOnly: true }).exactOptional(),
    additional_scopes: z.string().exactOptional(),
    oidc_well_known_url: z.string().exactOptional(),
    oidc_jwks_url: z.string().exactOptional(),
    oidc_jwks: z.record(z.string(), z.any()).exactOptional(),
    authorization_code_auth_method: AuthorizationCodeAuthMethodEnumSchema.meta({
      description: 'How to perform authentication during an authorization_code token request flow',
    }).exactOptional(),
  })
  .meta({ description: 'OAuth Source Serializer' })
  .meta({ ref: 'OAuthSourceRequest' })

export type OAuthSourceRequest = z.infer<typeof OAuthSourceRequestSchema>

export const ObjectAttributeTypeEnumSchema = z
  .enum(['text', 'number', 'boolean'])
  .meta({ ref: 'ObjectAttributeTypeEnum' })

export type ObjectAttributeTypeEnum = z.infer<typeof ObjectAttributeTypeEnumSchema>

export const ObjectAttributeSchema = z
  .object({
    pk: z.uuid().meta({ readOnly: true }),
    object_type: z.string(),
    object_type_obj: ContentTypeSchema.meta({ readOnly: true }),
    enabled: z.boolean().default(true).exactOptional(),
    created: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    key: z.string(),
    label: z.string(),
    last_updated: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    regex: z.string().exactOptional(),
    type: ObjectAttributeTypeEnumSchema,
    group: z.string().exactOptional(),
    managed: z
      .string()
      .nullable()
      .meta({
        description:
          'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
      })
      .exactOptional(),
    is_unique: z.boolean().exactOptional(),
    is_required: z.boolean().exactOptional(),
  })
  .meta({ ref: 'ObjectAttribute' })

export type ObjectAttribute = z.infer<typeof ObjectAttributeSchema>

export const ObjectAttributeRequestSchema = z
  .object({
    object_type: z.string().min(1),
    enabled: z.boolean().default(true).exactOptional(),
    key: z.string().min(1),
    label: z.string().min(1),
    regex: z.string().exactOptional(),
    type: ObjectAttributeTypeEnumSchema,
    group: z.string().exactOptional(),
    managed: z
      .string()
      .min(1)
      .nullable()
      .meta({
        description:
          'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
      })
      .exactOptional(),
    is_unique: z.boolean().exactOptional(),
    is_required: z.boolean().exactOptional(),
  })
  .meta({ ref: 'ObjectAttributeRequest' })

export type ObjectAttributeRequest = z.infer<typeof ObjectAttributeRequestSchema>

export const OffboardingActionEnumSchema = z
  .enum(['deactivate', 'delete'])
  .meta({ ref: 'OffboardingActionEnum' })

export type OffboardingActionEnum = z.infer<typeof OffboardingActionEnumSchema>

export const OffboardingStatusEnumSchema = z
  .enum(['pending', 'completed', 'failed', 'canceled'])
  .meta({ ref: 'OffboardingStatusEnum' })

export type OffboardingStatusEnum = z.infer<typeof OffboardingStatusEnumSchema>

export const OpenIDConnectConfigurationSchema = z
  .object({
    issuer: z.string(),
    authorization_endpoint: z.string(),
    token_endpoint: z.string(),
    userinfo_endpoint: z.string(),
    end_session_endpoint: z.string(),
    introspection_endpoint: z.string(),
    jwks_uri: z.string(),
    response_types_supported: z.array(z.string()),
    id_token_signing_alg_values_supported: z.array(z.string()),
    subject_types_supported: z.array(z.string()),
    token_endpoint_auth_methods_supported: z.array(z.string()),
  })
  .meta({ description: 'rest_framework Serializer for OIDC Configuration' })
  .meta({ ref: 'OpenIDConnectConfiguration' })

export type OpenIDConnectConfiguration = z.infer<typeof OpenIDConnectConfigurationSchema>

export const OutpostTypeEnumSchema = z
  .enum(['proxy', 'ldap', 'radius', 'rac'])
  .meta({ ref: 'OutpostTypeEnum' })

export type OutpostTypeEnum = z.infer<typeof OutpostTypeEnumSchema>

export const ServiceConnectionSchema = z
  .object({
    pk: z.uuid().meta({ readOnly: true }),
    name: z.string(),
    local: z
      .boolean()
      .meta({
        description:
          'If enabled, use the local connection. Required Docker socket/Kubernetes Integration',
      })
      .exactOptional(),
    component: z
      .string()
      .meta({ description: 'Return component used to edit this object', readOnly: true }),
    verbose_name: z.string().meta({ description: "Return object's verbose_name", readOnly: true }),
    verbose_name_plural: z
      .string()
      .meta({ description: "Return object's plural verbose_name", readOnly: true }),
    meta_model_name: z.string().meta({ description: 'Return internal model name', readOnly: true }),
  })
  .meta({ description: 'ServiceConnection Serializer' })
  .meta({ ref: 'ServiceConnection' })

export type ServiceConnection = z.infer<typeof ServiceConnectionSchema>

export const OutpostSchema = z
  .object({
    pk: z.uuid().meta({ readOnly: true }),
    name: z.string(),
    type: OutpostTypeEnumSchema,
    providers: z.array(z.int()),
    providers_obj: z.array(ProviderSchema).meta({ readOnly: true }),
    service_connection: z
      .uuid()
      .nullable()
      .meta({
        description:
          'Select Service-Connection authentik should use to manage this outpost. Leave empty if authentik should not handle the deployment.',
      })
      .exactOptional(),
    service_connection_obj: ServiceConnectionSchema.nullable().meta({ readOnly: true }),
    refresh_interval_s: z.int().meta({ readOnly: true }),
    token_identifier: z.string().meta({ description: 'Get Token identifier', readOnly: true }),
    config: z.record(z.string(), z.any()),
    managed: z
      .string()
      .nullable()
      .meta({
        description:
          'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Outpost Serializer' })
  .meta({ ref: 'Outpost' })

export type Outpost = z.infer<typeof OutpostSchema>

export const OutpostDefaultConfigSchema = z
  .object({ config: z.record(z.string(), z.any()).meta({ readOnly: true }) })
  .meta({ description: 'Global default outpost config' })
  .meta({ ref: 'OutpostDefaultConfig' })

export type OutpostDefaultConfig = z.infer<typeof OutpostDefaultConfigSchema>

export const OutpostHealthSchema = z
  .object({
    uid: z.string().meta({ readOnly: true }),
    last_seen: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    version: z.string().meta({ readOnly: true }),
    golang_version: z.string().meta({ readOnly: true }),
    openssl_enabled: z.boolean().meta({ readOnly: true }),
    openssl_version: z.string().meta({ readOnly: true }),
    fips_enabled: z.boolean().nullable().meta({ description: 'Get FIPS enabled', readOnly: true }),
    version_should: z.string().meta({ readOnly: true }),
    version_outdated: z.boolean().meta({ readOnly: true }),
    build_hash: z.string().meta({ readOnly: true }),
    build_hash_should: z.string().meta({ readOnly: true }),
    hostname: z.string().meta({ readOnly: true }),
  })
  .meta({ description: 'Outpost health status' })
  .meta({ ref: 'OutpostHealth' })

export type OutpostHealth = z.infer<typeof OutpostHealthSchema>

export const OutpostRequestSchema = z
  .object({
    name: z.string().min(1),
    type: OutpostTypeEnumSchema,
    providers: z.array(z.int()),
    service_connection: z
      .uuid()
      .nullable()
      .meta({
        description:
          'Select Service-Connection authentik should use to manage this outpost. Leave empty if authentik should not handle the deployment.',
      })
      .exactOptional(),
    config: z.record(z.string(), z.any()),
    managed: z
      .string()
      .min(1)
      .nullable()
      .meta({
        description:
          'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Outpost Serializer' })
  .meta({ ref: 'OutpostRequest' })

export type OutpostRequest = z.infer<typeof OutpostRequestSchema>

export const PaginationSchema = z
  .object({
    next: z.number(),
    previous: z.number(),
    count: z.number(),
    current: z.number(),
    total_pages: z.number(),
    start_index: z.number(),
    end_index: z.number(),
  })
  .meta({ ref: 'Pagination' })

export type Pagination = z.infer<typeof PaginationSchema>

export const PaginatedAccountLockdownStageListSchema = z
  .object({
    pagination: PaginationSchema,
    results: z.array(AccountLockdownStageSchema),
    autocomplete: AutocompleteSchema,
  })
  .meta({ ref: 'PaginatedAccountLockdownStageList' })

export type PaginatedAccountLockdownStageList = z.infer<
  typeof PaginatedAccountLockdownStageListSchema
>

export const PaginatedAgentConnectorListSchema = z
  .object({
    pagination: PaginationSchema,
    results: z.array(AgentConnectorSchema),
    autocomplete: AutocompleteSchema,
  })
  .meta({ ref: 'PaginatedAgentConnectorList' })

export type PaginatedAgentConnectorList = z.infer<typeof PaginatedAgentConnectorListSchema>

export const PaginatedAgentListSchema = z
  .object({
    pagination: PaginationSchema,
    results: z.array(AgentSchema),
    autocomplete: AutocompleteSchema,
  })
  .meta({ ref: 'PaginatedAgentList' })

export type PaginatedAgentList = z.infer<typeof PaginatedAgentListSchema>

export const PaginatedAppleIndependentSecureEnclaveListSchema = z
  .object({
    pagination: PaginationSchema,
    results: z.array(AppleIndependentSecureEnclaveSchema),
    autocomplete: AutocompleteSchema,
  })
  .meta({ ref: 'PaginatedAppleIndependentSecureEnclaveList' })

export type PaginatedAppleIndependentSecureEnclaveList = z.infer<
  typeof PaginatedAppleIndependentSecureEnclaveListSchema
>

export const PaginatedApplicationEntitlementListSchema = z
  .object({
    pagination: PaginationSchema,
    results: z.array(ApplicationEntitlementSchema),
    autocomplete: AutocompleteSchema,
  })
  .meta({ ref: 'PaginatedApplicationEntitlementList' })

export type PaginatedApplicationEntitlementList = z.infer<
  typeof PaginatedApplicationEntitlementListSchema
>

export const PaginatedApplicationListSchema = z
  .object({
    pagination: PaginationSchema,
    results: z.array(ApplicationSchema),
    autocomplete: AutocompleteSchema,
  })
  .meta({ ref: 'PaginatedApplicationList' })

export type PaginatedApplicationList = z.infer<typeof PaginatedApplicationListSchema>

export const PaginatedAuthenticatedSessionListSchema = z
  .object({
    pagination: PaginationSchema,
    results: z.array(AuthenticatedSessionSchema),
    autocomplete: AutocompleteSchema,
  })
  .meta({ ref: 'PaginatedAuthenticatedSessionList' })

export type PaginatedAuthenticatedSessionList = z.infer<
  typeof PaginatedAuthenticatedSessionListSchema
>

export const PaginatedAuthenticatorDuoStageListSchema = z
  .object({
    pagination: PaginationSchema,
    results: z.array(AuthenticatorDuoStageSchema),
    autocomplete: AutocompleteSchema,
  })
  .meta({ ref: 'PaginatedAuthenticatorDuoStageList' })

export type PaginatedAuthenticatorDuoStageList = z.infer<
  typeof PaginatedAuthenticatorDuoStageListSchema
>

export const PaginatedAuthenticatorEmailStageListSchema = z
  .object({
    pagination: PaginationSchema,
    results: z.array(AuthenticatorEmailStageSchema),
    autocomplete: AutocompleteSchema,
  })
  .meta({ ref: 'PaginatedAuthenticatorEmailStageList' })

export type PaginatedAuthenticatorEmailStageList = z.infer<
  typeof PaginatedAuthenticatorEmailStageListSchema
>

export const PaginatedAuthenticatorEndpointGDTCStageListSchema = z
  .object({
    pagination: PaginationSchema,
    results: z.array(AuthenticatorEndpointGDTCStageSchema),
    autocomplete: AutocompleteSchema,
  })
  .meta({ ref: 'PaginatedAuthenticatorEndpointGDTCStageList' })

export type PaginatedAuthenticatorEndpointGDTCStageList = z.infer<
  typeof PaginatedAuthenticatorEndpointGDTCStageListSchema
>

export const PaginatedAuthenticatorSMSStageListSchema = z
  .object({
    pagination: PaginationSchema,
    results: z.array(AuthenticatorSMSStageSchema),
    autocomplete: AutocompleteSchema,
  })
  .meta({ ref: 'PaginatedAuthenticatorSMSStageList' })

export type PaginatedAuthenticatorSMSStageList = z.infer<
  typeof PaginatedAuthenticatorSMSStageListSchema
>

export const PaginatedAuthenticatorStaticStageListSchema = z
  .object({
    pagination: PaginationSchema,
    results: z.array(AuthenticatorStaticStageSchema),
    autocomplete: AutocompleteSchema,
  })
  .meta({ ref: 'PaginatedAuthenticatorStaticStageList' })

export type PaginatedAuthenticatorStaticStageList = z.infer<
  typeof PaginatedAuthenticatorStaticStageListSchema
>

export const PaginatedAuthenticatorTOTPStageListSchema = z
  .object({
    pagination: PaginationSchema,
    results: z.array(AuthenticatorTOTPStageSchema),
    autocomplete: AutocompleteSchema,
  })
  .meta({ ref: 'PaginatedAuthenticatorTOTPStageList' })

export type PaginatedAuthenticatorTOTPStageList = z.infer<
  typeof PaginatedAuthenticatorTOTPStageListSchema
>

export const PaginatedAuthenticatorValidateStageListSchema = z
  .object({
    pagination: PaginationSchema,
    results: z.array(AuthenticatorValidateStageSchema),
    autocomplete: AutocompleteSchema,
  })
  .meta({ ref: 'PaginatedAuthenticatorValidateStageList' })

export type PaginatedAuthenticatorValidateStageList = z.infer<
  typeof PaginatedAuthenticatorValidateStageListSchema
>

export const PaginatedAuthenticatorWebAuthnStageListSchema = z
  .object({
    pagination: PaginationSchema,
    results: z.array(AuthenticatorWebAuthnStageSchema),
    autocomplete: AutocompleteSchema,
  })
  .meta({ ref: 'PaginatedAuthenticatorWebAuthnStageList' })

export type PaginatedAuthenticatorWebAuthnStageList = z.infer<
  typeof PaginatedAuthenticatorWebAuthnStageListSchema
>

export const PaginatedBlueprintInstanceListSchema = z
  .object({
    pagination: PaginationSchema,
    results: z.array(BlueprintInstanceSchema),
    autocomplete: AutocompleteSchema,
  })
  .meta({ ref: 'PaginatedBlueprintInstanceList' })

export type PaginatedBlueprintInstanceList = z.infer<typeof PaginatedBlueprintInstanceListSchema>

export const PaginatedBrandListSchema = z
  .object({
    pagination: PaginationSchema,
    results: z.array(BrandSchema),
    autocomplete: AutocompleteSchema,
  })
  .meta({ ref: 'PaginatedBrandList' })

export type PaginatedBrandList = z.infer<typeof PaginatedBrandListSchema>

export const PaginatedCaptchaStageListSchema = z
  .object({
    pagination: PaginationSchema,
    results: z.array(CaptchaStageSchema),
    autocomplete: AutocompleteSchema,
  })
  .meta({ ref: 'PaginatedCaptchaStageList' })

export type PaginatedCaptchaStageList = z.infer<typeof PaginatedCaptchaStageListSchema>

export const PaginatedCertificateKeyPairListSchema = z
  .object({
    pagination: PaginationSchema,
    results: z.array(CertificateKeyPairSchema),
    autocomplete: AutocompleteSchema,
  })
  .meta({ ref: 'PaginatedCertificateKeyPairList' })

export type PaginatedCertificateKeyPairList = z.infer<typeof PaginatedCertificateKeyPairListSchema>

export const PaginatedConnectionTokenListSchema = z
  .object({
    pagination: PaginationSchema,
    results: z.array(ConnectionTokenSchema),
    autocomplete: AutocompleteSchema,
  })
  .meta({ ref: 'PaginatedConnectionTokenList' })

export type PaginatedConnectionTokenList = z.infer<typeof PaginatedConnectionTokenListSchema>

export const PaginatedConnectorListSchema = z
  .object({
    pagination: PaginationSchema,
    results: z.array(ConnectorSchema),
    autocomplete: AutocompleteSchema,
  })
  .meta({ ref: 'PaginatedConnectorList' })

export type PaginatedConnectorList = z.infer<typeof PaginatedConnectorListSchema>

export const PaginatedConsentStageListSchema = z
  .object({
    pagination: PaginationSchema,
    results: z.array(ConsentStageSchema),
    autocomplete: AutocompleteSchema,
  })
  .meta({ ref: 'PaginatedConsentStageList' })

export type PaginatedConsentStageList = z.infer<typeof PaginatedConsentStageListSchema>

export const PaginatedCustomPermissionListSchema = z
  .object({
    pagination: PaginationSchema,
    results: z.array(CustomPermissionSchema),
    autocomplete: AutocompleteSchema,
  })
  .meta({ ref: 'PaginatedCustomPermissionList' })

export type PaginatedCustomPermissionList = z.infer<typeof PaginatedCustomPermissionListSchema>

export const PaginatedDataExportListSchema = z
  .object({
    pagination: PaginationSchema,
    results: z.array(DataExportSchema),
    autocomplete: AutocompleteSchema,
  })
  .meta({ ref: 'PaginatedDataExportList' })

export type PaginatedDataExportList = z.infer<typeof PaginatedDataExportListSchema>

export const PaginatedDenyStageListSchema = z
  .object({
    pagination: PaginationSchema,
    results: z.array(DenyStageSchema),
    autocomplete: AutocompleteSchema,
  })
  .meta({ ref: 'PaginatedDenyStageList' })

export type PaginatedDenyStageList = z.infer<typeof PaginatedDenyStageListSchema>

export const PaginatedDeviceAccessGroupListSchema = z
  .object({
    pagination: PaginationSchema,
    results: z.array(DeviceAccessGroupSchema),
    autocomplete: AutocompleteSchema,
  })
  .meta({ ref: 'PaginatedDeviceAccessGroupList' })

export type PaginatedDeviceAccessGroupList = z.infer<typeof PaginatedDeviceAccessGroupListSchema>

export const PaginatedDeviceUserBindingListSchema = z
  .object({
    pagination: PaginationSchema,
    results: z.array(DeviceUserBindingSchema),
    autocomplete: AutocompleteSchema,
  })
  .meta({ ref: 'PaginatedDeviceUserBindingList' })

export type PaginatedDeviceUserBindingList = z.infer<typeof PaginatedDeviceUserBindingListSchema>

export const PaginatedDockerServiceConnectionListSchema = z
  .object({
    pagination: PaginationSchema,
    results: z.array(DockerServiceConnectionSchema),
    autocomplete: AutocompleteSchema,
  })
  .meta({ ref: 'PaginatedDockerServiceConnectionList' })

export type PaginatedDockerServiceConnectionList = z.infer<
  typeof PaginatedDockerServiceConnectionListSchema
>

export const PaginatedDummyPolicyListSchema = z
  .object({
    pagination: PaginationSchema,
    results: z.array(DummyPolicySchema),
    autocomplete: AutocompleteSchema,
  })
  .meta({ ref: 'PaginatedDummyPolicyList' })

export type PaginatedDummyPolicyList = z.infer<typeof PaginatedDummyPolicyListSchema>

export const PaginatedDummyStageListSchema = z
  .object({
    pagination: PaginationSchema,
    results: z.array(DummyStageSchema),
    autocomplete: AutocompleteSchema,
  })
  .meta({ ref: 'PaginatedDummyStageList' })

export type PaginatedDummyStageList = z.infer<typeof PaginatedDummyStageListSchema>

export const PaginatedDuoDeviceListSchema = z
  .object({
    pagination: PaginationSchema,
    results: z.array(DuoDeviceSchema),
    autocomplete: AutocompleteSchema,
  })
  .meta({ ref: 'PaginatedDuoDeviceList' })

export type PaginatedDuoDeviceList = z.infer<typeof PaginatedDuoDeviceListSchema>

export const PaginatedEmailDeviceListSchema = z
  .object({
    pagination: PaginationSchema,
    results: z.array(EmailDeviceSchema),
    autocomplete: AutocompleteSchema,
  })
  .meta({ ref: 'PaginatedEmailDeviceList' })

export type PaginatedEmailDeviceList = z.infer<typeof PaginatedEmailDeviceListSchema>

export const PaginatedEmailStageListSchema = z
  .object({
    pagination: PaginationSchema,
    results: z.array(EmailStageSchema),
    autocomplete: AutocompleteSchema,
  })
  .meta({ ref: 'PaginatedEmailStageList' })

export type PaginatedEmailStageList = z.infer<typeof PaginatedEmailStageListSchema>

export const PaginatedEndpointDeviceListSchema = z
  .object({
    pagination: PaginationSchema,
    results: z.array(EndpointDeviceSchema),
    autocomplete: AutocompleteSchema,
  })
  .meta({ ref: 'PaginatedEndpointDeviceList' })

export type PaginatedEndpointDeviceList = z.infer<typeof PaginatedEndpointDeviceListSchema>

export const PaginatedEndpointStageListSchema = z
  .object({
    pagination: PaginationSchema,
    results: z.array(EndpointStageSchema),
    autocomplete: AutocompleteSchema,
  })
  .meta({ ref: 'PaginatedEndpointStageList' })

export type PaginatedEndpointStageList = z.infer<typeof PaginatedEndpointStageListSchema>

export const PaginatedEnrollmentTokenListSchema = z
  .object({
    pagination: PaginationSchema,
    results: z.array(EnrollmentTokenSchema),
    autocomplete: AutocompleteSchema,
  })
  .meta({ ref: 'PaginatedEnrollmentTokenList' })

export type PaginatedEnrollmentTokenList = z.infer<typeof PaginatedEnrollmentTokenListSchema>

export const PaginatedEventListSchema = z
  .object({
    pagination: PaginationSchema,
    results: z.array(EventSchema),
    autocomplete: AutocompleteSchema,
  })
  .meta({ ref: 'PaginatedEventList' })

export type PaginatedEventList = z.infer<typeof PaginatedEventListSchema>

export const PaginatedEventMatcherPolicyListSchema = z
  .object({
    pagination: PaginationSchema,
    results: z.array(EventMatcherPolicySchema),
    autocomplete: AutocompleteSchema,
  })
  .meta({ ref: 'PaginatedEventMatcherPolicyList' })

export type PaginatedEventMatcherPolicyList = z.infer<typeof PaginatedEventMatcherPolicyListSchema>

export const PaginatedExpiringBaseGrantModelListSchema = z
  .object({
    pagination: PaginationSchema,
    results: z.array(ExpiringBaseGrantModelSchema),
    autocomplete: AutocompleteSchema,
  })
  .meta({ ref: 'PaginatedExpiringBaseGrantModelList' })

export type PaginatedExpiringBaseGrantModelList = z.infer<
  typeof PaginatedExpiringBaseGrantModelListSchema
>

export const PaginatedExpressionPolicyListSchema = z
  .object({
    pagination: PaginationSchema,
    results: z.array(ExpressionPolicySchema),
    autocomplete: AutocompleteSchema,
  })
  .meta({ ref: 'PaginatedExpressionPolicyList' })

export type PaginatedExpressionPolicyList = z.infer<typeof PaginatedExpressionPolicyListSchema>

export const PaginatedExtraRoleObjectPermissionListSchema = z
  .object({
    pagination: PaginationSchema,
    results: z.array(ExtraRoleObjectPermissionSchema),
    autocomplete: AutocompleteSchema,
  })
  .meta({ ref: 'PaginatedExtraRoleObjectPermissionList' })

export type PaginatedExtraRoleObjectPermissionList = z.infer<
  typeof PaginatedExtraRoleObjectPermissionListSchema
>

export const PaginatedFleetConnectorListSchema = z
  .object({
    pagination: PaginationSchema,
    results: z.array(FleetConnectorSchema),
    autocomplete: AutocompleteSchema,
  })
  .meta({ ref: 'PaginatedFleetConnectorList' })

export type PaginatedFleetConnectorList = z.infer<typeof PaginatedFleetConnectorListSchema>

export const PaginatedFlowListSchema = z
  .object({
    pagination: PaginationSchema,
    results: z.array(FlowSchema),
    autocomplete: AutocompleteSchema,
  })
  .meta({ ref: 'PaginatedFlowList' })

export type PaginatedFlowList = z.infer<typeof PaginatedFlowListSchema>

export const PaginatedFlowStageBindingListSchema = z
  .object({
    pagination: PaginationSchema,
    results: z.array(FlowStageBindingSchema),
    autocomplete: AutocompleteSchema,
  })
  .meta({ ref: 'PaginatedFlowStageBindingList' })

export type PaginatedFlowStageBindingList = z.infer<typeof PaginatedFlowStageBindingListSchema>

export const PaginatedGeoIPPolicyListSchema = z
  .object({
    pagination: PaginationSchema,
    results: z.array(GeoIPPolicySchema),
    autocomplete: AutocompleteSchema,
  })
  .meta({ ref: 'PaginatedGeoIPPolicyList' })

export type PaginatedGeoIPPolicyList = z.infer<typeof PaginatedGeoIPPolicyListSchema>

export const PaginatedGoogleChromeConnectorListSchema = z
  .object({
    pagination: PaginationSchema,
    results: z.array(GoogleChromeConnectorSchema),
    autocomplete: AutocompleteSchema,
  })
  .meta({ ref: 'PaginatedGoogleChromeConnectorList' })

export type PaginatedGoogleChromeConnectorList = z.infer<
  typeof PaginatedGoogleChromeConnectorListSchema
>

export const PaginatedGoogleEndpointDeviceListSchema = z
  .object({
    pagination: PaginationSchema,
    results: z.array(GoogleEndpointDeviceSchema),
    autocomplete: AutocompleteSchema,
  })
  .meta({ ref: 'PaginatedGoogleEndpointDeviceList' })

export type PaginatedGoogleEndpointDeviceList = z.infer<
  typeof PaginatedGoogleEndpointDeviceListSchema
>

export const PaginatedGoogleWorkspaceProviderGroupListSchema = z
  .object({
    pagination: PaginationSchema,
    results: z.array(GoogleWorkspaceProviderGroupSchema),
    autocomplete: AutocompleteSchema,
  })
  .meta({ ref: 'PaginatedGoogleWorkspaceProviderGroupList' })

export type PaginatedGoogleWorkspaceProviderGroupList = z.infer<
  typeof PaginatedGoogleWorkspaceProviderGroupListSchema
>

export const PaginatedGoogleWorkspaceProviderListSchema = z
  .object({
    pagination: PaginationSchema,
    results: z.array(GoogleWorkspaceProviderSchema),
    autocomplete: AutocompleteSchema,
  })
  .meta({ ref: 'PaginatedGoogleWorkspaceProviderList' })

export type PaginatedGoogleWorkspaceProviderList = z.infer<
  typeof PaginatedGoogleWorkspaceProviderListSchema
>

export const PaginatedGoogleWorkspaceProviderMappingListSchema = z
  .object({
    pagination: PaginationSchema,
    results: z.array(GoogleWorkspaceProviderMappingSchema),
    autocomplete: AutocompleteSchema,
  })
  .meta({ ref: 'PaginatedGoogleWorkspaceProviderMappingList' })

export type PaginatedGoogleWorkspaceProviderMappingList = z.infer<
  typeof PaginatedGoogleWorkspaceProviderMappingListSchema
>

export const PaginatedGoogleWorkspaceProviderUserListSchema = z
  .object({
    pagination: PaginationSchema,
    results: z.array(GoogleWorkspaceProviderUserSchema),
    autocomplete: AutocompleteSchema,
  })
  .meta({ ref: 'PaginatedGoogleWorkspaceProviderUserList' })

export type PaginatedGoogleWorkspaceProviderUserList = z.infer<
  typeof PaginatedGoogleWorkspaceProviderUserListSchema
>

export const PaginatedGrantRequestListSchema = z
  .object({
    pagination: PaginationSchema,
    results: z.array(GrantRequestSchema),
    autocomplete: AutocompleteSchema,
  })
  .meta({ ref: 'PaginatedGrantRequestList' })

export type PaginatedGrantRequestList = z.infer<typeof PaginatedGrantRequestListSchema>

export const PaginatedGroupKerberosSourceConnectionListSchema = z
  .object({
    pagination: PaginationSchema,
    results: z.array(GroupKerberosSourceConnectionSchema),
    autocomplete: AutocompleteSchema,
  })
  .meta({ ref: 'PaginatedGroupKerberosSourceConnectionList' })

export type PaginatedGroupKerberosSourceConnectionList = z.infer<
  typeof PaginatedGroupKerberosSourceConnectionListSchema
>

export const PaginatedGroupLDAPSourceConnectionListSchema = z
  .object({
    pagination: PaginationSchema,
    results: z.array(GroupLDAPSourceConnectionSchema),
    autocomplete: AutocompleteSchema,
  })
  .meta({ ref: 'PaginatedGroupLDAPSourceConnectionList' })

export type PaginatedGroupLDAPSourceConnectionList = z.infer<
  typeof PaginatedGroupLDAPSourceConnectionListSchema
>

export const PaginatedGroupListSchema = z
  .object({
    pagination: PaginationSchema,
    results: z.array(GroupSchema),
    autocomplete: AutocompleteSchema,
  })
  .meta({ ref: 'PaginatedGroupList' })

export type PaginatedGroupList = z.infer<typeof PaginatedGroupListSchema>

export const PaginatedGroupOAuthSourceConnectionListSchema = z
  .object({
    pagination: PaginationSchema,
    results: z.array(GroupOAuthSourceConnectionSchema),
    autocomplete: AutocompleteSchema,
  })
  .meta({ ref: 'PaginatedGroupOAuthSourceConnectionList' })

export type PaginatedGroupOAuthSourceConnectionList = z.infer<
  typeof PaginatedGroupOAuthSourceConnectionListSchema
>

export const PaginatedGroupPlexSourceConnectionListSchema = z
  .object({
    pagination: PaginationSchema,
    results: z.array(GroupPlexSourceConnectionSchema),
    autocomplete: AutocompleteSchema,
  })
  .meta({ ref: 'PaginatedGroupPlexSourceConnectionList' })

export type PaginatedGroupPlexSourceConnectionList = z.infer<
  typeof PaginatedGroupPlexSourceConnectionListSchema
>

export const PaginatedGroupSAMLSourceConnectionListSchema = z
  .object({
    pagination: PaginationSchema,
    results: z.array(GroupSAMLSourceConnectionSchema),
    autocomplete: AutocompleteSchema,
  })
  .meta({ ref: 'PaginatedGroupSAMLSourceConnectionList' })

export type PaginatedGroupSAMLSourceConnectionList = z.infer<
  typeof PaginatedGroupSAMLSourceConnectionListSchema
>

export const PaginatedGroupSourceConnectionListSchema = z
  .object({
    pagination: PaginationSchema,
    results: z.array(GroupSourceConnectionSchema),
    autocomplete: AutocompleteSchema,
  })
  .meta({ ref: 'PaginatedGroupSourceConnectionList' })

export type PaginatedGroupSourceConnectionList = z.infer<
  typeof PaginatedGroupSourceConnectionListSchema
>

export const PaginatedGroupTelegramSourceConnectionListSchema = z
  .object({
    pagination: PaginationSchema,
    results: z.array(GroupTelegramSourceConnectionSchema),
    autocomplete: AutocompleteSchema,
  })
  .meta({ ref: 'PaginatedGroupTelegramSourceConnectionList' })

export type PaginatedGroupTelegramSourceConnectionList = z.infer<
  typeof PaginatedGroupTelegramSourceConnectionListSchema
>

export const PaginatedIdentificationStageListSchema = z
  .object({
    pagination: PaginationSchema,
    results: z.array(IdentificationStageSchema),
    autocomplete: AutocompleteSchema,
  })
  .meta({ ref: 'PaginatedIdentificationStageList' })

export type PaginatedIdentificationStageList = z.infer<
  typeof PaginatedIdentificationStageListSchema
>

export const PaginatedInitialPermissionsListSchema = z
  .object({
    pagination: PaginationSchema,
    results: z.array(InitialPermissionsSchema),
    autocomplete: AutocompleteSchema,
  })
  .meta({ ref: 'PaginatedInitialPermissionsList' })

export type PaginatedInitialPermissionsList = z.infer<typeof PaginatedInitialPermissionsListSchema>

export const PaginatedInvitationListSchema = z
  .object({
    pagination: PaginationSchema,
    results: z.array(InvitationSchema),
    autocomplete: AutocompleteSchema,
  })
  .meta({ ref: 'PaginatedInvitationList' })

export type PaginatedInvitationList = z.infer<typeof PaginatedInvitationListSchema>

export const PaginatedInvitationStageListSchema = z
  .object({
    pagination: PaginationSchema,
    results: z.array(InvitationStageSchema),
    autocomplete: AutocompleteSchema,
  })
  .meta({ ref: 'PaginatedInvitationStageList' })

export type PaginatedInvitationStageList = z.infer<typeof PaginatedInvitationStageListSchema>

export const PaginatedKerberosSourceListSchema = z
  .object({
    pagination: PaginationSchema,
    results: z.array(KerberosSourceSchema),
    autocomplete: AutocompleteSchema,
  })
  .meta({ ref: 'PaginatedKerberosSourceList' })

export type PaginatedKerberosSourceList = z.infer<typeof PaginatedKerberosSourceListSchema>

export const PaginatedKerberosSourcePropertyMappingListSchema = z
  .object({
    pagination: PaginationSchema,
    results: z.array(KerberosSourcePropertyMappingSchema),
    autocomplete: AutocompleteSchema,
  })
  .meta({ ref: 'PaginatedKerberosSourcePropertyMappingList' })

export type PaginatedKerberosSourcePropertyMappingList = z.infer<
  typeof PaginatedKerberosSourcePropertyMappingListSchema
>

export const PaginatedKubernetesServiceConnectionListSchema = z
  .object({
    pagination: PaginationSchema,
    results: z.array(KubernetesServiceConnectionSchema),
    autocomplete: AutocompleteSchema,
  })
  .meta({ ref: 'PaginatedKubernetesServiceConnectionList' })

export type PaginatedKubernetesServiceConnectionList = z.infer<
  typeof PaginatedKubernetesServiceConnectionListSchema
>

export const PaginatedLDAPOutpostConfigListSchema = z
  .object({
    pagination: PaginationSchema,
    results: z.array(LDAPOutpostConfigSchema),
    autocomplete: AutocompleteSchema,
  })
  .meta({ ref: 'PaginatedLDAPOutpostConfigList' })

export type PaginatedLDAPOutpostConfigList = z.infer<typeof PaginatedLDAPOutpostConfigListSchema>

export const PaginatedLDAPProviderListSchema = z
  .object({
    pagination: PaginationSchema,
    results: z.array(LDAPProviderSchema),
    autocomplete: AutocompleteSchema,
  })
  .meta({ ref: 'PaginatedLDAPProviderList' })

export type PaginatedLDAPProviderList = z.infer<typeof PaginatedLDAPProviderListSchema>

export const PaginatedLDAPSourceListSchema = z
  .object({
    pagination: PaginationSchema,
    results: z.array(LDAPSourceSchema),
    autocomplete: AutocompleteSchema,
  })
  .meta({ ref: 'PaginatedLDAPSourceList' })

export type PaginatedLDAPSourceList = z.infer<typeof PaginatedLDAPSourceListSchema>

export const PaginatedLDAPSourcePropertyMappingListSchema = z
  .object({
    pagination: PaginationSchema,
    results: z.array(LDAPSourcePropertyMappingSchema),
    autocomplete: AutocompleteSchema,
  })
  .meta({ ref: 'PaginatedLDAPSourcePropertyMappingList' })

export type PaginatedLDAPSourcePropertyMappingList = z.infer<
  typeof PaginatedLDAPSourcePropertyMappingListSchema
>

export const PaginatedLicenseListSchema = z
  .object({
    pagination: PaginationSchema,
    results: z.array(LicenseSchema),
    autocomplete: AutocompleteSchema,
  })
  .meta({ ref: 'PaginatedLicenseList' })

export type PaginatedLicenseList = z.infer<typeof PaginatedLicenseListSchema>

export const PaginatedLifecycleIterationListSchema = z
  .object({
    pagination: PaginationSchema,
    results: z.array(LifecycleIterationSchema),
    autocomplete: AutocompleteSchema,
  })
  .meta({ ref: 'PaginatedLifecycleIterationList' })

export type PaginatedLifecycleIterationList = z.infer<typeof PaginatedLifecycleIterationListSchema>

export const PaginatedLifecycleRuleListSchema = z
  .object({
    pagination: PaginationSchema,
    results: z.array(LifecycleRuleSchema),
    autocomplete: AutocompleteSchema,
  })
  .meta({ ref: 'PaginatedLifecycleRuleList' })

export type PaginatedLifecycleRuleList = z.infer<typeof PaginatedLifecycleRuleListSchema>

export const PaginatedMicrosoftEntraProviderGroupListSchema = z
  .object({
    pagination: PaginationSchema,
    results: z.array(MicrosoftEntraProviderGroupSchema),
    autocomplete: AutocompleteSchema,
  })
  .meta({ ref: 'PaginatedMicrosoftEntraProviderGroupList' })

export type PaginatedMicrosoftEntraProviderGroupList = z.infer<
  typeof PaginatedMicrosoftEntraProviderGroupListSchema
>

export const PaginatedMicrosoftEntraProviderListSchema = z
  .object({
    pagination: PaginationSchema,
    results: z.array(MicrosoftEntraProviderSchema),
    autocomplete: AutocompleteSchema,
  })
  .meta({ ref: 'PaginatedMicrosoftEntraProviderList' })

export type PaginatedMicrosoftEntraProviderList = z.infer<
  typeof PaginatedMicrosoftEntraProviderListSchema
>

export const PaginatedMicrosoftEntraProviderMappingListSchema = z
  .object({
    pagination: PaginationSchema,
    results: z.array(MicrosoftEntraProviderMappingSchema),
    autocomplete: AutocompleteSchema,
  })
  .meta({ ref: 'PaginatedMicrosoftEntraProviderMappingList' })

export type PaginatedMicrosoftEntraProviderMappingList = z.infer<
  typeof PaginatedMicrosoftEntraProviderMappingListSchema
>

export const PaginatedMicrosoftEntraProviderUserListSchema = z
  .object({
    pagination: PaginationSchema,
    results: z.array(MicrosoftEntraProviderUserSchema),
    autocomplete: AutocompleteSchema,
  })
  .meta({ ref: 'PaginatedMicrosoftEntraProviderUserList' })

export type PaginatedMicrosoftEntraProviderUserList = z.infer<
  typeof PaginatedMicrosoftEntraProviderUserListSchema
>

export const PaginatedMicrosoftIntuneConnectorListSchema = z
  .object({
    pagination: PaginationSchema,
    results: z.array(MicrosoftIntuneConnectorSchema),
    autocomplete: AutocompleteSchema,
  })
  .meta({ ref: 'PaginatedMicrosoftIntuneConnectorList' })

export type PaginatedMicrosoftIntuneConnectorList = z.infer<
  typeof PaginatedMicrosoftIntuneConnectorListSchema
>

export const PaginatedMutualTLSStageListSchema = z
  .object({
    pagination: PaginationSchema,
    results: z.array(MutualTLSStageSchema),
    autocomplete: AutocompleteSchema,
  })
  .meta({ ref: 'PaginatedMutualTLSStageList' })

export type PaginatedMutualTLSStageList = z.infer<typeof PaginatedMutualTLSStageListSchema>

export const PaginatedNotificationListSchema = z
  .object({
    pagination: PaginationSchema,
    results: z.array(NotificationSchema),
    autocomplete: AutocompleteSchema,
  })
  .meta({ ref: 'PaginatedNotificationList' })

export type PaginatedNotificationList = z.infer<typeof PaginatedNotificationListSchema>

export const PaginatedNotificationRuleListSchema = z
  .object({
    pagination: PaginationSchema,
    results: z.array(NotificationRuleSchema),
    autocomplete: AutocompleteSchema,
  })
  .meta({ ref: 'PaginatedNotificationRuleList' })

export type PaginatedNotificationRuleList = z.infer<typeof PaginatedNotificationRuleListSchema>

export const PaginatedNotificationTransportListSchema = z
  .object({
    pagination: PaginationSchema,
    results: z.array(NotificationTransportSchema),
    autocomplete: AutocompleteSchema,
  })
  .meta({ ref: 'PaginatedNotificationTransportList' })

export type PaginatedNotificationTransportList = z.infer<
  typeof PaginatedNotificationTransportListSchema
>

export const PaginatedNotificationWebhookMappingListSchema = z
  .object({
    pagination: PaginationSchema,
    results: z.array(NotificationWebhookMappingSchema),
    autocomplete: AutocompleteSchema,
  })
  .meta({ ref: 'PaginatedNotificationWebhookMappingList' })

export type PaginatedNotificationWebhookMappingList = z.infer<
  typeof PaginatedNotificationWebhookMappingListSchema
>

export const PaginatedOAuth2DynamicClientRegistrationListSchema = z
  .object({
    pagination: PaginationSchema,
    results: z.array(OAuth2DynamicClientRegistrationSchema),
    autocomplete: AutocompleteSchema,
  })
  .meta({ ref: 'PaginatedOAuth2DynamicClientRegistrationList' })

export type PaginatedOAuth2DynamicClientRegistrationList = z.infer<
  typeof PaginatedOAuth2DynamicClientRegistrationListSchema
>

export const PaginatedOAuth2ProviderListSchema = z
  .object({
    pagination: PaginationSchema,
    results: z.array(OAuth2ProviderSchema),
    autocomplete: AutocompleteSchema,
  })
  .meta({ ref: 'PaginatedOAuth2ProviderList' })

export type PaginatedOAuth2ProviderList = z.infer<typeof PaginatedOAuth2ProviderListSchema>

export const PaginatedOAuthSourceListSchema = z
  .object({
    pagination: PaginationSchema,
    results: z.array(OAuthSourceSchema),
    autocomplete: AutocompleteSchema,
  })
  .meta({ ref: 'PaginatedOAuthSourceList' })

export type PaginatedOAuthSourceList = z.infer<typeof PaginatedOAuthSourceListSchema>

export const PaginatedOAuthSourcePropertyMappingListSchema = z
  .object({
    pagination: PaginationSchema,
    results: z.array(OAuthSourcePropertyMappingSchema),
    autocomplete: AutocompleteSchema,
  })
  .meta({ ref: 'PaginatedOAuthSourcePropertyMappingList' })

export type PaginatedOAuthSourcePropertyMappingList = z.infer<
  typeof PaginatedOAuthSourcePropertyMappingListSchema
>

export const PaginatedObjectAttributeListSchema = z
  .object({
    pagination: PaginationSchema,
    results: z.array(ObjectAttributeSchema),
    autocomplete: AutocompleteSchema,
  })
  .meta({ ref: 'PaginatedObjectAttributeList' })

export type PaginatedObjectAttributeList = z.infer<typeof PaginatedObjectAttributeListSchema>

export const PaginatedOutpostListSchema = z
  .object({
    pagination: PaginationSchema,
    results: z.array(OutpostSchema),
    autocomplete: AutocompleteSchema,
  })
  .meta({ ref: 'PaginatedOutpostList' })

export type PaginatedOutpostList = z.infer<typeof PaginatedOutpostListSchema>

export const PasswordExpiryPolicySchema = z
  .object({
    pk: z.uuid().meta({ readOnly: true }),
    name: z.string(),
    execution_logging: z
      .boolean()
      .meta({
        description:
          'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
      })
      .exactOptional(),
    component: z
      .string()
      .meta({
        description: 'Get object component so that we know how to edit the object',
        readOnly: true,
      }),
    verbose_name: z.string().meta({ description: "Return object's verbose_name", readOnly: true }),
    verbose_name_plural: z
      .string()
      .meta({ description: "Return object's plural verbose_name", readOnly: true }),
    meta_model_name: z.string().meta({ description: 'Return internal model name', readOnly: true }),
    bound_to: z.int().meta({ description: 'Return objects policy is bound to', readOnly: true }),
    last_updated: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    created: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    days: z.int().min(-2147483648).max(2147483647),
    deny_only: z.boolean().exactOptional(),
  })
  .meta({ description: 'Password Expiry Policy Serializer' })
  .meta({ ref: 'PasswordExpiryPolicy' })

export type PasswordExpiryPolicy = z.infer<typeof PasswordExpiryPolicySchema>

export const PaginatedPasswordExpiryPolicyListSchema = z
  .object({
    pagination: PaginationSchema,
    results: z.array(PasswordExpiryPolicySchema),
    autocomplete: AutocompleteSchema,
  })
  .meta({ ref: 'PaginatedPasswordExpiryPolicyList' })

export type PaginatedPasswordExpiryPolicyList = z.infer<
  typeof PaginatedPasswordExpiryPolicyListSchema
>

export const PasswordPolicySchema = z
  .object({
    pk: z.uuid().meta({ readOnly: true }),
    name: z.string(),
    execution_logging: z
      .boolean()
      .meta({
        description:
          'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
      })
      .exactOptional(),
    component: z
      .string()
      .meta({
        description: 'Get object component so that we know how to edit the object',
        readOnly: true,
      }),
    verbose_name: z.string().meta({ description: "Return object's verbose_name", readOnly: true }),
    verbose_name_plural: z
      .string()
      .meta({ description: "Return object's plural verbose_name", readOnly: true }),
    meta_model_name: z.string().meta({ description: 'Return internal model name', readOnly: true }),
    bound_to: z.int().meta({ description: 'Return objects policy is bound to', readOnly: true }),
    last_updated: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    created: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    password_field: z
      .string()
      .meta({
        description: 'Field key to check, field keys defined in Prompt stages are available.',
      })
      .exactOptional(),
    amount_digits: z.int().min(0).max(2147483647).exactOptional(),
    amount_uppercase: z.int().min(0).max(2147483647).exactOptional(),
    amount_lowercase: z.int().min(0).max(2147483647).exactOptional(),
    amount_symbols: z.int().min(0).max(2147483647).exactOptional(),
    length_min: z.int().min(0).max(2147483647).exactOptional(),
    symbol_charset: z.string().exactOptional(),
    error_message: z.string().exactOptional(),
    check_static_rules: z.boolean().exactOptional(),
    check_have_i_been_pwned: z.boolean().exactOptional(),
    check_zxcvbn: z.boolean().exactOptional(),
    hibp_allowed_count: z
      .int()
      .min(0)
      .max(2147483647)
      .meta({ description: 'How many times the password hash is allowed to be on haveibeenpwned' })
      .exactOptional(),
    zxcvbn_score_threshold: z
      .int()
      .min(0)
      .max(2147483647)
      .meta({
        description: 'If the zxcvbn score is equal or less than this value, the policy will fail.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Password Policy Serializer' })
  .meta({ ref: 'PasswordPolicy' })

export type PasswordPolicy = z.infer<typeof PasswordPolicySchema>

export const PaginatedPasswordPolicyListSchema = z
  .object({
    pagination: PaginationSchema,
    results: z.array(PasswordPolicySchema),
    autocomplete: AutocompleteSchema,
  })
  .meta({ ref: 'PaginatedPasswordPolicyList' })

export type PaginatedPasswordPolicyList = z.infer<typeof PaginatedPasswordPolicyListSchema>

export const PasswordStageSchema = z
  .object({
    pk: z.uuid().meta({ readOnly: true }),
    name: z.string(),
    component: z
      .string()
      .meta({
        description: 'Get object type so that we know how to edit the object',
        readOnly: true,
      }),
    verbose_name: z.string().meta({ description: "Return object's verbose_name", readOnly: true }),
    verbose_name_plural: z
      .string()
      .meta({ description: "Return object's plural verbose_name", readOnly: true }),
    meta_model_name: z.string().meta({ description: 'Return internal model name', readOnly: true }),
    flow_set: z.array(FlowSetSchema).meta({ readOnly: true }),
    backends: z
      .array(BackendsEnumSchema)
      .meta({ description: 'Selection of backends to test the password against.' }),
    configure_flow: z
      .uuid()
      .nullable()
      .meta({
        description:
          'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
      })
      .exactOptional(),
    failed_attempts_before_cancel: z
      .int()
      .min(-2147483648)
      .max(2147483647)
      .meta({
        description:
          "How many attempts a user has before the flow is canceled. This only cancels the flow, it does not lock the user's password.",
      })
      .exactOptional(),
    failed_attempts_before_lockout: z
      .int()
      .min(0)
      .max(2147483647)
      .meta({
        description:
          "How many consecutive failed attempts lock the user's password until an administrator unlocks it. Set to 0 to never lock.",
      })
      .exactOptional(),
    last_attempt_warning_message: z
      .string()
      .meta({
        description:
          'Warning shown when the user has one password attempt remaining. Leave blank to show no warning.',
      })
      .exactOptional(),
    lockout_message: z
      .string()
      .meta({
        description:
          "Message shown when the user's password has been locked. Leave blank to show a generic authentication error.",
      })
      .exactOptional(),
    allow_show_password: z
      .boolean()
      .meta({
        description:
          "When enabled, provides a 'show password' button with the password input field.",
      })
      .exactOptional(),
  })
  .meta({ description: 'PasswordStage Serializer' })
  .meta({ ref: 'PasswordStage' })

export type PasswordStage = z.infer<typeof PasswordStageSchema>

export const PaginatedPasswordStageListSchema = z
  .object({
    pagination: PaginationSchema,
    results: z.array(PasswordStageSchema),
    autocomplete: AutocompleteSchema,
  })
  .meta({ ref: 'PaginatedPasswordStageList' })

export type PaginatedPasswordStageList = z.infer<typeof PaginatedPasswordStageListSchema>

export const PermissionCheckSchema = z
  .object({
    pk: z.uuid().meta({ readOnly: true }),
    name: z.string(),
    expression: z.string(),
    endpoints: z.array(z.string()),
    unknown_endpoints: z.array(z.string()).meta({ readOnly: true }),
    unknown_fields: z.record(z.string(), z.array(z.string())).meta({ readOnly: true }),
  })
  .meta({ ref: 'PermissionCheck' })

export type PermissionCheck = z.infer<typeof PermissionCheckSchema>

export const PaginatedPermissionCheckListSchema = z
  .object({
    pagination: PaginationSchema,
    results: z.array(PermissionCheckSchema),
    autocomplete: AutocompleteSchema,
  })
  .meta({ ref: 'PaginatedPermissionCheckList' })

export type PaginatedPermissionCheckList = z.infer<typeof PaginatedPermissionCheckListSchema>

export const PaginatedPermissionListSchema = z
  .object({
    pagination: PaginationSchema,
    results: z.array(PermissionSchema),
    autocomplete: AutocompleteSchema,
  })
  .meta({ ref: 'PaginatedPermissionList' })

export type PaginatedPermissionList = z.infer<typeof PaginatedPermissionListSchema>

export const PlexSourceSchema = z
  .object({
    pk: z.uuid().meta({ readOnly: true }),
    name: z.string().meta({ description: "Source's display Name." }),
    slug: z
      .string()
      .regex(/^[-a-zA-Z0-9_]+$/)
      .meta({ description: 'Internal source name, used in URLs.' }),
    enabled: z.boolean().exactOptional(),
    promoted: z
      .boolean()
      .meta({
        description:
          'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
      })
      .exactOptional(),
    authentication_flow: z
      .uuid()
      .nullable()
      .meta({ description: 'Flow to use when authenticating existing users.' })
      .exactOptional(),
    enrollment_flow: z
      .uuid()
      .nullable()
      .meta({ description: 'Flow to use when enrolling new users.' })
      .exactOptional(),
    user_property_mappings: z.array(z.uuid()).exactOptional(),
    group_property_mappings: z.array(z.uuid()).exactOptional(),
    component: z
      .string()
      .meta({
        description: 'Get object component so that we know how to edit the object',
        readOnly: true,
      }),
    verbose_name: z.string().meta({ description: "Return object's verbose_name", readOnly: true }),
    verbose_name_plural: z
      .string()
      .meta({ description: "Return object's plural verbose_name", readOnly: true }),
    meta_model_name: z.string().meta({ description: 'Return internal model name', readOnly: true }),
    policy_engine_mode: PolicyEngineModeSchema.exactOptional(),
    user_matching_mode: UserMatchingModeEnumSchema.meta({
      description:
        'How the source determines if an existing user should be authenticated or a new user enrolled.',
    }).exactOptional(),
    managed: z
      .string()
      .nullable()
      .meta({
        description:
          'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
        readOnly: true,
      }),
    user_path_template: z.string().exactOptional(),
    icon: z.string().exactOptional(),
    icon_url: z.string().meta({ readOnly: true }),
    icon_themed_urls: ThemedUrlsSchema.nullable().meta({ readOnly: true }),
    group_matching_mode: GroupMatchingModeEnumSchema.meta({
      description:
        'How the source determines if an existing group should be used or a new group created.',
    }).exactOptional(),
    client_id: z
      .string()
      .meta({ description: 'Client identifier used to talk to Plex.' })
      .exactOptional(),
    allowed_servers: z
      .array(z.string())
      .meta({
        description:
          'Which servers a user has to be a member of to be granted access. Empty list allows every server.',
      })
      .exactOptional(),
    allow_friends: z
      .boolean()
      .meta({ description: "Allow friends to authenticate, even if you don't share a server." })
      .exactOptional(),
    plex_token: z.string().meta({ description: 'Plex token used to check friends' }),
  })
  .meta({ description: 'Plex Source Serializer' })
  .meta({ ref: 'PlexSource' })

export type PlexSource = z.infer<typeof PlexSourceSchema>

export const PaginatedPlexSourceListSchema = z
  .object({
    pagination: PaginationSchema,
    results: z.array(PlexSourceSchema),
    autocomplete: AutocompleteSchema,
  })
  .meta({ ref: 'PaginatedPlexSourceList' })

export type PaginatedPlexSourceList = z.infer<typeof PaginatedPlexSourceListSchema>

export const PlexSourcePropertyMappingSchema = z
  .object({
    pk: z.uuid().meta({ readOnly: true }),
    managed: z
      .string()
      .nullable()
      .meta({
        description:
          'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
      })
      .exactOptional(),
    name: z.string(),
    expression: z.string(),
    component: z
      .string()
      .meta({
        description: "Get object's component so that we know how to edit the object",
        readOnly: true,
      }),
    verbose_name: z.string().meta({ description: "Return object's verbose_name", readOnly: true }),
    verbose_name_plural: z
      .string()
      .meta({ description: "Return object's plural verbose_name", readOnly: true }),
    meta_model_name: z.string().meta({ description: 'Return internal model name', readOnly: true }),
  })
  .meta({ description: 'PlexSourcePropertyMapping Serializer' })
  .meta({ ref: 'PlexSourcePropertyMapping' })

export type PlexSourcePropertyMapping = z.infer<typeof PlexSourcePropertyMappingSchema>

export const PaginatedPlexSourcePropertyMappingListSchema = z
  .object({
    pagination: PaginationSchema,
    results: z.array(PlexSourcePropertyMappingSchema),
    autocomplete: AutocompleteSchema,
  })
  .meta({ ref: 'PaginatedPlexSourcePropertyMappingList' })

export type PaginatedPlexSourcePropertyMappingList = z.infer<
  typeof PaginatedPlexSourcePropertyMappingListSchema
>

export const PolicyBindingSchema = z
  .object({
    pk: z.uuid().meta({ readOnly: true }),
    policy: z.uuid().nullable().exactOptional(),
    group: z.uuid().nullable().exactOptional(),
    user: z.int().nullable().exactOptional(),
    policy_obj: PolicySchema.nullable().meta({ readOnly: true }),
    group_obj: PartialGroupSchema.nullable().meta({ readOnly: true }),
    user_obj: PartialUserSchema.nullable().meta({ readOnly: true }),
    target: z.uuid(),
    negate: z
      .boolean()
      .meta({ description: 'Negates the outcome of the policy. Messages are unaffected.' })
      .exactOptional(),
    enabled: z.boolean().exactOptional(),
    dry_run: z
      .boolean()
      .meta({ description: 'Execute the policy but ignore its result.' })
      .exactOptional(),
    order: z.int().min(-2147483648).max(2147483647),
    timeout: z
      .int()
      .min(0)
      .max(2147483647)
      .meta({ description: 'Timeout after which Policy execution is terminated.' })
      .exactOptional(),
    failure_result: z
      .boolean()
      .meta({ description: 'Result if the Policy execution fails.' })
      .exactOptional(),
    expires: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }),
    expiring: z.boolean().meta({ readOnly: true }),
  })
  .meta({ description: 'PolicyBinding Serializer' })
  .meta({ ref: 'PolicyBinding' })

export type PolicyBinding = z.infer<typeof PolicyBindingSchema>

export const PaginatedPolicyBindingListSchema = z
  .object({
    pagination: PaginationSchema,
    results: z.array(PolicyBindingSchema),
    autocomplete: AutocompleteSchema,
  })
  .meta({ ref: 'PaginatedPolicyBindingList' })

export type PaginatedPolicyBindingList = z.infer<typeof PaginatedPolicyBindingListSchema>

export const PaginatedPolicyListSchema = z
  .object({
    pagination: PaginationSchema,
    results: z.array(PolicySchema),
    autocomplete: AutocompleteSchema,
  })
  .meta({ ref: 'PaginatedPolicyList' })

export type PaginatedPolicyList = z.infer<typeof PaginatedPolicyListSchema>

export const PromptStageSchema = z
  .object({
    pk: z.uuid().meta({ readOnly: true }),
    name: z.string(),
    component: z
      .string()
      .meta({
        description: 'Get object type so that we know how to edit the object',
        readOnly: true,
      }),
    verbose_name: z.string().meta({ description: "Return object's verbose_name", readOnly: true }),
    verbose_name_plural: z
      .string()
      .meta({ description: "Return object's plural verbose_name", readOnly: true }),
    meta_model_name: z.string().meta({ description: 'Return internal model name', readOnly: true }),
    flow_set: z.array(FlowSetSchema).meta({ readOnly: true }),
    fields: z.array(z.uuid()),
    validation_policies: z.array(z.uuid()).exactOptional(),
  })
  .meta({ description: 'PromptStage Serializer' })
  .meta({ ref: 'PromptStage' })

export type PromptStage = z.infer<typeof PromptStageSchema>

export const PromptSchema = z
  .object({
    pk: z.uuid().meta({ readOnly: true }),
    name: z.string(),
    field_key: z
      .string()
      .meta({ description: 'Name of the form field, also used to store the value' }),
    label: z.string(),
    type: PromptTypeEnumSchema,
    required: z.boolean().exactOptional(),
    placeholder: z
      .string()
      .meta({
        description:
          'Optionally provide a short hint that describes the expected input value. When creating a fixed choice field, enable interpreting as expression and return a list to return multiple choices.',
      })
      .exactOptional(),
    initial_value: z
      .string()
      .meta({
        description:
          'Optionally pre-fill the input with an initial value. When creating a fixed choice field, enable interpreting as expression and return a list to return multiple default choices.',
      })
      .exactOptional(),
    order: z.int().min(-2147483648).max(2147483647).exactOptional(),
    prompt_stages_obj: z.array(PromptStageSchema).meta({ readOnly: true }),
    sub_text: z.string().exactOptional(),
    placeholder_expression: z.boolean().exactOptional(),
    initial_value_expression: z.boolean().exactOptional(),
  })
  .meta({ description: 'Prompt Serializer' })
  .meta({ ref: 'Prompt' })

export type Prompt = z.infer<typeof PromptSchema>

export const PaginatedPromptListSchema = z
  .object({
    pagination: PaginationSchema,
    results: z.array(PromptSchema),
    autocomplete: AutocompleteSchema,
  })
  .meta({ ref: 'PaginatedPromptList' })

export type PaginatedPromptList = z.infer<typeof PaginatedPromptListSchema>

export const PaginatedPromptStageListSchema = z
  .object({
    pagination: PaginationSchema,
    results: z.array(PromptStageSchema),
    autocomplete: AutocompleteSchema,
  })
  .meta({ ref: 'PaginatedPromptStageList' })

export type PaginatedPromptStageList = z.infer<typeof PaginatedPromptStageListSchema>

export const PropertyMappingSchema = z
  .object({
    pk: z.uuid().meta({ readOnly: true }),
    managed: z
      .string()
      .nullable()
      .meta({
        description:
          'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
      })
      .exactOptional(),
    name: z.string(),
    expression: z.string(),
    component: z
      .string()
      .meta({
        description: "Get object's component so that we know how to edit the object",
        readOnly: true,
      }),
    verbose_name: z.string().meta({ description: "Return object's verbose_name", readOnly: true }),
    verbose_name_plural: z
      .string()
      .meta({ description: "Return object's plural verbose_name", readOnly: true }),
    meta_model_name: z.string().meta({ description: 'Return internal model name', readOnly: true }),
  })
  .meta({ description: 'PropertyMapping Serializer' })
  .meta({ ref: 'PropertyMapping' })

export type PropertyMapping = z.infer<typeof PropertyMappingSchema>

export const PaginatedPropertyMappingListSchema = z
  .object({
    pagination: PaginationSchema,
    results: z.array(PropertyMappingSchema),
    autocomplete: AutocompleteSchema,
  })
  .meta({ ref: 'PaginatedPropertyMappingList' })

export type PaginatedPropertyMappingList = z.infer<typeof PaginatedPropertyMappingListSchema>

export const PaginatedProviderListSchema = z
  .object({
    pagination: PaginationSchema,
    results: z.array(ProviderSchema),
    autocomplete: AutocompleteSchema,
  })
  .meta({ ref: 'PaginatedProviderList' })

export type PaginatedProviderList = z.infer<typeof PaginatedProviderListSchema>

export const ProxyModeSchema = z
  .enum(['proxy', 'forward_single', 'forward_domain'])
  .meta({ ref: 'ProxyMode' })

export type ProxyMode = z.infer<typeof ProxyModeSchema>

export const ProxyOutpostConfigSchema = z
  .object({
    pk: z.int().meta({ readOnly: true }),
    name: z.string(),
    internal_host: z.url().exactOptional(),
    external_host: z.url(),
    internal_host_ssl_validation: z
      .boolean()
      .meta({ description: 'Validate SSL Certificates of upstream servers' })
      .exactOptional(),
    client_id: z.string().max(255).exactOptional(),
    client_secret: z.string().max(255).exactOptional(),
    oidc_configuration: OpenIDConnectConfigurationSchema.meta({ readOnly: true }),
    cookie_secret: z.string().exactOptional(),
    certificate: z.uuid().nullable().exactOptional(),
    skip_path_regex: z
      .string()
      .meta({
        description:
          'Regular expressions for which authentication is not required. Each new line is interpreted as a new Regular Expression.',
      })
      .exactOptional(),
    basic_auth_enabled: z
      .boolean()
      .meta({
        description:
          'Set a custom HTTP-Basic Authentication header based on values from authentik.',
      })
      .exactOptional(),
    basic_auth_password_attribute: z
      .string()
      .meta({
        description: 'User/Group Attribute used for the password part of the HTTP-Basic Header.',
      })
      .exactOptional(),
    basic_auth_user_attribute: z
      .string()
      .meta({
        description:
          "User/Group Attribute used for the user part of the HTTP-Basic Header. If not set, the user's Email address is used.",
      })
      .exactOptional(),
    mode: ProxyModeSchema.meta({
      description:
        'Enable support for forwardAuth in traefik and nginx auth_request. Exclusive with internal_host.',
    }).exactOptional(),
    cookie_domain: z.string().exactOptional(),
    access_token_validity: z
      .number()
      .nullable()
      .meta({ description: 'Get token validity as second count', readOnly: true }),
    intercept_header_auth: z
      .boolean()
      .meta({
        description:
          'When enabled, this provider will intercept the authorization header and authenticate requests based on its value.',
      })
      .exactOptional(),
    scopes_to_request: z
      .array(z.string())
      .meta({
        description:
          'Get all the scope names the outpost should request,\nincluding custom-defined ones',
        readOnly: true,
      }),
    assigned_application_slug: z
      .string()
      .meta({ description: 'Internal application name, used in URLs.', readOnly: true }),
    assigned_application_name: z
      .string()
      .meta({ description: "Application's display Name.", readOnly: true }),
  })
  .meta({ description: 'Proxy provider serializer for outposts' })
  .meta({ ref: 'ProxyOutpostConfig' })

export type ProxyOutpostConfig = z.infer<typeof ProxyOutpostConfigSchema>

export const PaginatedProxyOutpostConfigListSchema = z
  .object({
    pagination: PaginationSchema,
    results: z.array(ProxyOutpostConfigSchema),
    autocomplete: AutocompleteSchema,
  })
  .meta({ ref: 'PaginatedProxyOutpostConfigList' })

export type PaginatedProxyOutpostConfigList = z.infer<typeof PaginatedProxyOutpostConfigListSchema>

export const ProxyProviderSchema = z
  .object({
    pk: z.int().meta({ readOnly: true }),
    name: z.string(),
    authentication_flow: z
      .uuid()
      .nullable()
      .meta({
        description:
          'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
      })
      .exactOptional(),
    authorization_flow: z.uuid().meta({ description: 'Flow used when authorizing this provider.' }),
    invalidation_flow: z
      .uuid()
      .meta({ description: 'Flow used ending the session from a provider.' }),
    property_mappings: z.array(z.uuid()).exactOptional(),
    component: z
      .string()
      .meta({
        description: 'Get object component so that we know how to edit the object',
        readOnly: true,
      }),
    assigned_application_slug: z
      .string()
      .nullable()
      .meta({ description: 'Internal application name, used in URLs.', readOnly: true }),
    assigned_application_name: z
      .string()
      .nullable()
      .meta({ description: "Application's display Name.", readOnly: true }),
    assigned_backchannel_application_slug: z
      .string()
      .nullable()
      .meta({ description: 'Internal application name, used in URLs.', readOnly: true }),
    assigned_backchannel_application_name: z
      .string()
      .nullable()
      .meta({ description: "Application's display Name.", readOnly: true }),
    verbose_name: z.string().meta({ description: "Return object's verbose_name", readOnly: true }),
    verbose_name_plural: z
      .string()
      .meta({ description: "Return object's plural verbose_name", readOnly: true }),
    meta_model_name: z.string().meta({ description: 'Return internal model name', readOnly: true }),
    client_id: z.string().meta({ readOnly: true }),
    internal_host: z.url().exactOptional(),
    external_host: z.url(),
    internal_host_ssl_validation: z
      .boolean()
      .meta({ description: 'Validate SSL Certificates of upstream servers' })
      .exactOptional(),
    certificate: z.uuid().nullable().exactOptional(),
    skip_path_regex: z
      .string()
      .meta({
        description:
          'Regular expressions for which authentication is not required. Each new line is interpreted as a new Regular Expression.',
      })
      .exactOptional(),
    basic_auth_enabled: z
      .boolean()
      .meta({
        description:
          'Set a custom HTTP-Basic Authentication header based on values from authentik.',
      })
      .exactOptional(),
    basic_auth_password_attribute: z
      .string()
      .meta({
        description: 'User/Group Attribute used for the password part of the HTTP-Basic Header.',
      })
      .exactOptional(),
    basic_auth_user_attribute: z
      .string()
      .meta({
        description:
          "User/Group Attribute used for the user part of the HTTP-Basic Header. If not set, the user's Email address is used.",
      })
      .exactOptional(),
    mode: ProxyModeSchema.meta({
      description:
        'Enable support for forwardAuth in traefik and nginx auth_request. Exclusive with internal_host.',
    }).exactOptional(),
    intercept_header_auth: z
      .boolean()
      .meta({
        description:
          'When enabled, this provider will intercept the authorization header and authenticate requests based on its value.',
      })
      .exactOptional(),
    redirect_uris: z.array(RedirectURISchema).meta({ readOnly: true }),
    cookie_domain: z.string().exactOptional(),
    jwt_federation_sources: z.array(z.uuid()).exactOptional(),
    jwt_federation_providers: z.array(z.int()).exactOptional(),
    access_token_validity: z
      .string()
      .meta({
        description:
          'Tokens not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
      })
      .exactOptional(),
    refresh_token_validity: z
      .string()
      .meta({
        description:
          'Tokens not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
      })
      .exactOptional(),
    outpost_set: z.array(z.string()).meta({ readOnly: true }),
  })
  .meta({ description: 'ProxyProvider Serializer' })
  .meta({ ref: 'ProxyProvider' })

export type ProxyProvider = z.infer<typeof ProxyProviderSchema>

export const PaginatedProxyProviderListSchema = z
  .object({
    pagination: PaginationSchema,
    results: z.array(ProxyProviderSchema),
    autocomplete: AutocompleteSchema,
  })
  .meta({ ref: 'PaginatedProxyProviderList' })

export type PaginatedProxyProviderList = z.infer<typeof PaginatedProxyProviderListSchema>

export const RACDeviceProtocolSchema = z
  .object({ protocol: z.string(), launch_url: z.string().nullable() })
  .meta({ description: 'A protocol a device can be connected to with' })
  .meta({ ref: 'RACDeviceProtocol' })

export type RACDeviceProtocol = z.infer<typeof RACDeviceProtocolSchema>

export const RACDeviceSchema = z
  .object({
    device_uuid: z.uuid().exactOptional(),
    name: z.string(),
    protocols: z.array(RACDeviceProtocolSchema).meta({ readOnly: true }),
    override_pk: z
      .int()
      .nullable()
      .meta({
        description: "Primary key of this device's connection override, if it has one",
        readOnly: true,
      }),
  })
  .meta({
    description:
      'Device as it can be launched through a RAC provider. Deliberately does not\ninclude any connection settings, as this is also used by end-users launching a\nconnection.',
  })
  .meta({ ref: 'RACDevice' })

export type RACDevice = z.infer<typeof RACDeviceSchema>

export const PaginatedRACDeviceListSchema = z
  .object({
    pagination: PaginationSchema,
    results: z.array(RACDeviceSchema),
    autocomplete: AutocompleteSchema,
  })
  .meta({ ref: 'PaginatedRACDeviceList' })

export type PaginatedRACDeviceList = z.infer<typeof PaginatedRACDeviceListSchema>

export const RACPropertyMappingSchema = z
  .object({
    pk: z.uuid().meta({ readOnly: true }),
    managed: z
      .string()
      .nullable()
      .meta({
        description:
          'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
      })
      .exactOptional(),
    name: z.string(),
    expression: z.string().exactOptional(),
    component: z
      .string()
      .meta({
        description: "Get object's component so that we know how to edit the object",
        readOnly: true,
      }),
    verbose_name: z.string().meta({ description: "Return object's verbose_name", readOnly: true }),
    verbose_name_plural: z
      .string()
      .meta({ description: "Return object's plural verbose_name", readOnly: true }),
    meta_model_name: z.string().meta({ description: 'Return internal model name', readOnly: true }),
    static_settings: z.record(z.string(), z.any()),
  })
  .meta({ description: 'RACPropertyMapping Serializer' })
  .meta({ ref: 'RACPropertyMapping' })

export type RACPropertyMapping = z.infer<typeof RACPropertyMappingSchema>

export const PaginatedRACPropertyMappingListSchema = z
  .object({
    pagination: PaginationSchema,
    results: z.array(RACPropertyMappingSchema),
    autocomplete: AutocompleteSchema,
  })
  .meta({ ref: 'PaginatedRACPropertyMappingList' })

export type PaginatedRACPropertyMappingList = z.infer<typeof PaginatedRACPropertyMappingListSchema>

export const PaginatedRACProviderListSchema = z
  .object({
    pagination: PaginationSchema,
    results: z.array(RACProviderSchema),
    autocomplete: AutocompleteSchema,
  })
  .meta({ ref: 'PaginatedRACProviderList' })

export type PaginatedRACProviderList = z.infer<typeof PaginatedRACProviderListSchema>

export const RadiusOutpostConfigSchema = z
  .object({
    pk: z.int().meta({ readOnly: true }),
    name: z.string(),
    application_slug: z.string(),
    auth_flow_slug: z.string(),
    client_networks: z
      .string()
      .meta({
        description:
          'List of CIDRs (comma-separated) that clients can connect from. A more specific CIDR will match before a looser one. Clients connecting from a non-specified CIDR will be dropped.',
      })
      .exactOptional(),
    shared_secret: z
      .string()
      .meta({ description: 'Shared secret between clients and server to hash packets.' })
      .exactOptional(),
    mfa_support: z
      .boolean()
      .meta({
        description:
          'When enabled, code-based multi-factor authentication can be used by appending a semicolon and the TOTP code to the password. This should only be enabled if all users that will bind to this provider have a TOTP device configured, as otherwise a password may incorrectly be rejected if it contains a semicolon.',
      })
      .exactOptional(),
    certificate: z.uuid().nullable().exactOptional(),
  })
  .meta({ description: 'RadiusProvider Serializer' })
  .meta({ ref: 'RadiusOutpostConfig' })

export type RadiusOutpostConfig = z.infer<typeof RadiusOutpostConfigSchema>

export const PaginatedRadiusOutpostConfigListSchema = z
  .object({
    pagination: PaginationSchema,
    results: z.array(RadiusOutpostConfigSchema),
    autocomplete: AutocompleteSchema,
  })
  .meta({ ref: 'PaginatedRadiusOutpostConfigList' })

export type PaginatedRadiusOutpostConfigList = z.infer<
  typeof PaginatedRadiusOutpostConfigListSchema
>

export const RadiusProviderSchema = z
  .object({
    pk: z.int().meta({ readOnly: true }),
    name: z.string(),
    authentication_flow: z
      .uuid()
      .nullable()
      .meta({
        description:
          'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
      })
      .exactOptional(),
    authorization_flow: z.uuid().meta({ description: 'Flow used when authorizing this provider.' }),
    invalidation_flow: z
      .uuid()
      .meta({ description: 'Flow used ending the session from a provider.' }),
    property_mappings: z.array(z.uuid()).exactOptional(),
    component: z
      .string()
      .meta({
        description: 'Get object component so that we know how to edit the object',
        readOnly: true,
      }),
    assigned_application_slug: z
      .string()
      .nullable()
      .meta({ description: 'Internal application name, used in URLs.', readOnly: true }),
    assigned_application_name: z
      .string()
      .nullable()
      .meta({ description: "Application's display Name.", readOnly: true }),
    assigned_backchannel_application_slug: z
      .string()
      .nullable()
      .meta({ description: 'Internal application name, used in URLs.', readOnly: true }),
    assigned_backchannel_application_name: z
      .string()
      .nullable()
      .meta({ description: "Application's display Name.", readOnly: true }),
    verbose_name: z.string().meta({ description: "Return object's verbose_name", readOnly: true }),
    verbose_name_plural: z
      .string()
      .meta({ description: "Return object's plural verbose_name", readOnly: true }),
    meta_model_name: z.string().meta({ description: 'Return internal model name', readOnly: true }),
    client_networks: z
      .string()
      .meta({
        description:
          'List of CIDRs (comma-separated) that clients can connect from. A more specific CIDR will match before a looser one. Clients connecting from a non-specified CIDR will be dropped.',
      })
      .exactOptional(),
    shared_secret: z
      .string()
      .meta({ description: 'Shared secret between clients and server to hash packets.' })
      .exactOptional(),
    outpost_set: z.array(z.string()).meta({ readOnly: true }),
    mfa_support: z
      .boolean()
      .meta({
        description:
          'When enabled, code-based multi-factor authentication can be used by appending a semicolon and the TOTP code to the password. This should only be enabled if all users that will bind to this provider have a TOTP device configured, as otherwise a password may incorrectly be rejected if it contains a semicolon.',
      })
      .exactOptional(),
    certificate: z.uuid().nullable().exactOptional(),
  })
  .meta({ description: 'RadiusProvider Serializer' })
  .meta({ ref: 'RadiusProvider' })

export type RadiusProvider = z.infer<typeof RadiusProviderSchema>

export const PaginatedRadiusProviderListSchema = z
  .object({
    pagination: PaginationSchema,
    results: z.array(RadiusProviderSchema),
    autocomplete: AutocompleteSchema,
  })
  .meta({ ref: 'PaginatedRadiusProviderList' })

export type PaginatedRadiusProviderList = z.infer<typeof PaginatedRadiusProviderListSchema>

export const RadiusProviderPropertyMappingSchema = z
  .object({
    pk: z.uuid().meta({ readOnly: true }),
    managed: z
      .string()
      .nullable()
      .meta({
        description:
          'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
      })
      .exactOptional(),
    name: z.string(),
    expression: z.string(),
    component: z
      .string()
      .meta({
        description: "Get object's component so that we know how to edit the object",
        readOnly: true,
      }),
    verbose_name: z.string().meta({ description: "Return object's verbose_name", readOnly: true }),
    verbose_name_plural: z
      .string()
      .meta({ description: "Return object's plural verbose_name", readOnly: true }),
    meta_model_name: z.string().meta({ description: 'Return internal model name', readOnly: true }),
  })
  .meta({ description: 'RadiusProviderPropertyMapping Serializer' })
  .meta({ ref: 'RadiusProviderPropertyMapping' })

export type RadiusProviderPropertyMapping = z.infer<typeof RadiusProviderPropertyMappingSchema>

export const PaginatedRadiusProviderPropertyMappingListSchema = z
  .object({
    pagination: PaginationSchema,
    results: z.array(RadiusProviderPropertyMappingSchema),
    autocomplete: AutocompleteSchema,
  })
  .meta({ ref: 'PaginatedRadiusProviderPropertyMappingList' })

export type PaginatedRadiusProviderPropertyMappingList = z.infer<
  typeof PaginatedRadiusProviderPropertyMappingListSchema
>

export const RedirectStageModeEnumSchema = z
  .enum(['static', 'flow'])
  .meta({ ref: 'RedirectStageModeEnum' })

export type RedirectStageModeEnum = z.infer<typeof RedirectStageModeEnumSchema>

export const RedirectStageSchema = z
  .object({
    pk: z.uuid().meta({ readOnly: true }),
    name: z.string(),
    component: z
      .string()
      .meta({
        description: 'Get object type so that we know how to edit the object',
        readOnly: true,
      }),
    verbose_name: z.string().meta({ description: "Return object's verbose_name", readOnly: true }),
    verbose_name_plural: z
      .string()
      .meta({ description: "Return object's plural verbose_name", readOnly: true }),
    meta_model_name: z.string().meta({ description: 'Return internal model name', readOnly: true }),
    flow_set: z.array(FlowSetSchema).meta({ readOnly: true }),
    keep_context: z.boolean().exactOptional(),
    mode: RedirectStageModeEnumSchema,
    target_static: z.string().exactOptional(),
    target_flow: z.uuid().nullable().exactOptional(),
  })
  .meta({ description: 'RedirectStage Serializer' })
  .meta({ ref: 'RedirectStage' })

export type RedirectStage = z.infer<typeof RedirectStageSchema>

export const PaginatedRedirectStageListSchema = z
  .object({
    pagination: PaginationSchema,
    results: z.array(RedirectStageSchema),
    autocomplete: AutocompleteSchema,
  })
  .meta({ ref: 'PaginatedRedirectStageList' })

export type PaginatedRedirectStageList = z.infer<typeof PaginatedRedirectStageListSchema>

export const ReputationSchema = z
  .object({
    pk: z.uuid().exactOptional(),
    identifier: z.string(),
    ip: z.string(),
    ip_geo_data: z.record(z.string(), z.any()).exactOptional(),
    ip_asn_data: z.record(z.string(), z.any()).exactOptional(),
    score: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(-9223372036854775808n).max(9223372036854775808n))
      .exactOptional(),
    updated: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  })
  .meta({ description: 'Reputation Serializer' })
  .meta({ ref: 'Reputation' })

export type Reputation = z.infer<typeof ReputationSchema>

export const PaginatedReputationListSchema = z
  .object({
    pagination: PaginationSchema,
    results: z.array(ReputationSchema),
    autocomplete: AutocompleteSchema,
  })
  .meta({ ref: 'PaginatedReputationList' })

export type PaginatedReputationList = z.infer<typeof PaginatedReputationListSchema>

export const ReputationPolicySchema = z
  .object({
    pk: z.uuid().meta({ readOnly: true }),
    name: z.string(),
    execution_logging: z
      .boolean()
      .meta({
        description:
          'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
      })
      .exactOptional(),
    component: z
      .string()
      .meta({
        description: 'Get object component so that we know how to edit the object',
        readOnly: true,
      }),
    verbose_name: z.string().meta({ description: "Return object's verbose_name", readOnly: true }),
    verbose_name_plural: z
      .string()
      .meta({ description: "Return object's plural verbose_name", readOnly: true }),
    meta_model_name: z.string().meta({ description: 'Return internal model name', readOnly: true }),
    bound_to: z.int().meta({ description: 'Return objects policy is bound to', readOnly: true }),
    last_updated: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    created: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    check_ip: z.boolean().exactOptional(),
    check_username: z.boolean().exactOptional(),
    threshold: z.int().min(-2147483648).max(2147483647).exactOptional(),
  })
  .meta({ description: 'Reputation Policy Serializer' })
  .meta({ ref: 'ReputationPolicy' })

export type ReputationPolicy = z.infer<typeof ReputationPolicySchema>

export const PaginatedReputationPolicyListSchema = z
  .object({
    pagination: PaginationSchema,
    results: z.array(ReputationPolicySchema),
    autocomplete: AutocompleteSchema,
  })
  .meta({ ref: 'PaginatedReputationPolicyList' })

export type PaginatedReputationPolicyList = z.infer<typeof PaginatedReputationPolicyListSchema>

export const RequestRuleSchema = z
  .object({
    uuid: z.uuid().exactOptional(),
    pbm_uuid: z.uuid().meta({ readOnly: true }),
    policy_engine_mode: PolicyEngineModeSchema.exactOptional(),
    name: z.string(),
    targets: z.array(z.uuid()).meta({ readOnly: true }),
    notification_transports: z.array(z.uuid()).exactOptional(),
    notification_mode: NotificationModeEnumSchema.exactOptional(),
    min_reviewers: z.int().min(0).max(32767).exactOptional(),
    min_reviewers_is_per_group: z.boolean().exactOptional(),
    request_flow: z.uuid().nullable().exactOptional(),
  })
  .meta({
    description:
      'Mixin to validate that a valid enterprise license\nexists before allowing to save the object',
  })
  .meta({ ref: 'RequestRule' })

export type RequestRule = z.infer<typeof RequestRuleSchema>

export const RelatedTargetSchema = z
  .object({
    verbose_name: z.string().meta({ description: "Return object's verbose_name", readOnly: true }),
    verbose_name_plural: z
      .string()
      .meta({ description: "Return object's plural verbose_name", readOnly: true }),
    meta_model_name: z.string().meta({ description: 'Return internal model name', readOnly: true }),
    pbm_uuid: z.string().meta({ readOnly: true }),
    label: z.string().meta({ readOnly: true }),
  })
  .meta({ description: 'Simplified related target object' })
  .meta({ ref: 'RelatedTarget' })

export type RelatedTarget = z.infer<typeof RelatedTargetSchema>

export const RequestRuleBindingSchema = z
  .object({
    uuid: z.uuid().exactOptional(),
    pbm_uuid: z.uuid().meta({ readOnly: true }),
    policy_engine_mode: PolicyEngineModeSchema.exactOptional(),
    rule: z.uuid(),
    rule_obj: RequestRuleSchema.meta({ readOnly: true }),
    target: z.uuid(),
    related: z.array(z.uuid()).meta({ readOnly: true }),
    related_obj: z.array(RelatedTargetSchema).meta({ readOnly: true }),
    expiry_pending: z
      .string()
      .meta({
        description:
          'How long a request against this binding stays pending before it automatically lapses if not approved or denied.',
      })
      .exactOptional(),
    expiry_granted_max: z
      .string()
      .meta({ description: 'The maximum duration a grant approved against this binding can last.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Mixin to validate that a valid enterprise license\nexists before allowing to save the object',
  })
  .meta({ ref: 'RequestRuleBinding' })

export type RequestRuleBinding = z.infer<typeof RequestRuleBindingSchema>

export const PaginatedRequestRuleBindingListSchema = z
  .object({
    pagination: PaginationSchema,
    results: z.array(RequestRuleBindingSchema),
    autocomplete: AutocompleteSchema,
  })
  .meta({ ref: 'PaginatedRequestRuleBindingList' })

export type PaginatedRequestRuleBindingList = z.infer<typeof PaginatedRequestRuleBindingListSchema>

export const RequestRuleChildBindingSchema = z
  .object({ uuid: z.uuid().exactOptional(), binding: z.uuid(), target: z.uuid() })
  .meta({ ref: 'RequestRuleChildBinding' })

export type RequestRuleChildBinding = z.infer<typeof RequestRuleChildBindingSchema>

export const PaginatedRequestRuleChildBindingListSchema = z
  .object({
    pagination: PaginationSchema,
    results: z.array(RequestRuleChildBindingSchema),
    autocomplete: AutocompleteSchema,
  })
  .meta({ ref: 'PaginatedRequestRuleChildBindingList' })

export type PaginatedRequestRuleChildBindingList = z.infer<
  typeof PaginatedRequestRuleChildBindingListSchema
>

export const PaginatedRequestRuleListSchema = z
  .object({
    pagination: PaginationSchema,
    results: z.array(RequestRuleSchema),
    autocomplete: AutocompleteSchema,
  })
  .meta({ ref: 'PaginatedRequestRuleList' })

export type PaginatedRequestRuleList = z.infer<typeof PaginatedRequestRuleListSchema>

export const PaginatedRequestableTargetListSchema = z
  .object({
    pagination: PaginationSchema,
    results: z.array(RequestableTargetSchema),
    autocomplete: AutocompleteSchema,
  })
  .meta({ ref: 'PaginatedRequestableTargetList' })

export type PaginatedRequestableTargetList = z.infer<typeof PaginatedRequestableTargetListSchema>

export const RoleObjectPermissionSchema = z
  .object({
    id: z.int().meta({ readOnly: true }),
    codename: z.string().meta({ readOnly: true }),
    model: z.string().meta({ readOnly: true }),
    app_label: z.string().meta({ readOnly: true }),
    object_pk: z.string(),
    name: z.string().meta({ readOnly: true }),
  })
  .meta({ description: 'Role-bound object level permission' })
  .meta({ ref: 'RoleObjectPermission' })

export type RoleObjectPermission = z.infer<typeof RoleObjectPermissionSchema>

export const RoleModelPermissionSchema = z
  .object({
    id: z.int().meta({ readOnly: true }),
    codename: z.string().meta({ readOnly: true }),
    model: z.string().meta({ readOnly: true }),
    app_label: z.string().meta({ readOnly: true }),
    name: z.string().meta({ readOnly: true }),
  })
  .meta({ description: 'Role-bound object level permission' })
  .meta({ ref: 'RoleModelPermission' })

export type RoleModelPermission = z.infer<typeof RoleModelPermissionSchema>

export const RoleAssignedObjectPermissionSchema = z
  .object({
    role_pk: z.string().meta({ readOnly: true }),
    name: z.string().meta({ readOnly: true }),
    object_permissions: z.array(RoleObjectPermissionSchema),
    model_permissions: z.array(RoleModelPermissionSchema),
  })
  .meta({ description: 'Roles assigned object permission serializer' })
  .meta({ ref: 'RoleAssignedObjectPermission' })

export type RoleAssignedObjectPermission = z.infer<typeof RoleAssignedObjectPermissionSchema>

export const PaginatedRoleAssignedObjectPermissionListSchema = z
  .object({
    pagination: PaginationSchema,
    results: z.array(RoleAssignedObjectPermissionSchema),
    autocomplete: AutocompleteSchema,
  })
  .meta({ ref: 'PaginatedRoleAssignedObjectPermissionList' })

export type PaginatedRoleAssignedObjectPermissionList = z.infer<
  typeof PaginatedRoleAssignedObjectPermissionListSchema
>

export const PaginatedRoleListSchema = z
  .object({
    pagination: PaginationSchema,
    results: z.array(RoleSchema),
    autocomplete: AutocompleteSchema,
  })
  .meta({ ref: 'PaginatedRoleList' })

export type PaginatedRoleList = z.infer<typeof PaginatedRoleListSchema>

export const SAMLPropertyMappingSchema = z
  .object({
    pk: z.uuid().meta({ readOnly: true }),
    managed: z
      .string()
      .nullable()
      .meta({
        description:
          'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
      })
      .exactOptional(),
    name: z.string(),
    expression: z.string(),
    component: z
      .string()
      .meta({
        description: "Get object's component so that we know how to edit the object",
        readOnly: true,
      }),
    verbose_name: z.string().meta({ description: "Return object's verbose_name", readOnly: true }),
    verbose_name_plural: z
      .string()
      .meta({ description: "Return object's plural verbose_name", readOnly: true }),
    meta_model_name: z.string().meta({ description: 'Return internal model name', readOnly: true }),
    saml_name: z.string(),
    friendly_name: z.string().nullable().exactOptional(),
  })
  .meta({ description: 'SAMLPropertyMapping Serializer' })
  .meta({ ref: 'SAMLPropertyMapping' })

export type SAMLPropertyMapping = z.infer<typeof SAMLPropertyMappingSchema>

export const PaginatedSAMLPropertyMappingListSchema = z
  .object({
    pagination: PaginationSchema,
    results: z.array(SAMLPropertyMappingSchema),
    autocomplete: AutocompleteSchema,
  })
  .meta({ ref: 'PaginatedSAMLPropertyMappingList' })

export type PaginatedSAMLPropertyMappingList = z.infer<
  typeof PaginatedSAMLPropertyMappingListSchema
>

export const SignatureAlgorithmEnumSchema = z
  .enum([
    'http://www.w3.org/2000/09/xmldsig#rsa-sha1',
    'http://www.w3.org/2001/04/xmldsig-more#rsa-sha256',
    'http://www.w3.org/2001/04/xmldsig-more#rsa-sha384',
    'http://www.w3.org/2001/04/xmldsig-more#rsa-sha512',
    'http://www.w3.org/2001/04/xmldsig-more#ecdsa-sha1',
    'http://www.w3.org/2001/04/xmldsig-more#ecdsa-sha256',
    'http://www.w3.org/2001/04/xmldsig-more#ecdsa-sha384',
    'http://www.w3.org/2001/04/xmldsig-more#ecdsa-sha512',
    'http://www.w3.org/2000/09/xmldsig#dsa-sha1',
  ])
  .meta({ ref: 'SignatureAlgorithmEnum' })

export type SignatureAlgorithmEnum = z.infer<typeof SignatureAlgorithmEnumSchema>

export const SAMLLogoutMethodsSchema = z
  .enum(['frontchannel_iframe', 'frontchannel_native', 'backchannel'])
  .meta({ ref: 'SAMLLogoutMethods' })

export type SAMLLogoutMethods = z.infer<typeof SAMLLogoutMethodsSchema>

export const SAMLNameIDPolicyEnumSchema = z
  .enum([
    'urn:oasis:names:tc:SAML:1.1:nameid-format:emailAddress',
    'urn:oasis:names:tc:SAML:2.0:nameid-format:persistent',
    'urn:oasis:names:tc:SAML:1.1:nameid-format:X509SubjectName',
    'urn:oasis:names:tc:SAML:2.0:nameid-format:WindowsDomainQualifiedName',
    'urn:oasis:names:tc:SAML:2.0:nameid-format:transient',
    'urn:oasis:names:tc:SAML:1.1:nameid-format:unspecified',
  ])
  .meta({ ref: 'SAMLNameIDPolicyEnum' })

export type SAMLNameIDPolicyEnum = z.infer<typeof SAMLNameIDPolicyEnumSchema>

export const SAMLProviderSchema = z
  .object({
    pk: z.int().meta({ readOnly: true }),
    name: z.string(),
    authentication_flow: z
      .uuid()
      .nullable()
      .meta({
        description:
          'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
      })
      .exactOptional(),
    authorization_flow: z.uuid().meta({ description: 'Flow used when authorizing this provider.' }),
    invalidation_flow: z
      .uuid()
      .meta({ description: 'Flow used ending the session from a provider.' }),
    property_mappings: z.array(z.uuid()).exactOptional(),
    component: z
      .string()
      .meta({
        description: 'Get object component so that we know how to edit the object',
        readOnly: true,
      }),
    assigned_application_slug: z
      .string()
      .nullable()
      .meta({ description: 'Internal application name, used in URLs.', readOnly: true }),
    assigned_application_name: z
      .string()
      .nullable()
      .meta({ description: "Application's display Name.", readOnly: true }),
    assigned_backchannel_application_slug: z
      .string()
      .nullable()
      .meta({ description: 'Internal application name, used in URLs.', readOnly: true }),
    assigned_backchannel_application_name: z
      .string()
      .nullable()
      .meta({ description: "Application's display Name.", readOnly: true }),
    verbose_name: z.string().meta({ description: "Return object's verbose_name", readOnly: true }),
    verbose_name_plural: z
      .string()
      .meta({ description: "Return object's plural verbose_name", readOnly: true }),
    meta_model_name: z.string().meta({ description: 'Return internal model name', readOnly: true }),
    acs_url: z.url(),
    sls_url: z
      .url()
      .meta({ description: 'Single Logout Service URL where the logout response should be sent.' })
      .exactOptional(),
    audience: z
      .string()
      .meta({
        description:
          'Value of the audience restriction field of the assertion. When left empty, no audience restriction will be added.',
      })
      .exactOptional(),
    issuer_override: z
      .string()
      .meta({
        description:
          'Also known as EntityID. Providing a value overrides the default issuer generated by authentik.',
      })
      .exactOptional(),
    assertion_valid_not_before: z
      .string()
      .meta({
        description:
          'Assertion valid not before current time + this value (Format: hours=-1;minutes=-2;seconds=-3).',
      })
      .exactOptional(),
    assertion_valid_not_on_or_after: z
      .string()
      .meta({
        description:
          'Assertion not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
      })
      .exactOptional(),
    session_valid_not_on_or_after: z
      .string()
      .meta({
        description:
          'Session not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
      })
      .exactOptional(),
    name_id_mapping: z
      .uuid()
      .nullable()
      .meta({
        description:
          'Configure how the NameID value will be created. When left empty, the NameIDPolicy of the incoming request will be considered',
      })
      .exactOptional(),
    authn_context_class_ref_mapping: z
      .uuid()
      .nullable()
      .meta({
        description:
          'Configure how the AuthnContextClassRef value will be created. When left empty, the AuthnContextClassRef will be set based on which authentication methods the user used to authenticate.',
      })
      .exactOptional(),
    digest_algorithm: DigestAlgorithmEnumSchema.exactOptional(),
    signature_algorithm: SignatureAlgorithmEnumSchema.exactOptional(),
    signing_kp: z
      .uuid()
      .nullable()
      .meta({
        description: 'Keypair used to sign outgoing Responses going to the Service Provider.',
      })
      .exactOptional(),
    verification_kp: z
      .uuid()
      .nullable()
      .meta({
        description:
          "When selected, incoming assertion's Signatures will be validated against this certificate. To allow unsigned Requests, leave on default.",
      })
      .exactOptional(),
    encryption_kp: z
      .uuid()
      .nullable()
      .meta({
        description:
          'When selected, incoming assertions are encrypted by the IdP using the public key of the encryption keypair. The assertion is decrypted by the SP using the the private key.',
      })
      .exactOptional(),
    encryption_algorithm: EncryptionAlgorithmEnumSchema.meta({
      description: 'Block cipher used to encrypt the assertion.',
    }).exactOptional(),
    sign_assertion: z.boolean().exactOptional(),
    sign_response: z.boolean().exactOptional(),
    sign_logout_request: z.boolean().exactOptional(),
    sign_logout_response: z.boolean().exactOptional(),
    ignore_force_authn: z
      .boolean()
      .meta({
        description:
          'When enabled, the ForceAuthn attribute set by the Service Provider on an AuthnRequest is ignored and an existing session is used. When disabled, ForceAuthn requires the user to re-authenticate.',
      })
      .exactOptional(),
    sp_binding: SAMLBindingsEnumSchema.meta({
      description: 'This determines how authentik sends the response back to the Service Provider.',
    }).exactOptional(),
    sls_binding: SAMLBindingsEnumSchema.meta({
      description:
        'This determines how authentik sends the logout response back to the Service Provider.',
    }).exactOptional(),
    logout_method: SAMLLogoutMethodsSchema.meta({
      description:
        'Method to use for logout. Front-channel iframe loads all logout URLs simultaneously in hidden iframes. Front-channel native uses your active browser tab to send post requests and redirect to providers. Back-channel sends logout requests directly from the server without user interaction (requires POST SLS binding).',
    }).exactOptional(),
    default_relay_state: z
      .string()
      .meta({ description: 'Default relay_state value for IDP-initiated logins' })
      .exactOptional(),
    default_name_id_policy: SAMLNameIDPolicyEnumSchema.exactOptional(),
    jwt_federation_providers: z
      .array(z.int())
      .meta({
        description:
          'OAuth2 providers which can exchange their JWTs for a SAML Response of this provider via token exchange.',
      })
      .exactOptional(),
    url_download_metadata: z
      .string()
      .meta({ description: 'Get metadata download URL', readOnly: true }),
    url_issuer: z.string().meta({ description: 'Get Issuer/EntityID URL', readOnly: true }),
    url_unified: z
      .string()
      .meta({ description: 'Get unified SAML endpoint URL (handles SSO and SLO)', readOnly: true }),
    url_unified_init: z
      .string()
      .meta({ description: 'Get IdP-initiated SAML URL', readOnly: true }),
    url_sso_post: z.string().meta({ description: 'Get SSO Post URL', readOnly: true }),
    url_sso_redirect: z.string().meta({ description: 'Get SSO Redirect URL', readOnly: true }),
    url_sso_init: z.string().meta({ description: 'Get SSO IDP-Initiated URL', readOnly: true }),
    url_slo_post: z.string().meta({ description: 'Get SLO POST URL', readOnly: true }),
    url_slo_redirect: z.string().meta({ description: 'Get SLO redirect URL', readOnly: true }),
  })
  .meta({ description: 'SAMLProvider Serializer' })
  .meta({ ref: 'SAMLProvider' })

export type SAMLProvider = z.infer<typeof SAMLProviderSchema>

export const PaginatedSAMLProviderListSchema = z
  .object({
    pagination: PaginationSchema,
    results: z.array(SAMLProviderSchema),
    autocomplete: AutocompleteSchema,
  })
  .meta({ ref: 'PaginatedSAMLProviderList' })

export type PaginatedSAMLProviderList = z.infer<typeof PaginatedSAMLProviderListSchema>

export const SAMLSourceSchema = z
  .object({
    pk: z.uuid().meta({ readOnly: true }),
    name: z.string().meta({ description: "Source's display Name." }),
    slug: z
      .string()
      .regex(/^[-a-zA-Z0-9_]+$/)
      .meta({ description: 'Internal source name, used in URLs.' }),
    enabled: z.boolean().exactOptional(),
    promoted: z
      .boolean()
      .meta({
        description:
          'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
      })
      .exactOptional(),
    authentication_flow: z
      .uuid()
      .nullable()
      .meta({ description: 'Flow to use when authenticating existing users.' })
      .exactOptional(),
    enrollment_flow: z
      .uuid()
      .nullable()
      .meta({ description: 'Flow to use when enrolling new users.' })
      .exactOptional(),
    user_property_mappings: z.array(z.uuid()).exactOptional(),
    group_property_mappings: z.array(z.uuid()).exactOptional(),
    component: z
      .string()
      .meta({
        description: 'Get object component so that we know how to edit the object',
        readOnly: true,
      }),
    verbose_name: z.string().meta({ description: "Return object's verbose_name", readOnly: true }),
    verbose_name_plural: z
      .string()
      .meta({ description: "Return object's plural verbose_name", readOnly: true }),
    meta_model_name: z.string().meta({ description: 'Return internal model name', readOnly: true }),
    policy_engine_mode: PolicyEngineModeSchema.exactOptional(),
    user_matching_mode: UserMatchingModeEnumSchema.meta({
      description:
        'How the source determines if an existing user should be authenticated or a new user enrolled.',
    }).exactOptional(),
    managed: z
      .string()
      .nullable()
      .meta({
        description:
          'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
        readOnly: true,
      }),
    user_path_template: z.string().exactOptional(),
    icon: z.string().exactOptional(),
    icon_url: z.string().meta({ readOnly: true }),
    icon_themed_urls: ThemedUrlsSchema.nullable().meta({ readOnly: true }),
    group_matching_mode: GroupMatchingModeEnumSchema.meta({
      description:
        'How the source determines if an existing group should be used or a new group created.',
    }).exactOptional(),
    pre_authentication_flow: z.uuid().meta({ description: 'Flow used before authentication.' }),
    issuer_override: z
      .string()
      .meta({ description: 'Also known as Entity ID. Defaults to the Metadata URL.' })
      .exactOptional(),
    url_issuer: z
      .string()
      .meta({
        description: 'Get the resolved Issuer, falling back to the metadata URL when unset',
        readOnly: true,
      }),
    sso_url: z.url().meta({ description: 'URL that the initial Login request is sent to.' }),
    slo_url: z
      .url()
      .nullable()
      .meta({ description: 'Optional URL if your IDP supports Single-Logout.' })
      .exactOptional(),
    allow_idp_initiated: z
      .boolean()
      .meta({
        description:
          'Allows authentication flows initiated by the IdP. This can be a security risk, as no validation of the request ID is done.',
      })
      .exactOptional(),
    force_authn: z
      .boolean()
      .meta({
        description:
          'When enabled, the IdP will re-authenticate the user even if a session exists.',
      })
      .exactOptional(),
    name_id_policy: SAMLNameIDPolicyEnumSchema.meta({
      description:
        'Format of the NameID Policy sent to the IdP. Select Unspecified to let the IdP choose the format of the NameID it returns.',
    }).exactOptional(),
    binding_type: BindingTypeEnumSchema.exactOptional(),
    verification_kp: z
      .uuid()
      .nullable()
      .meta({
        description:
          "When selected, incoming assertion's Signatures will be validated against this certificate. To allow unsigned Requests, leave on default.",
      })
      .exactOptional(),
    signing_kp: z
      .uuid()
      .nullable()
      .meta({
        description: 'Keypair used to sign outgoing Responses going to the Identity Provider.',
      })
      .exactOptional(),
    digest_algorithm: DigestAlgorithmEnumSchema.exactOptional(),
    signature_algorithm: SignatureAlgorithmEnumSchema.exactOptional(),
    temporary_user_delete_after: z
      .string()
      .meta({
        description:
          "Time offset when temporary users should be deleted. This only applies if your IDP uses the NameID Format 'transient', and the user doesn't log out manually. (Format: hours=1;minutes=2;seconds=3).",
      })
      .exactOptional(),
    encryption_kp: z
      .uuid()
      .nullable()
      .meta({
        description:
          'When selected, incoming assertions are encrypted by the IdP using the public key of the encryption keypair. The assertion is decrypted by the SP using the the private key.',
      })
      .exactOptional(),
    signed_assertion: z.boolean().exactOptional(),
    signed_response: z.boolean().exactOptional(),
  })
  .meta({ description: 'SAMLSource Serializer' })
  .meta({ ref: 'SAMLSource' })

export type SAMLSource = z.infer<typeof SAMLSourceSchema>

export const PaginatedSAMLSourceListSchema = z
  .object({
    pagination: PaginationSchema,
    results: z.array(SAMLSourceSchema),
    autocomplete: AutocompleteSchema,
  })
  .meta({ ref: 'PaginatedSAMLSourceList' })

export type PaginatedSAMLSourceList = z.infer<typeof PaginatedSAMLSourceListSchema>

export const SAMLSourcePropertyMappingSchema = z
  .object({
    pk: z.uuid().meta({ readOnly: true }),
    managed: z
      .string()
      .nullable()
      .meta({
        description:
          'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
      })
      .exactOptional(),
    name: z.string(),
    expression: z.string(),
    component: z
      .string()
      .meta({
        description: "Get object's component so that we know how to edit the object",
        readOnly: true,
      }),
    verbose_name: z.string().meta({ description: "Return object's verbose_name", readOnly: true }),
    verbose_name_plural: z
      .string()
      .meta({ description: "Return object's plural verbose_name", readOnly: true }),
    meta_model_name: z.string().meta({ description: 'Return internal model name', readOnly: true }),
  })
  .meta({ description: 'SAMLSourcePropertyMapping Serializer' })
  .meta({ ref: 'SAMLSourcePropertyMapping' })

export type SAMLSourcePropertyMapping = z.infer<typeof SAMLSourcePropertyMappingSchema>

export const PaginatedSAMLSourcePropertyMappingListSchema = z
  .object({
    pagination: PaginationSchema,
    results: z.array(SAMLSourcePropertyMappingSchema),
    autocomplete: AutocompleteSchema,
  })
  .meta({ ref: 'PaginatedSAMLSourcePropertyMappingList' })

export type PaginatedSAMLSourcePropertyMappingList = z.infer<
  typeof PaginatedSAMLSourcePropertyMappingListSchema
>

export const SCIMMappingSchema = z
  .object({
    pk: z.uuid().meta({ readOnly: true }),
    managed: z
      .string()
      .nullable()
      .meta({
        description:
          'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
      })
      .exactOptional(),
    name: z.string(),
    expression: z.string(),
    component: z
      .string()
      .meta({
        description: "Get object's component so that we know how to edit the object",
        readOnly: true,
      }),
    verbose_name: z.string().meta({ description: "Return object's verbose_name", readOnly: true }),
    verbose_name_plural: z
      .string()
      .meta({ description: "Return object's plural verbose_name", readOnly: true }),
    meta_model_name: z.string().meta({ description: 'Return internal model name', readOnly: true }),
  })
  .meta({ description: 'SCIMMapping Serializer' })
  .meta({ ref: 'SCIMMapping' })

export type SCIMMapping = z.infer<typeof SCIMMappingSchema>

export const PaginatedSCIMMappingListSchema = z
  .object({
    pagination: PaginationSchema,
    results: z.array(SCIMMappingSchema),
    autocomplete: AutocompleteSchema,
  })
  .meta({ ref: 'PaginatedSCIMMappingList' })

export type PaginatedSCIMMappingList = z.infer<typeof PaginatedSCIMMappingListSchema>

export const SCIMProviderGroupSchema = z
  .object({
    id: z.uuid().meta({ readOnly: true }),
    scim_id: z.string(),
    group: z.uuid(),
    group_obj: PartialGroupSchema.meta({ readOnly: true }),
    provider: z.int(),
    attributes: z.record(z.string(), z.any()).meta({ readOnly: true }),
  })
  .meta({ description: 'SCIMProviderGroup Serializer' })
  .meta({ ref: 'SCIMProviderGroup' })

export type SCIMProviderGroup = z.infer<typeof SCIMProviderGroupSchema>

export const PaginatedSCIMProviderGroupListSchema = z
  .object({
    pagination: PaginationSchema,
    results: z.array(SCIMProviderGroupSchema),
    autocomplete: AutocompleteSchema,
  })
  .meta({ ref: 'PaginatedSCIMProviderGroupList' })

export type PaginatedSCIMProviderGroupList = z.infer<typeof PaginatedSCIMProviderGroupListSchema>

export const SCIMAuthenticationModeEnumSchema = z
  .enum(['token', 'basic', 'oauth', 'oauth_interactive'])
  .meta({ ref: 'SCIMAuthenticationModeEnum' })

export type SCIMAuthenticationModeEnum = z.infer<typeof SCIMAuthenticationModeEnumSchema>

export const SCIMProviderSchema = z
  .object({
    pk: z.int().meta({ readOnly: true }),
    name: z.string(),
    property_mappings: z.array(z.uuid()).exactOptional(),
    property_mappings_group: z
      .array(z.uuid())
      .meta({ description: 'Property mappings used for group creation/updating.' })
      .exactOptional(),
    component: z
      .string()
      .meta({
        description: 'Get object component so that we know how to edit the object',
        readOnly: true,
      }),
    assigned_backchannel_application_slug: z
      .string()
      .nullable()
      .meta({ description: 'Internal application name, used in URLs.', readOnly: true }),
    assigned_backchannel_application_name: z
      .string()
      .nullable()
      .meta({ description: "Application's display Name.", readOnly: true }),
    verbose_name: z.string().meta({ description: "Return object's verbose_name", readOnly: true }),
    verbose_name_plural: z
      .string()
      .meta({ description: "Return object's plural verbose_name", readOnly: true }),
    meta_model_name: z.string().meta({ description: 'Return internal model name', readOnly: true }),
    url: z.string().meta({ description: 'Base URL to SCIM requests, usually ends in /v2' }),
    verify_certificates: z.boolean().exactOptional(),
    auth_mode: SCIMAuthenticationModeEnumSchema.exactOptional(),
    auth_basic_user: z
      .string()
      .meta({ description: 'Username used for Basic authentication' })
      .exactOptional(),
    auth_oauth: z
      .uuid()
      .nullable()
      .meta({ description: 'OAuth Source used for authentication' })
      .exactOptional(),
    auth_oauth_params: z
      .record(z.string(), z.any())
      .meta({ description: 'Additional OAuth parameters, such as grant_type' })
      .exactOptional(),
    auth_oauth_token_last_updated: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ readOnly: true }),
    auth_oauth_token_expires: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }),
    auth_oauth_url_callback: z.string().nullable().meta({ readOnly: true }),
    auth_oauth_url_start: z.string().nullable().meta({ readOnly: true }),
    compatibility_mode: CompatibilityModeEnumSchema.meta({
      description: 'Alter authentik behavior for vendor-specific SCIM implementations.',
    }).exactOptional(),
    service_provider_config_cache_timeout: z
      .string()
      .meta({
        description:
          'Cache duration for ServiceProviderConfig responses. Set minutes=0 to disable.',
      })
      .exactOptional(),
    exclude_users_service_account: z.boolean().exactOptional(),
    sync_page_size: z
      .int()
      .min(1)
      .max(2147483647)
      .meta({ description: 'Controls the number of objects synced in a single task' })
      .exactOptional(),
    sync_page_timeout: z
      .string()
      .meta({ description: 'Timeout for synchronization of a single page' })
      .exactOptional(),
    discovery_enabled: z
      .boolean()
      .meta({
        description:
          'When enabled, authentik will attempt to discover existing resources in the remote system.',
      })
      .exactOptional(),
    group_filters: z
      .array(z.uuid())
      .meta({ description: 'Group filters used to define sync-scope for groups.' })
      .exactOptional(),
    dry_run: z
      .boolean()
      .meta({
        description:
          'When enabled, provider will not modify or create objects in the remote system.',
      })
      .exactOptional(),
  })
  .meta({ description: 'SCIMProvider Serializer' })
  .meta({ ref: 'SCIMProvider' })

export type SCIMProvider = z.infer<typeof SCIMProviderSchema>

export const PaginatedSCIMProviderListSchema = z
  .object({
    pagination: PaginationSchema,
    results: z.array(SCIMProviderSchema),
    autocomplete: AutocompleteSchema,
  })
  .meta({ ref: 'PaginatedSCIMProviderList' })

export type PaginatedSCIMProviderList = z.infer<typeof PaginatedSCIMProviderListSchema>

export const SCIMProviderUserSchema = z
  .object({
    id: z.uuid().meta({ readOnly: true }),
    scim_id: z.string(),
    user: z.int(),
    user_obj: PartialUserSchema.meta({ readOnly: true }),
    provider: z.int(),
    attributes: z.record(z.string(), z.any()).meta({ readOnly: true }),
  })
  .meta({ description: 'SCIMProviderUser Serializer' })
  .meta({ ref: 'SCIMProviderUser' })

export type SCIMProviderUser = z.infer<typeof SCIMProviderUserSchema>

export const PaginatedSCIMProviderUserListSchema = z
  .object({
    pagination: PaginationSchema,
    results: z.array(SCIMProviderUserSchema),
    autocomplete: AutocompleteSchema,
  })
  .meta({ ref: 'PaginatedSCIMProviderUserList' })

export type PaginatedSCIMProviderUserList = z.infer<typeof PaginatedSCIMProviderUserListSchema>

export const SCIMSourceGroupSchema = z
  .object({
    id: z.string().exactOptional(),
    external_id: z.string(),
    group: z.uuid(),
    group_obj: PartialGroupSchema.meta({ readOnly: true }),
    source: z.uuid(),
    attributes: z.record(z.string(), z.any()).exactOptional(),
  })
  .meta({ description: 'SCIMSourceGroup Serializer' })
  .meta({ ref: 'SCIMSourceGroup' })

export type SCIMSourceGroup = z.infer<typeof SCIMSourceGroupSchema>

export const PaginatedSCIMSourceGroupListSchema = z
  .object({
    pagination: PaginationSchema,
    results: z.array(SCIMSourceGroupSchema),
    autocomplete: AutocompleteSchema,
  })
  .meta({ ref: 'PaginatedSCIMSourceGroupList' })

export type PaginatedSCIMSourceGroupList = z.infer<typeof PaginatedSCIMSourceGroupListSchema>

export const TokenSchema = z
  .object({
    pk: z.uuid().meta({ readOnly: true }),
    managed: z
      .string()
      .nullable()
      .meta({
        description:
          'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
      })
      .exactOptional(),
    identifier: z
      .string()
      .regex(/^[-a-zA-Z0-9_]+$/)
      .max(255),
    intent: IntentEnumSchema.exactOptional(),
    user: z.int().exactOptional(),
    user_obj: PartialUserSchema.meta({ readOnly: true }),
    description: z.string().exactOptional(),
    expires: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    expiring: z.boolean().exactOptional(),
  })
  .meta({ description: 'Token Serializer' })
  .meta({ ref: 'Token' })

export type Token = z.infer<typeof TokenSchema>

export const SCIMSourceSchema = z
  .object({
    pk: z.uuid().meta({ readOnly: true }),
    name: z.string().meta({ description: "Source's display Name." }),
    slug: z
      .string()
      .regex(/^[-a-zA-Z0-9_]+$/)
      .meta({ description: 'Internal source name, used in URLs.' }),
    enabled: z.boolean().exactOptional(),
    user_property_mappings: z.array(z.uuid()).exactOptional(),
    group_property_mappings: z.array(z.uuid()).exactOptional(),
    component: z
      .string()
      .meta({
        description: 'Get object component so that we know how to edit the object',
        readOnly: true,
      }),
    verbose_name: z.string().meta({ description: "Return object's verbose_name", readOnly: true }),
    verbose_name_plural: z
      .string()
      .meta({ description: "Return object's plural verbose_name", readOnly: true }),
    meta_model_name: z.string().meta({ description: 'Return internal model name', readOnly: true }),
    managed: z
      .string()
      .nullable()
      .meta({
        description:
          'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
        readOnly: true,
      }),
    user_path_template: z.string().exactOptional(),
    root_url: z.string().meta({ description: 'Get Root URL', readOnly: true }),
    token_obj: TokenSchema.meta({ readOnly: true }),
  })
  .meta({ description: 'SCIMSource Serializer' })
  .meta({ ref: 'SCIMSource' })

export type SCIMSource = z.infer<typeof SCIMSourceSchema>

export const PaginatedSCIMSourceListSchema = z
  .object({
    pagination: PaginationSchema,
    results: z.array(SCIMSourceSchema),
    autocomplete: AutocompleteSchema,
  })
  .meta({ ref: 'PaginatedSCIMSourceList' })

export type PaginatedSCIMSourceList = z.infer<typeof PaginatedSCIMSourceListSchema>

export const SCIMSourcePropertyMappingSchema = z
  .object({
    pk: z.uuid().meta({ readOnly: true }),
    managed: z
      .string()
      .nullable()
      .meta({
        description:
          'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
      })
      .exactOptional(),
    name: z.string(),
    expression: z.string(),
    component: z
      .string()
      .meta({
        description: "Get object's component so that we know how to edit the object",
        readOnly: true,
      }),
    verbose_name: z.string().meta({ description: "Return object's verbose_name", readOnly: true }),
    verbose_name_plural: z
      .string()
      .meta({ description: "Return object's plural verbose_name", readOnly: true }),
    meta_model_name: z.string().meta({ description: 'Return internal model name', readOnly: true }),
  })
  .meta({ description: 'SCIMSourcePropertyMapping Serializer' })
  .meta({ ref: 'SCIMSourcePropertyMapping' })

export type SCIMSourcePropertyMapping = z.infer<typeof SCIMSourcePropertyMappingSchema>

export const PaginatedSCIMSourcePropertyMappingListSchema = z
  .object({
    pagination: PaginationSchema,
    results: z.array(SCIMSourcePropertyMappingSchema),
    autocomplete: AutocompleteSchema,
  })
  .meta({ ref: 'PaginatedSCIMSourcePropertyMappingList' })

export type PaginatedSCIMSourcePropertyMappingList = z.infer<
  typeof PaginatedSCIMSourcePropertyMappingListSchema
>

export const SCIMSourceUserSchema = z
  .object({
    id: z.string().exactOptional(),
    external_id: z.string(),
    user: z.int(),
    user_obj: PartialUserSchema.meta({ readOnly: true }),
    source: z.uuid(),
    attributes: z.record(z.string(), z.any()).exactOptional(),
  })
  .meta({ description: 'SCIMSourceUser Serializer' })
  .meta({ ref: 'SCIMSourceUser' })

export type SCIMSourceUser = z.infer<typeof SCIMSourceUserSchema>

export const PaginatedSCIMSourceUserListSchema = z
  .object({
    pagination: PaginationSchema,
    results: z.array(SCIMSourceUserSchema),
    autocomplete: AutocompleteSchema,
  })
  .meta({ ref: 'PaginatedSCIMSourceUserList' })

export type PaginatedSCIMSourceUserList = z.infer<typeof PaginatedSCIMSourceUserListSchema>

export const SMSDeviceSchema = z
  .object({
    name: z.string().max(64).meta({ description: 'The human-readable name of this device.' }),
    pk: z.int().meta({ readOnly: true }),
    phone_number: z.string().meta({ readOnly: true }),
    user: PartialUserSchema.meta({ readOnly: true }),
  })
  .meta({ description: 'Serializer for sms authenticator devices' })
  .meta({ ref: 'SMSDevice' })

export type SMSDevice = z.infer<typeof SMSDeviceSchema>

export const PaginatedSMSDeviceListSchema = z
  .object({
    pagination: PaginationSchema,
    results: z.array(SMSDeviceSchema),
    autocomplete: AutocompleteSchema,
  })
  .meta({ ref: 'PaginatedSMSDeviceList' })

export type PaginatedSMSDeviceList = z.infer<typeof PaginatedSMSDeviceListSchema>

export const SSFProviderSchema = z
  .object({
    pk: z.int().meta({ readOnly: true }),
    name: z.string(),
    component: z
      .string()
      .meta({
        description: 'Get object component so that we know how to edit the object',
        readOnly: true,
      }),
    verbose_name: z.string().meta({ description: "Return object's verbose_name", readOnly: true }),
    verbose_name_plural: z
      .string()
      .meta({ description: "Return object's plural verbose_name", readOnly: true }),
    meta_model_name: z.string().meta({ description: 'Return internal model name', readOnly: true }),
    signing_key: z.uuid().meta({ description: 'Key used to sign the SSF Events.' }),
    token_obj: TokenSchema.meta({ readOnly: true }),
    oidc_auth_providers: z.array(z.int()).exactOptional(),
    oidc_auth_providers_obj: z.array(ProviderSchema).meta({ readOnly: true }),
    ssf_url: z.string().nullable().meta({ readOnly: true }),
    event_retention: z.string().exactOptional(),
    push_verify_certificates: z.boolean().exactOptional(),
  })
  .meta({ description: 'SSFProvider Serializer' })
  .meta({ ref: 'SSFProvider' })

export type SSFProvider = z.infer<typeof SSFProviderSchema>

export const PaginatedSSFProviderListSchema = z
  .object({
    pagination: PaginationSchema,
    results: z.array(SSFProviderSchema),
    autocomplete: AutocompleteSchema,
  })
  .meta({ ref: 'PaginatedSSFProviderList' })

export type PaginatedSSFProviderList = z.infer<typeof PaginatedSSFProviderListSchema>

export const SSFStreamStatusEnumSchema = z
  .enum(['enabled', 'paused', 'disabled', 'disabled_deleted'])
  .meta({ ref: 'SSFStreamStatusEnum' })

export type SSFStreamStatusEnum = z.infer<typeof SSFStreamStatusEnumSchema>

export const SSFStreamSchema = z
  .object({
    pk: z.uuid().meta({ readOnly: true }),
    status: SSFStreamStatusEnumSchema.exactOptional(),
    provider: z.int(),
    provider_obj: SSFProviderSchema.meta({ readOnly: true }),
    delivery_method: DeliveryMethodEnumSchema,
    endpoint_url: z.string().nullable().exactOptional(),
    events_requested: z.array(EventsRequestedEnumSchema).exactOptional(),
    format: z.string(),
    aud: z.array(z.string()).exactOptional(),
    iss: z.string(),
  })
  .meta({ description: 'SSFStream Serializer' })
  .meta({ ref: 'SSFStream' })

export type SSFStream = z.infer<typeof SSFStreamSchema>

export const PaginatedSSFStreamListSchema = z
  .object({
    pagination: PaginationSchema,
    results: z.array(SSFStreamSchema),
    autocomplete: AutocompleteSchema,
  })
  .meta({ ref: 'PaginatedSSFStreamList' })

export type PaginatedSSFStreamList = z.infer<typeof PaginatedSSFStreamListSchema>

export const ScheduleSchema = z
  .object({
    id: z.uuid().meta({ readOnly: true }),
    identifier: z
      .string()
      .nullable()
      .meta({ description: 'Unique schedule identifier', readOnly: true }),
    uid: z.string().meta({ readOnly: true }),
    actor_name: z.string().meta({ description: 'Dramatiq actor to call', readOnly: true }),
    rel_obj_app_label: z.string().meta({ readOnly: true }),
    rel_obj_model: z.string().meta({ readOnly: true }),
    rel_obj_id: z.string().nullable().exactOptional(),
    crontab: z.string().meta({ description: 'When to schedule tasks' }),
    paused: z.boolean().meta({ description: 'Pause this schedule' }).exactOptional(),
    next_run: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    description: z.string().nullable().meta({ readOnly: true }),
    last_task_status: LastTaskStatusEnumSchema.nullable().meta({ readOnly: true }),
  })
  .meta({ ref: 'Schedule' })

export type Schedule = z.infer<typeof ScheduleSchema>

export const PaginatedScheduleListSchema = z
  .object({
    pagination: PaginationSchema,
    results: z.array(ScheduleSchema),
    autocomplete: AutocompleteSchema,
  })
  .meta({ ref: 'PaginatedScheduleList' })

export type PaginatedScheduleList = z.infer<typeof PaginatedScheduleListSchema>

export const ScopeMappingSchema = z
  .object({
    pk: z.uuid().meta({ readOnly: true }),
    managed: z
      .string()
      .nullable()
      .meta({
        description:
          'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
      })
      .exactOptional(),
    name: z.string(),
    expression: z.string(),
    component: z
      .string()
      .meta({
        description: "Get object's component so that we know how to edit the object",
        readOnly: true,
      }),
    verbose_name: z.string().meta({ description: "Return object's verbose_name", readOnly: true }),
    verbose_name_plural: z
      .string()
      .meta({ description: "Return object's plural verbose_name", readOnly: true }),
    meta_model_name: z.string().meta({ description: 'Return internal model name', readOnly: true }),
    scope_name: z.string().meta({ description: 'Scope name requested by the client' }),
    description: z
      .string()
      .meta({
        description:
          "Description shown to the user when consenting. If left empty, the user won't be informed.",
      })
      .exactOptional(),
  })
  .meta({ description: 'ScopeMapping Serializer' })
  .meta({ ref: 'ScopeMapping' })

export type ScopeMapping = z.infer<typeof ScopeMappingSchema>

export const PaginatedScopeMappingListSchema = z
  .object({
    pagination: PaginationSchema,
    results: z.array(ScopeMappingSchema),
    autocomplete: AutocompleteSchema,
  })
  .meta({ ref: 'PaginatedScopeMappingList' })

export type PaginatedScopeMappingList = z.infer<typeof PaginatedScopeMappingListSchema>

export const PaginatedServiceConnectionListSchema = z
  .object({
    pagination: PaginationSchema,
    results: z.array(ServiceConnectionSchema),
    autocomplete: AutocompleteSchema,
  })
  .meta({ ref: 'PaginatedServiceConnectionList' })

export type PaginatedServiceConnectionList = z.infer<typeof PaginatedServiceConnectionListSchema>

export const PaginatedSourceListSchema = z
  .object({
    pagination: PaginationSchema,
    results: z.array(SourceSchema),
    autocomplete: AutocompleteSchema,
  })
  .meta({ ref: 'PaginatedSourceList' })

export type PaginatedSourceList = z.infer<typeof PaginatedSourceListSchema>

export const ResumeOnMatchFailuresEnumSchema = z
  .literal('missing_property')
  .meta({ ref: 'ResumeOnMatchFailuresEnum' })

export type ResumeOnMatchFailuresEnum = z.infer<typeof ResumeOnMatchFailuresEnumSchema>

export const SourceStageSchema = z
  .object({
    pk: z.uuid().meta({ readOnly: true }),
    name: z.string(),
    component: z
      .string()
      .meta({
        description: 'Get object type so that we know how to edit the object',
        readOnly: true,
      }),
    verbose_name: z.string().meta({ description: "Return object's verbose_name", readOnly: true }),
    verbose_name_plural: z
      .string()
      .meta({ description: "Return object's plural verbose_name", readOnly: true }),
    meta_model_name: z.string().meta({ description: 'Return internal model name', readOnly: true }),
    flow_set: z.array(FlowSetSchema).meta({ readOnly: true }),
    source: z.uuid(),
    resume_timeout: z
      .string()
      .meta({
        description:
          'Amount of time a user can take to return from the source to continue the flow (Format: hours=-1;minutes=-2;seconds=-3)',
      })
      .exactOptional(),
    resume_on_match_failures: z
      .array(ResumeOnMatchFailuresEnumSchema)
      .meta({ description: 'Source matching failure reasons for which the flow should resume.' })
      .exactOptional(),
  })
  .meta({ description: 'SourceStage Serializer' })
  .meta({ ref: 'SourceStage' })

export type SourceStage = z.infer<typeof SourceStageSchema>

export const PaginatedSourceStageListSchema = z
  .object({
    pagination: PaginationSchema,
    results: z.array(SourceStageSchema),
    autocomplete: AutocompleteSchema,
  })
  .meta({ ref: 'PaginatedSourceStageList' })

export type PaginatedSourceStageList = z.infer<typeof PaginatedSourceStageListSchema>

export const PaginatedStageListSchema = z
  .object({
    pagination: PaginationSchema,
    results: z.array(StageSchema),
    autocomplete: AutocompleteSchema,
  })
  .meta({ ref: 'PaginatedStageList' })

export type PaginatedStageList = z.infer<typeof PaginatedStageListSchema>

export const StaticDeviceTokenSchema = z
  .object({ token: z.string().max(100) })
  .meta({ description: "Serializer for static device's tokens" })
  .meta({ ref: 'StaticDeviceToken' })

export type StaticDeviceToken = z.infer<typeof StaticDeviceTokenSchema>

export const StaticDeviceSchema = z
  .object({
    name: z.string().max(64).meta({ description: 'The human-readable name of this device.' }),
    token_set: z.array(StaticDeviceTokenSchema).meta({ readOnly: true }),
    pk: z.int().meta({ readOnly: true }),
    user: PartialUserSchema.meta({ readOnly: true }),
  })
  .meta({ description: 'Serializer for static authenticator devices' })
  .meta({ ref: 'StaticDevice' })

export type StaticDevice = z.infer<typeof StaticDeviceSchema>

export const PaginatedStaticDeviceListSchema = z
  .object({
    pagination: PaginationSchema,
    results: z.array(StaticDeviceSchema),
    autocomplete: AutocompleteSchema,
  })
  .meta({ ref: 'PaginatedStaticDeviceList' })

export type PaginatedStaticDeviceList = z.infer<typeof PaginatedStaticDeviceListSchema>

export const TOTPDeviceSchema = z
  .object({
    name: z.string().max(64).meta({ description: 'The human-readable name of this device.' }),
    pk: z.int().meta({ readOnly: true }),
    user: PartialUserSchema.meta({ readOnly: true }),
  })
  .meta({ description: 'Serializer for totp authenticator devices' })
  .meta({ ref: 'TOTPDevice' })

export type TOTPDevice = z.infer<typeof TOTPDeviceSchema>

export const PaginatedTOTPDeviceListSchema = z
  .object({
    pagination: PaginationSchema,
    results: z.array(TOTPDeviceSchema),
    autocomplete: AutocompleteSchema,
  })
  .meta({ ref: 'PaginatedTOTPDeviceList' })

export type PaginatedTOTPDeviceList = z.infer<typeof PaginatedTOTPDeviceListSchema>

export const TaskStatusEnumSchema = z
  .enum([
    'waiting_for_dependencies',
    'queued',
    'consumed',
    'preprocess',
    'running',
    'postprocess',
    'rejected',
    'done',
  ])
  .meta({ ref: 'TaskStatusEnum' })

export type TaskStatusEnum = z.infer<typeof TaskStatusEnumSchema>

export const TaskAggregatedStatusEnumSchema = z
  .enum([
    'waiting_for_dependencies',
    'queued',
    'consumed',
    'preprocess',
    'running',
    'postprocess',
    'rejected',
    'done',
    'info',
    'warning',
    'error',
  ])
  .meta({ ref: 'TaskAggregatedStatusEnum' })

export type TaskAggregatedStatusEnum = z.infer<typeof TaskAggregatedStatusEnumSchema>

export const TaskSchema = z
  .object({
    message_id: z.uuid().exactOptional(),
    queue_name: z.string().meta({ description: 'Queue name' }).exactOptional(),
    actor_name: z.string().meta({ description: 'Dramatiq actor name' }),
    state: TaskStatusEnumSchema.meta({ description: 'Task status' }).exactOptional(),
    mtime: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Task last modified time' })
      .exactOptional(),
    retries: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(0n).max(9223372036854775808n))
      .meta({ description: 'Number of retries' })
      .exactOptional(),
    eta: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'Planned execution time' })
      .exactOptional(),
    rel_obj_app_label: z.string().meta({ readOnly: true }),
    rel_obj_model: z.string().meta({ readOnly: true }),
    rel_obj_id: z.string().nullable().exactOptional(),
    uid: z.string().meta({ readOnly: true }),
    logs: z.array(LogEventSchema).meta({ readOnly: true }),
    previous_logs: z.array(LogEventSchema).meta({ readOnly: true }),
    aggregated_status: TaskAggregatedStatusEnumSchema,
    description: z.string().nullable().meta({ readOnly: true }),
  })
  .meta({ ref: 'Task' })

export type Task = z.infer<typeof TaskSchema>

export const PaginatedTaskListSchema = z
  .object({
    pagination: PaginationSchema,
    results: z.array(TaskSchema),
    autocomplete: AutocompleteSchema,
  })
  .meta({ ref: 'PaginatedTaskList' })

export type PaginatedTaskList = z.infer<typeof PaginatedTaskListSchema>

export const TelegramSourceSchema = z
  .object({
    pk: z.uuid().meta({ readOnly: true }),
    name: z.string().meta({ description: "Source's display Name." }),
    slug: z
      .string()
      .regex(/^[-a-zA-Z0-9_]+$/)
      .meta({ description: 'Internal source name, used in URLs.' }),
    enabled: z.boolean().exactOptional(),
    promoted: z
      .boolean()
      .meta({
        description:
          'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
      })
      .exactOptional(),
    authentication_flow: z
      .uuid()
      .nullable()
      .meta({ description: 'Flow to use when authenticating existing users.' })
      .exactOptional(),
    enrollment_flow: z
      .uuid()
      .nullable()
      .meta({ description: 'Flow to use when enrolling new users.' })
      .exactOptional(),
    user_property_mappings: z.array(z.uuid()).exactOptional(),
    group_property_mappings: z.array(z.uuid()).exactOptional(),
    component: z
      .string()
      .meta({
        description: 'Get object component so that we know how to edit the object',
        readOnly: true,
      }),
    verbose_name: z.string().meta({ description: "Return object's verbose_name", readOnly: true }),
    verbose_name_plural: z
      .string()
      .meta({ description: "Return object's plural verbose_name", readOnly: true }),
    meta_model_name: z.string().meta({ description: 'Return internal model name', readOnly: true }),
    policy_engine_mode: PolicyEngineModeSchema.exactOptional(),
    user_matching_mode: UserMatchingModeEnumSchema.meta({
      description:
        'How the source determines if an existing user should be authenticated or a new user enrolled.',
    }).exactOptional(),
    managed: z
      .string()
      .nullable()
      .meta({
        description:
          'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
        readOnly: true,
      }),
    user_path_template: z.string().exactOptional(),
    icon: z.string().exactOptional(),
    icon_url: z.string().nullable().meta({ readOnly: true }),
    icon_themed_urls: ThemedUrlsSchema.nullable().meta({ readOnly: true }),
    bot_username: z.string().meta({ description: 'Telegram bot username' }),
    request_message_access: z
      .boolean()
      .meta({ description: 'Request access to send messages from your bot.' })
      .exactOptional(),
    pre_authentication_flow: z.uuid().meta({ description: 'Flow used before authentication.' }),
  })
  .meta({ description: 'Source Serializer' })
  .meta({ ref: 'TelegramSource' })

export type TelegramSource = z.infer<typeof TelegramSourceSchema>

export const PaginatedTelegramSourceListSchema = z
  .object({
    pagination: PaginationSchema,
    results: z.array(TelegramSourceSchema),
    autocomplete: AutocompleteSchema,
  })
  .meta({ ref: 'PaginatedTelegramSourceList' })

export type PaginatedTelegramSourceList = z.infer<typeof PaginatedTelegramSourceListSchema>

export const TelegramSourcePropertyMappingSchema = z
  .object({
    pk: z.uuid().meta({ readOnly: true }),
    managed: z
      .string()
      .nullable()
      .meta({
        description:
          'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
      })
      .exactOptional(),
    name: z.string(),
    expression: z.string(),
    component: z
      .string()
      .meta({
        description: "Get object's component so that we know how to edit the object",
        readOnly: true,
      }),
    verbose_name: z.string().meta({ description: "Return object's verbose_name", readOnly: true }),
    verbose_name_plural: z
      .string()
      .meta({ description: "Return object's plural verbose_name", readOnly: true }),
    meta_model_name: z.string().meta({ description: 'Return internal model name', readOnly: true }),
  })
  .meta({ description: 'TelegramSourcePropertyMapping Serializer' })
  .meta({ ref: 'TelegramSourcePropertyMapping' })

export type TelegramSourcePropertyMapping = z.infer<typeof TelegramSourcePropertyMappingSchema>

export const PaginatedTelegramSourcePropertyMappingListSchema = z
  .object({
    pagination: PaginationSchema,
    results: z.array(TelegramSourcePropertyMappingSchema),
    autocomplete: AutocompleteSchema,
  })
  .meta({ ref: 'PaginatedTelegramSourcePropertyMappingList' })

export type PaginatedTelegramSourcePropertyMappingList = z.infer<
  typeof PaginatedTelegramSourcePropertyMappingListSchema
>

export const PaginatedTokenListSchema = z
  .object({
    pagination: PaginationSchema,
    results: z.array(TokenSchema),
    autocomplete: AutocompleteSchema,
  })
  .meta({ ref: 'PaginatedTokenList' })

export type PaginatedTokenList = z.infer<typeof PaginatedTokenListSchema>

export const TokenModelSchema = z
  .object({
    pk: z.int().meta({ readOnly: true }),
    provider: ProviderSchema,
    user: UserSchema,
    is_expired: z.boolean().meta({ description: 'Check if token is expired yet.', readOnly: true }),
    expires: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    scope: z.array(z.string()),
    id_token: z
      .string()
      .meta({ description: "Get the token's id_token as JSON String", readOnly: true }),
    revoked: z.boolean().exactOptional(),
  })
  .meta({ description: 'Serializer for BaseGrantModel and RefreshToken' })
  .meta({ ref: 'TokenModel' })

export type TokenModel = z.infer<typeof TokenModelSchema>

export const PaginatedTokenModelListSchema = z
  .object({
    pagination: PaginationSchema,
    results: z.array(TokenModelSchema),
    autocomplete: AutocompleteSchema,
  })
  .meta({ ref: 'PaginatedTokenModelList' })

export type PaginatedTokenModelList = z.infer<typeof PaginatedTokenModelListSchema>

export const UniquePasswordPolicySchema = z
  .object({
    pk: z.uuid().meta({ readOnly: true }),
    name: z.string(),
    execution_logging: z
      .boolean()
      .meta({
        description:
          'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
      })
      .exactOptional(),
    component: z
      .string()
      .meta({
        description: 'Get object component so that we know how to edit the object',
        readOnly: true,
      }),
    verbose_name: z.string().meta({ description: "Return object's verbose_name", readOnly: true }),
    verbose_name_plural: z
      .string()
      .meta({ description: "Return object's plural verbose_name", readOnly: true }),
    meta_model_name: z.string().meta({ description: 'Return internal model name', readOnly: true }),
    bound_to: z.int().meta({ description: 'Return objects policy is bound to', readOnly: true }),
    last_updated: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    created: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    password_field: z
      .string()
      .meta({
        description: 'Field key to check, field keys defined in Prompt stages are available.',
      })
      .exactOptional(),
    num_historical_passwords: z
      .int()
      .min(0)
      .max(2147483647)
      .meta({ description: 'Number of passwords to check against.' })
      .exactOptional(),
  })
  .meta({ description: 'Password Uniqueness Policy Serializer' })
  .meta({ ref: 'UniquePasswordPolicy' })

export type UniquePasswordPolicy = z.infer<typeof UniquePasswordPolicySchema>

export const PaginatedUniquePasswordPolicyListSchema = z
  .object({
    pagination: PaginationSchema,
    results: z.array(UniquePasswordPolicySchema),
    autocomplete: AutocompleteSchema,
  })
  .meta({ ref: 'PaginatedUniquePasswordPolicyList' })

export type PaginatedUniquePasswordPolicyList = z.infer<
  typeof PaginatedUniquePasswordPolicyListSchema
>

export const UserConsentSchema = z
  .object({
    pk: z.int().meta({ readOnly: true }),
    expires: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    expiring: z.boolean().exactOptional(),
    user: UserSchema,
    application: ApplicationSchema,
    permissions: z.string().default('').exactOptional(),
  })
  .meta({ description: 'UserConsent Serializer' })
  .meta({ ref: 'UserConsent' })

export type UserConsent = z.infer<typeof UserConsentSchema>

export const PaginatedUserConsentListSchema = z
  .object({
    pagination: PaginationSchema,
    results: z.array(UserConsentSchema),
    autocomplete: AutocompleteSchema,
  })
  .meta({ ref: 'PaginatedUserConsentList' })

export type PaginatedUserConsentList = z.infer<typeof PaginatedUserConsentListSchema>

export const UserDeleteStageSchema = z
  .object({
    pk: z.uuid().meta({ readOnly: true }),
    name: z.string(),
    component: z
      .string()
      .meta({
        description: 'Get object type so that we know how to edit the object',
        readOnly: true,
      }),
    verbose_name: z.string().meta({ description: "Return object's verbose_name", readOnly: true }),
    verbose_name_plural: z
      .string()
      .meta({ description: "Return object's plural verbose_name", readOnly: true }),
    meta_model_name: z.string().meta({ description: 'Return internal model name', readOnly: true }),
    flow_set: z.array(FlowSetSchema).meta({ readOnly: true }),
  })
  .meta({ description: 'UserDeleteStage Serializer' })
  .meta({ ref: 'UserDeleteStage' })

export type UserDeleteStage = z.infer<typeof UserDeleteStageSchema>

export const PaginatedUserDeleteStageListSchema = z
  .object({
    pagination: PaginationSchema,
    results: z.array(UserDeleteStageSchema),
    autocomplete: AutocompleteSchema,
  })
  .meta({ ref: 'PaginatedUserDeleteStageList' })

export type PaginatedUserDeleteStageList = z.infer<typeof PaginatedUserDeleteStageListSchema>

export const UserExpirationRuleGroupSchema = z
  .object({ pk: z.uuid().meta({ readOnly: true }), name: z.string().meta({ readOnly: true }) })
  .meta({ description: "Base serializer class which doesn't implement create/update methods" })
  .meta({ ref: 'UserExpirationRuleGroup' })

export type UserExpirationRuleGroup = z.infer<typeof UserExpirationRuleGroupSchema>

export const UserExpirationRuleSchema = z
  .object({
    pk: z.uuid().exactOptional(),
    pbm_uuid: z.uuid().meta({ readOnly: true }),
    name: z.string(),
    enabled: z.boolean().exactOptional(),
    activity_basis: ActivityBasisEnumSchema.meta({
      description: 'Measure inactivity from the last login or successful user activity.',
    }).exactOptional(),
    group: z
      .uuid()
      .nullable()
      .meta({
        description:
          'Only expire members of this group (including descendant groups). Leave empty to apply to every user.',
      })
      .exactOptional(),
    group_obj: UserExpirationRuleGroupSchema.meta({ readOnly: true }),
    user_types: z
      .array(UserTypeEnumSchema)
      .meta({
        description: 'Only expire users of these types. Service accounts are excluded by default.',
      })
      .exactOptional(),
    inactivity_duration: z
      .string()
      .meta({ description: 'How long a user may be inactive before they are expired.' })
      .exactOptional(),
    action: OffboardingActionEnumSchema.exactOptional(),
    revoke_sessions: z.boolean().exactOptional(),
    revoke_tokens: z.boolean().exactOptional(),
    warn_before: z
      .string()
      .nullable()
      .meta({
        description:
          'Schedule the offboarding and notify the user this long before they expire. Leave empty to expire users without warning.',
      })
      .exactOptional(),
    notification_transports: z
      .array(z.uuid())
      .meta({
        description:
          'Select which transports should be used to warn the user. If none are selected, the notification will only be shown in the authentik UI.',
      })
      .exactOptional(),
    exclude_superusers: z
      .boolean()
      .meta({ description: 'Never expire members of a superuser group.' })
      .exactOptional(),
    policy_engine_mode: PolicyEngineModeSchema.exactOptional(),
  })
  .meta({
    description:
      'Mixin to validate that a valid enterprise license\nexists before allowing to save the object',
  })
  .meta({ ref: 'UserExpirationRule' })

export type UserExpirationRule = z.infer<typeof UserExpirationRuleSchema>

export const PaginatedUserExpirationRuleListSchema = z
  .object({
    pagination: PaginationSchema,
    results: z.array(UserExpirationRuleSchema),
    autocomplete: AutocompleteSchema,
  })
  .meta({ ref: 'PaginatedUserExpirationRuleList' })

export type PaginatedUserExpirationRuleList = z.infer<typeof PaginatedUserExpirationRuleListSchema>

export const UserKerberosSourceConnectionSchema = z
  .object({
    pk: z.int().meta({ readOnly: true }),
    user: z.int().meta({ readOnly: true }),
    source: z.uuid(),
    source_obj: SourceSchema.meta({ readOnly: true }),
    identifier: z.string(),
    created: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    last_updated: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  })
  .meta({ description: 'User source connection' })
  .meta({ ref: 'UserKerberosSourceConnection' })

export type UserKerberosSourceConnection = z.infer<typeof UserKerberosSourceConnectionSchema>

export const PaginatedUserKerberosSourceConnectionListSchema = z
  .object({
    pagination: PaginationSchema,
    results: z.array(UserKerberosSourceConnectionSchema),
    autocomplete: AutocompleteSchema,
  })
  .meta({ ref: 'PaginatedUserKerberosSourceConnectionList' })

export type PaginatedUserKerberosSourceConnectionList = z.infer<
  typeof PaginatedUserKerberosSourceConnectionListSchema
>

export const UserLDAPSourceConnectionSchema = z
  .object({
    pk: z.int().meta({ readOnly: true }),
    user: z.int().meta({ readOnly: true }),
    source: z.uuid(),
    source_obj: SourceSchema.meta({ readOnly: true }),
    identifier: z.string(),
    created: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    last_updated: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    user_obj: PartialUserSchema.meta({ readOnly: true }),
  })
  .meta({ description: 'User source connection' })
  .meta({ ref: 'UserLDAPSourceConnection' })

export type UserLDAPSourceConnection = z.infer<typeof UserLDAPSourceConnectionSchema>

export const PaginatedUserLDAPSourceConnectionListSchema = z
  .object({
    pagination: PaginationSchema,
    results: z.array(UserLDAPSourceConnectionSchema),
    autocomplete: AutocompleteSchema,
  })
  .meta({ ref: 'PaginatedUserLDAPSourceConnectionList' })

export type PaginatedUserLDAPSourceConnectionList = z.infer<
  typeof PaginatedUserLDAPSourceConnectionListSchema
>

export const PaginatedUserListSchema = z
  .object({
    pagination: PaginationSchema,
    results: z.array(UserSchema),
    autocomplete: AutocompleteSchema,
  })
  .meta({ ref: 'PaginatedUserList' })

export type PaginatedUserList = z.infer<typeof PaginatedUserListSchema>

export const UserLoginStageSchema = z
  .object({
    pk: z.uuid().meta({ readOnly: true }),
    name: z.string(),
    component: z
      .string()
      .meta({
        description: 'Get object type so that we know how to edit the object',
        readOnly: true,
      }),
    verbose_name: z.string().meta({ description: "Return object's verbose_name", readOnly: true }),
    verbose_name_plural: z
      .string()
      .meta({ description: "Return object's plural verbose_name", readOnly: true }),
    meta_model_name: z.string().meta({ description: 'Return internal model name', readOnly: true }),
    flow_set: z.array(FlowSetSchema).meta({ readOnly: true }),
    session_duration: z
      .string()
      .meta({
        description:
          'Determines how long a session lasts. Default of 0 means that the sessions lasts until the browser is closed. (Format: hours=-1;minutes=-2;seconds=-3)',
      })
      .exactOptional(),
    terminate_other_sessions: z
      .boolean()
      .meta({ description: 'Terminate all other sessions of the user logging in.' })
      .exactOptional(),
    remember_me_offset: z
      .string()
      .meta({
        description:
          'Offset the session will be extended by when the user picks the remember me option. Default of 0 means that the remember me option will not be shown. (Format: hours=-1;minutes=-2;seconds=-3)',
      })
      .exactOptional(),
    network_binding: NetworkBindingEnumSchema.meta({
      description: 'Bind sessions created by this stage to the configured network',
    }).exactOptional(),
    geoip_binding: GeoipBindingEnumSchema.meta({
      description: 'Bind sessions created by this stage to the configured GeoIP location',
    }).exactOptional(),
    remember_device: z
      .string()
      .meta({
        description:
          'When set to a non-zero value, authentik will save a cookie with a longer expiry,to remember the device the user is logging in from. (Format: hours=-1;minutes=-2;seconds=-3)',
      })
      .exactOptional(),
  })
  .meta({ description: 'UserLoginStage Serializer' })
  .meta({ ref: 'UserLoginStage' })

export type UserLoginStage = z.infer<typeof UserLoginStageSchema>

export const PaginatedUserLoginStageListSchema = z
  .object({
    pagination: PaginationSchema,
    results: z.array(UserLoginStageSchema),
    autocomplete: AutocompleteSchema,
  })
  .meta({ ref: 'PaginatedUserLoginStageList' })

export type PaginatedUserLoginStageList = z.infer<typeof PaginatedUserLoginStageListSchema>

export const UserLogoutStageSchema = z
  .object({
    pk: z.uuid().meta({ readOnly: true }),
    name: z.string(),
    component: z
      .string()
      .meta({
        description: 'Get object type so that we know how to edit the object',
        readOnly: true,
      }),
    verbose_name: z.string().meta({ description: "Return object's verbose_name", readOnly: true }),
    verbose_name_plural: z
      .string()
      .meta({ description: "Return object's plural verbose_name", readOnly: true }),
    meta_model_name: z.string().meta({ description: 'Return internal model name', readOnly: true }),
    flow_set: z.array(FlowSetSchema).meta({ readOnly: true }),
  })
  .meta({ description: 'UserLogoutStage Serializer' })
  .meta({ ref: 'UserLogoutStage' })

export type UserLogoutStage = z.infer<typeof UserLogoutStageSchema>

export const PaginatedUserLogoutStageListSchema = z
  .object({
    pagination: PaginationSchema,
    results: z.array(UserLogoutStageSchema),
    autocomplete: AutocompleteSchema,
  })
  .meta({ ref: 'PaginatedUserLogoutStageList' })

export type PaginatedUserLogoutStageList = z.infer<typeof PaginatedUserLogoutStageListSchema>

export const UserOAuthSourceConnectionSchema = z
  .object({
    pk: z.int().meta({ readOnly: true }),
    user: z.int().meta({ readOnly: true }),
    source: z.uuid(),
    source_obj: SourceSchema.meta({ readOnly: true }),
    identifier: z.string(),
    created: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    last_updated: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    expires: z.iso.datetime({ offset: true }).exactOptional(),
  })
  .meta({ description: 'User source connection' })
  .meta({ ref: 'UserOAuthSourceConnection' })

export type UserOAuthSourceConnection = z.infer<typeof UserOAuthSourceConnectionSchema>

export const PaginatedUserOAuthSourceConnectionListSchema = z
  .object({
    pagination: PaginationSchema,
    results: z.array(UserOAuthSourceConnectionSchema),
    autocomplete: AutocompleteSchema,
  })
  .meta({ ref: 'PaginatedUserOAuthSourceConnectionList' })

export type PaginatedUserOAuthSourceConnectionList = z.infer<
  typeof PaginatedUserOAuthSourceConnectionListSchema
>

export const PartialUserExpirationRuleSchema = z
  .object({ pk: z.uuid().meta({ readOnly: true }), name: z.string().meta({ readOnly: true }) })
  .meta({ description: "Base serializer class which doesn't implement create/update methods" })
  .meta({ ref: 'PartialUserExpirationRule' })

export type PartialUserExpirationRule = z.infer<typeof PartialUserExpirationRuleSchema>

export const UserOffboardingSchema = z
  .object({
    id: z.uuid().meta({ readOnly: true }),
    user: z.int(),
    user_obj: PartialUserSchema.meta({ readOnly: true }),
    scheduled_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Absolute time at which the offboarding action is executed.' }),
    action: OffboardingActionEnumSchema.exactOptional(),
    revoke_sessions: z
      .boolean()
      .meta({ description: "Revoke all of the user's sessions when offboarding." })
      .exactOptional(),
    revoke_tokens: z
      .boolean()
      .meta({ description: "Revoke all of the user's tokens when offboarding." })
      .exactOptional(),
    status: OffboardingStatusEnumSchema.default('pending').meta({ readOnly: true }),
    created_by_obj: PartialUserSchema.meta({ readOnly: true }),
    created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    executed_at: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }),
    rule: z.uuid().nullable().meta({ readOnly: true }),
    rule_obj: PartialUserExpirationRuleSchema.meta({ readOnly: true }),
    generated: z.boolean().meta({ readOnly: true }),
  })
  .meta({
    description:
      'Mixin to validate that a valid enterprise license\nexists before allowing to save the object',
  })
  .meta({ ref: 'UserOffboarding' })

export type UserOffboarding = z.infer<typeof UserOffboardingSchema>

export const PaginatedUserOffboardingListSchema = z
  .object({
    pagination: PaginationSchema,
    results: z.array(UserOffboardingSchema),
    autocomplete: AutocompleteSchema,
  })
  .meta({ ref: 'PaginatedUserOffboardingList' })

export type PaginatedUserOffboardingList = z.infer<typeof PaginatedUserOffboardingListSchema>

export const UserPlexSourceConnectionSchema = z
  .object({
    pk: z.int().meta({ readOnly: true }),
    user: z.int().meta({ readOnly: true }),
    source: z.uuid(),
    source_obj: SourceSchema.meta({ readOnly: true }),
    identifier: z.string(),
    created: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    last_updated: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  })
  .meta({ description: 'User source connection' })
  .meta({ ref: 'UserPlexSourceConnection' })

export type UserPlexSourceConnection = z.infer<typeof UserPlexSourceConnectionSchema>

export const PaginatedUserPlexSourceConnectionListSchema = z
  .object({
    pagination: PaginationSchema,
    results: z.array(UserPlexSourceConnectionSchema),
    autocomplete: AutocompleteSchema,
  })
  .meta({ ref: 'PaginatedUserPlexSourceConnectionList' })

export type PaginatedUserPlexSourceConnectionList = z.infer<
  typeof PaginatedUserPlexSourceConnectionListSchema
>

export const UserSAMLSourceConnectionSchema = z
  .object({
    pk: z.int().meta({ readOnly: true }),
    user: z.int().meta({ readOnly: true }),
    source: z.uuid(),
    source_obj: SourceSchema.meta({ readOnly: true }),
    identifier: z.string(),
    created: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    last_updated: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  })
  .meta({ description: 'User source connection' })
  .meta({ ref: 'UserSAMLSourceConnection' })

export type UserSAMLSourceConnection = z.infer<typeof UserSAMLSourceConnectionSchema>

export const PaginatedUserSAMLSourceConnectionListSchema = z
  .object({
    pagination: PaginationSchema,
    results: z.array(UserSAMLSourceConnectionSchema),
    autocomplete: AutocompleteSchema,
  })
  .meta({ ref: 'PaginatedUserSAMLSourceConnectionList' })

export type PaginatedUserSAMLSourceConnectionList = z.infer<
  typeof PaginatedUserSAMLSourceConnectionListSchema
>

export const UserSourceConnectionSchema = z
  .object({
    pk: z.int().meta({ readOnly: true }),
    user: z.int().meta({ readOnly: true }),
    source: z.uuid(),
    source_obj: SourceSchema.meta({ readOnly: true }),
    identifier: z.string(),
    created: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    last_updated: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  })
  .meta({ description: 'User source connection' })
  .meta({ ref: 'UserSourceConnection' })

export type UserSourceConnection = z.infer<typeof UserSourceConnectionSchema>

export const PaginatedUserSourceConnectionListSchema = z
  .object({
    pagination: PaginationSchema,
    results: z.array(UserSourceConnectionSchema),
    autocomplete: AutocompleteSchema,
  })
  .meta({ ref: 'PaginatedUserSourceConnectionList' })

export type PaginatedUserSourceConnectionList = z.infer<
  typeof PaginatedUserSourceConnectionListSchema
>

export const UserTelegramSourceConnectionSchema = z
  .object({
    pk: z.int().meta({ readOnly: true }),
    user: z.int().meta({ readOnly: true }),
    source: z.uuid(),
    source_obj: SourceSchema.meta({ readOnly: true }),
    identifier: z.string(),
    created: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    last_updated: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
  })
  .meta({ description: 'User source connection' })
  .meta({ ref: 'UserTelegramSourceConnection' })

export type UserTelegramSourceConnection = z.infer<typeof UserTelegramSourceConnectionSchema>

export const PaginatedUserTelegramSourceConnectionListSchema = z
  .object({
    pagination: PaginationSchema,
    results: z.array(UserTelegramSourceConnectionSchema),
    autocomplete: AutocompleteSchema,
  })
  .meta({ ref: 'PaginatedUserTelegramSourceConnectionList' })

export type PaginatedUserTelegramSourceConnectionList = z.infer<
  typeof PaginatedUserTelegramSourceConnectionListSchema
>

export const UserCreationModeEnumSchema = z
  .enum(['never_create', 'create_when_required', 'always_create'])
  .meta({ ref: 'UserCreationModeEnum' })

export type UserCreationModeEnum = z.infer<typeof UserCreationModeEnumSchema>

export const UserWriteStageSchema = z
  .object({
    pk: z.uuid().meta({ readOnly: true }),
    name: z.string(),
    component: z
      .string()
      .meta({
        description: 'Get object type so that we know how to edit the object',
        readOnly: true,
      }),
    verbose_name: z.string().meta({ description: "Return object's verbose_name", readOnly: true }),
    verbose_name_plural: z
      .string()
      .meta({ description: "Return object's plural verbose_name", readOnly: true }),
    meta_model_name: z.string().meta({ description: 'Return internal model name', readOnly: true }),
    flow_set: z.array(FlowSetSchema).meta({ readOnly: true }),
    user_creation_mode: UserCreationModeEnumSchema.exactOptional(),
    create_users_as_inactive: z
      .boolean()
      .meta({ description: 'When set, newly created users are inactive and cannot login.' })
      .exactOptional(),
    create_users_group: z
      .uuid()
      .nullable()
      .meta({ description: 'Optionally add newly created users to this group.' })
      .exactOptional(),
    user_type: UserTypeEnumSchema.exactOptional(),
    user_path_template: z.string().exactOptional(),
  })
  .meta({ description: 'UserWriteStage Serializer' })
  .meta({ ref: 'UserWriteStage' })

export type UserWriteStage = z.infer<typeof UserWriteStageSchema>

export const PaginatedUserWriteStageListSchema = z
  .object({
    pagination: PaginationSchema,
    results: z.array(UserWriteStageSchema),
    autocomplete: AutocompleteSchema,
  })
  .meta({ ref: 'PaginatedUserWriteStageList' })

export type PaginatedUserWriteStageList = z.infer<typeof PaginatedUserWriteStageListSchema>

export const WSFedSAMLVersionEnumSchema = z
  .enum(['1.1', '2.0'])
  .meta({ ref: 'WSFedSAMLVersionEnum' })

export type WSFedSAMLVersionEnum = z.infer<typeof WSFedSAMLVersionEnumSchema>

export const WSFederationProviderSchema = z
  .object({
    pk: z.int().meta({ readOnly: true }),
    name: z.string(),
    authentication_flow: z
      .uuid()
      .nullable()
      .meta({
        description:
          'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
      })
      .exactOptional(),
    authorization_flow: z.uuid().meta({ description: 'Flow used when authorizing this provider.' }),
    invalidation_flow: z
      .uuid()
      .meta({ description: 'Flow used ending the session from a provider.' }),
    property_mappings: z.array(z.uuid()).exactOptional(),
    component: z
      .string()
      .meta({
        description: 'Get object component so that we know how to edit the object',
        readOnly: true,
      }),
    assigned_application_slug: z
      .string()
      .nullable()
      .meta({ description: 'Internal application name, used in URLs.', readOnly: true }),
    assigned_application_name: z
      .string()
      .nullable()
      .meta({ description: "Application's display Name.", readOnly: true }),
    assigned_backchannel_application_slug: z
      .string()
      .nullable()
      .meta({ description: 'Internal application name, used in URLs.', readOnly: true }),
    assigned_backchannel_application_name: z
      .string()
      .nullable()
      .meta({ description: "Application's display Name.", readOnly: true }),
    verbose_name: z.string().meta({ description: "Return object's verbose_name", readOnly: true }),
    verbose_name_plural: z
      .string()
      .meta({ description: "Return object's plural verbose_name", readOnly: true }),
    meta_model_name: z.string().meta({ description: 'Return internal model name', readOnly: true }),
    reply_url: z.url(),
    wtrealm: z.string(),
    assertion_valid_not_before: z
      .string()
      .meta({
        description:
          'Assertion valid not before current time + this value (Format: hours=-1;minutes=-2;seconds=-3).',
      })
      .exactOptional(),
    assertion_valid_not_on_or_after: z
      .string()
      .meta({
        description:
          'Assertion not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
      })
      .exactOptional(),
    session_valid_not_on_or_after: z
      .string()
      .meta({
        description:
          'Session not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
      })
      .exactOptional(),
    name_id_mapping: z
      .uuid()
      .nullable()
      .meta({
        description:
          'Configure how the NameID value will be created. When left empty, the NameIDPolicy of the incoming request will be considered',
      })
      .exactOptional(),
    authn_context_class_ref_mapping: z
      .uuid()
      .nullable()
      .meta({
        description:
          'Configure how the AuthnContextClassRef value will be created. When left empty, the AuthnContextClassRef will be set based on which authentication methods the user used to authenticate.',
      })
      .exactOptional(),
    saml_version: WSFedSAMLVersionEnumSchema.meta({
      description:
        'SAML assertion version to issue in the security token. Microsoft Entra ID and classic ADFS-style relying parties typically require SAML 1.1.',
    }).exactOptional(),
    digest_algorithm: DigestAlgorithmEnumSchema.exactOptional(),
    signature_algorithm: SignatureAlgorithmEnumSchema.exactOptional(),
    signing_kp: z
      .uuid()
      .nullable()
      .meta({
        description: 'Keypair used to sign outgoing Responses going to the Service Provider.',
      })
      .exactOptional(),
    encryption_kp: z
      .uuid()
      .nullable()
      .meta({
        description:
          'When selected, incoming assertions are encrypted by the IdP using the public key of the encryption keypair. The assertion is decrypted by the SP using the the private key.',
      })
      .exactOptional(),
    encryption_algorithm: EncryptionAlgorithmEnumSchema.meta({
      description: 'Block cipher used to encrypt the assertion.',
    }).exactOptional(),
    sign_assertion: z.boolean().exactOptional(),
    sign_logout_request: z.boolean().exactOptional(),
    default_name_id_policy: SAMLNameIDPolicyEnumSchema.exactOptional(),
    url_download_metadata: z
      .string()
      .meta({ description: 'Get metadata download URL', readOnly: true }),
    url_wsfed: z.string().meta({ description: 'Get WS-Fed url', readOnly: true }),
    url_issuer: z.string().meta({ description: 'Get Issuer/EntityID URL', readOnly: true }),
  })
  .meta({ description: 'WSFederationProvider Serializer' })
  .meta({ ref: 'WSFederationProvider' })

export type WSFederationProvider = z.infer<typeof WSFederationProviderSchema>

export const PaginatedWSFederationProviderListSchema = z
  .object({
    pagination: PaginationSchema,
    results: z.array(WSFederationProviderSchema),
    autocomplete: AutocompleteSchema,
  })
  .meta({ ref: 'PaginatedWSFederationProviderList' })

export type PaginatedWSFederationProviderList = z.infer<
  typeof PaginatedWSFederationProviderListSchema
>

export const WebAuthnDeviceSchema = z
  .object({
    pk: z.int().meta({ readOnly: true }),
    name: z.string().max(200),
    created_on: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    device_type: WebAuthnDeviceTypeSchema.nullable().meta({ readOnly: true }),
    aaguid: z.string().meta({ readOnly: true }),
    user: PartialUserSchema.meta({ readOnly: true }),
  })
  .meta({ description: 'Serializer for WebAuthn authenticator devices' })
  .meta({ ref: 'WebAuthnDevice' })

export type WebAuthnDevice = z.infer<typeof WebAuthnDeviceSchema>

export const PaginatedWebAuthnDeviceListSchema = z
  .object({
    pagination: PaginationSchema,
    results: z.array(WebAuthnDeviceSchema),
    autocomplete: AutocompleteSchema,
  })
  .meta({ ref: 'PaginatedWebAuthnDeviceList' })

export type PaginatedWebAuthnDeviceList = z.infer<typeof PaginatedWebAuthnDeviceListSchema>

export const PaginatedWebAuthnDeviceTypeListSchema = z
  .object({
    pagination: PaginationSchema,
    results: z.array(WebAuthnDeviceTypeSchema),
    autocomplete: AutocompleteSchema,
  })
  .meta({ ref: 'PaginatedWebAuthnDeviceTypeList' })

export type PaginatedWebAuthnDeviceTypeList = z.infer<typeof PaginatedWebAuthnDeviceTypeListSchema>

export const PasswordExpiryPolicyRequestSchema = z
  .object({
    name: z.string().min(1),
    execution_logging: z
      .boolean()
      .meta({
        description:
          'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
      })
      .exactOptional(),
    days: z.int().min(-2147483648).max(2147483647),
    deny_only: z.boolean().exactOptional(),
  })
  .meta({ description: 'Password Expiry Policy Serializer' })
  .meta({ ref: 'PasswordExpiryPolicyRequest' })

export type PasswordExpiryPolicyRequest = z.infer<typeof PasswordExpiryPolicyRequestSchema>

export const PasswordPolicyRequestSchema = z
  .object({
    name: z.string().min(1),
    execution_logging: z
      .boolean()
      .meta({
        description:
          'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
      })
      .exactOptional(),
    password_field: z
      .string()
      .min(1)
      .meta({
        description: 'Field key to check, field keys defined in Prompt stages are available.',
      })
      .exactOptional(),
    amount_digits: z.int().min(0).max(2147483647).exactOptional(),
    amount_uppercase: z.int().min(0).max(2147483647).exactOptional(),
    amount_lowercase: z.int().min(0).max(2147483647).exactOptional(),
    amount_symbols: z.int().min(0).max(2147483647).exactOptional(),
    length_min: z.int().min(0).max(2147483647).exactOptional(),
    symbol_charset: z.string().min(1).exactOptional(),
    error_message: z.string().exactOptional(),
    check_static_rules: z.boolean().exactOptional(),
    check_have_i_been_pwned: z.boolean().exactOptional(),
    check_zxcvbn: z.boolean().exactOptional(),
    hibp_allowed_count: z
      .int()
      .min(0)
      .max(2147483647)
      .meta({ description: 'How many times the password hash is allowed to be on haveibeenpwned' })
      .exactOptional(),
    zxcvbn_score_threshold: z
      .int()
      .min(0)
      .max(2147483647)
      .meta({
        description: 'If the zxcvbn score is equal or less than this value, the policy will fail.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Password Policy Serializer' })
  .meta({ ref: 'PasswordPolicyRequest' })

export type PasswordPolicyRequest = z.infer<typeof PasswordPolicyRequestSchema>

export const PasswordStageRequestSchema = z
  .object({
    name: z.string().min(1),
    backends: z
      .array(BackendsEnumSchema)
      .meta({ description: 'Selection of backends to test the password against.' }),
    configure_flow: z
      .uuid()
      .nullable()
      .meta({
        description:
          'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
      })
      .exactOptional(),
    failed_attempts_before_cancel: z
      .int()
      .min(-2147483648)
      .max(2147483647)
      .meta({
        description:
          "How many attempts a user has before the flow is canceled. This only cancels the flow, it does not lock the user's password.",
      })
      .exactOptional(),
    failed_attempts_before_lockout: z
      .int()
      .min(0)
      .max(2147483647)
      .meta({
        description:
          "How many consecutive failed attempts lock the user's password until an administrator unlocks it. Set to 0 to never lock.",
      })
      .exactOptional(),
    last_attempt_warning_message: z
      .string()
      .meta({
        description:
          'Warning shown when the user has one password attempt remaining. Leave blank to show no warning.',
      })
      .exactOptional(),
    lockout_message: z
      .string()
      .meta({
        description:
          "Message shown when the user's password has been locked. Leave blank to show a generic authentication error.",
      })
      .exactOptional(),
    allow_show_password: z
      .boolean()
      .meta({
        description:
          "When enabled, provides a 'show password' button with the password input field.",
      })
      .exactOptional(),
  })
  .meta({ description: 'PasswordStage Serializer' })
  .meta({ ref: 'PasswordStageRequest' })

export type PasswordStageRequest = z.infer<typeof PasswordStageRequestSchema>

export const PatchedAccountLockdownStageRequestSchema = z
  .object({
    name: z.string().min(1).exactOptional(),
    deactivate_user: z
      .boolean()
      .meta({ description: 'Deactivate the user account (set is_active to False)' })
      .exactOptional(),
    set_unusable_password: z
      .boolean()
      .meta({ description: 'Set an unusable password for the user' })
      .exactOptional(),
    delete_sessions: z
      .boolean()
      .meta({ description: 'Delete all active sessions for the user' })
      .exactOptional(),
    revoke_tokens: z
      .boolean()
      .meta({
        description:
          'Revoke all tokens for the user (API, app password, recovery, verification, OAuth)',
      })
      .exactOptional(),
    self_service_completion_flow: z
      .uuid()
      .nullable()
      .meta({
        description:
          "Flow to redirect users to after self-service lockdown. This flow should not require authentication since the user's session is deleted.",
      })
      .exactOptional(),
  })
  .meta({ description: 'AccountLockdownStage Serializer' })
  .meta({ ref: 'PatchedAccountLockdownStageRequest' })

export type PatchedAccountLockdownStageRequest = z.infer<
  typeof PatchedAccountLockdownStageRequestSchema
>

export const PatchedAgentConnectorRequestSchema = z
  .object({
    connector_uuid: z.uuid().exactOptional(),
    name: z.string().min(1).exactOptional(),
    enabled: z.boolean().exactOptional(),
    snapshot_expiry: z.string().min(1).exactOptional(),
    auth_session_duration: z.string().min(1).exactOptional(),
    auth_terminate_session_on_expiry: z.boolean().exactOptional(),
    refresh_interval: z.string().min(1).exactOptional(),
    authorization_flow: z.uuid().nullable().exactOptional(),
    nss_uid_offset: z.int().min(0).max(2147483647).exactOptional(),
    nss_gid_offset: z.int().min(0).max(2147483647).exactOptional(),
    challenge_key: z.uuid().nullable().exactOptional(),
    challenge_idle_timeout: z.string().min(1).exactOptional(),
    challenge_trigger_check_in: z.boolean().exactOptional(),
    jwt_federation_providers: z.array(z.int()).exactOptional(),
  })
  .meta({ ref: 'PatchedAgentConnectorRequest' })

export type PatchedAgentConnectorRequest = z.infer<typeof PatchedAgentConnectorRequestSchema>

export const PatchedAgentRequestSchema = z
  .object({
    username: z
      .string()
      .regex(/^[\w.@+-]+$/)
      .min(1)
      .max(150)
      .meta({
        description: 'Required. 150 characters or fewer. Letters, digits and @/./+/-/_ only.',
      })
      .exactOptional(),
    name: z.string().min(1).meta({ description: "User's display name." }).exactOptional(),
    is_active: z
      .boolean()
      .meta({
        description:
          'Designates whether this user should be treated as active. Unselect this instead of deleting accounts.',
      })
      .exactOptional(),
    last_login: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    email: z.email().max(254).exactOptional(),
    attributes: z.record(z.string(), z.any()).exactOptional(),
    expiring: z.boolean().exactOptional(),
    expires: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  })
  .meta({
    description:
      'Mixin to validate that a valid enterprise license\nexists before allowing to save the object',
  })
  .meta({ ref: 'PatchedAgentRequest' })

export type PatchedAgentRequest = z.infer<typeof PatchedAgentRequestSchema>

export const PatchedAppleIndependentSecureEnclaveRequestSchema = z
  .object({
    uuid: z.uuid().exactOptional(),
    user: z.int().meta({ description: 'The user that this device belongs to.' }).exactOptional(),
    apple_secure_enclave_key: z.string().min(1).exactOptional(),
    apple_enclave_key_id: z.string().min(1).exactOptional(),
    device_type: z.string().min(1).exactOptional(),
  })
  .meta({ ref: 'PatchedAppleIndependentSecureEnclaveRequest' })

export type PatchedAppleIndependentSecureEnclaveRequest = z.infer<
  typeof PatchedAppleIndependentSecureEnclaveRequestSchema
>

export const PatchedApplicationEntitlementRequestSchema = z
  .object({
    name: z.string().min(1).exactOptional(),
    app: z.uuid().exactOptional(),
    attributes: z.record(z.string(), z.any()).exactOptional(),
  })
  .meta({ description: 'ApplicationEntitlement Serializer' })
  .meta({ ref: 'PatchedApplicationEntitlementRequest' })

export type PatchedApplicationEntitlementRequest = z.infer<
  typeof PatchedApplicationEntitlementRequestSchema
>

export const PatchedApplicationRequestSchema = z
  .object({
    name: z.string().min(1).meta({ description: "Application's display Name." }).exactOptional(),
    slug: z
      .string()
      .regex(/^[-a-zA-Z0-9_]+$/)
      .min(1)
      .meta({ description: 'Internal application name, used in URLs.' })
      .exactOptional(),
    provider: z.int().nullable().exactOptional(),
    backchannel_providers: z.array(z.int()).exactOptional(),
    open_in_new_tab: z
      .boolean()
      .meta({ description: 'Open launch URL in a new browser tab or window.' })
      .exactOptional(),
    meta_launch_url: z.url().exactOptional(),
    meta_icon: z.string().exactOptional(),
    meta_description: z.string().exactOptional(),
    meta_publisher: z.string().exactOptional(),
    policy_engine_mode: PolicyEngineModeSchema.exactOptional(),
    group: z.string().exactOptional(),
    meta_hide: z
      .boolean()
      .meta({ description: "Hide this application from the user's My applications page." })
      .exactOptional(),
  })
  .meta({ description: 'Application Serializer' })
  .meta({ ref: 'PatchedApplicationRequest' })

export type PatchedApplicationRequest = z.infer<typeof PatchedApplicationRequestSchema>

export const PatchedAuthenticatorDuoStageRequestSchema = z
  .object({
    name: z.string().min(1).exactOptional(),
    configure_flow: z
      .uuid()
      .nullable()
      .meta({
        description:
          'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
      })
      .exactOptional(),
    friendly_name: z.string().exactOptional(),
    client_id: z.string().min(1).exactOptional(),
    client_secret: z.string().min(1).meta({ writeOnly: true }).exactOptional(),
    api_hostname: z.string().min(1).exactOptional(),
    admin_integration_key: z.string().exactOptional(),
    admin_secret_key: z.string().meta({ writeOnly: true }).exactOptional(),
  })
  .meta({ description: 'AuthenticatorDuoStage Serializer' })
  .meta({ ref: 'PatchedAuthenticatorDuoStageRequest' })

export type PatchedAuthenticatorDuoStageRequest = z.infer<
  typeof PatchedAuthenticatorDuoStageRequestSchema
>

export const PatchedAuthenticatorEmailStageRequestSchema = z
  .object({
    name: z.string().min(1).exactOptional(),
    configure_flow: z
      .uuid()
      .nullable()
      .meta({
        description:
          'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
      })
      .exactOptional(),
    friendly_name: z.string().exactOptional(),
    use_global_settings: z
      .boolean()
      .meta({
        description:
          'When enabled, global Email connection settings will be used and connection settings below will be ignored.',
      })
      .exactOptional(),
    host: z.string().min(1).exactOptional(),
    port: z.int().min(-2147483648).max(2147483647).exactOptional(),
    username: z.string().exactOptional(),
    password: z.string().meta({ writeOnly: true }).exactOptional(),
    use_tls: z.boolean().exactOptional(),
    use_ssl: z.boolean().exactOptional(),
    timeout: z.int().min(-2147483648).max(2147483647).exactOptional(),
    from_address: z.email().min(1).max(254).exactOptional(),
    subject: z.string().min(1).exactOptional(),
    token_expiry: z
      .string()
      .min(1)
      .meta({
        description: 'Time the token sent is valid (Format: hours=3,minutes=17,seconds=300).',
      })
      .exactOptional(),
    template: z.string().min(1).exactOptional(),
  })
  .meta({ description: 'AuthenticatorEmailStage Serializer' })
  .meta({ ref: 'PatchedAuthenticatorEmailStageRequest' })

export type PatchedAuthenticatorEmailStageRequest = z.infer<
  typeof PatchedAuthenticatorEmailStageRequestSchema
>

export const PatchedAuthenticatorEndpointGDTCStageRequestSchema = z
  .object({
    name: z.string().min(1).exactOptional(),
    configure_flow: z
      .uuid()
      .nullable()
      .meta({
        description:
          'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
      })
      .exactOptional(),
    friendly_name: z.string().exactOptional(),
    credentials: z.record(z.string(), z.any()).exactOptional(),
  })
  .meta({ description: 'AuthenticatorEndpointGDTCStage Serializer' })
  .meta({ ref: 'PatchedAuthenticatorEndpointGDTCStageRequest' })

export type PatchedAuthenticatorEndpointGDTCStageRequest = z.infer<
  typeof PatchedAuthenticatorEndpointGDTCStageRequestSchema
>

export const PatchedAuthenticatorSMSStageRequestSchema = z
  .object({
    name: z.string().min(1).exactOptional(),
    configure_flow: z
      .uuid()
      .nullable()
      .meta({
        description:
          'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
      })
      .exactOptional(),
    friendly_name: z.string().exactOptional(),
    provider: ProviderEnumSchema.exactOptional(),
    from_number: z.string().min(1).exactOptional(),
    account_sid: z.string().min(1).exactOptional(),
    auth: z.string().min(1).meta({ writeOnly: true }).exactOptional(),
    auth_password: z.string().meta({ writeOnly: true }).exactOptional(),
    auth_type: AuthTypeEnumSchema.exactOptional(),
    verify_only: z
      .boolean()
      .meta({
        description:
          'When enabled, the Phone number is only used during enrollment to verify the users authenticity. Only a hash of the phone number is saved to ensure it is not reused in the future.',
      })
      .exactOptional(),
    mapping: z
      .uuid()
      .nullable()
      .meta({ description: 'Optionally modify the payload being sent to custom providers.' })
      .exactOptional(),
  })
  .meta({ description: 'AuthenticatorSMSStage Serializer' })
  .meta({ ref: 'PatchedAuthenticatorSMSStageRequest' })

export type PatchedAuthenticatorSMSStageRequest = z.infer<
  typeof PatchedAuthenticatorSMSStageRequestSchema
>

export const PatchedAuthenticatorStaticStageRequestSchema = z
  .object({
    name: z.string().min(1).exactOptional(),
    configure_flow: z
      .uuid()
      .nullable()
      .meta({
        description:
          'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
      })
      .exactOptional(),
    friendly_name: z.string().exactOptional(),
    token_count: z.int().min(0).max(2147483647).exactOptional(),
    token_length: z.int().min(0).max(100).exactOptional(),
  })
  .meta({ description: 'AuthenticatorStaticStage Serializer' })
  .meta({ ref: 'PatchedAuthenticatorStaticStageRequest' })

export type PatchedAuthenticatorStaticStageRequest = z.infer<
  typeof PatchedAuthenticatorStaticStageRequestSchema
>

export const PatchedAuthenticatorTOTPStageRequestSchema = z
  .object({
    name: z.string().min(1).exactOptional(),
    configure_flow: z
      .uuid()
      .nullable()
      .meta({
        description:
          'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
      })
      .exactOptional(),
    friendly_name: z.string().exactOptional(),
    digits: DigitsEnumSchema.exactOptional(),
  })
  .meta({ description: 'AuthenticatorTOTPStage Serializer' })
  .meta({ ref: 'PatchedAuthenticatorTOTPStageRequest' })

export type PatchedAuthenticatorTOTPStageRequest = z.infer<
  typeof PatchedAuthenticatorTOTPStageRequestSchema
>

export const PatchedAuthenticatorValidateStageRequestSchema = z
  .object({
    name: z.string().min(1).exactOptional(),
    not_configured_action: NotConfiguredActionEnumSchema.exactOptional(),
    device_classes: z
      .array(DeviceClassesEnumSchema)
      .meta({ description: 'Device classes which can be used to authenticate' })
      .exactOptional(),
    configuration_stages: z
      .array(z.uuid())
      .meta({
        description:
          "Stages used to configure Authenticator when user doesn't have any compatible devices. After this configuration Stage passes, the user is not prompted again.",
      })
      .exactOptional(),
    last_auth_threshold: z
      .string()
      .min(1)
      .meta({
        description:
          "If any of the user's device has been used within this threshold, this stage will be skipped",
      })
      .exactOptional(),
    webauthn_user_verification: UserVerificationEnumSchema.meta({
      description: 'Enforce user verification for WebAuthn devices.',
    }).exactOptional(),
    webauthn_hints: z.array(WebAuthnHintEnumSchema).exactOptional(),
    webauthn_additional_accepted_origins: z
      .array(z.string().min(1))
      .meta({
        description: 'Additional trusted origins for WebAuthn authentication. Matched exactly.',
      })
      .exactOptional(),
    webauthn_allowed_device_types: z.array(z.uuid()).exactOptional(),
    email_otp_throttling_factor: z.number().exactOptional(),
    sms_otp_throttling_factor: z.number().exactOptional(),
    totp_otp_throttling_factor: z.number().exactOptional(),
    static_otp_throttling_factor: z.number().exactOptional(),
  })
  .meta({ description: 'AuthenticatorValidateStage Serializer' })
  .meta({ ref: 'PatchedAuthenticatorValidateStageRequest' })

export type PatchedAuthenticatorValidateStageRequest = z.infer<
  typeof PatchedAuthenticatorValidateStageRequestSchema
>

export const PatchedAuthenticatorWebAuthnStageRequestSchema = z
  .object({
    name: z.string().min(1).exactOptional(),
    configure_flow: z
      .uuid()
      .nullable()
      .meta({
        description:
          'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
      })
      .exactOptional(),
    friendly_name: z.string().exactOptional(),
    user_verification: UserVerificationEnumSchema.exactOptional(),
    authenticator_attachment: AuthenticatorAttachmentEnumSchema.nullable().exactOptional(),
    resident_key_requirement: UserVerificationEnumSchema.exactOptional(),
    hints: z.array(WebAuthnHintEnumSchema).exactOptional(),
    additional_accepted_origins: z
      .array(z.string().min(1))
      .meta({
        description: 'Additional trusted origins for WebAuthn registration. Matched exactly.',
      })
      .exactOptional(),
    device_type_restrictions: z.array(z.uuid()).exactOptional(),
    max_attempts: z.int().min(0).max(2147483647).exactOptional(),
  })
  .meta({ description: 'AuthenticatorWebAuthnStage Serializer' })
  .meta({ ref: 'PatchedAuthenticatorWebAuthnStageRequest' })

export type PatchedAuthenticatorWebAuthnStageRequest = z.infer<
  typeof PatchedAuthenticatorWebAuthnStageRequestSchema
>

export const PatchedBlueprintInstanceRequestSchema = z
  .object({
    name: z.string().min(1).exactOptional(),
    path: z.string().default('').exactOptional(),
    context: z.record(z.string(), z.any()).exactOptional(),
    enabled: z.boolean().exactOptional(),
    content: z.string().exactOptional(),
  })
  .meta({ description: 'Info about a single blueprint instance file' })
  .meta({ ref: 'PatchedBlueprintInstanceRequest' })

export type PatchedBlueprintInstanceRequest = z.infer<typeof PatchedBlueprintInstanceRequestSchema>

export const PatchedBrandRequestSchema = z
  .object({
    domain: z
      .string()
      .min(1)
      .meta({
        description:
          'Domain that activates this brand. Can be a superset, i.e. `a.b` for `aa.b` and `ba.b`',
      })
      .exactOptional(),
    default: z.boolean().exactOptional(),
    branding_title: z.string().min(1).exactOptional(),
    branding_logo: z.string().min(1).exactOptional(),
    branding_favicon: z.string().min(1).exactOptional(),
    branding_custom_css: z.string().exactOptional(),
    branding_default_flow_background: z.string().min(1).exactOptional(),
    branding_map_tiles: z
      .string()
      .meta({
        description:
          'URL template for the vector tile source used by the events map. Supports XYZ templates with {z}, {x} and {y} placeholders, or pmtiles:// archive URLs. When empty, the frontend uses the bundled hexworld basemap. This value is part of the brand information served to unauthenticated clients; do not embed API keys or other credentials in it.',
      })
      .exactOptional(),
    flow_authentication: z.uuid().nullable().exactOptional(),
    flow_user_switch: z.uuid().nullable().exactOptional(),
    flow_invalidation: z.uuid().nullable().exactOptional(),
    flow_recovery: z.uuid().nullable().exactOptional(),
    flow_unenrollment: z.uuid().nullable().exactOptional(),
    flow_user_settings: z.uuid().nullable().exactOptional(),
    flow_device_code: z.uuid().nullable().exactOptional(),
    flow_lockdown: z.uuid().nullable().exactOptional(),
    flow_request: z.uuid().nullable().exactOptional(),
    default_application: z
      .uuid()
      .nullable()
      .meta({
        description:
          'When set, external users will be redirected to this application after authenticating.',
      })
      .exactOptional(),
    web_certificate: z
      .uuid()
      .nullable()
      .meta({ description: 'Web Certificate used by the authentik Core webserver.' })
      .exactOptional(),
    client_certificates: z
      .array(z.uuid())
      .meta({ description: 'Certificates used for client authentication.' })
      .exactOptional(),
    attributes: z.record(z.string(), z.any()).exactOptional(),
  })
  .meta({ description: 'Brand Serializer' })
  .meta({ ref: 'PatchedBrandRequest' })

export type PatchedBrandRequest = z.infer<typeof PatchedBrandRequestSchema>

export const PatchedCaptchaStageRequestSchema = z
  .object({
    name: z.string().min(1).exactOptional(),
    public_key: z
      .string()
      .min(1)
      .meta({ description: 'Public key, acquired your captcha Provider.' })
      .exactOptional(),
    private_key: z
      .string()
      .min(1)
      .meta({ description: 'Private key, acquired your captcha Provider.', writeOnly: true })
      .exactOptional(),
    js_url: z.string().min(1).exactOptional(),
    api_url: z.string().min(1).exactOptional(),
    request_content_type: RequestContentTypeEnumSchema.exactOptional(),
    interactive: z.boolean().exactOptional(),
    score_min_threshold: z.number().exactOptional(),
    score_max_threshold: z.number().exactOptional(),
    error_on_invalid_score: z
      .boolean()
      .meta({
        description:
          'When enabled and the received captcha score is outside of the given threshold, the stage will show an error message. When not enabled, the flow will continue, but the data from the captcha will be available in the context for policy decisions',
      })
      .exactOptional(),
  })
  .meta({ description: 'CaptchaStage Serializer' })
  .meta({ ref: 'PatchedCaptchaStageRequest' })

export type PatchedCaptchaStageRequest = z.infer<typeof PatchedCaptchaStageRequestSchema>

export const PatchedCertificateKeyPairRequestSchema = z
  .object({
    name: z.string().min(1).exactOptional(),
    certificate_data: z
      .string()
      .min(1)
      .meta({ description: 'PEM-encoded Certificate data', writeOnly: true })
      .exactOptional(),
    key_data: z
      .string()
      .meta({
        description:
          'Optional Private Key. If this is set, you can use this keypair for encryption.',
        writeOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'CertificateKeyPair Serializer' })
  .meta({ ref: 'PatchedCertificateKeyPairRequest' })

export type PatchedCertificateKeyPairRequest = z.infer<
  typeof PatchedCertificateKeyPairRequestSchema
>

export const PatchedConnectionTokenRequestSchema = z
  .object({
    pk: z.uuid().exactOptional(),
    provider: z.int().exactOptional(),
    device: z.uuid().exactOptional(),
  })
  .meta({ description: 'ConnectionToken Serializer' })
  .meta({ ref: 'PatchedConnectionTokenRequest' })

export type PatchedConnectionTokenRequest = z.infer<typeof PatchedConnectionTokenRequestSchema>

export const PatchedConsentStageRequestSchema = z
  .object({
    name: z.string().min(1).exactOptional(),
    mode: ConsentModeEnumSchema.exactOptional(),
    consent_expire_in: z
      .string()
      .min(1)
      .meta({
        description: 'Offset after which consent expires. (Format: hours=1;minutes=2;seconds=3).',
      })
      .exactOptional(),
  })
  .meta({ description: 'ConsentStage Serializer' })
  .meta({ ref: 'PatchedConsentStageRequest' })

export type PatchedConsentStageRequest = z.infer<typeof PatchedConsentStageRequestSchema>

export const PatchedCustomPermissionRequestSchema = z
  .object({
    codename: z.string().min(1).max(100).exactOptional(),
    name: z.string().min(1).max(255).exactOptional(),
    model: z.string().min(1).exactOptional(),
  })
  .meta({ ref: 'PatchedCustomPermissionRequest' })

export type PatchedCustomPermissionRequest = z.infer<typeof PatchedCustomPermissionRequestSchema>

export const PatchedDenyStageRequestSchema = z
  .object({ name: z.string().min(1).exactOptional(), deny_message: z.string().exactOptional() })
  .meta({ description: 'DenyStage Serializer' })
  .meta({ ref: 'PatchedDenyStageRequest' })

export type PatchedDenyStageRequest = z.infer<typeof PatchedDenyStageRequestSchema>

export const PatchedDeviceAccessGroupRequestSchema = z
  .object({
    name: z.string().min(1).exactOptional(),
    attributes: z.record(z.string(), z.any()).exactOptional(),
  })
  .meta({ ref: 'PatchedDeviceAccessGroupRequest' })

export type PatchedDeviceAccessGroupRequest = z.infer<typeof PatchedDeviceAccessGroupRequestSchema>

export const PatchedDeviceUserBindingRequestSchema = z
  .object({
    policy: z.uuid().nullable().exactOptional(),
    group: z.uuid().nullable().exactOptional(),
    user: z.int().nullable().exactOptional(),
    target: z.uuid().exactOptional(),
    negate: z
      .boolean()
      .meta({ description: 'Negates the outcome of the policy. Messages are unaffected.' })
      .exactOptional(),
    enabled: z.boolean().exactOptional(),
    dry_run: z
      .boolean()
      .meta({ description: 'Execute the policy but ignore its result.' })
      .exactOptional(),
    order: z.int().min(-2147483648).max(2147483647).exactOptional(),
    timeout: z
      .int()
      .min(0)
      .max(2147483647)
      .meta({ description: 'Timeout after which Policy execution is terminated.' })
      .exactOptional(),
    failure_result: z
      .boolean()
      .meta({ description: 'Result if the Policy execution fails.' })
      .exactOptional(),
    is_primary: z.boolean().exactOptional(),
  })
  .meta({ description: 'PolicyBinding Serializer' })
  .meta({ ref: 'PatchedDeviceUserBindingRequest' })

export type PatchedDeviceUserBindingRequest = z.infer<typeof PatchedDeviceUserBindingRequestSchema>

export const PatchedDockerServiceConnectionRequestSchema = z
  .object({
    name: z.string().min(1).exactOptional(),
    local: z
      .boolean()
      .meta({
        description:
          'If enabled, use the local connection. Required Docker socket/Kubernetes Integration',
      })
      .exactOptional(),
    url: z
      .string()
      .min(1)
      .meta({
        description:
          "Can be in the format of 'unix://<path>' when connecting to a local docker daemon, or 'https://<hostname>:2376' when connecting to a remote system.",
      })
      .exactOptional(),
    tls_verification: z
      .uuid()
      .nullable()
      .meta({
        description:
          "CA which the endpoint's Certificate is verified against. Can be left empty for no validation.",
      })
      .exactOptional(),
    tls_authentication: z
      .uuid()
      .nullable()
      .meta({
        description:
          'Certificate/Key used for authentication. Can be left empty for no authentication.',
      })
      .exactOptional(),
  })
  .meta({ description: 'DockerServiceConnection Serializer' })
  .meta({ ref: 'PatchedDockerServiceConnectionRequest' })

export type PatchedDockerServiceConnectionRequest = z.infer<
  typeof PatchedDockerServiceConnectionRequestSchema
>

export const PatchedDummyPolicyRequestSchema = z
  .object({
    name: z.string().min(1).exactOptional(),
    execution_logging: z
      .boolean()
      .meta({
        description:
          'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
      })
      .exactOptional(),
    result: z.boolean().exactOptional(),
    wait_min: z.int().min(-2147483648).max(2147483647).exactOptional(),
    wait_max: z.int().min(-2147483648).max(2147483647).exactOptional(),
  })
  .meta({ description: 'Dummy Policy Serializer' })
  .meta({ ref: 'PatchedDummyPolicyRequest' })

export type PatchedDummyPolicyRequest = z.infer<typeof PatchedDummyPolicyRequestSchema>

export const PatchedDummyStageRequestSchema = z
  .object({ name: z.string().min(1).exactOptional(), throw_error: z.boolean().exactOptional() })
  .meta({ description: 'DummyStage Serializer' })
  .meta({ ref: 'PatchedDummyStageRequest' })

export type PatchedDummyStageRequest = z.infer<typeof PatchedDummyStageRequestSchema>

export const PatchedDuoDeviceRequestSchema = z
  .object({
    name: z
      .string()
      .min(1)
      .max(64)
      .meta({ description: 'The human-readable name of this device.' })
      .exactOptional(),
  })
  .meta({ description: 'Serializer for Duo authenticator devices' })
  .meta({ ref: 'PatchedDuoDeviceRequest' })

export type PatchedDuoDeviceRequest = z.infer<typeof PatchedDuoDeviceRequestSchema>

export const PatchedEmailDeviceRequestSchema = z
  .object({
    name: z
      .string()
      .min(1)
      .max(64)
      .meta({ description: 'The human-readable name of this device.' })
      .exactOptional(),
  })
  .meta({ description: 'Serializer for email authenticator devices' })
  .meta({ ref: 'PatchedEmailDeviceRequest' })

export type PatchedEmailDeviceRequest = z.infer<typeof PatchedEmailDeviceRequestSchema>

export const PatchedEmailStageRequestSchema = z
  .object({
    name: z.string().min(1).exactOptional(),
    use_global_settings: z
      .boolean()
      .meta({
        description:
          'When enabled, global Email connection settings will be used and connection settings below will be ignored.',
      })
      .exactOptional(),
    host: z.string().min(1).exactOptional(),
    port: z.int().min(-2147483648).max(2147483647).exactOptional(),
    username: z.string().exactOptional(),
    password: z.string().meta({ writeOnly: true }).exactOptional(),
    use_tls: z.boolean().exactOptional(),
    use_ssl: z.boolean().exactOptional(),
    timeout: z.int().min(-2147483648).max(2147483647).exactOptional(),
    from_address: z.email().min(1).max(254).exactOptional(),
    token_expiry: z
      .string()
      .min(1)
      .meta({
        description: 'Time the token sent is valid (Format: hours=3,minutes=17,seconds=300).',
      })
      .exactOptional(),
    subject: z.string().min(1).exactOptional(),
    template: z.string().min(1).exactOptional(),
    activate_user_on_success: z
      .boolean()
      .meta({ description: 'Activate users upon completion of stage.' })
      .exactOptional(),
    recovery_max_attempts: z.int().min(0).max(2147483647).exactOptional(),
    recovery_cache_timeout: z
      .string()
      .min(1)
      .meta({
        description:
          'The time window used to count recent account recovery attempts. If the number of attempts exceed recovery_max_attempts within this period, further attempts will be rate-limited. (Format: hours=1;minutes=2;seconds=3).',
      })
      .exactOptional(),
  })
  .meta({ description: 'EmailStage Serializer' })
  .meta({ ref: 'PatchedEmailStageRequest' })

export type PatchedEmailStageRequest = z.infer<typeof PatchedEmailStageRequestSchema>

export const PatchedEndpointDeviceRequestSchema = z
  .object({
    device_uuid: z.uuid().exactOptional(),
    name: z.string().min(1).exactOptional(),
    access_group: z.uuid().nullable().exactOptional(),
    access_group_obj: DeviceAccessGroupRequestSchema.exactOptional(),
    expiring: z.boolean().exactOptional(),
    expires: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    attributes: z.record(z.string(), z.any()).exactOptional(),
    rac: RACConnectionOverrideRequestSchema.nullable().exactOptional(),
  })
  .meta({ ref: 'PatchedEndpointDeviceRequest' })

export type PatchedEndpointDeviceRequest = z.infer<typeof PatchedEndpointDeviceRequestSchema>

export const PatchedEndpointStageRequestSchema = z
  .object({
    name: z.string().min(1).exactOptional(),
    connector: z.uuid().exactOptional(),
    mode: StageModeEnumSchema.exactOptional(),
  })
  .meta({ description: 'EndpointStage Serializer' })
  .meta({ ref: 'PatchedEndpointStageRequest' })

export type PatchedEndpointStageRequest = z.infer<typeof PatchedEndpointStageRequestSchema>

export const PatchedEnrollmentTokenRequestSchema = z
  .object({
    device_group: z.uuid().nullable().exactOptional(),
    connector: z.uuid().exactOptional(),
    name: z.string().min(1).exactOptional(),
    expiring: z.boolean().exactOptional(),
    expires: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  })
  .meta({ ref: 'PatchedEnrollmentTokenRequest' })

export type PatchedEnrollmentTokenRequest = z.infer<typeof PatchedEnrollmentTokenRequestSchema>

export const PatchedEventMatcherPolicyRequestSchema = z
  .object({
    name: z.string().min(1).exactOptional(),
    execution_logging: z
      .boolean()
      .meta({
        description:
          'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
      })
      .exactOptional(),
    action: EventActionsSchema.nullable()
      .meta({
        description:
          'Match created events with this action type. When left empty, all action types will be matched.',
      })
      .exactOptional(),
    client_ip: z
      .string()
      .min(1)
      .nullable()
      .meta({
        description:
          "Matches Event's Client IP (strict matching, for network matching use an Expression Policy)",
      })
      .exactOptional(),
    app: AppEnumSchema.nullable()
      .meta({
        description:
          'Match events created by selected application. When left empty, all applications are matched.',
      })
      .exactOptional(),
    model: ModelEnumSchema.nullable()
      .meta({
        description:
          "Match events created by selected model. When left empty, all models are matched. When an app is selected, all the application's models are matched.",
      })
      .exactOptional(),
    query: z.string().min(1).nullable().exactOptional(),
  })
  .meta({ description: 'Event Matcher Policy Serializer' })
  .meta({ ref: 'PatchedEventMatcherPolicyRequest' })

export type PatchedEventMatcherPolicyRequest = z.infer<
  typeof PatchedEventMatcherPolicyRequestSchema
>

export const PatchedEventRequestSchema = z
  .object({
    user: z.record(z.string(), z.any()).exactOptional(),
    action: EventActionsSchema.exactOptional(),
    app: z.string().min(1).exactOptional(),
    context: z.record(z.string(), z.any()).exactOptional(),
    client_ip: z.string().min(1).nullable().exactOptional(),
    expires: z.iso.datetime({ offset: true }).exactOptional(),
    brand: z.record(z.string(), z.any()).exactOptional(),
  })
  .meta({ description: 'Event Serializer' })
  .meta({ ref: 'PatchedEventRequest' })

export type PatchedEventRequest = z.infer<typeof PatchedEventRequestSchema>

export const PatchedExpressionPolicyRequestSchema = z
  .object({
    name: z.string().min(1).exactOptional(),
    execution_logging: z
      .boolean()
      .meta({
        description:
          'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
      })
      .exactOptional(),
    expression: z.string().min(1).exactOptional(),
  })
  .meta({ description: 'Group Membership Policy Serializer' })
  .meta({ ref: 'PatchedExpressionPolicyRequest' })

export type PatchedExpressionPolicyRequest = z.infer<typeof PatchedExpressionPolicyRequestSchema>

export const PatchedFleetConnectorRequestSchema = z
  .object({
    connector_uuid: z.uuid().exactOptional(),
    name: z.string().min(1).exactOptional(),
    enabled: z.boolean().exactOptional(),
    url: z.url().min(1).max(200).exactOptional(),
    token: z.string().min(1).meta({ writeOnly: true }).exactOptional(),
    headers_mapping: z
      .uuid()
      .nullable()
      .meta({
        description:
          'Configure additional headers to be sent. Mapping should return a dictionary of key-value pairs',
      })
      .exactOptional(),
    map_users: z.boolean().exactOptional(),
    map_teams_access_group: z.boolean().exactOptional(),
  })
  .meta({ description: 'FleetConnector Serializer' })
  .meta({ ref: 'PatchedFleetConnectorRequest' })

export type PatchedFleetConnectorRequest = z.infer<typeof PatchedFleetConnectorRequestSchema>

export const PatchedFlowRequestSchema = z
  .object({
    name: z.string().min(1).exactOptional(),
    slug: z
      .string()
      .regex(/^[-a-zA-Z0-9_]+$/)
      .min(1)
      .meta({ description: 'Visible in the URL.' })
      .exactOptional(),
    title: z
      .string()
      .min(1)
      .meta({ description: 'Shown as the Title in Flow pages.' })
      .exactOptional(),
    designation: FlowDesignationEnumSchema.meta({
      description:
        'Decides what this Flow is used for. For example, the Authentication flow is redirect to when an un-authenticated user visits authentik.',
    }).exactOptional(),
    background: z
      .string()
      .meta({ description: 'Background shown during execution' })
      .exactOptional(),
    policy_engine_mode: PolicyEngineModeSchema.exactOptional(),
    compatibility_mode: z
      .boolean()
      .meta({
        description:
          'Enable compatibility mode, increases compatibility with password managers on mobile devices.',
      })
      .exactOptional(),
    layout: FlowLayoutEnumSchema.exactOptional(),
    denied_action: DeniedActionEnumSchema.meta({
      description: 'Configure what should happen when a flow denies access to a user.',
    }).exactOptional(),
    authentication: AuthenticationEnumSchema.meta({
      description: 'Required level of authentication and authorization to access a flow.',
    }).exactOptional(),
  })
  .meta({ description: 'Flow Serializer' })
  .meta({ ref: 'PatchedFlowRequest' })

export type PatchedFlowRequest = z.infer<typeof PatchedFlowRequestSchema>

export const PatchedFlowStageBindingRequestSchema = z
  .object({
    target: z.uuid().exactOptional(),
    stage: z.uuid().exactOptional(),
    evaluate_on_plan: z
      .boolean()
      .meta({ description: 'Evaluate policies during the Flow planning process.' })
      .exactOptional(),
    re_evaluate_policies: z
      .boolean()
      .meta({ description: 'Evaluate policies when the Stage is presented to the user.' })
      .exactOptional(),
    order: z.int().min(-2147483648).max(2147483647).exactOptional(),
    policy_engine_mode: PolicyEngineModeSchema.exactOptional(),
    invalid_response_action: InvalidResponseActionEnumSchema.meta({
      description:
        'Configure how the flow executor should handle an invalid response to a challenge. RETRY returns the error message and a similar challenge to the executor. RESTART restarts the flow from the beginning, and RESTART_WITH_CONTEXT restarts the flow while keeping the current context.',
    }).exactOptional(),
  })
  .meta({ description: 'FlowStageBinding Serializer' })
  .meta({ ref: 'PatchedFlowStageBindingRequest' })

export type PatchedFlowStageBindingRequest = z.infer<typeof PatchedFlowStageBindingRequestSchema>

export const PatchedGeoIPPolicyRequestSchema = z
  .object({
    name: z.string().min(1).exactOptional(),
    execution_logging: z
      .boolean()
      .meta({
        description:
          'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
      })
      .exactOptional(),
    asns: z.array(z.int().min(-2147483648).max(2147483647)).exactOptional(),
    countries: z.array(CountryCodeEnumSchema).max(249).exactOptional(),
    check_history_distance: z.boolean().exactOptional(),
    history_max_distance_km: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(0n).max(9223372036854775808n))
      .exactOptional(),
    distance_tolerance_km: z.int().min(0).max(2147483647).exactOptional(),
    history_login_count: z.int().min(0).max(2147483647).exactOptional(),
    check_impossible_travel: z.boolean().exactOptional(),
    impossible_tolerance_km: z.int().min(0).max(2147483647).exactOptional(),
  })
  .meta({ description: 'GeoIP Policy Serializer' })
  .meta({ ref: 'PatchedGeoIPPolicyRequest' })

export type PatchedGeoIPPolicyRequest = z.infer<typeof PatchedGeoIPPolicyRequestSchema>

export const PatchedGoogleChromeConnectorRequestSchema = z
  .object({
    connector_uuid: z.uuid().exactOptional(),
    name: z.string().min(1).exactOptional(),
    enabled: z.boolean().exactOptional(),
    credentials: z.record(z.string(), z.any()).exactOptional(),
  })
  .meta({ description: 'GoogleChromeConnector Serializer' })
  .meta({ ref: 'PatchedGoogleChromeConnectorRequest' })

export type PatchedGoogleChromeConnectorRequest = z.infer<
  typeof PatchedGoogleChromeConnectorRequestSchema
>

export const PatchedGoogleEndpointDeviceRequestSchema = z
  .object({
    pk: z.uuid().exactOptional(),
    name: z
      .string()
      .min(1)
      .max(64)
      .meta({ description: 'The human-readable name of this device.' })
      .exactOptional(),
  })
  .meta({ description: 'Serializer for Endpoint authenticator devices' })
  .meta({ ref: 'PatchedGoogleEndpointDeviceRequest' })

export type PatchedGoogleEndpointDeviceRequest = z.infer<
  typeof PatchedGoogleEndpointDeviceRequestSchema
>

export const PatchedGoogleWorkspaceProviderMappingRequestSchema = z
  .object({
    managed: z
      .string()
      .min(1)
      .nullable()
      .meta({
        description:
          'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
      })
      .exactOptional(),
    name: z.string().min(1).exactOptional(),
    expression: z.string().min(1).exactOptional(),
  })
  .meta({ description: 'GoogleWorkspaceProviderMapping Serializer' })
  .meta({ ref: 'PatchedGoogleWorkspaceProviderMappingRequest' })

export type PatchedGoogleWorkspaceProviderMappingRequest = z.infer<
  typeof PatchedGoogleWorkspaceProviderMappingRequestSchema
>

export const PatchedGoogleWorkspaceProviderRequestSchema = z
  .object({
    name: z.string().min(1).exactOptional(),
    property_mappings: z.array(z.uuid()).exactOptional(),
    property_mappings_group: z
      .array(z.uuid())
      .meta({ description: 'Property mappings used for group creation/updating.' })
      .exactOptional(),
    delegated_subject: z.email().min(1).max(254).exactOptional(),
    credentials: z.record(z.string(), z.any()).exactOptional(),
    scopes: z.string().min(1).exactOptional(),
    exclude_users_service_account: z.boolean().exactOptional(),
    group_filters: z
      .array(z.uuid())
      .meta({ description: 'Group filters used to define sync-scope for groups.' })
      .exactOptional(),
    user_delete_action: OutgoingSyncDeleteActionSchema.exactOptional(),
    group_delete_action: OutgoingSyncDeleteActionSchema.exactOptional(),
    default_group_email_domain: z.string().min(1).exactOptional(),
    sync_page_size: z
      .int()
      .min(1)
      .max(2147483647)
      .meta({ description: 'Controls the number of objects synced in a single task' })
      .exactOptional(),
    sync_page_timeout: z
      .string()
      .min(1)
      .meta({ description: 'Timeout for synchronization of a single page' })
      .exactOptional(),
    dry_run: z
      .boolean()
      .meta({
        description:
          'When enabled, provider will not modify or create objects in the remote system.',
      })
      .exactOptional(),
    discovery_enabled: z
      .boolean()
      .meta({
        description:
          'When enabled, authentik will attempt to discover existing resources in the remote system.',
      })
      .exactOptional(),
  })
  .meta({ description: 'GoogleWorkspaceProvider Serializer' })
  .meta({ ref: 'PatchedGoogleWorkspaceProviderRequest' })

export type PatchedGoogleWorkspaceProviderRequest = z.infer<
  typeof PatchedGoogleWorkspaceProviderRequestSchema
>

export const PatchedGrantRequestFulfillRequestSchema = z
  .object({
    data: z.record(z.string(), z.any()).exactOptional(),
    status: RequestStatusSchema.exactOptional(),
  })
  .meta({ description: "Base serializer class which doesn't implement create/update methods" })
  .meta({ ref: 'PatchedGrantRequestFulfillRequest' })

export type PatchedGrantRequestFulfillRequest = z.infer<
  typeof PatchedGrantRequestFulfillRequestSchema
>

export const PatchedGroupKerberosSourceConnectionRequestSchema = z
  .object({ source: z.uuid().exactOptional(), identifier: z.string().min(1).exactOptional() })
  .meta({ description: 'Group Source Connection' })
  .meta({ ref: 'PatchedGroupKerberosSourceConnectionRequest' })

export type PatchedGroupKerberosSourceConnectionRequest = z.infer<
  typeof PatchedGroupKerberosSourceConnectionRequestSchema
>

export const PatchedGroupLDAPSourceConnectionRequestSchema = z
  .object({ source: z.uuid().exactOptional(), identifier: z.string().min(1).exactOptional() })
  .meta({ description: 'Group Source Connection' })
  .meta({ ref: 'PatchedGroupLDAPSourceConnectionRequest' })

export type PatchedGroupLDAPSourceConnectionRequest = z.infer<
  typeof PatchedGroupLDAPSourceConnectionRequestSchema
>

export const PatchedGroupOAuthSourceConnectionRequestSchema = z
  .object({ source: z.uuid().exactOptional(), identifier: z.string().min(1).exactOptional() })
  .meta({ description: 'Group Source Connection' })
  .meta({ ref: 'PatchedGroupOAuthSourceConnectionRequest' })

export type PatchedGroupOAuthSourceConnectionRequest = z.infer<
  typeof PatchedGroupOAuthSourceConnectionRequestSchema
>

export const PatchedGroupPlexSourceConnectionRequestSchema = z
  .object({ source: z.uuid().exactOptional(), identifier: z.string().min(1).exactOptional() })
  .meta({ description: 'Group Source Connection' })
  .meta({ ref: 'PatchedGroupPlexSourceConnectionRequest' })

export type PatchedGroupPlexSourceConnectionRequest = z.infer<
  typeof PatchedGroupPlexSourceConnectionRequestSchema
>

export const PatchedGroupRequestSchema = z
  .object({
    name: z.string().min(1).exactOptional(),
    is_superuser: z
      .boolean()
      .meta({ description: 'Users added to this group will be superusers.' })
      .exactOptional(),
    parents: z.array(z.uuid()).exactOptional(),
    users: z.array(z.int()).exactOptional(),
    attributes: z.record(z.string(), z.any()).exactOptional(),
    roles: z.array(z.uuid()).exactOptional(),
  })
  .meta({ description: 'Group Serializer' })
  .meta({ ref: 'PatchedGroupRequest' })

export type PatchedGroupRequest = z.infer<typeof PatchedGroupRequestSchema>

export const PatchedGroupSAMLSourceConnectionRequestSchema = z
  .object({ source: z.uuid().exactOptional(), identifier: z.string().min(1).exactOptional() })
  .meta({ description: 'Group Source Connection' })
  .meta({ ref: 'PatchedGroupSAMLSourceConnectionRequest' })

export type PatchedGroupSAMLSourceConnectionRequest = z.infer<
  typeof PatchedGroupSAMLSourceConnectionRequestSchema
>

export const PatchedGroupSourceConnectionRequestSchema = z
  .object({ source: z.uuid().exactOptional(), identifier: z.string().min(1).exactOptional() })
  .meta({ description: 'Group Source Connection' })
  .meta({ ref: 'PatchedGroupSourceConnectionRequest' })

export type PatchedGroupSourceConnectionRequest = z.infer<
  typeof PatchedGroupSourceConnectionRequestSchema
>

export const PatchedGroupTelegramSourceConnectionRequestSchema = z
  .object({ source: z.uuid().exactOptional(), identifier: z.string().min(1).exactOptional() })
  .meta({ description: 'Group Source Connection' })
  .meta({ ref: 'PatchedGroupTelegramSourceConnectionRequest' })

export type PatchedGroupTelegramSourceConnectionRequest = z.infer<
  typeof PatchedGroupTelegramSourceConnectionRequestSchema
>

export const PatchedIdentificationStageRequestSchema = z
  .object({
    name: z.string().min(1).exactOptional(),
    user_fields: z
      .array(UserFieldsEnumSchema)
      .meta({
        description:
          'Fields of the user object to match against. (Hold shift to select multiple options)',
      })
      .exactOptional(),
    password_stage: z
      .uuid()
      .nullable()
      .meta({
        description:
          'When set, shows a password field, instead of showing the password field as separate step.',
      })
      .exactOptional(),
    captcha_stage: z
      .uuid()
      .nullable()
      .meta({
        description:
          'When set, adds functionality exactly like a Captcha stage, but baked into the Identification stage.',
      })
      .exactOptional(),
    case_insensitive_matching: z
      .boolean()
      .meta({ description: 'When enabled, user fields are matched regardless of their casing.' })
      .exactOptional(),
    show_matched_user: z
      .boolean()
      .meta({
        description:
          "When a valid username/email has been entered, and this option is enabled, the user's username and avatar will be shown. Otherwise, the text that the user entered will be shown",
      })
      .exactOptional(),
    enrollment_flow: z
      .uuid()
      .nullable()
      .meta({ description: 'Optional enrollment flow, which is linked at the bottom of the page.' })
      .exactOptional(),
    recovery_flow: z
      .uuid()
      .nullable()
      .meta({ description: 'Optional recovery flow, which is linked at the bottom of the page.' })
      .exactOptional(),
    passwordless_flow: z
      .uuid()
      .nullable()
      .meta({
        description: 'Optional passwordless flow, which is linked at the bottom of the page.',
      })
      .exactOptional(),
    sources: z
      .array(z.uuid())
      .meta({ description: 'Specify which sources should be shown.' })
      .exactOptional(),
    show_source_labels: z.boolean().exactOptional(),
    pretend_user_exists: z
      .boolean()
      .meta({
        description:
          'When enabled, the stage will succeed and continue even when incorrect user info is entered.',
      })
      .exactOptional(),
    enable_remember_me: z
      .boolean()
      .meta({
        description:
          "Show the user the 'Remember me on this device' toggle, allowing repeat users to skip straight to entering their password.",
      })
      .exactOptional(),
    webauthn_stage: z
      .uuid()
      .nullable()
      .meta({
        description:
          'When set, and conditional WebAuthn is available, allow the user to use their passkey as a first factor.',
      })
      .exactOptional(),
  })
  .meta({ description: 'IdentificationStage Serializer' })
  .meta({ ref: 'PatchedIdentificationStageRequest' })

export type PatchedIdentificationStageRequest = z.infer<
  typeof PatchedIdentificationStageRequestSchema
>

export const PatchedInitialPermissionsRequestSchema = z
  .object({
    name: z.string().min(1).max(150).exactOptional(),
    role: z.uuid().exactOptional(),
    permissions: z.array(z.int()).exactOptional(),
  })
  .meta({ description: 'InitialPermissions serializer' })
  .meta({ ref: 'PatchedInitialPermissionsRequest' })

export type PatchedInitialPermissionsRequest = z.infer<
  typeof PatchedInitialPermissionsRequestSchema
>

export const PatchedInvitationRequestSchema = z
  .object({
    name: z
      .string()
      .regex(/^[-a-zA-Z0-9_]+$/)
      .min(1)
      .exactOptional(),
    expires: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    fixed_data: z.record(z.string(), z.any()).exactOptional(),
    single_use: z
      .boolean()
      .meta({ description: 'When enabled, the invitation will be deleted after usage.' })
      .exactOptional(),
    flow: z
      .uuid()
      .nullable()
      .meta({ description: 'When set, only the configured flow can use this invitation.' })
      .exactOptional(),
  })
  .meta({ description: 'Invitation Serializer' })
  .meta({ ref: 'PatchedInvitationRequest' })

export type PatchedInvitationRequest = z.infer<typeof PatchedInvitationRequestSchema>

export const PatchedInvitationStageRequestSchema = z
  .object({
    name: z.string().min(1).exactOptional(),
    continue_flow_without_invitation: z
      .boolean()
      .meta({
        description:
          'If this flag is set, this Stage will jump to the next Stage when no Invitation is given. By default this Stage will cancel the Flow when no invitation is given.',
      })
      .exactOptional(),
  })
  .meta({ description: 'InvitationStage Serializer' })
  .meta({ ref: 'PatchedInvitationStageRequest' })

export type PatchedInvitationStageRequest = z.infer<typeof PatchedInvitationStageRequestSchema>

export const PatchedKerberosSourcePropertyMappingRequestSchema = z
  .object({
    managed: z
      .string()
      .min(1)
      .nullable()
      .meta({
        description:
          'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
      })
      .exactOptional(),
    name: z.string().min(1).exactOptional(),
    expression: z.string().min(1).exactOptional(),
  })
  .meta({ description: 'Kerberos PropertyMapping Serializer' })
  .meta({ ref: 'PatchedKerberosSourcePropertyMappingRequest' })

export type PatchedKerberosSourcePropertyMappingRequest = z.infer<
  typeof PatchedKerberosSourcePropertyMappingRequestSchema
>

export const PatchedKerberosSourceRequestSchema = z
  .object({
    name: z.string().min(1).meta({ description: "Source's display Name." }).exactOptional(),
    slug: z
      .string()
      .regex(/^[-a-zA-Z0-9_]+$/)
      .min(1)
      .meta({ description: 'Internal source name, used in URLs.' })
      .exactOptional(),
    enabled: z.boolean().exactOptional(),
    promoted: z
      .boolean()
      .meta({
        description:
          'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
      })
      .exactOptional(),
    authentication_flow: z
      .uuid()
      .nullable()
      .meta({ description: 'Flow to use when authenticating existing users.' })
      .exactOptional(),
    enrollment_flow: z
      .uuid()
      .nullable()
      .meta({ description: 'Flow to use when enrolling new users.' })
      .exactOptional(),
    user_property_mappings: z.array(z.uuid()).exactOptional(),
    group_property_mappings: z.array(z.uuid()).exactOptional(),
    policy_engine_mode: PolicyEngineModeSchema.exactOptional(),
    user_matching_mode: UserMatchingModeEnumSchema.meta({
      description:
        'How the source determines if an existing user should be authenticated or a new user enrolled.',
    }).exactOptional(),
    user_path_template: z.string().min(1).exactOptional(),
    icon: z.string().exactOptional(),
    group_matching_mode: GroupMatchingModeEnumSchema.meta({
      description:
        'How the source determines if an existing group should be used or a new group created.',
    }).exactOptional(),
    realm: z.string().min(1).meta({ description: 'Kerberos realm' }).exactOptional(),
    krb5_conf: z
      .string()
      .meta({ description: 'Custom krb5.conf to use. Uses the system one by default' })
      .exactOptional(),
    kadmin_type: KadminTypeEnumSchema.meta({ description: 'KAdmin server type' }).exactOptional(),
    sync_users: z
      .boolean()
      .meta({ description: 'Sync users from Kerberos into authentik' })
      .exactOptional(),
    sync_users_password: z
      .boolean()
      .meta({ description: 'When a user changes their password, sync it back to Kerberos' })
      .exactOptional(),
    sync_principal: z
      .string()
      .meta({ description: 'Principal to authenticate to kadmin for sync.' })
      .exactOptional(),
    sync_password: z
      .string()
      .meta({ description: 'Password to authenticate to kadmin for sync', writeOnly: true })
      .exactOptional(),
    sync_keytab: z
      .string()
      .meta({
        description:
          'Keytab to authenticate to kadmin for sync. Must be base64-encoded or in the form TYPE:residual',
        writeOnly: true,
      })
      .exactOptional(),
    sync_ccache: z
      .string()
      .meta({
        description:
          'Credentials cache to authenticate to kadmin for sync. Must be in the form TYPE:residual',
        writeOnly: true,
      })
      .exactOptional(),
    spnego_server_name: z
      .string()
      .meta({
        description:
          'Force the use of a specific server name for SPNEGO. Must be in the form HTTP@hostname',
      })
      .exactOptional(),
    spnego_keytab: z
      .string()
      .meta({
        description: 'SPNEGO keytab base64-encoded or path to keytab in the form FILE:path',
        writeOnly: true,
      })
      .exactOptional(),
    spnego_ccache: z
      .string()
      .meta({
        description: 'Credential cache to use for SPNEGO in form type:residual',
        writeOnly: true,
      })
      .exactOptional(),
    password_login_update_internal_password: z
      .boolean()
      .meta({
        description:
          'If enabled, the authentik-stored password will be updated upon login with the Kerberos password backend',
      })
      .exactOptional(),
    sync_outgoing_trigger_mode: SyncOutgoingTriggerModeEnumSchema.meta({
      description: 'When to trigger sync for outgoing providers',
    }).exactOptional(),
  })
  .meta({ description: 'Kerberos Source Serializer' })
  .meta({ ref: 'PatchedKerberosSourceRequest' })

export type PatchedKerberosSourceRequest = z.infer<typeof PatchedKerberosSourceRequestSchema>

export const PatchedKubernetesServiceConnectionRequestSchema = z
  .object({
    name: z.string().min(1).exactOptional(),
    local: z
      .boolean()
      .meta({
        description:
          'If enabled, use the local connection. Required Docker socket/Kubernetes Integration',
      })
      .exactOptional(),
    kubeconfig: z
      .record(z.string(), z.any())
      .meta({
        description:
          'Paste your kubeconfig here. authentik will automatically use the currently selected context.',
      })
      .exactOptional(),
    verify_ssl: z
      .boolean()
      .meta({ description: 'Verify SSL Certificates of the Kubernetes API endpoint' })
      .exactOptional(),
  })
  .meta({ description: 'KubernetesServiceConnection Serializer' })
  .meta({ ref: 'PatchedKubernetesServiceConnectionRequest' })

export type PatchedKubernetesServiceConnectionRequest = z.infer<
  typeof PatchedKubernetesServiceConnectionRequestSchema
>

export const PatchedLDAPProviderRequestSchema = z
  .object({
    name: z.string().min(1).exactOptional(),
    authentication_flow: z
      .uuid()
      .nullable()
      .meta({
        description:
          'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
      })
      .exactOptional(),
    authorization_flow: z
      .uuid()
      .meta({ description: 'Flow used when authorizing this provider.' })
      .exactOptional(),
    invalidation_flow: z
      .uuid()
      .meta({ description: 'Flow used ending the session from a provider.' })
      .exactOptional(),
    property_mappings: z.array(z.uuid()).exactOptional(),
    base_dn: z
      .string()
      .min(1)
      .meta({ description: 'DN under which objects are accessible.' })
      .exactOptional(),
    certificate: z.uuid().nullable().exactOptional(),
    tls_server_name: z.string().exactOptional(),
    uid_start_number: z
      .int()
      .min(-2147483648)
      .max(2147483647)
      .meta({
        description:
          "The start for uidNumbers, this number is added to the user.pk to make sure that the numbers aren't too low for POSIX users. Default is 2000 to ensure that we don't collide with local users uidNumber",
      })
      .exactOptional(),
    gid_start_number: z
      .int()
      .min(-2147483648)
      .max(2147483647)
      .meta({
        description:
          "The start for gidNumbers, this number is added to a number generated from the group.pk to make sure that the numbers aren't too low for POSIX groups. Default is 4000 to ensure that we don't collide with local groups or users primary groups gidNumber",
      })
      .exactOptional(),
    search_mode: LDAPAPIAccessModeSchema.exactOptional(),
    bind_mode: LDAPAPIAccessModeSchema.exactOptional(),
    mfa_support: z
      .boolean()
      .meta({
        description:
          'When enabled, code-based multi-factor authentication can be used by appending a semicolon and the TOTP code to the password. This should only be enabled if all users that will bind to this provider have a TOTP device configured, as otherwise a password may incorrectly be rejected if it contains a semicolon.',
      })
      .exactOptional(),
  })
  .meta({ description: 'LDAPProvider Serializer' })
  .meta({ ref: 'PatchedLDAPProviderRequest' })

export type PatchedLDAPProviderRequest = z.infer<typeof PatchedLDAPProviderRequestSchema>

export const PatchedLDAPSourcePropertyMappingRequestSchema = z
  .object({
    managed: z
      .string()
      .min(1)
      .nullable()
      .meta({
        description:
          'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
      })
      .exactOptional(),
    name: z.string().min(1).exactOptional(),
    expression: z.string().min(1).exactOptional(),
  })
  .meta({ description: 'LDAP PropertyMapping Serializer' })
  .meta({ ref: 'PatchedLDAPSourcePropertyMappingRequest' })

export type PatchedLDAPSourcePropertyMappingRequest = z.infer<
  typeof PatchedLDAPSourcePropertyMappingRequestSchema
>

export const PatchedLDAPSourceRequestSchema = z
  .object({
    name: z.string().min(1).meta({ description: "Source's display Name." }).exactOptional(),
    slug: z
      .string()
      .regex(/^[-a-zA-Z0-9_]+$/)
      .min(1)
      .meta({ description: 'Internal source name, used in URLs.' })
      .exactOptional(),
    enabled: z.boolean().exactOptional(),
    promoted: z
      .boolean()
      .meta({
        description:
          'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
      })
      .exactOptional(),
    authentication_flow: z
      .uuid()
      .nullable()
      .meta({ description: 'Flow to use when authenticating existing users.' })
      .exactOptional(),
    enrollment_flow: z
      .uuid()
      .nullable()
      .meta({ description: 'Flow to use when enrolling new users.' })
      .exactOptional(),
    user_property_mappings: z.array(z.uuid()).exactOptional(),
    group_property_mappings: z.array(z.uuid()).exactOptional(),
    policy_engine_mode: PolicyEngineModeSchema.exactOptional(),
    user_matching_mode: UserMatchingModeEnumSchema.meta({
      description:
        'How the source determines if an existing user should be authenticated or a new user enrolled.',
    }).exactOptional(),
    user_path_template: z.string().min(1).exactOptional(),
    icon: z.string().exactOptional(),
    server_uri: z.url().min(1).exactOptional(),
    peer_certificate: z
      .uuid()
      .nullable()
      .meta({
        description:
          "Optionally verify the LDAP Server's Certificate against the CA Chain in this keypair.",
      })
      .exactOptional(),
    client_certificate: z
      .uuid()
      .nullable()
      .meta({
        description: "Client certificate to authenticate against the LDAP Server's Certificate.",
      })
      .exactOptional(),
    bind_cn: z.string().exactOptional(),
    bind_password: z.string().meta({ writeOnly: true }).exactOptional(),
    service_bind_method: ServiceBindMethodEnumSchema.meta({
      description: 'Authentication method used for LDAP synchronization and writeback.',
    }).exactOptional(),
    start_tls: z.boolean().exactOptional(),
    sni: z.boolean().exactOptional(),
    base_dn: z.string().min(1).exactOptional(),
    additional_user_dn: z
      .string()
      .meta({ description: 'Prepended to Base DN for User-queries.' })
      .exactOptional(),
    additional_group_dn: z
      .string()
      .meta({ description: 'Prepended to Base DN for Group-queries.' })
      .exactOptional(),
    user_object_filter: z
      .string()
      .min(1)
      .meta({ description: 'Consider Objects matching this filter to be Users.' })
      .exactOptional(),
    group_object_filter: z
      .string()
      .min(1)
      .meta({ description: 'Consider Objects matching this filter to be Groups.' })
      .exactOptional(),
    group_membership_field: z
      .string()
      .min(1)
      .meta({ description: 'Field which contains members of a group.' })
      .exactOptional(),
    user_membership_attribute: z
      .string()
      .min(1)
      .meta({ description: 'Attribute which matches the value of `group_membership_field`.' })
      .exactOptional(),
    object_uniqueness_field: z
      .string()
      .min(1)
      .meta({ description: 'Field which contains a unique Identifier.' })
      .exactOptional(),
    password_login_update_internal_password: z
      .boolean()
      .meta({ description: 'Update internal authentik password when login succeeds with LDAP' })
      .exactOptional(),
    sync_users: z.boolean().exactOptional(),
    sync_users_password: z
      .boolean()
      .meta({
        description:
          'When a user changes their password, sync it back to LDAP. This can only be enabled on a single LDAP source.',
      })
      .exactOptional(),
    sync_groups: z.boolean().exactOptional(),
    sync_parent_group: z.uuid().nullable().exactOptional(),
    lookup_groups_from_user: z
      .boolean()
      .meta({
        description:
          'Lookup group membership based on a user attribute instead of a group attribute. This allows nested group resolution on systems like FreeIPA and Active Directory',
      })
      .exactOptional(),
    delete_not_found_objects: z
      .boolean()
      .meta({
        description:
          'Delete authentik users and groups which were previously supplied by this source, but are now missing from it.',
      })
      .exactOptional(),
    sync_outgoing_trigger_mode: SyncOutgoingTriggerModeEnumSchema.meta({
      description: 'When to trigger sync for outgoing providers',
    }).exactOptional(),
    sync_group_hierarchy: z
      .boolean()
      .meta({ description: 'Sync group parentage/hierarchy from LDAP directories.' })
      .exactOptional(),
  })
  .meta({ description: 'LDAP Source Serializer' })
  .meta({ ref: 'PatchedLDAPSourceRequest' })

export type PatchedLDAPSourceRequest = z.infer<typeof PatchedLDAPSourceRequestSchema>

export const PatchedLicenseRequestSchema = z
  .object({ key: z.string().min(1).exactOptional() })
  .meta({ description: 'License Serializer' })
  .meta({ ref: 'PatchedLicenseRequest' })

export type PatchedLicenseRequest = z.infer<typeof PatchedLicenseRequestSchema>

export const PatchedLifecycleRuleRequestSchema = z
  .object({
    name: z.string().min(1).exactOptional(),
    content_type: ContentTypeEnumSchema.exactOptional(),
    object_id: z.string().min(1).nullable().exactOptional(),
    interval: z.string().min(1).exactOptional(),
    grace_period: z.string().min(1).exactOptional(),
    reviewer_groups: z.array(z.uuid()).exactOptional(),
    min_reviewers: z.int().min(0).max(32767).exactOptional(),
    min_reviewers_is_per_group: z.boolean().exactOptional(),
    reviewers: z.array(z.uuid()).exactOptional(),
    notification_transports: z
      .array(z.uuid())
      .meta({
        description:
          'Select which transports should be used to notify the reviewers. If none are selected, the notification will only be shown in the authentik UI.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Mixin to validate that a valid enterprise license\nexists before allowing to save the object',
  })
  .meta({ ref: 'PatchedLifecycleRuleRequest' })

export type PatchedLifecycleRuleRequest = z.infer<typeof PatchedLifecycleRuleRequestSchema>

export const PatchedMicrosoftEntraProviderMappingRequestSchema = z
  .object({
    managed: z
      .string()
      .min(1)
      .nullable()
      .meta({
        description:
          'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
      })
      .exactOptional(),
    name: z.string().min(1).exactOptional(),
    expression: z.string().min(1).exactOptional(),
  })
  .meta({ description: 'MicrosoftEntraProviderMapping Serializer' })
  .meta({ ref: 'PatchedMicrosoftEntraProviderMappingRequest' })

export type PatchedMicrosoftEntraProviderMappingRequest = z.infer<
  typeof PatchedMicrosoftEntraProviderMappingRequestSchema
>

export const PatchedMicrosoftEntraProviderRequestSchema = z
  .object({
    name: z.string().min(1).exactOptional(),
    property_mappings: z.array(z.uuid()).exactOptional(),
    property_mappings_group: z
      .array(z.uuid())
      .meta({ description: 'Property mappings used for group creation/updating.' })
      .exactOptional(),
    client_id: z.string().min(1).exactOptional(),
    client_secret: z.string().min(1).meta({ writeOnly: true }).exactOptional(),
    tenant_id: z.string().min(1).exactOptional(),
    exclude_users_service_account: z.boolean().exactOptional(),
    group_filters: z
      .array(z.uuid())
      .meta({ description: 'Group filters used to define sync-scope for groups.' })
      .exactOptional(),
    user_delete_action: OutgoingSyncDeleteActionSchema.exactOptional(),
    group_delete_action: OutgoingSyncDeleteActionSchema.exactOptional(),
    sync_page_size: z
      .int()
      .min(1)
      .max(2147483647)
      .meta({ description: 'Controls the number of objects synced in a single task' })
      .exactOptional(),
    discovery_enabled: z
      .boolean()
      .meta({
        description:
          'When enabled, authentik will attempt to discover existing resources in the remote system.',
      })
      .exactOptional(),
    sync_page_timeout: z
      .string()
      .min(1)
      .meta({ description: 'Timeout for synchronization of a single page' })
      .exactOptional(),
    dry_run: z
      .boolean()
      .meta({
        description:
          'When enabled, provider will not modify or create objects in the remote system.',
      })
      .exactOptional(),
  })
  .meta({ description: 'MicrosoftEntraProvider Serializer' })
  .meta({ ref: 'PatchedMicrosoftEntraProviderRequest' })

export type PatchedMicrosoftEntraProviderRequest = z.infer<
  typeof PatchedMicrosoftEntraProviderRequestSchema
>

export const PatchedMicrosoftIntuneConnectorRequestSchema = z
  .object({
    connector_uuid: z.uuid().exactOptional(),
    name: z.string().min(1).exactOptional(),
    enabled: z.boolean().exactOptional(),
    client_id: z.string().min(1).exactOptional(),
    client_secret: z.string().min(1).meta({ writeOnly: true }).exactOptional(),
    tenant_id: z.string().min(1).exactOptional(),
    certificate_authorities: z
      .array(z.uuid())
      .meta({
        description:
          'Certificate authorities which issue device certificates via Intune (Cloud PKI, SCEP or PKCS profiles), used by the endpoint stage to validate certificates. This option has a higher priority than the `client_certificate` option on `Brand`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'MicrosoftIntuneConnector Serializer' })
  .meta({ ref: 'PatchedMicrosoftIntuneConnectorRequest' })

export type PatchedMicrosoftIntuneConnectorRequest = z.infer<
  typeof PatchedMicrosoftIntuneConnectorRequestSchema
>

export const PatchedMutualTLSStageRequestSchema = z
  .object({
    name: z.string().min(1).exactOptional(),
    mode: StageModeEnumSchema.exactOptional(),
    certificate_authorities: z
      .array(z.uuid())
      .meta({
        description:
          'Configure certificate authorities to validate the certificate against. This option has a higher priority than the `client_certificate` option on `Brand`.',
      })
      .exactOptional(),
    cert_attribute: CertAttributeEnumSchema.exactOptional(),
    user_attribute: UserAttributeEnumSchema.exactOptional(),
  })
  .meta({ description: 'MutualTLSStage Serializer' })
  .meta({ ref: 'PatchedMutualTLSStageRequest' })

export type PatchedMutualTLSStageRequest = z.infer<typeof PatchedMutualTLSStageRequestSchema>

export const PatchedNotificationRequestSchema = z
  .object({
    hyperlink: z.string().max(4096).nullable().exactOptional(),
    hyperlink_label: z.string().nullable().exactOptional(),
    event: EventRequestSchema.exactOptional(),
    seen: z.boolean().exactOptional(),
  })
  .meta({ description: 'Notification Serializer' })
  .meta({ ref: 'PatchedNotificationRequest' })

export type PatchedNotificationRequest = z.infer<typeof PatchedNotificationRequestSchema>

export const PatchedNotificationRuleRequestSchema = z
  .object({
    name: z.string().min(1).exactOptional(),
    transports: z
      .array(z.uuid())
      .meta({
        description:
          'Select which transports should be used to notify the user. If none are selected, the notification will only be shown in the authentik UI.',
      })
      .exactOptional(),
    severity: SeverityEnumSchema.meta({
      description: 'Controls which severity level the created notifications will have.',
    }).exactOptional(),
    destination_group: z
      .uuid()
      .nullable()
      .meta({
        description:
          "Define which group of users this notification should be sent and shown to. If left empty, Notification won't ben sent.",
      })
      .exactOptional(),
    destination_event_user: z
      .boolean()
      .meta({
        description:
          'When enabled, notification will be sent to user the user that triggered the event.When destination_group is configured, notification is sent to both.',
      })
      .exactOptional(),
  })
  .meta({ description: 'NotificationRule Serializer' })
  .meta({ ref: 'PatchedNotificationRuleRequest' })

export type PatchedNotificationRuleRequest = z.infer<typeof PatchedNotificationRuleRequestSchema>

export const PatchedNotificationTransportRequestSchema = z
  .object({
    name: z.string().min(1).exactOptional(),
    mode: TransportModeEnumSchema.exactOptional(),
    webhook_url: z.url().exactOptional(),
    webhook_ca: z
      .uuid()
      .nullable()
      .meta({
        description:
          'When set, the selected certificate is used to validate the certificate of the webhook server.',
      })
      .exactOptional(),
    webhook_mapping_body: z
      .uuid()
      .nullable()
      .meta({
        description:
          'Customize the body of the request. Mapping should return data that is JSON-serializable.',
      })
      .exactOptional(),
    webhook_mapping_headers: z
      .uuid()
      .nullable()
      .meta({
        description:
          'Configure additional headers to be sent. Mapping should return a dictionary of key-value pairs',
      })
      .exactOptional(),
    email_subject_prefix: z.string().exactOptional(),
    email_template: z.string().min(1).exactOptional(),
    send_once: z
      .boolean()
      .meta({
        description:
          'Only send notification once, for example when sending a webhook into a chat channel.',
      })
      .exactOptional(),
  })
  .meta({ description: 'NotificationTransport Serializer' })
  .meta({ ref: 'PatchedNotificationTransportRequest' })

export type PatchedNotificationTransportRequest = z.infer<
  typeof PatchedNotificationTransportRequestSchema
>

export const PatchedNotificationWebhookMappingRequestSchema = z
  .object({
    name: z.string().min(1).exactOptional(),
    expression: z.string().min(1).exactOptional(),
  })
  .meta({ description: 'NotificationWebhookMapping Serializer' })
  .meta({ ref: 'PatchedNotificationWebhookMappingRequest' })

export type PatchedNotificationWebhookMappingRequest = z.infer<
  typeof PatchedNotificationWebhookMappingRequestSchema
>

export const PatchedOAuth2DynamicClientRegistrationRequestSchema = z
  .object({
    provider: z.int().exactOptional(),
    default_application_group: z
      .string()
      .meta({ description: 'Group to assign to automatically created applications.' })
      .exactOptional(),
    override_authorization_flow: z
      .uuid()
      .nullable()
      .meta({ description: 'Authorization flow applied to dynamically registered clients.' })
      .exactOptional(),
    override_invalidation_flow: z.uuid().nullable().exactOptional(),
    override_property_mappings: z
      .array(z.uuid())
      .meta({ description: 'Scope mappings applied to dynamically registered clients.' })
      .exactOptional(),
    access_token_validity: z
      .string()
      .min(1)
      .meta({
        description:
          'Maximum access token validity for registered clients (Format: hours=1;minutes=2;seconds=3).',
      })
      .exactOptional(),
    refresh_token_validity: z
      .string()
      .min(1)
      .meta({
        description:
          'Maximum refresh token validity for registered clients (Format: hours=1;minutes=2;seconds=3).',
      })
      .exactOptional(),
    allowed_grant_types: z
      .array(GrantTypeEnumSchema)
      .meta({ description: 'If empty, all grant types are allowed.' })
      .exactOptional(),
    policy_engine_mode: PolicyEngineModeSchema.exactOptional(),
  })
  .meta({ description: 'Serializer for OAuth2DynamicClientRegistration' })
  .meta({ ref: 'PatchedOAuth2DynamicClientRegistrationRequest' })

export type PatchedOAuth2DynamicClientRegistrationRequest = z.infer<
  typeof PatchedOAuth2DynamicClientRegistrationRequestSchema
>

export const PatchedOAuth2ProviderRequestSchema = z
  .object({
    name: z.string().min(1).exactOptional(),
    authentication_flow: z
      .uuid()
      .nullable()
      .meta({
        description:
          'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
      })
      .exactOptional(),
    authorization_flow: z
      .uuid()
      .meta({ description: 'Flow used when authorizing this provider.' })
      .exactOptional(),
    invalidation_flow: z
      .uuid()
      .meta({ description: 'Flow used ending the session from a provider.' })
      .exactOptional(),
    property_mappings: z.array(z.uuid()).exactOptional(),
    client_type: ClientTypeEnumSchema.meta({
      description:
        'Confidential clients are capable of maintaining the confidentiality of their credentials. Public clients are incapable',
    }).exactOptional(),
    grant_types: z.array(GrantTypeEnumSchema).exactOptional(),
    client_id: z.string().min(1).max(255).exactOptional(),
    client_secret: z.string().max(255).exactOptional(),
    access_code_validity: z
      .string()
      .min(1)
      .meta({
        description:
          'Access codes not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
      })
      .exactOptional(),
    access_token_validity: z
      .string()
      .min(1)
      .meta({
        description:
          'Tokens not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
      })
      .exactOptional(),
    refresh_token_validity: z
      .string()
      .min(1)
      .meta({
        description:
          'Tokens not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
      })
      .exactOptional(),
    refresh_token_threshold: z
      .string()
      .min(1)
      .meta({
        description:
          'When refreshing a token, if the refresh token is valid for less than this duration, it will be renewed. When set to seconds=0, token will always be renewed. (Format: hours=1;minutes=2;seconds=3).',
      })
      .exactOptional(),
    include_claims_in_id_token: z
      .boolean()
      .meta({
        description:
          "Include User claims from scopes in the id_token, for applications that don't access the userinfo endpoint.",
      })
      .exactOptional(),
    signing_key: z
      .uuid()
      .nullable()
      .meta({ description: 'Key used to sign the tokens.' })
      .exactOptional(),
    encryption_key: z
      .uuid()
      .nullable()
      .meta({
        description:
          'Key used to encrypt the tokens. When set, tokens will be encrypted and returned as JWEs.',
      })
      .exactOptional(),
    redirect_uris: z.array(RedirectURIRequestSchema).exactOptional(),
    logout_uri: z.url().exactOptional(),
    logout_method: OAuth2ProviderLogoutMethodEnumSchema.meta({
      description:
        'Backchannel logs out with server to server calls. Frontchannel uses iframes in your browser',
    }).exactOptional(),
    sub_mode: SubModeEnumSchema.meta({
      description:
        'Configure what data should be used as unique User Identifier. For most cases, the default should be fine.',
    }).exactOptional(),
    issuer_mode: IssuerModeEnumSchema.meta({
      description: 'Configure how the issuer field of the ID Token should be filled.',
    }).exactOptional(),
    jwt_federation_sources: z.array(z.uuid()).exactOptional(),
    jwt_federation_providers: z.array(z.int()).exactOptional(),
  })
  .meta({ description: 'OAuth2Provider Serializer' })
  .meta({ ref: 'PatchedOAuth2ProviderRequest' })

export type PatchedOAuth2ProviderRequest = z.infer<typeof PatchedOAuth2ProviderRequestSchema>

export const PatchedOAuthSourcePropertyMappingRequestSchema = z
  .object({
    managed: z
      .string()
      .min(1)
      .nullable()
      .meta({
        description:
          'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
      })
      .exactOptional(),
    name: z.string().min(1).exactOptional(),
    expression: z.string().min(1).exactOptional(),
  })
  .meta({ description: 'OAuthSourcePropertyMapping Serializer' })
  .meta({ ref: 'PatchedOAuthSourcePropertyMappingRequest' })

export type PatchedOAuthSourcePropertyMappingRequest = z.infer<
  typeof PatchedOAuthSourcePropertyMappingRequestSchema
>

export const PatchedOAuthSourceRequestSchema = z
  .object({
    name: z.string().min(1).meta({ description: "Source's display Name." }).exactOptional(),
    slug: z
      .string()
      .regex(/^[-a-zA-Z0-9_]+$/)
      .min(1)
      .meta({ description: 'Internal source name, used in URLs.' })
      .exactOptional(),
    enabled: z.boolean().exactOptional(),
    promoted: z
      .boolean()
      .meta({
        description:
          'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
      })
      .exactOptional(),
    authentication_flow: z
      .uuid()
      .nullable()
      .meta({ description: 'Flow to use when authenticating existing users.' })
      .exactOptional(),
    enrollment_flow: z
      .uuid()
      .nullable()
      .meta({ description: 'Flow to use when enrolling new users.' })
      .exactOptional(),
    user_property_mappings: z.array(z.uuid()).exactOptional(),
    group_property_mappings: z.array(z.uuid()).exactOptional(),
    policy_engine_mode: PolicyEngineModeSchema.exactOptional(),
    user_matching_mode: UserMatchingModeEnumSchema.meta({
      description:
        'How the source determines if an existing user should be authenticated or a new user enrolled.',
    }).exactOptional(),
    user_path_template: z.string().min(1).exactOptional(),
    icon: z.string().exactOptional(),
    group_matching_mode: GroupMatchingModeEnumSchema.meta({
      description:
        'How the source determines if an existing group should be used or a new group created.',
    }).exactOptional(),
    provider_type: ProviderTypeEnumSchema.exactOptional(),
    request_token_url: z
      .string()
      .nullable()
      .meta({
        description:
          'URL used to request the initial token. This URL is only required for OAuth 1.',
      })
      .exactOptional(),
    authorization_url: z
      .string()
      .nullable()
      .meta({ description: 'URL the user is redirect to to conest the flow.' })
      .exactOptional(),
    access_token_url: z
      .string()
      .nullable()
      .meta({ description: 'URL used by authentik to retrieve tokens.' })
      .exactOptional(),
    profile_url: z
      .string()
      .nullable()
      .meta({ description: 'URL used by authentik to get user information.' })
      .exactOptional(),
    pkce: PKCEMethodEnumSchema.exactOptional(),
    consumer_key: z.string().min(1).exactOptional(),
    consumer_secret: z.string().meta({ writeOnly: true }).exactOptional(),
    additional_scopes: z.string().exactOptional(),
    oidc_well_known_url: z.string().exactOptional(),
    oidc_jwks_url: z.string().exactOptional(),
    oidc_jwks: z.record(z.string(), z.any()).exactOptional(),
    authorization_code_auth_method: AuthorizationCodeAuthMethodEnumSchema.meta({
      description: 'How to perform authentication during an authorization_code token request flow',
    }).exactOptional(),
  })
  .meta({ description: 'OAuth Source Serializer' })
  .meta({ ref: 'PatchedOAuthSourceRequest' })

export type PatchedOAuthSourceRequest = z.infer<typeof PatchedOAuthSourceRequestSchema>

export const PatchedObjectAttributeRequestSchema = z
  .object({
    object_type: z.string().min(1).exactOptional(),
    enabled: z.boolean().default(true).exactOptional(),
    key: z.string().min(1).exactOptional(),
    label: z.string().min(1).exactOptional(),
    regex: z.string().exactOptional(),
    type: ObjectAttributeTypeEnumSchema.exactOptional(),
    group: z.string().exactOptional(),
    managed: z
      .string()
      .min(1)
      .nullable()
      .meta({
        description:
          'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
      })
      .exactOptional(),
    is_unique: z.boolean().exactOptional(),
    is_required: z.boolean().exactOptional(),
  })
  .meta({ ref: 'PatchedObjectAttributeRequest' })

export type PatchedObjectAttributeRequest = z.infer<typeof PatchedObjectAttributeRequestSchema>

export const PatchedOutpostRequestSchema = z
  .object({
    name: z.string().min(1).exactOptional(),
    type: OutpostTypeEnumSchema.exactOptional(),
    providers: z.array(z.int()).exactOptional(),
    service_connection: z
      .uuid()
      .nullable()
      .meta({
        description:
          'Select Service-Connection authentik should use to manage this outpost. Leave empty if authentik should not handle the deployment.',
      })
      .exactOptional(),
    config: z.record(z.string(), z.any()).exactOptional(),
    managed: z
      .string()
      .min(1)
      .nullable()
      .meta({
        description:
          'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Outpost Serializer' })
  .meta({ ref: 'PatchedOutpostRequest' })

export type PatchedOutpostRequest = z.infer<typeof PatchedOutpostRequestSchema>

export const PatchedPasswordExpiryPolicyRequestSchema = z
  .object({
    name: z.string().min(1).exactOptional(),
    execution_logging: z
      .boolean()
      .meta({
        description:
          'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
      })
      .exactOptional(),
    days: z.int().min(-2147483648).max(2147483647).exactOptional(),
    deny_only: z.boolean().exactOptional(),
  })
  .meta({ description: 'Password Expiry Policy Serializer' })
  .meta({ ref: 'PatchedPasswordExpiryPolicyRequest' })

export type PatchedPasswordExpiryPolicyRequest = z.infer<
  typeof PatchedPasswordExpiryPolicyRequestSchema
>

export const PatchedPasswordPolicyRequestSchema = z
  .object({
    name: z.string().min(1).exactOptional(),
    execution_logging: z
      .boolean()
      .meta({
        description:
          'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
      })
      .exactOptional(),
    password_field: z
      .string()
      .min(1)
      .meta({
        description: 'Field key to check, field keys defined in Prompt stages are available.',
      })
      .exactOptional(),
    amount_digits: z.int().min(0).max(2147483647).exactOptional(),
    amount_uppercase: z.int().min(0).max(2147483647).exactOptional(),
    amount_lowercase: z.int().min(0).max(2147483647).exactOptional(),
    amount_symbols: z.int().min(0).max(2147483647).exactOptional(),
    length_min: z.int().min(0).max(2147483647).exactOptional(),
    symbol_charset: z.string().min(1).exactOptional(),
    error_message: z.string().exactOptional(),
    check_static_rules: z.boolean().exactOptional(),
    check_have_i_been_pwned: z.boolean().exactOptional(),
    check_zxcvbn: z.boolean().exactOptional(),
    hibp_allowed_count: z
      .int()
      .min(0)
      .max(2147483647)
      .meta({ description: 'How many times the password hash is allowed to be on haveibeenpwned' })
      .exactOptional(),
    zxcvbn_score_threshold: z
      .int()
      .min(0)
      .max(2147483647)
      .meta({
        description: 'If the zxcvbn score is equal or less than this value, the policy will fail.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Password Policy Serializer' })
  .meta({ ref: 'PatchedPasswordPolicyRequest' })

export type PatchedPasswordPolicyRequest = z.infer<typeof PatchedPasswordPolicyRequestSchema>

export const PatchedPasswordStageRequestSchema = z
  .object({
    name: z.string().min(1).exactOptional(),
    backends: z
      .array(BackendsEnumSchema)
      .meta({ description: 'Selection of backends to test the password against.' })
      .exactOptional(),
    configure_flow: z
      .uuid()
      .nullable()
      .meta({
        description:
          'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
      })
      .exactOptional(),
    failed_attempts_before_cancel: z
      .int()
      .min(-2147483648)
      .max(2147483647)
      .meta({
        description:
          "How many attempts a user has before the flow is canceled. This only cancels the flow, it does not lock the user's password.",
      })
      .exactOptional(),
    failed_attempts_before_lockout: z
      .int()
      .min(0)
      .max(2147483647)
      .meta({
        description:
          "How many consecutive failed attempts lock the user's password until an administrator unlocks it. Set to 0 to never lock.",
      })
      .exactOptional(),
    last_attempt_warning_message: z
      .string()
      .meta({
        description:
          'Warning shown when the user has one password attempt remaining. Leave blank to show no warning.',
      })
      .exactOptional(),
    lockout_message: z
      .string()
      .meta({
        description:
          "Message shown when the user's password has been locked. Leave blank to show a generic authentication error.",
      })
      .exactOptional(),
    allow_show_password: z
      .boolean()
      .meta({
        description:
          "When enabled, provides a 'show password' button with the password input field.",
      })
      .exactOptional(),
  })
  .meta({ description: 'PasswordStage Serializer' })
  .meta({ ref: 'PatchedPasswordStageRequest' })

export type PatchedPasswordStageRequest = z.infer<typeof PatchedPasswordStageRequestSchema>

export const PatchedPermissionAssignRequestSchema = z
  .object({
    permissions: z.array(z.string().min(1)).exactOptional(),
    model: ModelEnumSchema.exactOptional(),
    object_pk: z.string().min(1).exactOptional(),
  })
  .meta({ description: 'Request to assign a new permission' })
  .meta({ ref: 'PatchedPermissionAssignRequest' })

export type PatchedPermissionAssignRequest = z.infer<typeof PatchedPermissionAssignRequestSchema>

export const PatchedPermissionCheckRequestSchema = z
  .object({
    name: z.string().min(1).exactOptional(),
    expression: z.string().min(1).exactOptional(),
    endpoints: z.array(z.string().min(1)).exactOptional(),
  })
  .meta({ ref: 'PatchedPermissionCheckRequest' })

export type PatchedPermissionCheckRequest = z.infer<typeof PatchedPermissionCheckRequestSchema>

export const PatchedPlexSourcePropertyMappingRequestSchema = z
  .object({
    managed: z
      .string()
      .min(1)
      .nullable()
      .meta({
        description:
          'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
      })
      .exactOptional(),
    name: z.string().min(1).exactOptional(),
    expression: z.string().min(1).exactOptional(),
  })
  .meta({ description: 'PlexSourcePropertyMapping Serializer' })
  .meta({ ref: 'PatchedPlexSourcePropertyMappingRequest' })

export type PatchedPlexSourcePropertyMappingRequest = z.infer<
  typeof PatchedPlexSourcePropertyMappingRequestSchema
>

export const PatchedPlexSourceRequestSchema = z
  .object({
    name: z.string().min(1).meta({ description: "Source's display Name." }).exactOptional(),
    slug: z
      .string()
      .regex(/^[-a-zA-Z0-9_]+$/)
      .min(1)
      .meta({ description: 'Internal source name, used in URLs.' })
      .exactOptional(),
    enabled: z.boolean().exactOptional(),
    promoted: z
      .boolean()
      .meta({
        description:
          'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
      })
      .exactOptional(),
    authentication_flow: z
      .uuid()
      .nullable()
      .meta({ description: 'Flow to use when authenticating existing users.' })
      .exactOptional(),
    enrollment_flow: z
      .uuid()
      .nullable()
      .meta({ description: 'Flow to use when enrolling new users.' })
      .exactOptional(),
    user_property_mappings: z.array(z.uuid()).exactOptional(),
    group_property_mappings: z.array(z.uuid()).exactOptional(),
    policy_engine_mode: PolicyEngineModeSchema.exactOptional(),
    user_matching_mode: UserMatchingModeEnumSchema.meta({
      description:
        'How the source determines if an existing user should be authenticated or a new user enrolled.',
    }).exactOptional(),
    user_path_template: z.string().min(1).exactOptional(),
    icon: z.string().exactOptional(),
    group_matching_mode: GroupMatchingModeEnumSchema.meta({
      description:
        'How the source determines if an existing group should be used or a new group created.',
    }).exactOptional(),
    client_id: z
      .string()
      .min(1)
      .meta({ description: 'Client identifier used to talk to Plex.' })
      .exactOptional(),
    allowed_servers: z
      .array(z.string().min(1))
      .meta({
        description:
          'Which servers a user has to be a member of to be granted access. Empty list allows every server.',
      })
      .exactOptional(),
    allow_friends: z
      .boolean()
      .meta({ description: "Allow friends to authenticate, even if you don't share a server." })
      .exactOptional(),
    plex_token: z
      .string()
      .min(1)
      .meta({ description: 'Plex token used to check friends' })
      .exactOptional(),
  })
  .meta({ description: 'Plex Source Serializer' })
  .meta({ ref: 'PatchedPlexSourceRequest' })

export type PatchedPlexSourceRequest = z.infer<typeof PatchedPlexSourceRequestSchema>

export const PatchedPolicyBindingRequestSchema = z
  .object({
    policy: z.uuid().nullable().exactOptional(),
    group: z.uuid().nullable().exactOptional(),
    user: z.int().nullable().exactOptional(),
    target: z.uuid().exactOptional(),
    negate: z
      .boolean()
      .meta({ description: 'Negates the outcome of the policy. Messages are unaffected.' })
      .exactOptional(),
    enabled: z.boolean().exactOptional(),
    dry_run: z
      .boolean()
      .meta({ description: 'Execute the policy but ignore its result.' })
      .exactOptional(),
    order: z.int().min(-2147483648).max(2147483647).exactOptional(),
    timeout: z
      .int()
      .min(0)
      .max(2147483647)
      .meta({ description: 'Timeout after which Policy execution is terminated.' })
      .exactOptional(),
    failure_result: z
      .boolean()
      .meta({ description: 'Result if the Policy execution fails.' })
      .exactOptional(),
  })
  .meta({ description: 'PolicyBinding Serializer' })
  .meta({ ref: 'PatchedPolicyBindingRequest' })

export type PatchedPolicyBindingRequest = z.infer<typeof PatchedPolicyBindingRequestSchema>

export const PatchedPromptRequestSchema = z
  .object({
    name: z.string().min(1).exactOptional(),
    field_key: z
      .string()
      .min(1)
      .meta({ description: 'Name of the form field, also used to store the value' })
      .exactOptional(),
    label: z.string().min(1).exactOptional(),
    type: PromptTypeEnumSchema.exactOptional(),
    required: z.boolean().exactOptional(),
    placeholder: z
      .string()
      .meta({
        description:
          'Optionally provide a short hint that describes the expected input value. When creating a fixed choice field, enable interpreting as expression and return a list to return multiple choices.',
      })
      .exactOptional(),
    initial_value: z
      .string()
      .meta({
        description:
          'Optionally pre-fill the input with an initial value. When creating a fixed choice field, enable interpreting as expression and return a list to return multiple default choices.',
      })
      .exactOptional(),
    order: z.int().min(-2147483648).max(2147483647).exactOptional(),
    sub_text: z.string().exactOptional(),
    placeholder_expression: z.boolean().exactOptional(),
    initial_value_expression: z.boolean().exactOptional(),
  })
  .meta({ description: 'Prompt Serializer' })
  .meta({ ref: 'PatchedPromptRequest' })

export type PatchedPromptRequest = z.infer<typeof PatchedPromptRequestSchema>

export const PatchedPromptStageRequestSchema = z
  .object({
    name: z.string().min(1).exactOptional(),
    fields: z.array(z.uuid()).exactOptional(),
    validation_policies: z.array(z.uuid()).exactOptional(),
  })
  .meta({ description: 'PromptStage Serializer' })
  .meta({ ref: 'PatchedPromptStageRequest' })

export type PatchedPromptStageRequest = z.infer<typeof PatchedPromptStageRequestSchema>

export const PatchedProxyProviderRequestSchema = z
  .object({
    name: z.string().min(1).exactOptional(),
    authentication_flow: z
      .uuid()
      .nullable()
      .meta({
        description:
          'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
      })
      .exactOptional(),
    authorization_flow: z
      .uuid()
      .meta({ description: 'Flow used when authorizing this provider.' })
      .exactOptional(),
    invalidation_flow: z
      .uuid()
      .meta({ description: 'Flow used ending the session from a provider.' })
      .exactOptional(),
    property_mappings: z.array(z.uuid()).exactOptional(),
    internal_host: z.url().exactOptional(),
    external_host: z.url().min(1).exactOptional(),
    internal_host_ssl_validation: z
      .boolean()
      .meta({ description: 'Validate SSL Certificates of upstream servers' })
      .exactOptional(),
    certificate: z.uuid().nullable().exactOptional(),
    skip_path_regex: z
      .string()
      .meta({
        description:
          'Regular expressions for which authentication is not required. Each new line is interpreted as a new Regular Expression.',
      })
      .exactOptional(),
    basic_auth_enabled: z
      .boolean()
      .meta({
        description:
          'Set a custom HTTP-Basic Authentication header based on values from authentik.',
      })
      .exactOptional(),
    basic_auth_password_attribute: z
      .string()
      .meta({
        description: 'User/Group Attribute used for the password part of the HTTP-Basic Header.',
      })
      .exactOptional(),
    basic_auth_user_attribute: z
      .string()
      .meta({
        description:
          "User/Group Attribute used for the user part of the HTTP-Basic Header. If not set, the user's Email address is used.",
      })
      .exactOptional(),
    mode: ProxyModeSchema.meta({
      description:
        'Enable support for forwardAuth in traefik and nginx auth_request. Exclusive with internal_host.',
    }).exactOptional(),
    intercept_header_auth: z
      .boolean()
      .meta({
        description:
          'When enabled, this provider will intercept the authorization header and authenticate requests based on its value.',
      })
      .exactOptional(),
    cookie_domain: z.string().exactOptional(),
    jwt_federation_sources: z.array(z.uuid()).exactOptional(),
    jwt_federation_providers: z.array(z.int()).exactOptional(),
    access_token_validity: z
      .string()
      .min(1)
      .meta({
        description:
          'Tokens not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
      })
      .exactOptional(),
    refresh_token_validity: z
      .string()
      .min(1)
      .meta({
        description:
          'Tokens not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
      })
      .exactOptional(),
  })
  .meta({ description: 'ProxyProvider Serializer' })
  .meta({ ref: 'PatchedProxyProviderRequest' })

export type PatchedProxyProviderRequest = z.infer<typeof PatchedProxyProviderRequestSchema>

export const PatchedRACPropertyMappingRequestSchema = z
  .object({
    managed: z
      .string()
      .min(1)
      .nullable()
      .meta({
        description:
          'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
      })
      .exactOptional(),
    name: z.string().min(1).exactOptional(),
    expression: z.string().exactOptional(),
    static_settings: z.record(z.string(), z.any()).exactOptional(),
  })
  .meta({ description: 'RACPropertyMapping Serializer' })
  .meta({ ref: 'PatchedRACPropertyMappingRequest' })

export type PatchedRACPropertyMappingRequest = z.infer<
  typeof PatchedRACPropertyMappingRequestSchema
>

export const PatchedRACProviderRequestSchema = z
  .object({
    name: z.string().min(1).exactOptional(),
    authentication_flow: z
      .uuid()
      .nullable()
      .meta({
        description:
          'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
      })
      .exactOptional(),
    authorization_flow: z
      .uuid()
      .meta({ description: 'Flow used when authorizing this provider.' })
      .exactOptional(),
    property_mappings: z.array(z.uuid()).exactOptional(),
    settings: z.record(z.string(), z.any()).exactOptional(),
    access_group: z
      .uuid()
      .nullable()
      .meta({
        description:
          'Only devices in this access group can be accessed through this provider. When left empty, every device the user has access to can be accessed.',
      })
      .exactOptional(),
    maximum_connections: z
      .int()
      .min(-2147483648)
      .max(2147483647)
      .meta({
        description:
          'Maximum concurrent connections to a single device. Can be set to -1 to disable the limit.',
      })
      .exactOptional(),
    auth_mode: RACProviderAuthModeEnumSchema.exactOptional(),
    connection_expiry: z
      .string()
      .min(1)
      .meta({
        description:
          'Determines how long a session lasts. Default of 0 means that the sessions lasts until the browser is closed. (Format: hours=-1;minutes=-2;seconds=-3)',
      })
      .exactOptional(),
    delete_token_on_disconnect: z
      .boolean()
      .meta({ description: 'When set to true, connection tokens will be deleted upon disconnect.' })
      .exactOptional(),
  })
  .meta({ description: 'RACProvider Serializer' })
  .meta({ ref: 'PatchedRACProviderRequest' })

export type PatchedRACProviderRequest = z.infer<typeof PatchedRACProviderRequestSchema>

export const PatchedRadiusProviderPropertyMappingRequestSchema = z
  .object({
    managed: z
      .string()
      .min(1)
      .nullable()
      .meta({
        description:
          'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
      })
      .exactOptional(),
    name: z.string().min(1).exactOptional(),
    expression: z.string().min(1).exactOptional(),
  })
  .meta({ description: 'RadiusProviderPropertyMapping Serializer' })
  .meta({ ref: 'PatchedRadiusProviderPropertyMappingRequest' })

export type PatchedRadiusProviderPropertyMappingRequest = z.infer<
  typeof PatchedRadiusProviderPropertyMappingRequestSchema
>

export const PatchedRadiusProviderRequestSchema = z
  .object({
    name: z.string().min(1).exactOptional(),
    authentication_flow: z
      .uuid()
      .nullable()
      .meta({
        description:
          'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
      })
      .exactOptional(),
    authorization_flow: z
      .uuid()
      .meta({ description: 'Flow used when authorizing this provider.' })
      .exactOptional(),
    invalidation_flow: z
      .uuid()
      .meta({ description: 'Flow used ending the session from a provider.' })
      .exactOptional(),
    property_mappings: z.array(z.uuid()).exactOptional(),
    client_networks: z
      .string()
      .min(1)
      .meta({
        description:
          'List of CIDRs (comma-separated) that clients can connect from. A more specific CIDR will match before a looser one. Clients connecting from a non-specified CIDR will be dropped.',
      })
      .exactOptional(),
    shared_secret: z
      .string()
      .min(1)
      .meta({ description: 'Shared secret between clients and server to hash packets.' })
      .exactOptional(),
    mfa_support: z
      .boolean()
      .meta({
        description:
          'When enabled, code-based multi-factor authentication can be used by appending a semicolon and the TOTP code to the password. This should only be enabled if all users that will bind to this provider have a TOTP device configured, as otherwise a password may incorrectly be rejected if it contains a semicolon.',
      })
      .exactOptional(),
    certificate: z.uuid().nullable().exactOptional(),
  })
  .meta({ description: 'RadiusProvider Serializer' })
  .meta({ ref: 'PatchedRadiusProviderRequest' })

export type PatchedRadiusProviderRequest = z.infer<typeof PatchedRadiusProviderRequestSchema>

export const PatchedRedirectStageRequestSchema = z
  .object({
    name: z.string().min(1).exactOptional(),
    keep_context: z.boolean().exactOptional(),
    mode: RedirectStageModeEnumSchema.exactOptional(),
    target_static: z.string().exactOptional(),
    target_flow: z.uuid().nullable().exactOptional(),
  })
  .meta({ description: 'RedirectStage Serializer' })
  .meta({ ref: 'PatchedRedirectStageRequest' })

export type PatchedRedirectStageRequest = z.infer<typeof PatchedRedirectStageRequestSchema>

export const PatchedReputationPolicyRequestSchema = z
  .object({
    name: z.string().min(1).exactOptional(),
    execution_logging: z
      .boolean()
      .meta({
        description:
          'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
      })
      .exactOptional(),
    check_ip: z.boolean().exactOptional(),
    check_username: z.boolean().exactOptional(),
    threshold: z.int().min(-2147483648).max(2147483647).exactOptional(),
  })
  .meta({ description: 'Reputation Policy Serializer' })
  .meta({ ref: 'PatchedReputationPolicyRequest' })

export type PatchedReputationPolicyRequest = z.infer<typeof PatchedReputationPolicyRequestSchema>

export const PatchedRequestRuleBindingRequestSchema = z
  .object({
    uuid: z.uuid().exactOptional(),
    policy_engine_mode: PolicyEngineModeSchema.exactOptional(),
    rule: z.uuid().exactOptional(),
    target: z.uuid().exactOptional(),
    expiry_pending: z
      .string()
      .min(1)
      .meta({
        description:
          'How long a request against this binding stays pending before it automatically lapses if not approved or denied.',
      })
      .exactOptional(),
    expiry_granted_max: z
      .string()
      .min(1)
      .meta({ description: 'The maximum duration a grant approved against this binding can last.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Mixin to validate that a valid enterprise license\nexists before allowing to save the object',
  })
  .meta({ ref: 'PatchedRequestRuleBindingRequest' })

export type PatchedRequestRuleBindingRequest = z.infer<
  typeof PatchedRequestRuleBindingRequestSchema
>

export const PatchedRequestRuleChildBindingRequestSchema = z
  .object({
    uuid: z.uuid().exactOptional(),
    binding: z.uuid().exactOptional(),
    target: z.uuid().exactOptional(),
  })
  .meta({ ref: 'PatchedRequestRuleChildBindingRequest' })

export type PatchedRequestRuleChildBindingRequest = z.infer<
  typeof PatchedRequestRuleChildBindingRequestSchema
>

export const PatchedRequestRuleRequestSchema = z
  .object({
    uuid: z.uuid().exactOptional(),
    policy_engine_mode: PolicyEngineModeSchema.exactOptional(),
    name: z.string().min(1).exactOptional(),
    notification_transports: z.array(z.uuid()).exactOptional(),
    notification_mode: NotificationModeEnumSchema.exactOptional(),
    min_reviewers: z.int().min(0).max(32767).exactOptional(),
    min_reviewers_is_per_group: z.boolean().exactOptional(),
    request_flow: z.uuid().nullable().exactOptional(),
  })
  .meta({
    description:
      'Mixin to validate that a valid enterprise license\nexists before allowing to save the object',
  })
  .meta({ ref: 'PatchedRequestRuleRequest' })

export type PatchedRequestRuleRequest = z.infer<typeof PatchedRequestRuleRequestSchema>

export const PatchedRoleRequestSchema = z
  .object({ name: z.string().min(1).exactOptional() })
  .meta({ description: 'Role serializer' })
  .meta({ ref: 'PatchedRoleRequest' })

export type PatchedRoleRequest = z.infer<typeof PatchedRoleRequestSchema>

export const PatchedSAMLPropertyMappingRequestSchema = z
  .object({
    managed: z
      .string()
      .min(1)
      .nullable()
      .meta({
        description:
          'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
      })
      .exactOptional(),
    name: z.string().min(1).exactOptional(),
    expression: z.string().min(1).exactOptional(),
    saml_name: z.string().min(1).exactOptional(),
    friendly_name: z.string().nullable().exactOptional(),
  })
  .meta({ description: 'SAMLPropertyMapping Serializer' })
  .meta({ ref: 'PatchedSAMLPropertyMappingRequest' })

export type PatchedSAMLPropertyMappingRequest = z.infer<
  typeof PatchedSAMLPropertyMappingRequestSchema
>

export const PatchedSAMLProviderRequestSchema = z
  .object({
    name: z.string().min(1).exactOptional(),
    authentication_flow: z
      .uuid()
      .nullable()
      .meta({
        description:
          'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
      })
      .exactOptional(),
    authorization_flow: z
      .uuid()
      .meta({ description: 'Flow used when authorizing this provider.' })
      .exactOptional(),
    invalidation_flow: z
      .uuid()
      .meta({ description: 'Flow used ending the session from a provider.' })
      .exactOptional(),
    property_mappings: z.array(z.uuid()).exactOptional(),
    acs_url: z.url().min(1).exactOptional(),
    sls_url: z
      .url()
      .meta({ description: 'Single Logout Service URL where the logout response should be sent.' })
      .exactOptional(),
    audience: z
      .string()
      .meta({
        description:
          'Value of the audience restriction field of the assertion. When left empty, no audience restriction will be added.',
      })
      .exactOptional(),
    issuer_override: z
      .string()
      .meta({
        description:
          'Also known as EntityID. Providing a value overrides the default issuer generated by authentik.',
      })
      .exactOptional(),
    assertion_valid_not_before: z
      .string()
      .min(1)
      .meta({
        description:
          'Assertion valid not before current time + this value (Format: hours=-1;minutes=-2;seconds=-3).',
      })
      .exactOptional(),
    assertion_valid_not_on_or_after: z
      .string()
      .min(1)
      .meta({
        description:
          'Assertion not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
      })
      .exactOptional(),
    session_valid_not_on_or_after: z
      .string()
      .min(1)
      .meta({
        description:
          'Session not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
      })
      .exactOptional(),
    name_id_mapping: z
      .uuid()
      .nullable()
      .meta({
        description:
          'Configure how the NameID value will be created. When left empty, the NameIDPolicy of the incoming request will be considered',
      })
      .exactOptional(),
    authn_context_class_ref_mapping: z
      .uuid()
      .nullable()
      .meta({
        description:
          'Configure how the AuthnContextClassRef value will be created. When left empty, the AuthnContextClassRef will be set based on which authentication methods the user used to authenticate.',
      })
      .exactOptional(),
    digest_algorithm: DigestAlgorithmEnumSchema.exactOptional(),
    signature_algorithm: SignatureAlgorithmEnumSchema.exactOptional(),
    signing_kp: z
      .uuid()
      .nullable()
      .meta({
        description: 'Keypair used to sign outgoing Responses going to the Service Provider.',
      })
      .exactOptional(),
    verification_kp: z
      .uuid()
      .nullable()
      .meta({
        description:
          "When selected, incoming assertion's Signatures will be validated against this certificate. To allow unsigned Requests, leave on default.",
      })
      .exactOptional(),
    encryption_kp: z
      .uuid()
      .nullable()
      .meta({
        description:
          'When selected, incoming assertions are encrypted by the IdP using the public key of the encryption keypair. The assertion is decrypted by the SP using the the private key.',
      })
      .exactOptional(),
    encryption_algorithm: EncryptionAlgorithmEnumSchema.meta({
      description: 'Block cipher used to encrypt the assertion.',
    }).exactOptional(),
    sign_assertion: z.boolean().exactOptional(),
    sign_response: z.boolean().exactOptional(),
    sign_logout_request: z.boolean().exactOptional(),
    sign_logout_response: z.boolean().exactOptional(),
    ignore_force_authn: z
      .boolean()
      .meta({
        description:
          'When enabled, the ForceAuthn attribute set by the Service Provider on an AuthnRequest is ignored and an existing session is used. When disabled, ForceAuthn requires the user to re-authenticate.',
      })
      .exactOptional(),
    sp_binding: SAMLBindingsEnumSchema.meta({
      description: 'This determines how authentik sends the response back to the Service Provider.',
    }).exactOptional(),
    sls_binding: SAMLBindingsEnumSchema.meta({
      description:
        'This determines how authentik sends the logout response back to the Service Provider.',
    }).exactOptional(),
    logout_method: SAMLLogoutMethodsSchema.meta({
      description:
        'Method to use for logout. Front-channel iframe loads all logout URLs simultaneously in hidden iframes. Front-channel native uses your active browser tab to send post requests and redirect to providers. Back-channel sends logout requests directly from the server without user interaction (requires POST SLS binding).',
    }).exactOptional(),
    default_relay_state: z
      .string()
      .meta({ description: 'Default relay_state value for IDP-initiated logins' })
      .exactOptional(),
    default_name_id_policy: SAMLNameIDPolicyEnumSchema.exactOptional(),
    jwt_federation_providers: z
      .array(z.int())
      .meta({
        description:
          'OAuth2 providers which can exchange their JWTs for a SAML Response of this provider via token exchange.',
      })
      .exactOptional(),
  })
  .meta({ description: 'SAMLProvider Serializer' })
  .meta({ ref: 'PatchedSAMLProviderRequest' })

export type PatchedSAMLProviderRequest = z.infer<typeof PatchedSAMLProviderRequestSchema>

export const PatchedSAMLSourcePropertyMappingRequestSchema = z
  .object({
    managed: z
      .string()
      .min(1)
      .nullable()
      .meta({
        description:
          'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
      })
      .exactOptional(),
    name: z.string().min(1).exactOptional(),
    expression: z.string().min(1).exactOptional(),
  })
  .meta({ description: 'SAMLSourcePropertyMapping Serializer' })
  .meta({ ref: 'PatchedSAMLSourcePropertyMappingRequest' })

export type PatchedSAMLSourcePropertyMappingRequest = z.infer<
  typeof PatchedSAMLSourcePropertyMappingRequestSchema
>

export const PatchedSAMLSourceRequestSchema = z
  .object({
    name: z.string().min(1).meta({ description: "Source's display Name." }).exactOptional(),
    slug: z
      .string()
      .regex(/^[-a-zA-Z0-9_]+$/)
      .min(1)
      .meta({ description: 'Internal source name, used in URLs.' })
      .exactOptional(),
    enabled: z.boolean().exactOptional(),
    promoted: z
      .boolean()
      .meta({
        description:
          'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
      })
      .exactOptional(),
    authentication_flow: z
      .uuid()
      .nullable()
      .meta({ description: 'Flow to use when authenticating existing users.' })
      .exactOptional(),
    enrollment_flow: z
      .uuid()
      .nullable()
      .meta({ description: 'Flow to use when enrolling new users.' })
      .exactOptional(),
    user_property_mappings: z.array(z.uuid()).exactOptional(),
    group_property_mappings: z.array(z.uuid()).exactOptional(),
    policy_engine_mode: PolicyEngineModeSchema.exactOptional(),
    user_matching_mode: UserMatchingModeEnumSchema.meta({
      description:
        'How the source determines if an existing user should be authenticated or a new user enrolled.',
    }).exactOptional(),
    user_path_template: z.string().min(1).exactOptional(),
    icon: z.string().exactOptional(),
    group_matching_mode: GroupMatchingModeEnumSchema.meta({
      description:
        'How the source determines if an existing group should be used or a new group created.',
    }).exactOptional(),
    pre_authentication_flow: z
      .uuid()
      .meta({ description: 'Flow used before authentication.' })
      .exactOptional(),
    issuer_override: z
      .string()
      .meta({ description: 'Also known as Entity ID. Defaults to the Metadata URL.' })
      .exactOptional(),
    sso_url: z
      .url()
      .min(1)
      .meta({ description: 'URL that the initial Login request is sent to.' })
      .exactOptional(),
    slo_url: z
      .url()
      .nullable()
      .meta({ description: 'Optional URL if your IDP supports Single-Logout.' })
      .exactOptional(),
    allow_idp_initiated: z
      .boolean()
      .meta({
        description:
          'Allows authentication flows initiated by the IdP. This can be a security risk, as no validation of the request ID is done.',
      })
      .exactOptional(),
    force_authn: z
      .boolean()
      .meta({
        description:
          'When enabled, the IdP will re-authenticate the user even if a session exists.',
      })
      .exactOptional(),
    name_id_policy: SAMLNameIDPolicyEnumSchema.meta({
      description:
        'Format of the NameID Policy sent to the IdP. Select Unspecified to let the IdP choose the format of the NameID it returns.',
    }).exactOptional(),
    binding_type: BindingTypeEnumSchema.exactOptional(),
    verification_kp: z
      .uuid()
      .nullable()
      .meta({
        description:
          "When selected, incoming assertion's Signatures will be validated against this certificate. To allow unsigned Requests, leave on default.",
      })
      .exactOptional(),
    signing_kp: z
      .uuid()
      .nullable()
      .meta({
        description: 'Keypair used to sign outgoing Responses going to the Identity Provider.',
      })
      .exactOptional(),
    digest_algorithm: DigestAlgorithmEnumSchema.exactOptional(),
    signature_algorithm: SignatureAlgorithmEnumSchema.exactOptional(),
    temporary_user_delete_after: z
      .string()
      .min(1)
      .meta({
        description:
          "Time offset when temporary users should be deleted. This only applies if your IDP uses the NameID Format 'transient', and the user doesn't log out manually. (Format: hours=1;minutes=2;seconds=3).",
      })
      .exactOptional(),
    encryption_kp: z
      .uuid()
      .nullable()
      .meta({
        description:
          'When selected, incoming assertions are encrypted by the IdP using the public key of the encryption keypair. The assertion is decrypted by the SP using the the private key.',
      })
      .exactOptional(),
    signed_assertion: z.boolean().exactOptional(),
    signed_response: z.boolean().exactOptional(),
  })
  .meta({ description: 'SAMLSource Serializer' })
  .meta({ ref: 'PatchedSAMLSourceRequest' })

export type PatchedSAMLSourceRequest = z.infer<typeof PatchedSAMLSourceRequestSchema>

export const PatchedSCIMMappingRequestSchema = z
  .object({
    managed: z
      .string()
      .min(1)
      .nullable()
      .meta({
        description:
          'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
      })
      .exactOptional(),
    name: z.string().min(1).exactOptional(),
    expression: z.string().min(1).exactOptional(),
  })
  .meta({ description: 'SCIMMapping Serializer' })
  .meta({ ref: 'PatchedSCIMMappingRequest' })

export type PatchedSCIMMappingRequest = z.infer<typeof PatchedSCIMMappingRequestSchema>

export const PatchedSCIMProviderRequestSchema = z
  .object({
    name: z.string().min(1).exactOptional(),
    property_mappings: z.array(z.uuid()).exactOptional(),
    property_mappings_group: z
      .array(z.uuid())
      .meta({ description: 'Property mappings used for group creation/updating.' })
      .exactOptional(),
    url: z
      .string()
      .min(1)
      .meta({ description: 'Base URL to SCIM requests, usually ends in /v2' })
      .exactOptional(),
    verify_certificates: z.boolean().exactOptional(),
    token: z
      .string()
      .meta({ description: 'Authentication token', writeOnly: true })
      .exactOptional(),
    auth_mode: SCIMAuthenticationModeEnumSchema.exactOptional(),
    auth_basic_user: z
      .string()
      .meta({ description: 'Username used for Basic authentication' })
      .exactOptional(),
    auth_basic_password: z
      .string()
      .meta({ description: 'Password used for Basic authentication', writeOnly: true })
      .exactOptional(),
    auth_oauth: z
      .uuid()
      .nullable()
      .meta({ description: 'OAuth Source used for authentication' })
      .exactOptional(),
    auth_oauth_params: z
      .record(z.string(), z.any())
      .meta({ description: 'Additional OAuth parameters, such as grant_type' })
      .exactOptional(),
    compatibility_mode: CompatibilityModeEnumSchema.meta({
      description: 'Alter authentik behavior for vendor-specific SCIM implementations.',
    }).exactOptional(),
    service_provider_config_cache_timeout: z
      .string()
      .min(1)
      .meta({
        description:
          'Cache duration for ServiceProviderConfig responses. Set minutes=0 to disable.',
      })
      .exactOptional(),
    exclude_users_service_account: z.boolean().exactOptional(),
    sync_page_size: z
      .int()
      .min(1)
      .max(2147483647)
      .meta({ description: 'Controls the number of objects synced in a single task' })
      .exactOptional(),
    sync_page_timeout: z
      .string()
      .min(1)
      .meta({ description: 'Timeout for synchronization of a single page' })
      .exactOptional(),
    discovery_enabled: z
      .boolean()
      .meta({
        description:
          'When enabled, authentik will attempt to discover existing resources in the remote system.',
      })
      .exactOptional(),
    group_filters: z
      .array(z.uuid())
      .meta({ description: 'Group filters used to define sync-scope for groups.' })
      .exactOptional(),
    dry_run: z
      .boolean()
      .meta({
        description:
          'When enabled, provider will not modify or create objects in the remote system.',
      })
      .exactOptional(),
  })
  .meta({ description: 'SCIMProvider Serializer' })
  .meta({ ref: 'PatchedSCIMProviderRequest' })

export type PatchedSCIMProviderRequest = z.infer<typeof PatchedSCIMProviderRequestSchema>

export const PatchedSCIMSourceGroupRequestSchema = z
  .object({
    id: z.string().min(1).exactOptional(),
    external_id: z.string().min(1).exactOptional(),
    group: z.uuid().exactOptional(),
    source: z.uuid().exactOptional(),
    attributes: z.record(z.string(), z.any()).exactOptional(),
  })
  .meta({ description: 'SCIMSourceGroup Serializer' })
  .meta({ ref: 'PatchedSCIMSourceGroupRequest' })

export type PatchedSCIMSourceGroupRequest = z.infer<typeof PatchedSCIMSourceGroupRequestSchema>

export const PatchedSCIMSourcePropertyMappingRequestSchema = z
  .object({
    managed: z
      .string()
      .min(1)
      .nullable()
      .meta({
        description:
          'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
      })
      .exactOptional(),
    name: z.string().min(1).exactOptional(),
    expression: z.string().min(1).exactOptional(),
  })
  .meta({ description: 'SCIMSourcePropertyMapping Serializer' })
  .meta({ ref: 'PatchedSCIMSourcePropertyMappingRequest' })

export type PatchedSCIMSourcePropertyMappingRequest = z.infer<
  typeof PatchedSCIMSourcePropertyMappingRequestSchema
>

export const PatchedSCIMSourceRequestSchema = z
  .object({
    name: z.string().min(1).meta({ description: "Source's display Name." }).exactOptional(),
    slug: z
      .string()
      .regex(/^[-a-zA-Z0-9_]+$/)
      .min(1)
      .meta({ description: 'Internal source name, used in URLs.' })
      .exactOptional(),
    enabled: z.boolean().exactOptional(),
    user_property_mappings: z.array(z.uuid()).exactOptional(),
    group_property_mappings: z.array(z.uuid()).exactOptional(),
    user_path_template: z.string().min(1).exactOptional(),
  })
  .meta({ description: 'SCIMSource Serializer' })
  .meta({ ref: 'PatchedSCIMSourceRequest' })

export type PatchedSCIMSourceRequest = z.infer<typeof PatchedSCIMSourceRequestSchema>

export const PatchedSCIMSourceUserRequestSchema = z
  .object({
    id: z.string().min(1).exactOptional(),
    external_id: z.string().min(1).exactOptional(),
    user: z.int().exactOptional(),
    source: z.uuid().exactOptional(),
    attributes: z.record(z.string(), z.any()).exactOptional(),
  })
  .meta({ description: 'SCIMSourceUser Serializer' })
  .meta({ ref: 'PatchedSCIMSourceUserRequest' })

export type PatchedSCIMSourceUserRequest = z.infer<typeof PatchedSCIMSourceUserRequestSchema>

export const PatchedSMSDeviceRequestSchema = z
  .object({
    name: z
      .string()
      .min(1)
      .max(64)
      .meta({ description: 'The human-readable name of this device.' })
      .exactOptional(),
  })
  .meta({ description: 'Serializer for sms authenticator devices' })
  .meta({ ref: 'PatchedSMSDeviceRequest' })

export type PatchedSMSDeviceRequest = z.infer<typeof PatchedSMSDeviceRequestSchema>

export const PatchedSSFProviderRequestSchema = z
  .object({
    name: z.string().min(1).exactOptional(),
    signing_key: z.uuid().meta({ description: 'Key used to sign the SSF Events.' }).exactOptional(),
    oidc_auth_providers: z.array(z.int()).exactOptional(),
    event_retention: z.string().min(1).exactOptional(),
    push_verify_certificates: z.boolean().exactOptional(),
  })
  .meta({ description: 'SSFProvider Serializer' })
  .meta({ ref: 'PatchedSSFProviderRequest' })

export type PatchedSSFProviderRequest = z.infer<typeof PatchedSSFProviderRequestSchema>

export const PatchedScheduleRequestSchema = z
  .object({
    rel_obj_id: z.string().min(1).nullable().exactOptional(),
    crontab: z.string().min(1).meta({ description: 'When to schedule tasks' }).exactOptional(),
    paused: z.boolean().meta({ description: 'Pause this schedule' }).exactOptional(),
  })
  .meta({ ref: 'PatchedScheduleRequest' })

export type PatchedScheduleRequest = z.infer<typeof PatchedScheduleRequestSchema>

export const PatchedScopeMappingRequestSchema = z
  .object({
    managed: z
      .string()
      .min(1)
      .nullable()
      .meta({
        description:
          'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
      })
      .exactOptional(),
    name: z.string().min(1).exactOptional(),
    expression: z.string().min(1).exactOptional(),
    scope_name: z
      .string()
      .min(1)
      .meta({ description: 'Scope name requested by the client' })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description:
          "Description shown to the user when consenting. If left empty, the user won't be informed.",
      })
      .exactOptional(),
  })
  .meta({ description: 'ScopeMapping Serializer' })
  .meta({ ref: 'PatchedScopeMappingRequest' })

export type PatchedScopeMappingRequest = z.infer<typeof PatchedScopeMappingRequestSchema>

export const PatchedSettingsRequestSchema = z
  .object({
    avatars: z
      .string()
      .min(1)
      .meta({ description: 'Configure how authentik should show avatars for users.' })
      .exactOptional(),
    base_url: z
      .url()
      .min(1)
      .meta({
        description:
          'Configure the base URL under which this authentik instance is reachable, e.g. https://authentik.company',
      })
      .exactOptional(),
    default_user_change_name: z
      .boolean()
      .meta({ description: 'Enable the ability for users to change their name.' })
      .exactOptional(),
    default_user_change_email: z
      .boolean()
      .meta({ description: 'Enable the ability for users to change their email address.' })
      .exactOptional(),
    default_user_change_username: z
      .boolean()
      .meta({ description: 'Enable the ability for users to change their username.' })
      .exactOptional(),
    event_retention: z
      .string()
      .min(1)
      .meta({
        description:
          'Events will be deleted after this duration.(Format: weeks=3;days=2;hours=3,seconds=2).',
      })
      .exactOptional(),
    reputation_lower_limit: z
      .int()
      .min(-2147483648)
      .max(0)
      .meta({ description: 'Reputation cannot decrease lower than this value. Zero or negative.' })
      .exactOptional(),
    reputation_upper_limit: z
      .int()
      .min(0)
      .max(2147483647)
      .meta({ description: 'Reputation cannot increase higher than this value. Zero or positive.' })
      .exactOptional(),
    footer_links: z.any().exactOptional(),
    gdpr_compliance: z
      .boolean()
      .meta({
        description:
          "When enabled, all the events caused by a user will be deleted upon the user's deletion.",
      })
      .exactOptional(),
    impersonation: z
      .boolean()
      .meta({ description: 'Globally enable/disable impersonation.' })
      .exactOptional(),
    impersonation_require_reason: z
      .boolean()
      .meta({ description: 'Require administrators to provide a reason for impersonating a user.' })
      .exactOptional(),
    default_token_duration: z
      .string()
      .min(1)
      .meta({ description: 'Default token duration' })
      .exactOptional(),
    default_token_length: z
      .int()
      .min(1)
      .max(2147483647)
      .meta({ description: 'Default token length' })
      .exactOptional(),
    pagination_default_page_size: z
      .int()
      .min(0)
      .max(2147483647)
      .meta({ description: 'Default page size for API responses, if no size was requested.' })
      .exactOptional(),
    pagination_max_page_size: z
      .int()
      .min(0)
      .max(2147483647)
      .meta({ description: 'Maximum page size' })
      .exactOptional(),
    flags: z
      .object({
        core_default_app_access: z
          .boolean()
          .meta({
            description: 'Applications with no policies bound can be accessed by any user.',
          }),
        enterprise_audit_include_expanded_diff: z
          .boolean()
          .meta({
            description:
              'Include additional information in audit logs, may incur a performance penalty.',
          }),
        flows_continuous_login: z
          .boolean()
          .meta({
            description:
              'Upon successful authentication, re-start authentication in other open tabs.',
          }),
        rbac_custom_permissions: z
          .boolean()
          .meta({
            description:
              'Let permission checks decide API access. While enabled, every API request costs an additional database query.',
          }),
      })
      .exactOptional(),
  })
  .meta({ description: 'Settings Serializer' })
  .meta({ ref: 'PatchedSettingsRequest' })

export type PatchedSettingsRequest = z.infer<typeof PatchedSettingsRequestSchema>

export const PatchedSourceStageRequestSchema = z
  .object({
    name: z.string().min(1).exactOptional(),
    source: z.uuid().exactOptional(),
    resume_timeout: z
      .string()
      .min(1)
      .meta({
        description:
          'Amount of time a user can take to return from the source to continue the flow (Format: hours=-1;minutes=-2;seconds=-3)',
      })
      .exactOptional(),
    resume_on_match_failures: z
      .array(ResumeOnMatchFailuresEnumSchema)
      .meta({ description: 'Source matching failure reasons for which the flow should resume.' })
      .exactOptional(),
  })
  .meta({ description: 'SourceStage Serializer' })
  .meta({ ref: 'PatchedSourceStageRequest' })

export type PatchedSourceStageRequest = z.infer<typeof PatchedSourceStageRequestSchema>

export const PatchedStaticDeviceRequestSchema = z
  .object({
    name: z
      .string()
      .min(1)
      .max(64)
      .meta({ description: 'The human-readable name of this device.' })
      .exactOptional(),
  })
  .meta({ description: 'Serializer for static authenticator devices' })
  .meta({ ref: 'PatchedStaticDeviceRequest' })

export type PatchedStaticDeviceRequest = z.infer<typeof PatchedStaticDeviceRequestSchema>

export const PatchedTOTPDeviceRequestSchema = z
  .object({
    name: z
      .string()
      .min(1)
      .max(64)
      .meta({ description: 'The human-readable name of this device.' })
      .exactOptional(),
  })
  .meta({ description: 'Serializer for totp authenticator devices' })
  .meta({ ref: 'PatchedTOTPDeviceRequest' })

export type PatchedTOTPDeviceRequest = z.infer<typeof PatchedTOTPDeviceRequestSchema>

export const PatchedTelegramSourcePropertyMappingRequestSchema = z
  .object({
    managed: z
      .string()
      .min(1)
      .nullable()
      .meta({
        description:
          'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
      })
      .exactOptional(),
    name: z.string().min(1).exactOptional(),
    expression: z.string().min(1).exactOptional(),
  })
  .meta({ description: 'TelegramSourcePropertyMapping Serializer' })
  .meta({ ref: 'PatchedTelegramSourcePropertyMappingRequest' })

export type PatchedTelegramSourcePropertyMappingRequest = z.infer<
  typeof PatchedTelegramSourcePropertyMappingRequestSchema
>

export const PatchedTelegramSourceRequestSchema = z
  .object({
    name: z.string().min(1).meta({ description: "Source's display Name." }).exactOptional(),
    slug: z
      .string()
      .regex(/^[-a-zA-Z0-9_]+$/)
      .min(1)
      .meta({ description: 'Internal source name, used in URLs.' })
      .exactOptional(),
    enabled: z.boolean().exactOptional(),
    promoted: z
      .boolean()
      .meta({
        description:
          'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
      })
      .exactOptional(),
    authentication_flow: z
      .uuid()
      .nullable()
      .meta({ description: 'Flow to use when authenticating existing users.' })
      .exactOptional(),
    enrollment_flow: z
      .uuid()
      .nullable()
      .meta({ description: 'Flow to use when enrolling new users.' })
      .exactOptional(),
    user_property_mappings: z.array(z.uuid()).exactOptional(),
    group_property_mappings: z.array(z.uuid()).exactOptional(),
    policy_engine_mode: PolicyEngineModeSchema.exactOptional(),
    user_matching_mode: UserMatchingModeEnumSchema.meta({
      description:
        'How the source determines if an existing user should be authenticated or a new user enrolled.',
    }).exactOptional(),
    user_path_template: z.string().min(1).exactOptional(),
    icon: z.string().exactOptional(),
    bot_username: z.string().min(1).meta({ description: 'Telegram bot username' }).exactOptional(),
    bot_token: z
      .string()
      .min(1)
      .meta({ description: 'Telegram bot token', writeOnly: true })
      .exactOptional(),
    request_message_access: z
      .boolean()
      .meta({ description: 'Request access to send messages from your bot.' })
      .exactOptional(),
    pre_authentication_flow: z
      .uuid()
      .meta({ description: 'Flow used before authentication.' })
      .exactOptional(),
  })
  .meta({ description: 'Source Serializer' })
  .meta({ ref: 'PatchedTelegramSourceRequest' })

export type PatchedTelegramSourceRequest = z.infer<typeof PatchedTelegramSourceRequestSchema>

export const PatchedTokenRequestSchema = z
  .object({
    managed: z
      .string()
      .min(1)
      .nullable()
      .meta({
        description:
          'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
      })
      .exactOptional(),
    identifier: z
      .string()
      .regex(/^[-a-zA-Z0-9_]+$/)
      .min(1)
      .max(255)
      .exactOptional(),
    intent: IntentEnumSchema.exactOptional(),
    user: z.int().exactOptional(),
    description: z.string().exactOptional(),
    expires: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    expiring: z.boolean().exactOptional(),
  })
  .meta({ description: 'Token Serializer' })
  .meta({ ref: 'PatchedTokenRequest' })

export type PatchedTokenRequest = z.infer<typeof PatchedTokenRequestSchema>

export const PatchedUniquePasswordPolicyRequestSchema = z
  .object({
    name: z.string().min(1).exactOptional(),
    execution_logging: z
      .boolean()
      .meta({
        description:
          'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
      })
      .exactOptional(),
    password_field: z
      .string()
      .min(1)
      .meta({
        description: 'Field key to check, field keys defined in Prompt stages are available.',
      })
      .exactOptional(),
    num_historical_passwords: z
      .int()
      .min(0)
      .max(2147483647)
      .meta({ description: 'Number of passwords to check against.' })
      .exactOptional(),
  })
  .meta({ description: 'Password Uniqueness Policy Serializer' })
  .meta({ ref: 'PatchedUniquePasswordPolicyRequest' })

export type PatchedUniquePasswordPolicyRequest = z.infer<
  typeof PatchedUniquePasswordPolicyRequestSchema
>

export const PatchedUserDeleteStageRequestSchema = z
  .object({ name: z.string().min(1).exactOptional() })
  .meta({ description: 'UserDeleteStage Serializer' })
  .meta({ ref: 'PatchedUserDeleteStageRequest' })

export type PatchedUserDeleteStageRequest = z.infer<typeof PatchedUserDeleteStageRequestSchema>

export const PatchedUserExpirationRuleRequestSchema = z
  .object({
    pk: z.uuid().exactOptional(),
    name: z.string().min(1).exactOptional(),
    enabled: z.boolean().exactOptional(),
    activity_basis: ActivityBasisEnumSchema.meta({
      description: 'Measure inactivity from the last login or successful user activity.',
    }).exactOptional(),
    group: z
      .uuid()
      .nullable()
      .meta({
        description:
          'Only expire members of this group (including descendant groups). Leave empty to apply to every user.',
      })
      .exactOptional(),
    user_types: z
      .array(UserTypeEnumSchema)
      .meta({
        description: 'Only expire users of these types. Service accounts are excluded by default.',
      })
      .exactOptional(),
    inactivity_duration: z
      .string()
      .min(1)
      .meta({ description: 'How long a user may be inactive before they are expired.' })
      .exactOptional(),
    action: OffboardingActionEnumSchema.exactOptional(),
    revoke_sessions: z.boolean().exactOptional(),
    revoke_tokens: z.boolean().exactOptional(),
    warn_before: z
      .string()
      .nullable()
      .meta({
        description:
          'Schedule the offboarding and notify the user this long before they expire. Leave empty to expire users without warning.',
      })
      .exactOptional(),
    notification_transports: z
      .array(z.uuid())
      .meta({
        description:
          'Select which transports should be used to warn the user. If none are selected, the notification will only be shown in the authentik UI.',
      })
      .exactOptional(),
    exclude_superusers: z
      .boolean()
      .meta({ description: 'Never expire members of a superuser group.' })
      .exactOptional(),
    policy_engine_mode: PolicyEngineModeSchema.exactOptional(),
  })
  .meta({
    description:
      'Mixin to validate that a valid enterprise license\nexists before allowing to save the object',
  })
  .meta({ ref: 'PatchedUserExpirationRuleRequest' })

export type PatchedUserExpirationRuleRequest = z.infer<
  typeof PatchedUserExpirationRuleRequestSchema
>

export const PatchedUserKerberosSourceConnectionRequestSchema = z
  .object({ source: z.uuid().exactOptional(), identifier: z.string().min(1).exactOptional() })
  .meta({ description: 'User source connection' })
  .meta({ ref: 'PatchedUserKerberosSourceConnectionRequest' })

export type PatchedUserKerberosSourceConnectionRequest = z.infer<
  typeof PatchedUserKerberosSourceConnectionRequestSchema
>

export const PatchedUserLDAPSourceConnectionRequestSchema = z
  .object({ source: z.uuid().exactOptional(), identifier: z.string().min(1).exactOptional() })
  .meta({ description: 'User source connection' })
  .meta({ ref: 'PatchedUserLDAPSourceConnectionRequest' })

export type PatchedUserLDAPSourceConnectionRequest = z.infer<
  typeof PatchedUserLDAPSourceConnectionRequestSchema
>

export const PatchedUserLoginStageRequestSchema = z
  .object({
    name: z.string().min(1).exactOptional(),
    session_duration: z
      .string()
      .min(1)
      .meta({
        description:
          'Determines how long a session lasts. Default of 0 means that the sessions lasts until the browser is closed. (Format: hours=-1;minutes=-2;seconds=-3)',
      })
      .exactOptional(),
    terminate_other_sessions: z
      .boolean()
      .meta({ description: 'Terminate all other sessions of the user logging in.' })
      .exactOptional(),
    remember_me_offset: z
      .string()
      .min(1)
      .meta({
        description:
          'Offset the session will be extended by when the user picks the remember me option. Default of 0 means that the remember me option will not be shown. (Format: hours=-1;minutes=-2;seconds=-3)',
      })
      .exactOptional(),
    network_binding: NetworkBindingEnumSchema.meta({
      description: 'Bind sessions created by this stage to the configured network',
    }).exactOptional(),
    geoip_binding: GeoipBindingEnumSchema.meta({
      description: 'Bind sessions created by this stage to the configured GeoIP location',
    }).exactOptional(),
    remember_device: z
      .string()
      .min(1)
      .meta({
        description:
          'When set to a non-zero value, authentik will save a cookie with a longer expiry,to remember the device the user is logging in from. (Format: hours=-1;minutes=-2;seconds=-3)',
      })
      .exactOptional(),
  })
  .meta({ description: 'UserLoginStage Serializer' })
  .meta({ ref: 'PatchedUserLoginStageRequest' })

export type PatchedUserLoginStageRequest = z.infer<typeof PatchedUserLoginStageRequestSchema>

export const PatchedUserLogoutStageRequestSchema = z
  .object({ name: z.string().min(1).exactOptional() })
  .meta({ description: 'UserLogoutStage Serializer' })
  .meta({ ref: 'PatchedUserLogoutStageRequest' })

export type PatchedUserLogoutStageRequest = z.infer<typeof PatchedUserLogoutStageRequestSchema>

export const PatchedUserOAuthSourceConnectionRequestSchema = z
  .object({
    source: z.uuid().exactOptional(),
    identifier: z.string().min(1).exactOptional(),
    access_token: z.string().nullable().meta({ writeOnly: true }).exactOptional(),
    expires: z.iso.datetime({ offset: true }).exactOptional(),
  })
  .meta({ description: 'User source connection' })
  .meta({ ref: 'PatchedUserOAuthSourceConnectionRequest' })

export type PatchedUserOAuthSourceConnectionRequest = z.infer<
  typeof PatchedUserOAuthSourceConnectionRequestSchema
>

export const PatchedUserPlexSourceConnectionRequestSchema = z
  .object({
    source: z.uuid().exactOptional(),
    identifier: z.string().min(1).exactOptional(),
    plex_token: z.string().min(1).meta({ writeOnly: true }).exactOptional(),
  })
  .meta({ description: 'User source connection' })
  .meta({ ref: 'PatchedUserPlexSourceConnectionRequest' })

export type PatchedUserPlexSourceConnectionRequest = z.infer<
  typeof PatchedUserPlexSourceConnectionRequestSchema
>

export const PatchedUserRequestSchema = z
  .object({
    username: z.string().min(1).max(150).exactOptional(),
    name: z.string().meta({ description: "User's display name." }).exactOptional(),
    is_active: z
      .boolean()
      .meta({
        description:
          'Designates whether this user should be treated as active. Unselect this instead of deleting accounts.',
      })
      .exactOptional(),
    last_login: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    groups: z.array(z.uuid()).exactOptional(),
    roles: z.array(z.uuid()).exactOptional(),
    email: z.email().max(254).exactOptional(),
    attributes: z.record(z.string(), z.any()).exactOptional(),
    path: z.string().min(1).exactOptional(),
    type: UserTypeEnumSchema.exactOptional(),
  })
  .meta({ description: 'User Serializer' })
  .meta({ ref: 'PatchedUserRequest' })

export type PatchedUserRequest = z.infer<typeof PatchedUserRequestSchema>

export const PatchedUserSAMLSourceConnectionRequestSchema = z
  .object({ source: z.uuid().exactOptional(), identifier: z.string().min(1).exactOptional() })
  .meta({ description: 'User source connection' })
  .meta({ ref: 'PatchedUserSAMLSourceConnectionRequest' })

export type PatchedUserSAMLSourceConnectionRequest = z.infer<
  typeof PatchedUserSAMLSourceConnectionRequestSchema
>

export const PatchedUserSourceConnectionRequestSchema = z
  .object({ source: z.uuid().exactOptional(), identifier: z.string().min(1).exactOptional() })
  .meta({ description: 'User source connection' })
  .meta({ ref: 'PatchedUserSourceConnectionRequest' })

export type PatchedUserSourceConnectionRequest = z.infer<
  typeof PatchedUserSourceConnectionRequestSchema
>

export const PatchedUserTelegramSourceConnectionRequestSchema = z
  .object({ source: z.uuid().exactOptional(), identifier: z.string().min(1).exactOptional() })
  .meta({ description: 'User source connection' })
  .meta({ ref: 'PatchedUserTelegramSourceConnectionRequest' })

export type PatchedUserTelegramSourceConnectionRequest = z.infer<
  typeof PatchedUserTelegramSourceConnectionRequestSchema
>

export const PatchedUserWriteStageRequestSchema = z
  .object({
    name: z.string().min(1).exactOptional(),
    user_creation_mode: UserCreationModeEnumSchema.exactOptional(),
    create_users_as_inactive: z
      .boolean()
      .meta({ description: 'When set, newly created users are inactive and cannot login.' })
      .exactOptional(),
    create_users_group: z
      .uuid()
      .nullable()
      .meta({ description: 'Optionally add newly created users to this group.' })
      .exactOptional(),
    user_type: UserTypeEnumSchema.exactOptional(),
    user_path_template: z.string().exactOptional(),
  })
  .meta({ description: 'UserWriteStage Serializer' })
  .meta({ ref: 'PatchedUserWriteStageRequest' })

export type PatchedUserWriteStageRequest = z.infer<typeof PatchedUserWriteStageRequestSchema>

export const PatchedWSFederationProviderRequestSchema = z
  .object({
    name: z.string().min(1).exactOptional(),
    authentication_flow: z
      .uuid()
      .nullable()
      .meta({
        description:
          'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
      })
      .exactOptional(),
    authorization_flow: z
      .uuid()
      .meta({ description: 'Flow used when authorizing this provider.' })
      .exactOptional(),
    invalidation_flow: z
      .uuid()
      .meta({ description: 'Flow used ending the session from a provider.' })
      .exactOptional(),
    property_mappings: z.array(z.uuid()).exactOptional(),
    reply_url: z.url().min(1).exactOptional(),
    wtrealm: z.string().min(1).exactOptional(),
    assertion_valid_not_before: z
      .string()
      .min(1)
      .meta({
        description:
          'Assertion valid not before current time + this value (Format: hours=-1;minutes=-2;seconds=-3).',
      })
      .exactOptional(),
    assertion_valid_not_on_or_after: z
      .string()
      .min(1)
      .meta({
        description:
          'Assertion not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
      })
      .exactOptional(),
    session_valid_not_on_or_after: z
      .string()
      .min(1)
      .meta({
        description:
          'Session not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
      })
      .exactOptional(),
    name_id_mapping: z
      .uuid()
      .nullable()
      .meta({
        description:
          'Configure how the NameID value will be created. When left empty, the NameIDPolicy of the incoming request will be considered',
      })
      .exactOptional(),
    authn_context_class_ref_mapping: z
      .uuid()
      .nullable()
      .meta({
        description:
          'Configure how the AuthnContextClassRef value will be created. When left empty, the AuthnContextClassRef will be set based on which authentication methods the user used to authenticate.',
      })
      .exactOptional(),
    saml_version: WSFedSAMLVersionEnumSchema.meta({
      description:
        'SAML assertion version to issue in the security token. Microsoft Entra ID and classic ADFS-style relying parties typically require SAML 1.1.',
    }).exactOptional(),
    digest_algorithm: DigestAlgorithmEnumSchema.exactOptional(),
    signature_algorithm: SignatureAlgorithmEnumSchema.exactOptional(),
    signing_kp: z
      .uuid()
      .nullable()
      .meta({
        description: 'Keypair used to sign outgoing Responses going to the Service Provider.',
      })
      .exactOptional(),
    encryption_kp: z
      .uuid()
      .nullable()
      .meta({
        description:
          'When selected, incoming assertions are encrypted by the IdP using the public key of the encryption keypair. The assertion is decrypted by the SP using the the private key.',
      })
      .exactOptional(),
    encryption_algorithm: EncryptionAlgorithmEnumSchema.meta({
      description: 'Block cipher used to encrypt the assertion.',
    }).exactOptional(),
    sign_assertion: z.boolean().exactOptional(),
    sign_logout_request: z.boolean().exactOptional(),
    default_name_id_policy: SAMLNameIDPolicyEnumSchema.exactOptional(),
  })
  .meta({ description: 'WSFederationProvider Serializer' })
  .meta({ ref: 'PatchedWSFederationProviderRequest' })

export type PatchedWSFederationProviderRequest = z.infer<
  typeof PatchedWSFederationProviderRequestSchema
>

export const PatchedWebAuthnDeviceRequestSchema = z
  .object({ name: z.string().min(1).max(200).exactOptional() })
  .meta({ description: 'Serializer for WebAuthn authenticator devices' })
  .meta({ ref: 'PatchedWebAuthnDeviceRequest' })

export type PatchedWebAuthnDeviceRequest = z.infer<typeof PatchedWebAuthnDeviceRequestSchema>

export const PermissionAssignRequestSchema = z
  .object({
    permissions: z.array(z.string().min(1)),
    model: ModelEnumSchema.exactOptional(),
    object_pk: z.string().min(1).exactOptional(),
  })
  .meta({ description: 'Request to assign a new permission' })
  .meta({ ref: 'PermissionAssignRequest' })

export type PermissionAssignRequest = z.infer<typeof PermissionAssignRequestSchema>

export const PermissionAssignResultSchema = z
  .object({ id: z.string() })
  .meta({ description: 'Result from assigning permissions to a user/role' })
  .meta({ ref: 'PermissionAssignResult' })

export type PermissionAssignResult = z.infer<typeof PermissionAssignResultSchema>

export const PermissionCheckRequestSchema = z
  .object({
    name: z.string().min(1),
    expression: z.string().min(1),
    endpoints: z.array(z.string().min(1)),
  })
  .meta({ ref: 'PermissionCheckRequest' })

export type PermissionCheckRequest = z.infer<typeof PermissionCheckRequestSchema>

export const PlexSourcePropertyMappingRequestSchema = z
  .object({
    managed: z
      .string()
      .min(1)
      .nullable()
      .meta({
        description:
          'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
      })
      .exactOptional(),
    name: z.string().min(1),
    expression: z.string().min(1),
  })
  .meta({ description: 'PlexSourcePropertyMapping Serializer' })
  .meta({ ref: 'PlexSourcePropertyMappingRequest' })

export type PlexSourcePropertyMappingRequest = z.infer<
  typeof PlexSourcePropertyMappingRequestSchema
>

export const PlexSourceRequestSchema = z
  .object({
    name: z.string().min(1).meta({ description: "Source's display Name." }),
    slug: z
      .string()
      .regex(/^[-a-zA-Z0-9_]+$/)
      .min(1)
      .meta({ description: 'Internal source name, used in URLs.' }),
    enabled: z.boolean().exactOptional(),
    promoted: z
      .boolean()
      .meta({
        description:
          'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
      })
      .exactOptional(),
    authentication_flow: z
      .uuid()
      .nullable()
      .meta({ description: 'Flow to use when authenticating existing users.' })
      .exactOptional(),
    enrollment_flow: z
      .uuid()
      .nullable()
      .meta({ description: 'Flow to use when enrolling new users.' })
      .exactOptional(),
    user_property_mappings: z.array(z.uuid()).exactOptional(),
    group_property_mappings: z.array(z.uuid()).exactOptional(),
    policy_engine_mode: PolicyEngineModeSchema.exactOptional(),
    user_matching_mode: UserMatchingModeEnumSchema.meta({
      description:
        'How the source determines if an existing user should be authenticated or a new user enrolled.',
    }).exactOptional(),
    user_path_template: z.string().min(1).exactOptional(),
    icon: z.string().exactOptional(),
    group_matching_mode: GroupMatchingModeEnumSchema.meta({
      description:
        'How the source determines if an existing group should be used or a new group created.',
    }).exactOptional(),
    client_id: z
      .string()
      .min(1)
      .meta({ description: 'Client identifier used to talk to Plex.' })
      .exactOptional(),
    allowed_servers: z
      .array(z.string().min(1))
      .meta({
        description:
          'Which servers a user has to be a member of to be granted access. Empty list allows every server.',
      })
      .exactOptional(),
    allow_friends: z
      .boolean()
      .meta({ description: "Allow friends to authenticate, even if you don't share a server." })
      .exactOptional(),
    plex_token: z.string().min(1).meta({ description: 'Plex token used to check friends' }),
  })
  .meta({ description: 'Plex Source Serializer' })
  .meta({ ref: 'PlexSourceRequest' })

export type PlexSourceRequest = z.infer<typeof PlexSourceRequestSchema>

export const PlexTokenRedeemRequestSchema = z
  .object({ plex_token: z.string().min(1) })
  .meta({ description: 'Serializer to redeem a plex token' })
  .meta({ ref: 'PlexTokenRedeemRequest' })

export type PlexTokenRedeemRequest = z.infer<typeof PlexTokenRedeemRequestSchema>

export const PolicyBindingRequestSchema = z
  .object({
    policy: z.uuid().nullable().exactOptional(),
    group: z.uuid().nullable().exactOptional(),
    user: z.int().nullable().exactOptional(),
    target: z.uuid(),
    negate: z
      .boolean()
      .meta({ description: 'Negates the outcome of the policy. Messages are unaffected.' })
      .exactOptional(),
    enabled: z.boolean().exactOptional(),
    dry_run: z
      .boolean()
      .meta({ description: 'Execute the policy but ignore its result.' })
      .exactOptional(),
    order: z.int().min(-2147483648).max(2147483647),
    timeout: z
      .int()
      .min(0)
      .max(2147483647)
      .meta({ description: 'Timeout after which Policy execution is terminated.' })
      .exactOptional(),
    failure_result: z
      .boolean()
      .meta({ description: 'Result if the Policy execution fails.' })
      .exactOptional(),
  })
  .meta({ description: 'PolicyBinding Serializer' })
  .meta({ ref: 'PolicyBindingRequest' })

export type PolicyBindingRequest = z.infer<typeof PolicyBindingRequestSchema>

export const PolicyTestRequestSchema = z
  .object({ user: z.int(), context: z.record(z.string(), z.any()).exactOptional() })
  .meta({ description: 'Test policy execution for a user with context' })
  .meta({ ref: 'PolicyTestRequest' })

export type PolicyTestRequest = z.infer<typeof PolicyTestRequestSchema>

export const PromptRequestSchema = z
  .object({
    name: z.string().min(1),
    field_key: z
      .string()
      .min(1)
      .meta({ description: 'Name of the form field, also used to store the value' }),
    label: z.string().min(1),
    type: PromptTypeEnumSchema,
    required: z.boolean().exactOptional(),
    placeholder: z
      .string()
      .meta({
        description:
          'Optionally provide a short hint that describes the expected input value. When creating a fixed choice field, enable interpreting as expression and return a list to return multiple choices.',
      })
      .exactOptional(),
    initial_value: z
      .string()
      .meta({
        description:
          'Optionally pre-fill the input with an initial value. When creating a fixed choice field, enable interpreting as expression and return a list to return multiple default choices.',
      })
      .exactOptional(),
    order: z.int().min(-2147483648).max(2147483647).exactOptional(),
    sub_text: z.string().exactOptional(),
    placeholder_expression: z.boolean().exactOptional(),
    initial_value_expression: z.boolean().exactOptional(),
  })
  .meta({ description: 'Prompt Serializer' })
  .meta({ ref: 'PromptRequest' })

export type PromptRequest = z.infer<typeof PromptRequestSchema>

export const PromptStageRequestSchema = z
  .object({
    name: z.string().min(1),
    fields: z.array(z.uuid()),
    validation_policies: z.array(z.uuid()).exactOptional(),
  })
  .meta({ description: 'PromptStage Serializer' })
  .meta({ ref: 'PromptStageRequest' })

export type PromptStageRequest = z.infer<typeof PromptStageRequestSchema>

export const PropertyMappingPreviewSchema = z
  .object({ preview: z.record(z.string(), z.any()).meta({ readOnly: true }) })
  .meta({
    description:
      'Preview how the current user is mapped via the property mappings selected in a provider',
  })
  .meta({ ref: 'PropertyMappingPreview' })

export type PropertyMappingPreview = z.infer<typeof PropertyMappingPreviewSchema>

export const PropertyMappingTestRequestSchema = z
  .object({
    user: z.int().nullable().exactOptional(),
    context: z.record(z.string(), z.any()).exactOptional(),
    group: z.uuid().nullable().exactOptional(),
  })
  .meta({ description: 'Test property mapping execution for a user/group with context' })
  .meta({ ref: 'PropertyMappingTestRequest' })

export type PropertyMappingTestRequest = z.infer<typeof PropertyMappingTestRequestSchema>

export const PropertyMappingTestResultSchema = z
  .object({
    result: z.string().meta({ readOnly: true }),
    successful: z.boolean().meta({ readOnly: true }),
  })
  .meta({ description: 'Result of a Property-mapping test' })
  .meta({ ref: 'PropertyMappingTestResult' })

export type PropertyMappingTestResult = z.infer<typeof PropertyMappingTestResultSchema>

export const ProviderModelEnumSchema = z
  .enum([
    'authentik_providers_google_workspace.googleworkspaceprovider',
    'authentik_providers_ldap.ldapprovider',
    'authentik_providers_microsoft_entra.microsoftentraprovider',
    'authentik_providers_oauth2.oauth2provider',
    'authentik_providers_proxy.proxyprovider',
    'authentik_providers_rac.racprovider',
    'authentik_providers_radius.radiusprovider',
    'authentik_providers_saml.samlprovider',
    'authentik_providers_scim.scimprovider',
    'authentik_providers_ssf.ssfprovider',
    'authentik_providers_ws_federation.wsfederationprovider',
  ])
  .meta({ ref: 'ProviderModelEnum' })

export type ProviderModelEnum = z.infer<typeof ProviderModelEnumSchema>

export const ProxyProviderRequestSchema = z
  .object({
    name: z.string().min(1),
    authentication_flow: z
      .uuid()
      .nullable()
      .meta({
        description:
          'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
      })
      .exactOptional(),
    authorization_flow: z.uuid().meta({ description: 'Flow used when authorizing this provider.' }),
    invalidation_flow: z
      .uuid()
      .meta({ description: 'Flow used ending the session from a provider.' }),
    property_mappings: z.array(z.uuid()).exactOptional(),
    internal_host: z.url().exactOptional(),
    external_host: z.url().min(1),
    internal_host_ssl_validation: z
      .boolean()
      .meta({ description: 'Validate SSL Certificates of upstream servers' })
      .exactOptional(),
    certificate: z.uuid().nullable().exactOptional(),
    skip_path_regex: z
      .string()
      .meta({
        description:
          'Regular expressions for which authentication is not required. Each new line is interpreted as a new Regular Expression.',
      })
      .exactOptional(),
    basic_auth_enabled: z
      .boolean()
      .meta({
        description:
          'Set a custom HTTP-Basic Authentication header based on values from authentik.',
      })
      .exactOptional(),
    basic_auth_password_attribute: z
      .string()
      .meta({
        description: 'User/Group Attribute used for the password part of the HTTP-Basic Header.',
      })
      .exactOptional(),
    basic_auth_user_attribute: z
      .string()
      .meta({
        description:
          "User/Group Attribute used for the user part of the HTTP-Basic Header. If not set, the user's Email address is used.",
      })
      .exactOptional(),
    mode: ProxyModeSchema.meta({
      description:
        'Enable support for forwardAuth in traefik and nginx auth_request. Exclusive with internal_host.',
    }).exactOptional(),
    intercept_header_auth: z
      .boolean()
      .meta({
        description:
          'When enabled, this provider will intercept the authorization header and authenticate requests based on its value.',
      })
      .exactOptional(),
    cookie_domain: z.string().exactOptional(),
    jwt_federation_sources: z.array(z.uuid()).exactOptional(),
    jwt_federation_providers: z.array(z.int()).exactOptional(),
    access_token_validity: z
      .string()
      .min(1)
      .meta({
        description:
          'Tokens not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
      })
      .exactOptional(),
    refresh_token_validity: z
      .string()
      .min(1)
      .meta({
        description:
          'Tokens not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
      })
      .exactOptional(),
  })
  .meta({ description: 'ProxyProvider Serializer' })
  .meta({ ref: 'ProxyProviderRequest' })

export type ProxyProviderRequest = z.infer<typeof ProxyProviderRequestSchema>

export const RACPropertyMappingRequestSchema = z
  .object({
    managed: z
      .string()
      .min(1)
      .nullable()
      .meta({
        description:
          'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
      })
      .exactOptional(),
    name: z.string().min(1),
    expression: z.string().exactOptional(),
    static_settings: z.record(z.string(), z.any()),
  })
  .meta({ description: 'RACPropertyMapping Serializer' })
  .meta({ ref: 'RACPropertyMappingRequest' })

export type RACPropertyMappingRequest = z.infer<typeof RACPropertyMappingRequestSchema>

export const RACProviderRequestSchema = z
  .object({
    name: z.string().min(1),
    authentication_flow: z
      .uuid()
      .nullable()
      .meta({
        description:
          'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
      })
      .exactOptional(),
    authorization_flow: z.uuid().meta({ description: 'Flow used when authorizing this provider.' }),
    property_mappings: z.array(z.uuid()).exactOptional(),
    settings: z.record(z.string(), z.any()).exactOptional(),
    access_group: z
      .uuid()
      .nullable()
      .meta({
        description:
          'Only devices in this access group can be accessed through this provider. When left empty, every device the user has access to can be accessed.',
      })
      .exactOptional(),
    maximum_connections: z
      .int()
      .min(-2147483648)
      .max(2147483647)
      .meta({
        description:
          'Maximum concurrent connections to a single device. Can be set to -1 to disable the limit.',
      })
      .exactOptional(),
    auth_mode: RACProviderAuthModeEnumSchema.exactOptional(),
    connection_expiry: z
      .string()
      .min(1)
      .meta({
        description:
          'Determines how long a session lasts. Default of 0 means that the sessions lasts until the browser is closed. (Format: hours=-1;minutes=-2;seconds=-3)',
      })
      .exactOptional(),
    delete_token_on_disconnect: z
      .boolean()
      .meta({ description: 'When set to true, connection tokens will be deleted upon disconnect.' })
      .exactOptional(),
  })
  .meta({ description: 'RACProvider Serializer' })
  .meta({ ref: 'RACProviderRequest' })

export type RACProviderRequest = z.infer<typeof RACProviderRequestSchema>

export const RadiusCheckAccessSchema = z
  .object({ attributes: z.string().exactOptional(), access: PolicyTestResultSchema })
  .meta({ description: "Base serializer class which doesn't implement create/update methods" })
  .meta({ ref: 'RadiusCheckAccess' })

export type RadiusCheckAccess = z.infer<typeof RadiusCheckAccessSchema>

export const RadiusProviderPropertyMappingRequestSchema = z
  .object({
    managed: z
      .string()
      .min(1)
      .nullable()
      .meta({
        description:
          'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
      })
      .exactOptional(),
    name: z.string().min(1),
    expression: z.string().min(1),
  })
  .meta({ description: 'RadiusProviderPropertyMapping Serializer' })
  .meta({ ref: 'RadiusProviderPropertyMappingRequest' })

export type RadiusProviderPropertyMappingRequest = z.infer<
  typeof RadiusProviderPropertyMappingRequestSchema
>

export const RadiusProviderRequestSchema = z
  .object({
    name: z.string().min(1),
    authentication_flow: z
      .uuid()
      .nullable()
      .meta({
        description:
          'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
      })
      .exactOptional(),
    authorization_flow: z.uuid().meta({ description: 'Flow used when authorizing this provider.' }),
    invalidation_flow: z
      .uuid()
      .meta({ description: 'Flow used ending the session from a provider.' }),
    property_mappings: z.array(z.uuid()).exactOptional(),
    client_networks: z
      .string()
      .min(1)
      .meta({
        description:
          'List of CIDRs (comma-separated) that clients can connect from. A more specific CIDR will match before a looser one. Clients connecting from a non-specified CIDR will be dropped.',
      })
      .exactOptional(),
    shared_secret: z
      .string()
      .min(1)
      .meta({ description: 'Shared secret between clients and server to hash packets.' })
      .exactOptional(),
    mfa_support: z
      .boolean()
      .meta({
        description:
          'When enabled, code-based multi-factor authentication can be used by appending a semicolon and the TOTP code to the password. This should only be enabled if all users that will bind to this provider have a TOTP device configured, as otherwise a password may incorrectly be rejected if it contains a semicolon.',
      })
      .exactOptional(),
    certificate: z.uuid().nullable().exactOptional(),
  })
  .meta({ description: 'RadiusProvider Serializer' })
  .meta({ ref: 'RadiusProviderRequest' })

export type RadiusProviderRequest = z.infer<typeof RadiusProviderRequestSchema>

export const RedirectStageRequestSchema = z
  .object({
    name: z.string().min(1),
    keep_context: z.boolean().exactOptional(),
    mode: RedirectStageModeEnumSchema,
    target_static: z.string().exactOptional(),
    target_flow: z.uuid().nullable().exactOptional(),
  })
  .meta({ description: 'RedirectStage Serializer' })
  .meta({ ref: 'RedirectStageRequest' })

export type RedirectStageRequest = z.infer<typeof RedirectStageRequestSchema>

export const ReputationPolicyRequestSchema = z
  .object({
    name: z.string().min(1),
    execution_logging: z
      .boolean()
      .meta({
        description:
          'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
      })
      .exactOptional(),
    check_ip: z.boolean().exactOptional(),
    check_username: z.boolean().exactOptional(),
    threshold: z.int().min(-2147483648).max(2147483647).exactOptional(),
  })
  .meta({ description: 'Reputation Policy Serializer' })
  .meta({ ref: 'ReputationPolicyRequest' })

export type ReputationPolicyRequest = z.infer<typeof ReputationPolicyRequestSchema>

export const RequestRuleBindingRequestSchema = z
  .object({
    uuid: z.uuid().exactOptional(),
    policy_engine_mode: PolicyEngineModeSchema.exactOptional(),
    rule: z.uuid(),
    target: z.uuid(),
    expiry_pending: z
      .string()
      .min(1)
      .meta({
        description:
          'How long a request against this binding stays pending before it automatically lapses if not approved or denied.',
      })
      .exactOptional(),
    expiry_granted_max: z
      .string()
      .min(1)
      .meta({ description: 'The maximum duration a grant approved against this binding can last.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Mixin to validate that a valid enterprise license\nexists before allowing to save the object',
  })
  .meta({ ref: 'RequestRuleBindingRequest' })

export type RequestRuleBindingRequest = z.infer<typeof RequestRuleBindingRequestSchema>

export const RequestRuleChildBindingRequestSchema = z
  .object({ uuid: z.uuid().exactOptional(), binding: z.uuid(), target: z.uuid() })
  .meta({ ref: 'RequestRuleChildBindingRequest' })

export type RequestRuleChildBindingRequest = z.infer<typeof RequestRuleChildBindingRequestSchema>

export const RequestRuleRequestSchema = z
  .object({
    uuid: z.uuid().exactOptional(),
    policy_engine_mode: PolicyEngineModeSchema.exactOptional(),
    name: z.string().min(1),
    notification_transports: z.array(z.uuid()).exactOptional(),
    notification_mode: NotificationModeEnumSchema.exactOptional(),
    min_reviewers: z.int().min(0).max(32767).exactOptional(),
    min_reviewers_is_per_group: z.boolean().exactOptional(),
    request_flow: z.uuid().nullable().exactOptional(),
  })
  .meta({
    description:
      'Mixin to validate that a valid enterprise license\nexists before allowing to save the object',
  })
  .meta({ ref: 'RequestRuleRequest' })

export type RequestRuleRequest = z.infer<typeof RequestRuleRequestSchema>

export const ReviewRequestSchema = z
  .object({ iteration: z.uuid(), note: z.string().min(1).nullable().exactOptional() })
  .meta({
    description:
      'Mixin to validate that a valid enterprise license\nexists before allowing to save the object',
  })
  .meta({ ref: 'ReviewRequest' })

export type ReviewRequest = z.infer<typeof ReviewRequestSchema>

export const RoleRequestSchema = z
  .object({ name: z.string().min(1) })
  .meta({ description: 'Role serializer' })
  .meta({ ref: 'RoleRequest' })

export type RoleRequest = z.infer<typeof RoleRequestSchema>

export const SAMLMetadataSchema = z
  .object({ metadata: z.string(), download_url: z.string().nullable().exactOptional() })
  .meta({ description: 'SAML Provider Metadata serializer' })
  .meta({ ref: 'SAMLMetadata' })

export type SAMLMetadata = z.infer<typeof SAMLMetadataSchema>

export const SAMLPropertyMappingRequestSchema = z
  .object({
    managed: z
      .string()
      .min(1)
      .nullable()
      .meta({
        description:
          'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
      })
      .exactOptional(),
    name: z.string().min(1),
    expression: z.string().min(1),
    saml_name: z.string().min(1),
    friendly_name: z.string().nullable().exactOptional(),
  })
  .meta({ description: 'SAMLPropertyMapping Serializer' })
  .meta({ ref: 'SAMLPropertyMappingRequest' })

export type SAMLPropertyMappingRequest = z.infer<typeof SAMLPropertyMappingRequestSchema>

export const SAMLProviderImportRequestSchema = z
  .object({
    name: z.string().min(1),
    authorization_flow: z.uuid(),
    invalidation_flow: z.uuid(),
    file: z.file(),
  })
  .meta({ description: 'Import saml provider from XML Metadata' })
  .meta({ ref: 'SAMLProviderImportRequest' })

export type SAMLProviderImportRequest = z.infer<typeof SAMLProviderImportRequestSchema>

export const SAMLProviderRequestSchema = z
  .object({
    name: z.string().min(1),
    authentication_flow: z
      .uuid()
      .nullable()
      .meta({
        description:
          'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
      })
      .exactOptional(),
    authorization_flow: z.uuid().meta({ description: 'Flow used when authorizing this provider.' }),
    invalidation_flow: z
      .uuid()
      .meta({ description: 'Flow used ending the session from a provider.' }),
    property_mappings: z.array(z.uuid()).exactOptional(),
    acs_url: z.url().min(1),
    sls_url: z
      .url()
      .meta({ description: 'Single Logout Service URL where the logout response should be sent.' })
      .exactOptional(),
    audience: z
      .string()
      .meta({
        description:
          'Value of the audience restriction field of the assertion. When left empty, no audience restriction will be added.',
      })
      .exactOptional(),
    issuer_override: z
      .string()
      .meta({
        description:
          'Also known as EntityID. Providing a value overrides the default issuer generated by authentik.',
      })
      .exactOptional(),
    assertion_valid_not_before: z
      .string()
      .min(1)
      .meta({
        description:
          'Assertion valid not before current time + this value (Format: hours=-1;minutes=-2;seconds=-3).',
      })
      .exactOptional(),
    assertion_valid_not_on_or_after: z
      .string()
      .min(1)
      .meta({
        description:
          'Assertion not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
      })
      .exactOptional(),
    session_valid_not_on_or_after: z
      .string()
      .min(1)
      .meta({
        description:
          'Session not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
      })
      .exactOptional(),
    name_id_mapping: z
      .uuid()
      .nullable()
      .meta({
        description:
          'Configure how the NameID value will be created. When left empty, the NameIDPolicy of the incoming request will be considered',
      })
      .exactOptional(),
    authn_context_class_ref_mapping: z
      .uuid()
      .nullable()
      .meta({
        description:
          'Configure how the AuthnContextClassRef value will be created. When left empty, the AuthnContextClassRef will be set based on which authentication methods the user used to authenticate.',
      })
      .exactOptional(),
    digest_algorithm: DigestAlgorithmEnumSchema.exactOptional(),
    signature_algorithm: SignatureAlgorithmEnumSchema.exactOptional(),
    signing_kp: z
      .uuid()
      .nullable()
      .meta({
        description: 'Keypair used to sign outgoing Responses going to the Service Provider.',
      })
      .exactOptional(),
    verification_kp: z
      .uuid()
      .nullable()
      .meta({
        description:
          "When selected, incoming assertion's Signatures will be validated against this certificate. To allow unsigned Requests, leave on default.",
      })
      .exactOptional(),
    encryption_kp: z
      .uuid()
      .nullable()
      .meta({
        description:
          'When selected, incoming assertions are encrypted by the IdP using the public key of the encryption keypair. The assertion is decrypted by the SP using the the private key.',
      })
      .exactOptional(),
    encryption_algorithm: EncryptionAlgorithmEnumSchema.meta({
      description: 'Block cipher used to encrypt the assertion.',
    }).exactOptional(),
    sign_assertion: z.boolean().exactOptional(),
    sign_response: z.boolean().exactOptional(),
    sign_logout_request: z.boolean().exactOptional(),
    sign_logout_response: z.boolean().exactOptional(),
    ignore_force_authn: z
      .boolean()
      .meta({
        description:
          'When enabled, the ForceAuthn attribute set by the Service Provider on an AuthnRequest is ignored and an existing session is used. When disabled, ForceAuthn requires the user to re-authenticate.',
      })
      .exactOptional(),
    sp_binding: SAMLBindingsEnumSchema.meta({
      description: 'This determines how authentik sends the response back to the Service Provider.',
    }).exactOptional(),
    sls_binding: SAMLBindingsEnumSchema.meta({
      description:
        'This determines how authentik sends the logout response back to the Service Provider.',
    }).exactOptional(),
    logout_method: SAMLLogoutMethodsSchema.meta({
      description:
        'Method to use for logout. Front-channel iframe loads all logout URLs simultaneously in hidden iframes. Front-channel native uses your active browser tab to send post requests and redirect to providers. Back-channel sends logout requests directly from the server without user interaction (requires POST SLS binding).',
    }).exactOptional(),
    default_relay_state: z
      .string()
      .meta({ description: 'Default relay_state value for IDP-initiated logins' })
      .exactOptional(),
    default_name_id_policy: SAMLNameIDPolicyEnumSchema.exactOptional(),
    jwt_federation_providers: z
      .array(z.int())
      .meta({
        description:
          'OAuth2 providers which can exchange their JWTs for a SAML Response of this provider via token exchange.',
      })
      .exactOptional(),
  })
  .meta({ description: 'SAMLProvider Serializer' })
  .meta({ ref: 'SAMLProviderRequest' })

export type SAMLProviderRequest = z.infer<typeof SAMLProviderRequestSchema>

export const SAMLSourcePropertyMappingRequestSchema = z
  .object({
    managed: z
      .string()
      .min(1)
      .nullable()
      .meta({
        description:
          'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
      })
      .exactOptional(),
    name: z.string().min(1),
    expression: z.string().min(1),
  })
  .meta({ description: 'SAMLSourcePropertyMapping Serializer' })
  .meta({ ref: 'SAMLSourcePropertyMappingRequest' })

export type SAMLSourcePropertyMappingRequest = z.infer<
  typeof SAMLSourcePropertyMappingRequestSchema
>

export const SAMLSourceRequestSchema = z
  .object({
    name: z.string().min(1).meta({ description: "Source's display Name." }),
    slug: z
      .string()
      .regex(/^[-a-zA-Z0-9_]+$/)
      .min(1)
      .meta({ description: 'Internal source name, used in URLs.' }),
    enabled: z.boolean().exactOptional(),
    promoted: z
      .boolean()
      .meta({
        description:
          'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
      })
      .exactOptional(),
    authentication_flow: z
      .uuid()
      .nullable()
      .meta({ description: 'Flow to use when authenticating existing users.' })
      .exactOptional(),
    enrollment_flow: z
      .uuid()
      .nullable()
      .meta({ description: 'Flow to use when enrolling new users.' })
      .exactOptional(),
    user_property_mappings: z.array(z.uuid()).exactOptional(),
    group_property_mappings: z.array(z.uuid()).exactOptional(),
    policy_engine_mode: PolicyEngineModeSchema.exactOptional(),
    user_matching_mode: UserMatchingModeEnumSchema.meta({
      description:
        'How the source determines if an existing user should be authenticated or a new user enrolled.',
    }).exactOptional(),
    user_path_template: z.string().min(1).exactOptional(),
    icon: z.string().exactOptional(),
    group_matching_mode: GroupMatchingModeEnumSchema.meta({
      description:
        'How the source determines if an existing group should be used or a new group created.',
    }).exactOptional(),
    pre_authentication_flow: z.uuid().meta({ description: 'Flow used before authentication.' }),
    issuer_override: z
      .string()
      .meta({ description: 'Also known as Entity ID. Defaults to the Metadata URL.' })
      .exactOptional(),
    sso_url: z.url().min(1).meta({ description: 'URL that the initial Login request is sent to.' }),
    slo_url: z
      .url()
      .nullable()
      .meta({ description: 'Optional URL if your IDP supports Single-Logout.' })
      .exactOptional(),
    allow_idp_initiated: z
      .boolean()
      .meta({
        description:
          'Allows authentication flows initiated by the IdP. This can be a security risk, as no validation of the request ID is done.',
      })
      .exactOptional(),
    force_authn: z
      .boolean()
      .meta({
        description:
          'When enabled, the IdP will re-authenticate the user even if a session exists.',
      })
      .exactOptional(),
    name_id_policy: SAMLNameIDPolicyEnumSchema.meta({
      description:
        'Format of the NameID Policy sent to the IdP. Select Unspecified to let the IdP choose the format of the NameID it returns.',
    }).exactOptional(),
    binding_type: BindingTypeEnumSchema.exactOptional(),
    verification_kp: z
      .uuid()
      .nullable()
      .meta({
        description:
          "When selected, incoming assertion's Signatures will be validated against this certificate. To allow unsigned Requests, leave on default.",
      })
      .exactOptional(),
    signing_kp: z
      .uuid()
      .nullable()
      .meta({
        description: 'Keypair used to sign outgoing Responses going to the Identity Provider.',
      })
      .exactOptional(),
    digest_algorithm: DigestAlgorithmEnumSchema.exactOptional(),
    signature_algorithm: SignatureAlgorithmEnumSchema.exactOptional(),
    temporary_user_delete_after: z
      .string()
      .min(1)
      .meta({
        description:
          "Time offset when temporary users should be deleted. This only applies if your IDP uses the NameID Format 'transient', and the user doesn't log out manually. (Format: hours=1;minutes=2;seconds=3).",
      })
      .exactOptional(),
    encryption_kp: z
      .uuid()
      .nullable()
      .meta({
        description:
          'When selected, incoming assertions are encrypted by the IdP using the public key of the encryption keypair. The assertion is decrypted by the SP using the the private key.',
      })
      .exactOptional(),
    signed_assertion: z.boolean().exactOptional(),
    signed_response: z.boolean().exactOptional(),
  })
  .meta({ description: 'SAMLSource Serializer' })
  .meta({ ref: 'SAMLSourceRequest' })

export type SAMLSourceRequest = z.infer<typeof SAMLSourceRequestSchema>

export const SCIMMappingRequestSchema = z
  .object({
    managed: z
      .string()
      .min(1)
      .nullable()
      .meta({
        description:
          'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
      })
      .exactOptional(),
    name: z.string().min(1),
    expression: z.string().min(1),
  })
  .meta({ description: 'SCIMMapping Serializer' })
  .meta({ ref: 'SCIMMappingRequest' })

export type SCIMMappingRequest = z.infer<typeof SCIMMappingRequestSchema>

export const SCIMProviderGroupRequestSchema = z
  .object({ scim_id: z.string().min(1), group: z.uuid(), provider: z.int() })
  .meta({ description: 'SCIMProviderGroup Serializer' })
  .meta({ ref: 'SCIMProviderGroupRequest' })

export type SCIMProviderGroupRequest = z.infer<typeof SCIMProviderGroupRequestSchema>

export const SCIMProviderRequestSchema = z
  .object({
    name: z.string().min(1),
    property_mappings: z.array(z.uuid()).exactOptional(),
    property_mappings_group: z
      .array(z.uuid())
      .meta({ description: 'Property mappings used for group creation/updating.' })
      .exactOptional(),
    url: z.string().min(1).meta({ description: 'Base URL to SCIM requests, usually ends in /v2' }),
    verify_certificates: z.boolean().exactOptional(),
    token: z
      .string()
      .meta({ description: 'Authentication token', writeOnly: true })
      .exactOptional(),
    auth_mode: SCIMAuthenticationModeEnumSchema.exactOptional(),
    auth_basic_user: z
      .string()
      .meta({ description: 'Username used for Basic authentication' })
      .exactOptional(),
    auth_basic_password: z
      .string()
      .meta({ description: 'Password used for Basic authentication', writeOnly: true })
      .exactOptional(),
    auth_oauth: z
      .uuid()
      .nullable()
      .meta({ description: 'OAuth Source used for authentication' })
      .exactOptional(),
    auth_oauth_params: z
      .record(z.string(), z.any())
      .meta({ description: 'Additional OAuth parameters, such as grant_type' })
      .exactOptional(),
    compatibility_mode: CompatibilityModeEnumSchema.meta({
      description: 'Alter authentik behavior for vendor-specific SCIM implementations.',
    }).exactOptional(),
    service_provider_config_cache_timeout: z
      .string()
      .min(1)
      .meta({
        description:
          'Cache duration for ServiceProviderConfig responses. Set minutes=0 to disable.',
      })
      .exactOptional(),
    exclude_users_service_account: z.boolean().exactOptional(),
    sync_page_size: z
      .int()
      .min(1)
      .max(2147483647)
      .meta({ description: 'Controls the number of objects synced in a single task' })
      .exactOptional(),
    sync_page_timeout: z
      .string()
      .min(1)
      .meta({ description: 'Timeout for synchronization of a single page' })
      .exactOptional(),
    discovery_enabled: z
      .boolean()
      .meta({
        description:
          'When enabled, authentik will attempt to discover existing resources in the remote system.',
      })
      .exactOptional(),
    group_filters: z
      .array(z.uuid())
      .meta({ description: 'Group filters used to define sync-scope for groups.' })
      .exactOptional(),
    dry_run: z
      .boolean()
      .meta({
        description:
          'When enabled, provider will not modify or create objects in the remote system.',
      })
      .exactOptional(),
  })
  .meta({ description: 'SCIMProvider Serializer' })
  .meta({ ref: 'SCIMProviderRequest' })

export type SCIMProviderRequest = z.infer<typeof SCIMProviderRequestSchema>

export const SCIMProviderUserRequestSchema = z
  .object({ scim_id: z.string().min(1), user: z.int(), provider: z.int() })
  .meta({ description: 'SCIMProviderUser Serializer' })
  .meta({ ref: 'SCIMProviderUserRequest' })

export type SCIMProviderUserRequest = z.infer<typeof SCIMProviderUserRequestSchema>

export const SCIMSourceGroupRequestSchema = z
  .object({
    id: z.string().min(1).exactOptional(),
    external_id: z.string().min(1),
    group: z.uuid(),
    source: z.uuid(),
    attributes: z.record(z.string(), z.any()).exactOptional(),
  })
  .meta({ description: 'SCIMSourceGroup Serializer' })
  .meta({ ref: 'SCIMSourceGroupRequest' })

export type SCIMSourceGroupRequest = z.infer<typeof SCIMSourceGroupRequestSchema>

export const SCIMSourcePropertyMappingRequestSchema = z
  .object({
    managed: z
      .string()
      .min(1)
      .nullable()
      .meta({
        description:
          'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
      })
      .exactOptional(),
    name: z.string().min(1),
    expression: z.string().min(1),
  })
  .meta({ description: 'SCIMSourcePropertyMapping Serializer' })
  .meta({ ref: 'SCIMSourcePropertyMappingRequest' })

export type SCIMSourcePropertyMappingRequest = z.infer<
  typeof SCIMSourcePropertyMappingRequestSchema
>

export const SCIMSourceRequestSchema = z
  .object({
    name: z.string().min(1).meta({ description: "Source's display Name." }),
    slug: z
      .string()
      .regex(/^[-a-zA-Z0-9_]+$/)
      .min(1)
      .meta({ description: 'Internal source name, used in URLs.' }),
    enabled: z.boolean().exactOptional(),
    user_property_mappings: z.array(z.uuid()).exactOptional(),
    group_property_mappings: z.array(z.uuid()).exactOptional(),
    user_path_template: z.string().min(1).exactOptional(),
  })
  .meta({ description: 'SCIMSource Serializer' })
  .meta({ ref: 'SCIMSourceRequest' })

export type SCIMSourceRequest = z.infer<typeof SCIMSourceRequestSchema>

export const SCIMSourceUserRequestSchema = z
  .object({
    id: z.string().min(1).exactOptional(),
    external_id: z.string().min(1),
    user: z.int(),
    source: z.uuid(),
    attributes: z.record(z.string(), z.any()).exactOptional(),
  })
  .meta({ description: 'SCIMSourceUser Serializer' })
  .meta({ ref: 'SCIMSourceUserRequest' })

export type SCIMSourceUserRequest = z.infer<typeof SCIMSourceUserRequestSchema>

export const SMSDeviceRequestSchema = z
  .object({
    name: z
      .string()
      .min(1)
      .max(64)
      .meta({ description: 'The human-readable name of this device.' }),
  })
  .meta({ description: 'Serializer for sms authenticator devices' })
  .meta({ ref: 'SMSDeviceRequest' })

export type SMSDeviceRequest = z.infer<typeof SMSDeviceRequestSchema>

export const SSFProviderRequestSchema = z
  .object({
    name: z.string().min(1),
    signing_key: z.uuid().meta({ description: 'Key used to sign the SSF Events.' }),
    oidc_auth_providers: z.array(z.int()).exactOptional(),
    event_retention: z.string().min(1).exactOptional(),
    push_verify_certificates: z.boolean().exactOptional(),
  })
  .meta({ description: 'SSFProvider Serializer' })
  .meta({ ref: 'SSFProviderRequest' })

export type SSFProviderRequest = z.infer<typeof SSFProviderRequestSchema>

export const ScheduleRequestSchema = z
  .object({
    rel_obj_id: z.string().min(1).nullable().exactOptional(),
    crontab: z.string().min(1).meta({ description: 'When to schedule tasks' }),
    paused: z.boolean().meta({ description: 'Pause this schedule' }).exactOptional(),
  })
  .meta({ ref: 'ScheduleRequest' })

export type ScheduleRequest = z.infer<typeof ScheduleRequestSchema>

export const ScopeMappingRequestSchema = z
  .object({
    managed: z
      .string()
      .min(1)
      .nullable()
      .meta({
        description:
          'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
      })
      .exactOptional(),
    name: z.string().min(1),
    expression: z.string().min(1),
    scope_name: z.string().min(1).meta({ description: 'Scope name requested by the client' }),
    description: z
      .string()
      .meta({
        description:
          "Description shown to the user when consenting. If left empty, the user won't be informed.",
      })
      .exactOptional(),
  })
  .meta({ description: 'ScopeMapping Serializer' })
  .meta({ ref: 'ScopeMappingRequest' })

export type ScopeMappingRequest = z.infer<typeof ScopeMappingRequestSchema>

export const ServerLogRequestSchema = z
  .object({ message: z.string().min(1) })
  .meta({ description: "Base serializer class which doesn't implement create/update methods" })
  .meta({ ref: 'ServerLogRequest' })

export type ServerLogRequest = z.infer<typeof ServerLogRequestSchema>

export const ServiceConnectionStateSchema = z
  .object({
    healthy: z.boolean().meta({ readOnly: true }),
    version: z.string().meta({ readOnly: true }),
  })
  .meta({ description: 'Serializer for Service connection state' })
  .meta({ ref: 'ServiceConnectionState' })

export type ServiceConnectionState = z.infer<typeof ServiceConnectionStateSchema>

export const UserSelfGroupsSchema = z
  .object({ name: z.string().meta({ readOnly: true }), pk: z.string().meta({ readOnly: true }) })
  .meta({ ref: 'UserSelfGroups' })

export type UserSelfGroups = z.infer<typeof UserSelfGroupsSchema>

export const UserSelfRolesSchema = z
  .object({ name: z.string().meta({ readOnly: true }), pk: z.string().meta({ readOnly: true }) })
  .meta({ ref: 'UserSelfRoles' })

export type UserSelfRoles = z.infer<typeof UserSelfRolesSchema>

export const UserSelfSchema = z
  .object({
    pk: z.int().meta({ readOnly: true }),
    username: z
      .string()
      .regex(/^[\w.@+-]+$/)
      .max(150)
      .meta({
        description: 'Required. 150 characters or fewer. Letters, digits and @/./+/-/_ only.',
      }),
    name: z.string().meta({ description: "User's display name." }),
    is_active: z
      .boolean()
      .meta({
        description:
          'Designates whether this user should be treated as active. Unselect this instead of deleting accounts.',
        readOnly: true,
      }),
    is_superuser: z.boolean().meta({ readOnly: true }),
    is_current: z
      .boolean()
      .meta({
        description: 'Return whether this user owns the current browser session.',
        readOnly: true,
      }),
    groups: z.array(UserSelfGroupsSchema).meta({ readOnly: true }),
    roles: z.array(UserSelfRolesSchema).meta({ readOnly: true }),
    email: z.email().max(254).exactOptional(),
    avatar: z
      .string()
      .meta({
        description: "User's avatar, either a http/https URL or a data URI",
        readOnly: true,
      }),
    uid: z.string().meta({ readOnly: true }),
    settings: z
      .record(z.string(), z.any())
      .meta({
        description: 'Get user settings with brand and group settings applied',
        readOnly: true,
      }),
    type: UserTypeEnumSchema.exactOptional(),
    system_permissions: z
      .array(z.string())
      .meta({ description: 'Get all system permissions assigned to the user', readOnly: true }),
  })
  .meta({ description: 'User Serializer for information a user can retrieve about themselves' })
  .meta({ ref: 'UserSelf' })

export type UserSelf = z.infer<typeof UserSelfSchema>

export const SessionUserSchema = z
  .object({
    user: UserSelfSchema,
    original: UserSelfSchema.exactOptional(),
    users: z.array(UserSelfSchema),
  })
  .meta({
    description:
      'Response for the /user/me endpoint, returns the currently active user (as `user` property)\nand, if this user is being impersonated, the original user in the `original` property.',
  })
  .meta({ ref: 'SessionUser' })

export type SessionUser = z.infer<typeof SessionUserSchema>

export const SettingsSchema = z
  .object({
    avatars: z
      .string()
      .meta({ description: 'Configure how authentik should show avatars for users.' })
      .exactOptional(),
    base_url: z
      .url()
      .meta({
        description:
          'Configure the base URL under which this authentik instance is reachable, e.g. https://authentik.company',
      })
      .exactOptional(),
    default_user_change_name: z
      .boolean()
      .meta({ description: 'Enable the ability for users to change their name.' })
      .exactOptional(),
    default_user_change_email: z
      .boolean()
      .meta({ description: 'Enable the ability for users to change their email address.' })
      .exactOptional(),
    default_user_change_username: z
      .boolean()
      .meta({ description: 'Enable the ability for users to change their username.' })
      .exactOptional(),
    event_retention: z
      .string()
      .meta({
        description:
          'Events will be deleted after this duration.(Format: weeks=3;days=2;hours=3,seconds=2).',
      })
      .exactOptional(),
    reputation_lower_limit: z
      .int()
      .min(-2147483648)
      .max(0)
      .meta({ description: 'Reputation cannot decrease lower than this value. Zero or negative.' })
      .exactOptional(),
    reputation_upper_limit: z
      .int()
      .min(0)
      .max(2147483647)
      .meta({ description: 'Reputation cannot increase higher than this value. Zero or positive.' })
      .exactOptional(),
    footer_links: z.any().exactOptional(),
    gdpr_compliance: z
      .boolean()
      .meta({
        description:
          "When enabled, all the events caused by a user will be deleted upon the user's deletion.",
      })
      .exactOptional(),
    impersonation: z
      .boolean()
      .meta({ description: 'Globally enable/disable impersonation.' })
      .exactOptional(),
    impersonation_require_reason: z
      .boolean()
      .meta({ description: 'Require administrators to provide a reason for impersonating a user.' })
      .exactOptional(),
    default_token_duration: z
      .string()
      .meta({ description: 'Default token duration' })
      .exactOptional(),
    default_token_length: z
      .int()
      .min(1)
      .max(2147483647)
      .meta({ description: 'Default token length' })
      .exactOptional(),
    pagination_default_page_size: z
      .int()
      .min(0)
      .max(2147483647)
      .meta({ description: 'Default page size for API responses, if no size was requested.' })
      .exactOptional(),
    pagination_max_page_size: z
      .int()
      .min(0)
      .max(2147483647)
      .meta({ description: 'Maximum page size' })
      .exactOptional(),
    flags: z.object({
      core_default_app_access: z
        .boolean()
        .meta({ description: 'Applications with no policies bound can be accessed by any user.' }),
      enterprise_audit_include_expanded_diff: z
        .boolean()
        .meta({
          description:
            'Include additional information in audit logs, may incur a performance penalty.',
        }),
      flows_continuous_login: z
        .boolean()
        .meta({
          description:
            'Upon successful authentication, re-start authentication in other open tabs.',
        }),
      rbac_custom_permissions: z
        .boolean()
        .meta({
          description:
            'Let permission checks decide API access. While enabled, every API request costs an additional database query.',
        }),
    }),
  })
  .meta({ description: 'Settings Serializer' })
  .meta({ ref: 'Settings' })

export type Settings = z.infer<typeof SettingsSchema>

export const SettingsRequestSchema = z
  .object({
    avatars: z
      .string()
      .min(1)
      .meta({ description: 'Configure how authentik should show avatars for users.' })
      .exactOptional(),
    base_url: z
      .url()
      .min(1)
      .meta({
        description:
          'Configure the base URL under which this authentik instance is reachable, e.g. https://authentik.company',
      })
      .exactOptional(),
    default_user_change_name: z
      .boolean()
      .meta({ description: 'Enable the ability for users to change their name.' })
      .exactOptional(),
    default_user_change_email: z
      .boolean()
      .meta({ description: 'Enable the ability for users to change their email address.' })
      .exactOptional(),
    default_user_change_username: z
      .boolean()
      .meta({ description: 'Enable the ability for users to change their username.' })
      .exactOptional(),
    event_retention: z
      .string()
      .min(1)
      .meta({
        description:
          'Events will be deleted after this duration.(Format: weeks=3;days=2;hours=3,seconds=2).',
      })
      .exactOptional(),
    reputation_lower_limit: z
      .int()
      .min(-2147483648)
      .max(0)
      .meta({ description: 'Reputation cannot decrease lower than this value. Zero or negative.' })
      .exactOptional(),
    reputation_upper_limit: z
      .int()
      .min(0)
      .max(2147483647)
      .meta({ description: 'Reputation cannot increase higher than this value. Zero or positive.' })
      .exactOptional(),
    footer_links: z.any().exactOptional(),
    gdpr_compliance: z
      .boolean()
      .meta({
        description:
          "When enabled, all the events caused by a user will be deleted upon the user's deletion.",
      })
      .exactOptional(),
    impersonation: z
      .boolean()
      .meta({ description: 'Globally enable/disable impersonation.' })
      .exactOptional(),
    impersonation_require_reason: z
      .boolean()
      .meta({ description: 'Require administrators to provide a reason for impersonating a user.' })
      .exactOptional(),
    default_token_duration: z
      .string()
      .min(1)
      .meta({ description: 'Default token duration' })
      .exactOptional(),
    default_token_length: z
      .int()
      .min(1)
      .max(2147483647)
      .meta({ description: 'Default token length' })
      .exactOptional(),
    pagination_default_page_size: z
      .int()
      .min(0)
      .max(2147483647)
      .meta({ description: 'Default page size for API responses, if no size was requested.' })
      .exactOptional(),
    pagination_max_page_size: z
      .int()
      .min(0)
      .max(2147483647)
      .meta({ description: 'Maximum page size' })
      .exactOptional(),
    flags: z.object({
      core_default_app_access: z
        .boolean()
        .meta({ description: 'Applications with no policies bound can be accessed by any user.' }),
      enterprise_audit_include_expanded_diff: z
        .boolean()
        .meta({
          description:
            'Include additional information in audit logs, may incur a performance penalty.',
        }),
      flows_continuous_login: z
        .boolean()
        .meta({
          description:
            'Upon successful authentication, re-start authentication in other open tabs.',
        }),
      rbac_custom_permissions: z
        .boolean()
        .meta({
          description:
            'Let permission checks decide API access. While enabled, every API request costs an additional database query.',
        }),
    }),
  })
  .meta({ description: 'Settings Serializer' })
  .meta({ ref: 'SettingsRequest' })

export type SettingsRequest = z.infer<typeof SettingsRequestSchema>

export const SourceStageRequestSchema = z
  .object({
    name: z.string().min(1),
    source: z.uuid(),
    resume_timeout: z
      .string()
      .min(1)
      .meta({
        description:
          'Amount of time a user can take to return from the source to continue the flow (Format: hours=-1;minutes=-2;seconds=-3)',
      })
      .exactOptional(),
    resume_on_match_failures: z
      .array(ResumeOnMatchFailuresEnumSchema)
      .meta({ description: 'Source matching failure reasons for which the flow should resume.' })
      .exactOptional(),
  })
  .meta({ description: 'SourceStage Serializer' })
  .meta({ ref: 'SourceStageRequest' })

export type SourceStageRequest = z.infer<typeof SourceStageRequestSchema>

export const StaticDeviceRequestSchema = z
  .object({
    name: z
      .string()
      .min(1)
      .max(64)
      .meta({ description: 'The human-readable name of this device.' }),
  })
  .meta({ description: 'Serializer for static authenticator devices' })
  .meta({ ref: 'StaticDeviceRequest' })

export type StaticDeviceRequest = z.infer<typeof StaticDeviceRequestSchema>

export const SyncObjectModelEnumSchema = z
  .enum(['authentik.core.models.User', 'authentik.core.models.Group'])
  .meta({ ref: 'SyncObjectModelEnum' })

export type SyncObjectModelEnum = z.infer<typeof SyncObjectModelEnumSchema>

export const SyncObjectRequestSchema = z
  .object({
    sync_object_model: SyncObjectModelEnumSchema,
    sync_object_id: z.string().min(1),
    override_dry_run: z.boolean().default(false).exactOptional(),
  })
  .meta({ description: 'Sync object serializer' })
  .meta({ ref: 'SyncObjectRequest' })

export type SyncObjectRequest = z.infer<typeof SyncObjectRequestSchema>

export const SyncObjectResultSchema = z
  .object({ messages: z.array(LogEventSchema).meta({ readOnly: true }) })
  .meta({ description: 'Result of a single object sync' })
  .meta({ ref: 'SyncObjectResult' })

export type SyncObjectResult = z.infer<typeof SyncObjectResultSchema>

export const SyncStatusSchema = z
  .object({
    is_running: z.boolean(),
    last_successful_sync: z.iso.datetime({ offset: true }).exactOptional(),
    last_sync_status: TaskAggregatedStatusEnumSchema.exactOptional(),
  })
  .meta({ description: 'Provider/source sync status' })
  .meta({ ref: 'SyncStatus' })

export type SyncStatus = z.infer<typeof SyncStatusSchema>

export const SystemInfoSchema = z
  .object({
    http_headers: z
      .record(z.string(), z.string())
      .meta({ description: 'Get HTTP Request headers', readOnly: true }),
    http_host: z.string().meta({ description: 'Get HTTP host', readOnly: true }),
    http_is_secure: z.boolean().meta({ description: 'Get HTTP Secure flag', readOnly: true }),
    runtime: z
      .object({
        python_version: z.string(),
        environment: z.string(),
        architecture: z.string(),
        platform: z.string(),
        uname: z.string(),
        openssl_version: z.string(),
        openssl_fips_enabled: z.boolean().nullable(),
        authentik_version: z.string(),
      })
      .meta({ description: 'Get versions', readOnly: true }),
    brand: z.string().meta({ description: 'Currently active brand', readOnly: true }),
    server_time: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Current server time', readOnly: true }),
    embedded_outpost_disabled: z
      .boolean()
      .meta({ description: 'Whether the embedded outpost is disabled', readOnly: true }),
    embedded_outpost_host: z
      .string()
      .meta({ description: 'Get the FQDN configured on the embedded outpost', readOnly: true }),
    base_url: z
      .string()
      .meta({ description: 'Configured external base URL. Can be empty', readOnly: true }),
    postgresql: z
      .object({
        version: z.string(),
        jit: z.string(),
        jit_source: z.string(),
        ssl: z.boolean(),
        ssl_version: z.string().nullable(),
        ssl_cipher: z.string().nullable(),
      })
      .nullable()
      .meta({
        description: "PostgreSQL information for this request's database connection",
        readOnly: true,
      }),
  })
  .meta({ description: 'Get system information.' })
  .meta({ ref: 'SystemInfo' })

export type SystemInfo = z.infer<typeof SystemInfoSchema>

export const TOTPDeviceRequestSchema = z
  .object({
    name: z
      .string()
      .min(1)
      .max(64)
      .meta({ description: 'The human-readable name of this device.' }),
  })
  .meta({ description: 'Serializer for totp authenticator devices' })
  .meta({ ref: 'TOTPDeviceRequest' })

export type TOTPDeviceRequest = z.infer<typeof TOTPDeviceRequestSchema>

export const TelegramAuthRequestSchema = z
  .object({
    id: z.int(),
    first_name: z.string().min(1).max(255).exactOptional(),
    last_name: z.string().min(1).max(255).exactOptional(),
    username: z.string().min(1).max(255).exactOptional(),
    photo_url: z.url().min(1).exactOptional(),
    auth_date: z.int(),
    hash: z.string().min(1).max(64),
  })
  .meta({ ref: 'TelegramAuthRequest' })

export type TelegramAuthRequest = z.infer<typeof TelegramAuthRequestSchema>

export const TelegramSourcePropertyMappingRequestSchema = z
  .object({
    managed: z
      .string()
      .min(1)
      .nullable()
      .meta({
        description:
          'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
      })
      .exactOptional(),
    name: z.string().min(1),
    expression: z.string().min(1),
  })
  .meta({ description: 'TelegramSourcePropertyMapping Serializer' })
  .meta({ ref: 'TelegramSourcePropertyMappingRequest' })

export type TelegramSourcePropertyMappingRequest = z.infer<
  typeof TelegramSourcePropertyMappingRequestSchema
>

export const TelegramSourceRequestSchema = z
  .object({
    name: z.string().min(1).meta({ description: "Source's display Name." }),
    slug: z
      .string()
      .regex(/^[-a-zA-Z0-9_]+$/)
      .min(1)
      .meta({ description: 'Internal source name, used in URLs.' }),
    enabled: z.boolean().exactOptional(),
    promoted: z
      .boolean()
      .meta({
        description:
          'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
      })
      .exactOptional(),
    authentication_flow: z
      .uuid()
      .nullable()
      .meta({ description: 'Flow to use when authenticating existing users.' })
      .exactOptional(),
    enrollment_flow: z
      .uuid()
      .nullable()
      .meta({ description: 'Flow to use when enrolling new users.' })
      .exactOptional(),
    user_property_mappings: z.array(z.uuid()).exactOptional(),
    group_property_mappings: z.array(z.uuid()).exactOptional(),
    policy_engine_mode: PolicyEngineModeSchema.exactOptional(),
    user_matching_mode: UserMatchingModeEnumSchema.meta({
      description:
        'How the source determines if an existing user should be authenticated or a new user enrolled.',
    }).exactOptional(),
    user_path_template: z.string().min(1).exactOptional(),
    icon: z.string().exactOptional(),
    bot_username: z.string().min(1).meta({ description: 'Telegram bot username' }),
    bot_token: z.string().min(1).meta({ description: 'Telegram bot token', writeOnly: true }),
    request_message_access: z
      .boolean()
      .meta({ description: 'Request access to send messages from your bot.' })
      .exactOptional(),
    pre_authentication_flow: z.uuid().meta({ description: 'Flow used before authentication.' }),
  })
  .meta({ description: 'Source Serializer' })
  .meta({ ref: 'TelegramSourceRequest' })

export type TelegramSourceRequest = z.infer<typeof TelegramSourceRequestSchema>

export const TokenRequestSchema = z
  .object({
    managed: z
      .string()
      .min(1)
      .nullable()
      .meta({
        description:
          'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
      })
      .exactOptional(),
    identifier: z
      .string()
      .regex(/^[-a-zA-Z0-9_]+$/)
      .min(1)
      .max(255),
    intent: IntentEnumSchema.exactOptional(),
    user: z.int().exactOptional(),
    description: z.string().exactOptional(),
    expires: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    expiring: z.boolean().exactOptional(),
  })
  .meta({ description: 'Token Serializer' })
  .meta({ ref: 'TokenRequest' })

export type TokenRequest = z.infer<typeof TokenRequestSchema>

export const TokenSetKeyRequestSchema = z
  .object({ key: z.string().min(1) })
  .meta({ description: "Set token's key" })
  .meta({ ref: 'TokenSetKeyRequest' })

export type TokenSetKeyRequest = z.infer<typeof TokenSetKeyRequestSchema>

export const TokenViewSchema = z
  .object({ key: z.string().meta({ readOnly: true }) })
  .meta({ description: "Show token's current key" })
  .meta({ ref: 'TokenView' })

export type TokenView = z.infer<typeof TokenViewSchema>

export const WSFederationProviderRequestSchema = z
  .object({
    name: z.string().min(1),
    authentication_flow: z
      .uuid()
      .nullable()
      .meta({
        description:
          'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
      })
      .exactOptional(),
    authorization_flow: z.uuid().meta({ description: 'Flow used when authorizing this provider.' }),
    invalidation_flow: z
      .uuid()
      .meta({ description: 'Flow used ending the session from a provider.' }),
    property_mappings: z.array(z.uuid()).exactOptional(),
    reply_url: z.url().min(1),
    wtrealm: z.string().min(1),
    assertion_valid_not_before: z
      .string()
      .min(1)
      .meta({
        description:
          'Assertion valid not before current time + this value (Format: hours=-1;minutes=-2;seconds=-3).',
      })
      .exactOptional(),
    assertion_valid_not_on_or_after: z
      .string()
      .min(1)
      .meta({
        description:
          'Assertion not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
      })
      .exactOptional(),
    session_valid_not_on_or_after: z
      .string()
      .min(1)
      .meta({
        description:
          'Session not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
      })
      .exactOptional(),
    name_id_mapping: z
      .uuid()
      .nullable()
      .meta({
        description:
          'Configure how the NameID value will be created. When left empty, the NameIDPolicy of the incoming request will be considered',
      })
      .exactOptional(),
    authn_context_class_ref_mapping: z
      .uuid()
      .nullable()
      .meta({
        description:
          'Configure how the AuthnContextClassRef value will be created. When left empty, the AuthnContextClassRef will be set based on which authentication methods the user used to authenticate.',
      })
      .exactOptional(),
    saml_version: WSFedSAMLVersionEnumSchema.meta({
      description:
        'SAML assertion version to issue in the security token. Microsoft Entra ID and classic ADFS-style relying parties typically require SAML 1.1.',
    }).exactOptional(),
    digest_algorithm: DigestAlgorithmEnumSchema.exactOptional(),
    signature_algorithm: SignatureAlgorithmEnumSchema.exactOptional(),
    signing_kp: z
      .uuid()
      .nullable()
      .meta({
        description: 'Keypair used to sign outgoing Responses going to the Service Provider.',
      })
      .exactOptional(),
    encryption_kp: z
      .uuid()
      .nullable()
      .meta({
        description:
          'When selected, incoming assertions are encrypted by the IdP using the public key of the encryption keypair. The assertion is decrypted by the SP using the the private key.',
      })
      .exactOptional(),
    encryption_algorithm: EncryptionAlgorithmEnumSchema.meta({
      description: 'Block cipher used to encrypt the assertion.',
    }).exactOptional(),
    sign_assertion: z.boolean().exactOptional(),
    sign_logout_request: z.boolean().exactOptional(),
    default_name_id_policy: SAMLNameIDPolicyEnumSchema.exactOptional(),
  })
  .meta({ description: 'WSFederationProvider Serializer' })
  .meta({ ref: 'WSFederationProviderRequest' })

export type WSFederationProviderRequest = z.infer<typeof WSFederationProviderRequestSchema>

export const ModelRequestSchema = z
  .xor([
    z.intersection(
      GoogleWorkspaceProviderRequestSchema,
      z.object({
        provider_model: z.literal('authentik_providers_google_workspace.googleworkspaceprovider'),
      }),
    ),
    z.intersection(
      LDAPProviderRequestSchema,
      z.object({ provider_model: z.literal('authentik_providers_ldap.ldapprovider') }),
    ),
    z.intersection(
      MicrosoftEntraProviderRequestSchema,
      z.object({
        provider_model: z.literal('authentik_providers_microsoft_entra.microsoftentraprovider'),
      }),
    ),
    z.intersection(
      OAuth2ProviderRequestSchema,
      z.object({ provider_model: z.literal('authentik_providers_oauth2.oauth2provider') }),
    ),
    z.intersection(
      ProxyProviderRequestSchema,
      z.object({ provider_model: z.literal('authentik_providers_proxy.proxyprovider') }),
    ),
    z.intersection(
      RACProviderRequestSchema,
      z.object({ provider_model: z.literal('authentik_providers_rac.racprovider') }),
    ),
    z.intersection(
      RadiusProviderRequestSchema,
      z.object({ provider_model: z.literal('authentik_providers_radius.radiusprovider') }),
    ),
    z.intersection(
      SAMLProviderRequestSchema,
      z.object({ provider_model: z.literal('authentik_providers_saml.samlprovider') }),
    ),
    z.intersection(
      SCIMProviderRequestSchema,
      z.object({ provider_model: z.literal('authentik_providers_scim.scimprovider') }),
    ),
    z.intersection(
      SSFProviderRequestSchema,
      z.object({ provider_model: z.literal('authentik_providers_ssf.ssfprovider') }),
    ),
    z.intersection(
      WSFederationProviderRequestSchema,
      z.object({
        provider_model: z.literal('authentik_providers_ws_federation.wsfederationprovider'),
      }),
    ),
  ])
  .meta({ ref: 'modelRequest' })

export type ModelRequest = z.infer<typeof ModelRequestSchema>

export const TransactionPolicyBindingRequestSchema = z
  .object({
    policy: z.uuid().nullable().exactOptional(),
    group: z.uuid().nullable().exactOptional(),
    user: z.int().nullable().exactOptional(),
    negate: z
      .boolean()
      .meta({ description: 'Negates the outcome of the policy. Messages are unaffected.' })
      .exactOptional(),
    enabled: z.boolean().exactOptional(),
    dry_run: z
      .boolean()
      .meta({ description: 'Execute the policy but ignore its result.' })
      .exactOptional(),
    order: z.int().min(-2147483648).max(2147483647),
    timeout: z
      .int()
      .min(0)
      .max(2147483647)
      .meta({ description: 'Timeout after which Policy execution is terminated.' })
      .exactOptional(),
    failure_result: z
      .boolean()
      .meta({ description: 'Result if the Policy execution fails.' })
      .exactOptional(),
  })
  .meta({
    description:
      'PolicyBindingSerializer which does not require target as target is set implicitly',
  })
  .meta({ ref: 'TransactionPolicyBindingRequest' })

export type TransactionPolicyBindingRequest = z.infer<typeof TransactionPolicyBindingRequestSchema>

export const TransactionApplicationRequestSchema = z
  .object({
    app: ApplicationRequestSchema,
    provider_model: ProviderModelEnumSchema,
    provider: ModelRequestSchema,
    policy_bindings: z.array(TransactionPolicyBindingRequestSchema).exactOptional(),
  })
  .meta({ description: 'Serializer for creating a provider and an application in one transaction' })
  .meta({ ref: 'TransactionApplicationRequest' })

export type TransactionApplicationRequest = z.infer<typeof TransactionApplicationRequestSchema>

export const TransactionApplicationResponseSchema = z
  .object({ applied: z.boolean(), logs: z.array(z.string()) })
  .meta({ description: 'Transactional creation response' })
  .meta({ ref: 'TransactionApplicationResponse' })

export type TransactionApplicationResponse = z.infer<typeof TransactionApplicationResponseSchema>

export const TypeCreateSchema = z
  .object({
    name: z.string(),
    description: z.string(),
    component: z.string(),
    model_name: z.string(),
    icon_url: z.string().exactOptional(),
    icon_themed_urls: ThemedUrlsSchema.nullable().exactOptional(),
    requires_enterprise: z.boolean().default(false).exactOptional(),
    deprecated: z.boolean().default(false).exactOptional(),
  })
  .meta({ description: 'Types of an object that can be created' })
  .meta({ ref: 'TypeCreate' })

export type TypeCreate = z.infer<typeof TypeCreateSchema>

export const UniquePasswordPolicyRequestSchema = z
  .object({
    name: z.string().min(1),
    execution_logging: z
      .boolean()
      .meta({
        description:
          'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
      })
      .exactOptional(),
    password_field: z
      .string()
      .min(1)
      .meta({
        description: 'Field key to check, field keys defined in Prompt stages are available.',
      })
      .exactOptional(),
    num_historical_passwords: z
      .int()
      .min(0)
      .max(2147483647)
      .meta({ description: 'Number of passwords to check against.' })
      .exactOptional(),
  })
  .meta({ description: 'Password Uniqueness Policy Serializer' })
  .meta({ ref: 'UniquePasswordPolicyRequest' })

export type UniquePasswordPolicyRequest = z.infer<typeof UniquePasswordPolicyRequestSchema>

export const UpdateVersionReasonSchema = z
  .enum(['bugfix', 'feature', 'security', 'other'])
  .meta({ description: 'Reason why an authentik update was released' })
  .meta({ ref: 'UpdateVersionReason' })

export type UpdateVersionReason = z.infer<typeof UpdateVersionReasonSchema>

export const UpdateVersionInfoSchema = z
  .object({
    version: z.string(),
    changelog: z.string(),
    changelog_url: z.url().min(1).max(2083),
    reason: UpdateVersionReasonSchema,
    valid: z.boolean().default(true).exactOptional(),
  })
  .meta({ ref: 'UpdateVersionInfo' })

export type UpdateVersionInfo = z.infer<typeof UpdateVersionInfoSchema>

export const UsageEnumSchema = z.literal('media').meta({ ref: 'UsageEnum' })

export type UsageEnum = z.infer<typeof UsageEnumSchema>

export const UsedByActionEnumSchema = z
  .enum(['cascade', 'cascade_many', 'set_null', 'set_default', 'left_dangling'])
  .meta({ ref: 'UsedByActionEnum' })

export type UsedByActionEnum = z.infer<typeof UsedByActionEnumSchema>

export const UsedBySchema = z
  .object({
    app: z.string(),
    model_name: z.string(),
    pk: z.string(),
    name: z.string(),
    action: UsedByActionEnumSchema,
  })
  .meta({ description: 'A list of all objects referencing the queried object' })
  .meta({ ref: 'UsedBy' })

export type UsedBy = z.infer<typeof UsedBySchema>

export const UserAccountLockdownRequestSchema = z
  .object({
    user: z
      .int()
      .nullable()
      .meta({ description: 'User to lock. If omitted, locks the current user (self-service).' })
      .exactOptional(),
  })
  .meta({ description: 'Choose the target account before starting the lockdown flow.' })
  .meta({ ref: 'UserAccountLockdownRequest' })

export type UserAccountLockdownRequest = z.infer<typeof UserAccountLockdownRequestSchema>

export const UserAccountRequestSchema = z
  .object({ pk: z.int() })
  .meta({ description: 'Account adding/removing operations' })
  .meta({ ref: 'UserAccountRequest' })

export type UserAccountRequest = z.infer<typeof UserAccountRequestSchema>

export const UserAccountSerializerForRoleRequestSchema = z
  .object({ pk: z.int() })
  .meta({ description: 'Account adding/removing operations' })
  .meta({ ref: 'UserAccountSerializerForRoleRequest' })

export type UserAccountSerializerForRoleRequest = z.infer<
  typeof UserAccountSerializerForRoleRequestSchema
>

export const UserDeleteStageRequestSchema = z
  .object({ name: z.string().min(1) })
  .meta({ description: 'UserDeleteStage Serializer' })
  .meta({ ref: 'UserDeleteStageRequest' })

export type UserDeleteStageRequest = z.infer<typeof UserDeleteStageRequestSchema>

export const UserExpirationRuleUserSchema = z
  .object({
    pk: z.int().meta({ readOnly: true }),
    username: z.string().meta({ readOnly: true }),
    name: z.string().meta({ readOnly: true }),
  })
  .meta({ description: "Base serializer class which doesn't implement create/update methods" })
  .meta({ ref: 'UserExpirationRuleUser' })

export type UserExpirationRuleUser = z.infer<typeof UserExpirationRuleUserSchema>

export const UserExpirationRulePendingPreviewSchema = z
  .object({
    id: z.uuid().meta({ readOnly: true }),
    user: UserExpirationRuleUserSchema.meta({ readOnly: true }),
    previous_action: OffboardingActionEnumSchema.meta({ readOnly: true }),
    action: OffboardingActionEnumSchema.nullable().meta({ readOnly: true }),
    previous_scheduled_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
    scheduled_at: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }),
    previous_revoke_sessions: z.boolean().meta({ readOnly: true }),
    revoke_sessions: z.boolean().nullable().meta({ readOnly: true }),
    previous_revoke_tokens: z.boolean().meta({ readOnly: true }),
    revoke_tokens: z.boolean().nullable().meta({ readOnly: true }),
  })
  .meta({ description: "Base serializer class which doesn't implement create/update methods" })
  .meta({ ref: 'UserExpirationRulePendingPreview' })

export type UserExpirationRulePendingPreview = z.infer<
  typeof UserExpirationRulePendingPreviewSchema
>

export const UserExpirationRulePendingPreviewGroupSchema = z
  .object({
    count: z.int().meta({ readOnly: true }),
    offboardings: z.array(UserExpirationRulePendingPreviewSchema).meta({ readOnly: true }),
  })
  .meta({ description: "Base serializer class which doesn't implement create/update methods" })
  .meta({ ref: 'UserExpirationRulePendingPreviewGroup' })

export type UserExpirationRulePendingPreviewGroup = z.infer<
  typeof UserExpirationRulePendingPreviewGroupSchema
>

export const UserExpirationRulePreviewSchema = z
  .object({
    count: z.int().meta({ readOnly: true }),
    users: z.array(UserExpirationRuleUserSchema).meta({ readOnly: true }),
    updated: UserExpirationRulePendingPreviewGroupSchema.meta({ readOnly: true }),
    taken_over: UserExpirationRulePendingPreviewGroupSchema.meta({ readOnly: true }),
    removed: UserExpirationRulePendingPreviewGroupSchema.meta({ readOnly: true }),
  })
  .meta({ description: "Base serializer class which doesn't implement create/update methods" })
  .meta({ ref: 'UserExpirationRulePreview' })

export type UserExpirationRulePreview = z.infer<typeof UserExpirationRulePreviewSchema>

export const UserExpirationRuleRequestSchema = z
  .object({
    pk: z.uuid().exactOptional(),
    name: z.string().min(1),
    enabled: z.boolean().exactOptional(),
    activity_basis: ActivityBasisEnumSchema.meta({
      description: 'Measure inactivity from the last login or successful user activity.',
    }).exactOptional(),
    group: z
      .uuid()
      .nullable()
      .meta({
        description:
          'Only expire members of this group (including descendant groups). Leave empty to apply to every user.',
      })
      .exactOptional(),
    user_types: z
      .array(UserTypeEnumSchema)
      .meta({
        description: 'Only expire users of these types. Service accounts are excluded by default.',
      })
      .exactOptional(),
    inactivity_duration: z
      .string()
      .min(1)
      .meta({ description: 'How long a user may be inactive before they are expired.' })
      .exactOptional(),
    action: OffboardingActionEnumSchema.exactOptional(),
    revoke_sessions: z.boolean().exactOptional(),
    revoke_tokens: z.boolean().exactOptional(),
    warn_before: z
      .string()
      .nullable()
      .meta({
        description:
          'Schedule the offboarding and notify the user this long before they expire. Leave empty to expire users without warning.',
      })
      .exactOptional(),
    notification_transports: z
      .array(z.uuid())
      .meta({
        description:
          'Select which transports should be used to warn the user. If none are selected, the notification will only be shown in the authentik UI.',
      })
      .exactOptional(),
    exclude_superusers: z
      .boolean()
      .meta({ description: 'Never expire members of a superuser group.' })
      .exactOptional(),
    policy_engine_mode: PolicyEngineModeSchema.exactOptional(),
  })
  .meta({
    description:
      'Mixin to validate that a valid enterprise license\nexists before allowing to save the object',
  })
  .meta({ ref: 'UserExpirationRuleRequest' })

export type UserExpirationRuleRequest = z.infer<typeof UserExpirationRuleRequestSchema>

export const UserKerberosSourceConnectionRequestSchema = z
  .object({ source: z.uuid(), identifier: z.string().min(1) })
  .meta({ description: 'User source connection' })
  .meta({ ref: 'UserKerberosSourceConnectionRequest' })

export type UserKerberosSourceConnectionRequest = z.infer<
  typeof UserKerberosSourceConnectionRequestSchema
>

export const UserLDAPSourceConnectionRequestSchema = z
  .object({ source: z.uuid(), identifier: z.string().min(1) })
  .meta({ description: 'User source connection' })
  .meta({ ref: 'UserLDAPSourceConnectionRequest' })

export type UserLDAPSourceConnectionRequest = z.infer<typeof UserLDAPSourceConnectionRequestSchema>

export const UserLoginStageRequestSchema = z
  .object({
    name: z.string().min(1),
    session_duration: z
      .string()
      .min(1)
      .meta({
        description:
          'Determines how long a session lasts. Default of 0 means that the sessions lasts until the browser is closed. (Format: hours=-1;minutes=-2;seconds=-3)',
      })
      .exactOptional(),
    terminate_other_sessions: z
      .boolean()
      .meta({ description: 'Terminate all other sessions of the user logging in.' })
      .exactOptional(),
    remember_me_offset: z
      .string()
      .min(1)
      .meta({
        description:
          'Offset the session will be extended by when the user picks the remember me option. Default of 0 means that the remember me option will not be shown. (Format: hours=-1;minutes=-2;seconds=-3)',
      })
      .exactOptional(),
    network_binding: NetworkBindingEnumSchema.meta({
      description: 'Bind sessions created by this stage to the configured network',
    }).exactOptional(),
    geoip_binding: GeoipBindingEnumSchema.meta({
      description: 'Bind sessions created by this stage to the configured GeoIP location',
    }).exactOptional(),
    remember_device: z
      .string()
      .min(1)
      .meta({
        description:
          'When set to a non-zero value, authentik will save a cookie with a longer expiry,to remember the device the user is logging in from. (Format: hours=-1;minutes=-2;seconds=-3)',
      })
      .exactOptional(),
  })
  .meta({ description: 'UserLoginStage Serializer' })
  .meta({ ref: 'UserLoginStageRequest' })

export type UserLoginStageRequest = z.infer<typeof UserLoginStageRequestSchema>

export const UserLogoutStageRequestSchema = z
  .object({ name: z.string().min(1) })
  .meta({ description: 'UserLogoutStage Serializer' })
  .meta({ ref: 'UserLogoutStageRequest' })

export type UserLogoutStageRequest = z.infer<typeof UserLogoutStageRequestSchema>

export const UserOAuthSourceConnectionRequestSchema = z
  .object({
    source: z.uuid(),
    identifier: z.string().min(1),
    access_token: z.string().nullable().meta({ writeOnly: true }).exactOptional(),
    expires: z.iso.datetime({ offset: true }).exactOptional(),
  })
  .meta({ description: 'User source connection' })
  .meta({ ref: 'UserOAuthSourceConnectionRequest' })

export type UserOAuthSourceConnectionRequest = z.infer<
  typeof UserOAuthSourceConnectionRequestSchema
>

export const UserOffboardingRequestSchema = z
  .object({
    user: z.int(),
    scheduled_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Absolute time at which the offboarding action is executed.' }),
    action: OffboardingActionEnumSchema.exactOptional(),
    revoke_sessions: z
      .boolean()
      .meta({ description: "Revoke all of the user's sessions when offboarding." })
      .exactOptional(),
    revoke_tokens: z
      .boolean()
      .meta({ description: "Revoke all of the user's tokens when offboarding." })
      .exactOptional(),
  })
  .meta({
    description:
      'Mixin to validate that a valid enterprise license\nexists before allowing to save the object',
  })
  .meta({ ref: 'UserOffboardingRequest' })

export type UserOffboardingRequest = z.infer<typeof UserOffboardingRequestSchema>

export const UserPasswordHashSetRequestSchema = z
  .object({
    password: z.string().min(1),
    override: z
      .boolean()
      .default(false)
      .meta({
        description:
          "Import a valid password hash even when its parameters do not match authentik's current password hashing settings.",
      })
      .exactOptional(),
  })
  .meta({ description: "Payload to set a users' password hash directly" })
  .meta({ ref: 'UserPasswordHashSetRequest' })

export type UserPasswordHashSetRequest = z.infer<typeof UserPasswordHashSetRequestSchema>

export const UserPasswordSetRequestSchema = z
  .object({ password: z.string().min(1) })
  .meta({ description: "Payload to set a users' password directly" })
  .meta({ ref: 'UserPasswordSetRequest' })

export type UserPasswordSetRequest = z.infer<typeof UserPasswordSetRequestSchema>

export const UserPathSchema = z
  .object({ paths: z.array(z.string()).meta({ readOnly: true }) })
  .meta({ ref: 'UserPath' })

export type UserPath = z.infer<typeof UserPathSchema>

export const UserPlexSourceConnectionRequestSchema = z
  .object({
    source: z.uuid(),
    identifier: z.string().min(1),
    plex_token: z.string().min(1).meta({ writeOnly: true }),
  })
  .meta({ description: 'User source connection' })
  .meta({ ref: 'UserPlexSourceConnectionRequest' })

export type UserPlexSourceConnectionRequest = z.infer<typeof UserPlexSourceConnectionRequestSchema>

export const UserRecoveryEmailRequestSchema = z
  .object({ token_duration: z.string().min(1).exactOptional(), email_stage: z.uuid() })
  .meta({ description: 'Payload to create and email a recovery link' })
  .meta({ ref: 'UserRecoveryEmailRequest' })

export type UserRecoveryEmailRequest = z.infer<typeof UserRecoveryEmailRequestSchema>

export const UserRecoveryLinkRequestSchema = z
  .object({ token_duration: z.string().min(1).exactOptional() })
  .meta({ description: 'Payload to create a recovery link' })
  .meta({ ref: 'UserRecoveryLinkRequest' })

export type UserRecoveryLinkRequest = z.infer<typeof UserRecoveryLinkRequestSchema>

export const UserRequestSchema = z
  .object({
    username: z.string().min(1).max(150),
    name: z.string().meta({ description: "User's display name." }),
    is_active: z
      .boolean()
      .meta({
        description:
          'Designates whether this user should be treated as active. Unselect this instead of deleting accounts.',
      })
      .exactOptional(),
    last_login: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    groups: z.array(z.uuid()).exactOptional(),
    roles: z.array(z.uuid()).exactOptional(),
    email: z.email().max(254).exactOptional(),
    attributes: z.record(z.string(), z.any()).exactOptional(),
    path: z.string().min(1).exactOptional(),
    type: UserTypeEnumSchema.exactOptional(),
  })
  .meta({ description: 'User Serializer' })
  .meta({ ref: 'UserRequest' })

export type UserRequest = z.infer<typeof UserRequestSchema>

export const UserSAMLSourceConnectionRequestSchema = z
  .object({ source: z.uuid(), identifier: z.string().min(1) })
  .meta({ description: 'User source connection' })
  .meta({ ref: 'UserSAMLSourceConnectionRequest' })

export type UserSAMLSourceConnectionRequest = z.infer<typeof UserSAMLSourceConnectionRequestSchema>

export const UserServiceAccountRequestSchema = z
  .object({
    name: z.string().min(1),
    create_group: z.boolean().default(false).exactOptional(),
    expiring: z.boolean().default(true).exactOptional(),
    expires: z.iso
      .datetime({ offset: true })
      .meta({ description: 'If not provided, valid for 360 days' })
      .exactOptional(),
  })
  .meta({ description: 'Payload to create a service account' })
  .meta({ ref: 'UserServiceAccountRequest' })

export type UserServiceAccountRequest = z.infer<typeof UserServiceAccountRequestSchema>

export const UserServiceAccountResponseSchema = z
  .object({
    username: z.string(),
    token: z.string(),
    user_uid: z.string(),
    user_pk: z.int(),
    group_pk: z.string().exactOptional(),
  })
  .meta({ ref: 'UserServiceAccountResponse' })

export type UserServiceAccountResponse = z.infer<typeof UserServiceAccountResponseSchema>

export const UserSettingSchema = z
  .object({
    object_uid: z.string(),
    component: z.string(),
    title: z.string(),
    configure_url: z.string().exactOptional(),
    icon_url: z.string().exactOptional(),
    icon_themed_urls: ThemedUrlsSchema.nullable().exactOptional(),
  })
  .meta({ description: 'Serializer for User settings for stages and sources' })
  .meta({ ref: 'UserSetting' })

export type UserSetting = z.infer<typeof UserSettingSchema>

export const UserSourceConnectionRequestSchema = z
  .object({ source: z.uuid(), identifier: z.string().min(1) })
  .meta({ description: 'User source connection' })
  .meta({ ref: 'UserSourceConnectionRequest' })

export type UserSourceConnectionRequest = z.infer<typeof UserSourceConnectionRequestSchema>

export const UserSwitchActionEnumSchema = z
  .enum(['add', 'switch'])
  .meta({ ref: 'UserSwitchActionEnum' })

export type UserSwitchActionEnum = z.infer<typeof UserSwitchActionEnumSchema>

export const UserSwitchRequestSchema = z
  .object({
    action: UserSwitchActionEnumSchema.default('switch').exactOptional(),
    user_pk: z.int().exactOptional(),
  })
  .meta({ description: 'Request to add or switch users in the current browser.' })
  .meta({ ref: 'UserSwitchRequest' })

export type UserSwitchRequest = z.infer<typeof UserSwitchRequestSchema>

export const UserSwitchResponseSchema = z
  .object({ redirect: z.string().meta({ readOnly: true }) })
  .meta({ description: 'Redirect returned after planning a user switch.' })
  .meta({ ref: 'UserSwitchResponse' })

export type UserSwitchResponse = z.infer<typeof UserSwitchResponseSchema>

export const UserTelegramSourceConnectionRequestSchema = z
  .object({ source: z.uuid(), identifier: z.string().min(1) })
  .meta({ description: 'User source connection' })
  .meta({ ref: 'UserTelegramSourceConnectionRequest' })

export type UserTelegramSourceConnectionRequest = z.infer<
  typeof UserTelegramSourceConnectionRequestSchema
>

export const UserWriteStageRequestSchema = z
  .object({
    name: z.string().min(1),
    user_creation_mode: UserCreationModeEnumSchema.exactOptional(),
    create_users_as_inactive: z
      .boolean()
      .meta({ description: 'When set, newly created users are inactive and cannot login.' })
      .exactOptional(),
    create_users_group: z
      .uuid()
      .nullable()
      .meta({ description: 'Optionally add newly created users to this group.' })
      .exactOptional(),
    user_type: UserTypeEnumSchema.exactOptional(),
    user_path_template: z.string().exactOptional(),
  })
  .meta({ description: 'UserWriteStage Serializer' })
  .meta({ ref: 'UserWriteStageRequest' })

export type UserWriteStageRequest = z.infer<typeof UserWriteStageRequestSchema>

export const ValidationErrorSchema = z
  .looseObject({
    non_field_errors: z.array(z.string()).exactOptional(),
    code: z.string().exactOptional(),
  })
  .refine((val) =>
    Object.entries(val).every(
      ([key, value]) =>
        ['non_field_errors', 'code'].includes(key) || z.any().safeParse(value).success,
    ),
  )
  .meta({ description: 'Validation Error' })
  .meta({ ref: 'ValidationError' })

export type ValidationError = z.infer<typeof ValidationErrorSchema>

export const VersionSchema = z
  .object({
    version_current: z.string().meta({ description: 'Get current version', readOnly: true }),
    version_latest: UpdateVersionInfoSchema.meta({ readOnly: true }),
    build_hash: z
      .string()
      .meta({
        description: 'Get build hash, if version is not latest or released',
        readOnly: true,
      }),
    outdated: z
      .boolean()
      .meta({ description: "Check if we're running the latest version", readOnly: true }),
    outpost_outdated: z
      .boolean()
      .meta({
        description: 'Check if any outpost is outdated/has a version mismatch',
        readOnly: true,
      }),
  })
  .meta({ description: 'Get running and latest version.' })
  .meta({ ref: 'Version' })

export type Version = z.infer<typeof VersionSchema>

export const VersionHistorySchema = z
  .object({
    id: z.int().meta({ readOnly: true }),
    timestamp: z.iso.datetime({ offset: true }),
    version: z.string(),
    build: z.string(),
  })
  .meta({ description: 'VersionHistory Serializer' })
  .meta({ ref: 'VersionHistory' })

export type VersionHistory = z.infer<typeof VersionHistorySchema>

export const WebAuthnDeviceRequestSchema = z
  .object({ name: z.string().min(1).max(200) })
  .meta({ description: 'Serializer for WebAuthn authenticator devices' })
  .meta({ ref: 'WebAuthnDeviceRequest' })

export type WebAuthnDeviceRequest = z.infer<typeof WebAuthnDeviceRequestSchema>

export const WorkerSchema = z
  .object({ worker_id: z.string(), version: z.string(), version_matching: z.boolean() })
  .meta({ ref: 'Worker' })

export type Worker = z.infer<typeof WorkerSchema>

export const QueryNameParamsSchema = resolver(z.string())
export const QueryPaginationOrderingParamsSchema = resolver(z.string())
export const QueryPaginationPageParamsSchema = resolver(
  z.preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int(),
  ),
)
export const QueryPaginationPageSizeParamsSchema = resolver(
  z.preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int(),
  ),
)
export const QuerySearchParamsSchema = resolver(z.string())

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
