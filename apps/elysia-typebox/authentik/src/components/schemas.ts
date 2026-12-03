import { t } from 'elysia'

export const ThemedUrlsSchema = t.Object(
  {
    light: t.Optional(t.Union([t.String(), t.Null()])),
    dark: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { description: 'Themed URLs - maps theme names to URLs for light and dark themes' },
)

export const ContextualFlowInfoLayoutEnumSchema = t.UnionEnum(
  [
    'stacked',
    'content_left',
    'content_right',
    'sidebar_left',
    'sidebar_right',
    'sidebar_left_frame_background',
    'sidebar_right_frame_background',
  ],
  { default: undefined },
)

export const FlowMessageLevelEnumSchema = t.UnionEnum(
  ['debug', 'info', 'success', 'warning', 'error'],
  { default: undefined },
)

export const FlowMessageSchema = t.Object(
  { level: FlowMessageLevelEnumSchema, message: t.String() },
  { description: 'Serializer for a django.contrib.messages message' },
)

export const ContextualFlowInfoSchema = t.Object(
  {
    title: t.Optional(t.String()),
    background: t.Optional(t.String()),
    background_themed_urls: t.Optional(t.Union([ThemedUrlsSchema, t.Null()])),
    cancel_url: t.String(),
    layout: ContextualFlowInfoLayoutEnumSchema,
    messages: t.Optional(t.Array(FlowMessageSchema)),
    continuous_login_hold: t.Optional(t.Boolean()),
  },
  { description: 'Contextual flow information for a challenge' },
)

export const ErrorDetailSchema = t.Object(
  { string: t.String(), code: t.String() },
  { description: "Serializer for rest_framework's error messages" },
)

export const AccessDeniedChallengeSchema = t.Object(
  {
    flow_info: t.Optional(ContextualFlowInfoSchema),
    component: t.Optional(t.String({ default: 'ak-stage-access-denied' })),
    response_errors: t.Optional(t.Record(t.String(), t.Array(ErrorDetailSchema))),
    pending_user: t.String(),
    pending_user_avatar: t.String(),
    error_message: t.Optional(t.String()),
  },
  { description: "Challenge when a flow's active stage calls `stage_invalid()`." },
)

export const FlowDesignationEnumSchema = t.UnionEnum(
  [
    'authentication',
    'authorization',
    'invalidation',
    'enrollment',
    'unenrollment',
    'recovery',
    'stage_configuration',
  ],
  { default: undefined },
)

export const PolicyEngineModeSchema = t.UnionEnum(['all', 'any'], { default: undefined })

export const FlowLayoutEnumSchema = t.UnionEnum(
  [
    'stacked',
    'content_left',
    'content_right',
    'sidebar_left',
    'sidebar_right',
    'sidebar_left_frame_background',
    'sidebar_right_frame_background',
  ],
  { default: undefined },
)

export const DeniedActionEnumSchema = t.UnionEnum(['message_continue', 'message', 'continue'], {
  default: undefined,
})

export const FlowSetSchema = t.Object(
  {
    pk: t.Readonly(t.String({ format: 'uuid', title: 'Flow uuid', readOnly: true })),
    policybindingmodel_ptr_id: t.Readonly(t.String({ format: 'uuid', readOnly: true })),
    name: t.String(),
    slug: t.String({ pattern: '^[-a-zA-Z0-9_]+$', description: 'Visible in the URL.' }),
    title: t.String({ description: 'Shown as the Title in Flow pages.' }),
    designation: FlowDesignationEnumSchema,
    background_url: t.Readonly(
      t.String({ description: 'Get the URL to the background image', readOnly: true }),
    ),
    policy_engine_mode: t.Optional(PolicyEngineModeSchema),
    compatibility_mode: t.Optional(
      t.Boolean({
        description:
          'Enable compatibility mode, increases compatibility with password managers on mobile devices.',
      }),
    ),
    export_url: t.Readonly(t.String({ description: 'Get export URL for flow', readOnly: true })),
    layout: t.Optional(FlowLayoutEnumSchema),
    denied_action: t.Optional(DeniedActionEnumSchema),
  },
  { description: 'Stripped down flow serializer' },
)

export const AccountLockdownStageSchema = t.Object(
  {
    pk: t.Readonly(t.String({ format: 'uuid', title: 'Stage uuid', readOnly: true })),
    name: t.String(),
    component: t.Readonly(
      t.String({
        description: 'Get object type so that we know how to edit the object',
        readOnly: true,
      }),
    ),
    verbose_name: t.Readonly(
      t.String({ description: "Return object's verbose_name", readOnly: true }),
    ),
    verbose_name_plural: t.Readonly(
      t.String({ description: "Return object's plural verbose_name", readOnly: true }),
    ),
    meta_model_name: t.Readonly(
      t.String({ description: 'Return internal model name', readOnly: true }),
    ),
    flow_set: t.Readonly(t.Array(FlowSetSchema, { readOnly: true })),
    deactivate_user: t.Optional(
      t.Boolean({ description: 'Deactivate the user account (set is_active to False)' }),
    ),
    set_unusable_password: t.Optional(
      t.Boolean({ description: 'Set an unusable password for the user' }),
    ),
    delete_sessions: t.Optional(
      t.Boolean({ description: 'Delete all active sessions for the user' }),
    ),
    revoke_tokens: t.Optional(
      t.Boolean({
        description:
          'Revoke all tokens for the user (API, app password, recovery, verification, OAuth)',
      }),
    ),
    self_service_completion_flow: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description:
            "Flow to redirect users to after self-service lockdown. This flow should not require authentication since the user's session is deleted.",
        }),
        t.Null(),
      ]),
    ),
  },
  { description: 'AccountLockdownStage Serializer' },
)

export const AccountLockdownStageRequestSchema = t.Object(
  {
    name: t.String({ minLength: 1 }),
    deactivate_user: t.Optional(
      t.Boolean({ description: 'Deactivate the user account (set is_active to False)' }),
    ),
    set_unusable_password: t.Optional(
      t.Boolean({ description: 'Set an unusable password for the user' }),
    ),
    delete_sessions: t.Optional(
      t.Boolean({ description: 'Delete all active sessions for the user' }),
    ),
    revoke_tokens: t.Optional(
      t.Boolean({
        description:
          'Revoke all tokens for the user (API, app password, recovery, verification, OAuth)',
      }),
    ),
    self_service_completion_flow: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description:
            "Flow to redirect users to after self-service lockdown. This flow should not require authentication since the user's session is deleted.",
        }),
        t.Null(),
      ]),
    ),
  },
  { description: 'AccountLockdownStage Serializer' },
)

export const ActivityBasisEnumSchema = t.UnionEnum(['last_login', 'successful_events'], {
  default: undefined,
})

export const PartialUserSchema = t.Object(
  {
    pk: t.Readonly(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
    username: t.String({
      pattern: '^[\\w.@+-]+$',
      maxLength: 150,
      description: 'Required. 150 characters or fewer. Letters, digits and @/./+/-/_ only.',
    }),
    name: t.String({ description: "User's display name." }),
    is_active: t.Optional(
      t.Boolean({
        title: 'Active',
        description:
          'Designates whether this user should be treated as active. Unselect this instead of deleting accounts.',
      }),
    ),
    last_login: t.Optional(t.Union([t.Date(), t.Null()])),
    email: t.Optional(t.String({ format: 'email', maxLength: 254, title: 'Email address' })),
    attributes: t.Optional(t.Record(t.String(), t.Unknown())),
    uid: t.Readonly(t.String({ readOnly: true })),
  },
  { description: 'Partial User Serializer, does not include child relations.' },
)

export const PolicyBehaviorEnumSchema = t.UnionEnum(['mirror', 'copy', 'none'], {
  default: undefined,
})

export const AgentSchema = t.Object(
  {
    pk: t.Readonly(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
    username: t.String({
      pattern: '^[\\w.@+-]+$',
      maxLength: 150,
      description: 'Required. 150 characters or fewer. Letters, digits and @/./+/-/_ only.',
    }),
    name: t.String({ description: "User's display name." }),
    is_active: t.Optional(
      t.Boolean({
        title: 'Active',
        description:
          'Designates whether this user should be treated as active. Unselect this instead of deleting accounts.',
      }),
    ),
    last_login: t.Optional(t.Union([t.Date(), t.Null()])),
    email: t.Optional(t.String({ format: 'email', maxLength: 254, title: 'Email address' })),
    attributes: t.Optional(t.Record(t.String(), t.Unknown())),
    uid: t.Readonly(t.String({ readOnly: true })),
    uuid: t.Readonly(t.String({ format: 'uuid', readOnly: true })),
    expiring: t.Optional(t.Boolean()),
    expires: t.Optional(t.Union([t.Date(), t.Null()])),
    parent: t.Readonly(PartialUserSchema),
    policy_behavior: t.Readonly(PolicyBehaviorEnumSchema),
    token_identifier: t.Readonly(
      t.Union([
        t.String({
          description:
            "Identifier of the agent's API token, so its key can be retrieved/copied later.",
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
  },
  {
    description:
      'Mixin to validate that a valid enterprise license\nexists before allowing to save the object',
  },
)

export const AgentAuthenticationResponseSchema = t.Object(
  { url: t.String() },
  { description: "Base serializer class which doesn't implement create/update methods" },
)

export const ErrorReportingConfigSchema = t.Object(
  {
    enabled: t.Readonly(t.Boolean({ readOnly: true })),
    sentry_dsn: t.Readonly(t.String({ readOnly: true })),
    environment: t.Readonly(t.String({ readOnly: true })),
    send_pii: t.Readonly(t.Boolean({ readOnly: true })),
    traces_sample_rate: t.Readonly(t.Number({ format: 'double', readOnly: true })),
  },
  { description: 'Config for error reporting' },
)

export const CapabilitiesEnumSchema = t.UnionEnum(
  [
    'can_save_media',
    'can_save_reports',
    'can_geo_ip',
    'can_asn',
    'can_impersonate',
    'can_debug',
    'is_enterprise',
    'can_request',
    'can_agent_self_service',
  ],
  { default: undefined },
)

export const ConfigSchema = t.Object(
  {
    error_reporting: ErrorReportingConfigSchema,
    capabilities: t.Array(CapabilitiesEnumSchema),
    cache_timeout: t.Integer({ maximum: 9007199254740991 }),
    cache_timeout_flows: t.Integer({ maximum: 9007199254740991 }),
    cache_timeout_policies: t.Integer({ maximum: 9007199254740991 }),
    cache_timeout_brands: t.Integer({ maximum: 9007199254740991 }),
    cache_timeout_system_settings: t.Integer({ maximum: 9007199254740991 }),
  },
  { description: 'Serialize authentik Config into DRF Object' },
)

export const LicenseStatusEnumSchema = t.UnionEnum(
  [
    'unlicensed',
    'valid',
    'expired',
    'expiry_soon',
    'limit_exceeded_admin',
    'limit_exceeded_user',
    'read_only',
  ],
  { default: undefined },
)

export const AgentConfigSchema = t.Object(
  {
    device_id: t.Readonly(t.String({ readOnly: true })),
    refresh_interval: t.Readonly(t.Integer({ maximum: 9007199254740991, readOnly: true })),
    authorization_flow: t.Readonly(t.Union([t.String({ readOnly: true }), t.Null()])),
    jwks_auth: t.Readonly(t.Record(t.String(), t.Unknown(), { readOnly: true })),
    jwks_challenge: t.Readonly(
      t.Union([t.Record(t.String(), t.Unknown(), { readOnly: true }), t.Null()]),
    ),
    nss_uid_offset: t.Integer({ maximum: 9007199254740991 }),
    nss_gid_offset: t.Integer({ maximum: 9007199254740991 }),
    auth_terminate_session_on_expiry: t.Boolean(),
    system_config: t.Readonly(ConfigSchema),
    license_status: t.Readonly(t.Union([LicenseStatusEnumSchema, t.Null()])),
  },
  { description: "Base serializer class which doesn't implement create/update methods" },
)

export const AgentConnectorSchema = t.Object({
  connector_uuid: t.Optional(t.String({ format: 'uuid' })),
  name: t.String(),
  enabled: t.Optional(t.Boolean()),
  component: t.Readonly(
    t.String({
      description: 'Get object component so that we know how to edit the object',
      readOnly: true,
    }),
  ),
  verbose_name: t.Readonly(
    t.String({ description: "Return object's verbose_name", readOnly: true }),
  ),
  verbose_name_plural: t.Readonly(
    t.String({ description: "Return object's plural verbose_name", readOnly: true }),
  ),
  meta_model_name: t.Readonly(
    t.String({ description: 'Return internal model name', readOnly: true }),
  ),
  snapshot_expiry: t.Optional(t.String()),
  auth_session_duration: t.Optional(t.String()),
  auth_terminate_session_on_expiry: t.Optional(t.Boolean()),
  refresh_interval: t.Optional(t.String()),
  authorization_flow: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
  nss_uid_offset: t.Optional(t.Integer({ minimum: 0, maximum: 2147483647 })),
  nss_gid_offset: t.Optional(t.Integer({ minimum: 0, maximum: 2147483647 })),
  challenge_key: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
  challenge_idle_timeout: t.Optional(t.String()),
  challenge_trigger_check_in: t.Optional(t.Boolean()),
  jwt_federation_providers: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
})

export const AgentConnectorRequestSchema = t.Object({
  connector_uuid: t.Optional(t.String({ format: 'uuid' })),
  name: t.String({ minLength: 1 }),
  enabled: t.Optional(t.Boolean()),
  snapshot_expiry: t.Optional(t.String({ minLength: 1 })),
  auth_session_duration: t.Optional(t.String({ minLength: 1 })),
  auth_terminate_session_on_expiry: t.Optional(t.Boolean()),
  refresh_interval: t.Optional(t.String({ minLength: 1 })),
  authorization_flow: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
  nss_uid_offset: t.Optional(t.Integer({ minimum: 0, maximum: 2147483647 })),
  nss_gid_offset: t.Optional(t.Integer({ minimum: 0, maximum: 2147483647 })),
  challenge_key: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
  challenge_idle_timeout: t.Optional(t.String({ minLength: 1 })),
  challenge_trigger_check_in: t.Optional(t.Boolean()),
  jwt_federation_providers: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
})

export const AgentCreateRequestSchema = t.Object(
  {
    parent: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    label: t.Optional(t.String()),
    expiring: t.Optional(t.Boolean({ default: false })),
    expires: t.Optional(t.Union([t.Date(), t.Null()])),
    policy_behavior: t.Optional(PolicyBehaviorEnumSchema),
  },
  { description: "Base serializer class which doesn't implement create/update methods" },
)

export const AgentCreatedSchema = t.Object(
  { agent: t.Readonly(AgentSchema), token: t.Readonly(t.String({ readOnly: true })) },
  {
    description:
      'Response returned once when an agent is created, carrying the one-time API token.',
  },
)

export const AgentGrantRequestCreateRequestSchema = t.Object(
  { pbms: t.Array(t.String({ format: 'uuid' })) },
  {
    description:
      "Body for an agent requesting access for itself. Deliberately narrower than\n`GrantRequestCreateSerializer`: an agent may not pick its own expiry, which is\nderived from the granting rules and capped by the agent's own lifetime.",
  },
)

export const RequestStatusSchema = t.UnionEnum(['created', 'approved', 'denied', 'revoked'], {
  default: undefined,
})

export const ProviderSchema = t.Object(
  {
    pk: t.Readonly(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
    name: t.String(),
    authentication_flow: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description:
            'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
        }),
        t.Null(),
      ]),
    ),
    authorization_flow: t.Optional(
      t.Union([
        t.String({ format: 'uuid', description: 'Flow used when authorizing this provider.' }),
        t.Null(),
      ]),
    ),
    invalidation_flow: t.Optional(
      t.Union([
        t.String({ format: 'uuid', description: 'Flow used ending the session from a provider.' }),
        t.Null(),
      ]),
    ),
    property_mappings: t.Optional(t.Array(t.String({ format: 'uuid' }))),
    component: t.Readonly(
      t.String({
        description: 'Get object component so that we know how to edit the object',
        readOnly: true,
      }),
    ),
    assigned_application_slug: t.Readonly(
      t.Union([
        t.String({ description: 'Internal application name, used in URLs.', readOnly: true }),
        t.Null(),
      ]),
    ),
    assigned_application_name: t.Readonly(
      t.Union([t.String({ description: "Application's display Name.", readOnly: true }), t.Null()]),
    ),
    assigned_backchannel_application_slug: t.Readonly(
      t.Union([
        t.String({ description: 'Internal application name, used in URLs.', readOnly: true }),
        t.Null(),
      ]),
    ),
    assigned_backchannel_application_name: t.Readonly(
      t.Union([t.String({ description: "Application's display Name.", readOnly: true }), t.Null()]),
    ),
    verbose_name: t.Readonly(
      t.String({ description: "Return object's verbose_name", readOnly: true }),
    ),
    verbose_name_plural: t.Readonly(
      t.String({ description: "Return object's plural verbose_name", readOnly: true }),
    ),
    meta_model_name: t.Readonly(
      t.String({ description: 'Return internal model name', readOnly: true }),
    ),
  },
  { description: 'Provider Serializer' },
)

export const ApplicationSchema = t.Object(
  {
    pk: t.Readonly(t.String({ format: 'uuid', title: 'Pbm uuid', readOnly: true })),
    pbm_uuid: t.Readonly(t.String({ format: 'uuid', readOnly: true })),
    name: t.String({ description: "Application's display Name." }),
    slug: t.String({
      pattern: '^[-a-zA-Z0-9_]+$',
      description: 'Internal application name, used in URLs.',
    }),
    provider: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    provider_obj: t.Readonly(t.Union([ProviderSchema, t.Null()])),
    backchannel_providers: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
    backchannel_providers_obj: t.Readonly(t.Array(ProviderSchema, { readOnly: true })),
    launch_url: t.Readonly(
      t.Union([
        t.String({
          description:
            'Format the launch URL for the user given as `for_user` in the context, or else the\nrequesting user',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    open_in_new_tab: t.Optional(
      t.Boolean({ description: 'Open launch URL in a new browser tab or window.' }),
    ),
    meta_launch_url: t.Optional(t.String({ format: 'uri' })),
    meta_icon: t.Optional(t.String()),
    meta_icon_url: t.Readonly(
      t.Union([
        t.String({ description: 'Get the URL to the App Icon image', readOnly: true }),
        t.Null(),
      ]),
    ),
    meta_icon_themed_urls: t.Readonly(t.Union([ThemedUrlsSchema, t.Null()])),
    meta_description: t.Optional(t.String()),
    meta_publisher: t.Optional(t.String()),
    policy_engine_mode: t.Optional(PolicyEngineModeSchema),
    group: t.Optional(t.String()),
    meta_hide: t.Optional(
      t.Boolean({ description: "Hide this application from the user's My applications page." }),
    ),
  },
  { description: 'Application Serializer' },
)

export const RequestableTargetSchema = t.Object(
  {
    verbose_name: t.Readonly(
      t.String({ description: "Return object's verbose_name", readOnly: true }),
    ),
    verbose_name_plural: t.Readonly(
      t.String({ description: "Return object's plural verbose_name", readOnly: true }),
    ),
    meta_model_name: t.Readonly(
      t.String({ description: 'Return internal model name', readOnly: true }),
    ),
    pbm_uuid: t.Readonly(t.String({ readOnly: true })),
    label: t.Readonly(t.String({ readOnly: true })),
    parent: t.Readonly(t.Union([ApplicationSchema, t.Null()])),
  },
  {
    description:
      'Generic representation of a single request target: whatever was actually\nrequested (an Application, an Application Entitlement, ...), always paired with the\nparent it belongs to, so the UI/audit trail has that context even when the\nrequest itself was scoped narrower than the whole app.',
  },
)

export const GrantRequestSchema = t.Object(
  {
    created: t.Readonly(t.Date({ readOnly: true })),
    created_by: t.Readonly(PartialUserSchema),
    requester_data: t.Optional(t.Record(t.String(), t.Unknown())),
    fulfiller_data: t.Optional(t.Record(t.String(), t.Unknown())),
    revoked_by: t.Readonly(t.Union([PartialUserSchema, t.Null()])),
    agent_owner: t.Readonly(t.Union([PartialUserSchema, t.Null()])),
    is_active: t.Readonly(t.Boolean({ readOnly: true })),
    expires: t.Optional(t.Union([t.Date(), t.Null()])),
    status: t.Readonly(RequestStatusSchema),
    targets: t.Readonly(t.Array(t.String({ format: 'uuid' }), { readOnly: true })),
    target_objs: t.Readonly(t.Array(RequestableTargetSchema, { readOnly: true })),
    uuid: t.Optional(t.String({ format: 'uuid' })),
  },
  {
    description:
      'Mixin to validate that a valid enterprise license\nexists before allowing to save the object',
  },
)

export const AgentGrantRequestCreatedSchema = t.Object(
  {
    grant_request: t.Readonly(GrantRequestSchema),
    fulfill_url: t.Readonly(t.String({ readOnly: true })),
  },
  {
    description:
      "Response to an agent's access request: the request it created, plus the URL to hand to\nthe human it acts for. An agent has no browser, so it cannot run the approval itself --\n`fulfill_url` is what its owner opens to approve or deny.",
  },
)

export const AgentPSSODeviceRegistrationRequestSchema = t.Object(
  {
    device_signing_key: t.String({ minLength: 1 }),
    device_encryption_key: t.String({ minLength: 1 }),
    sign_key_id: t.String({ minLength: 1 }),
    enc_key_id: t.String({ minLength: 1 }),
  },
  { description: 'Register Apple device via Platform SSO' },
)

export const AgentPSSODeviceRegistrationResponseSchema = t.Object(
  {
    client_id: t.String(),
    issuer: t.String(),
    token_endpoint: t.String(),
    jwks_endpoint: t.String(),
    audience: t.String(),
    nonce_endpoint: t.String(),
    authorization_endpoint: t.String(),
  },
  { description: 'authentik settings for Platform SSO tokens' },
)

export const AgentPSSODeviceStateUserSchema = t.Object(
  { username: t.String(), enclave_key_id: t.String() },
  { description: 'A user currently registered for Platform SSO on this device' },
)

export const AgentPSSODeviceStateSchema = t.Object(
  {
    device_registered: t.Boolean(),
    sign_key_id: t.String(),
    enc_key_id: t.String(),
    users: t.Array(AgentPSSODeviceStateUserSchema),
  },
  {
    description:
      "What authentik currently has stored for this device's Platform SSO\nregistration, so the client can detect drift and repair it",
  },
)

export const AgentPSSOUserRegistrationRequestSchema = t.Object(
  {
    user_auth: t.String({ minLength: 1 }),
    user_secure_enclave_key: t.String({ minLength: 1 }),
    enclave_key_id: t.String({ minLength: 1 }),
  },
  { description: 'Register Apple device user via Platform SSO' },
)

export const AgentRequestSchema = t.Object(
  {
    username: t.String({
      pattern: '^[\\w.@+-]+$',
      minLength: 1,
      maxLength: 150,
      description: 'Required. 150 characters or fewer. Letters, digits and @/./+/-/_ only.',
    }),
    name: t.String({ minLength: 1, description: "User's display name." }),
    is_active: t.Optional(
      t.Boolean({
        title: 'Active',
        description:
          'Designates whether this user should be treated as active. Unselect this instead of deleting accounts.',
      }),
    ),
    last_login: t.Optional(t.Union([t.Date(), t.Null()])),
    email: t.Optional(t.String({ format: 'email', maxLength: 254, title: 'Email address' })),
    attributes: t.Optional(t.Record(t.String(), t.Unknown())),
    expiring: t.Optional(t.Boolean()),
    expires: t.Optional(t.Union([t.Date(), t.Null()])),
  },
  {
    description:
      'Mixin to validate that a valid enterprise license\nexists before allowing to save the object',
  },
)

export const AgentTokenResponseSchema = t.Object(
  { token: t.String(), expires_in: t.Optional(t.Integer({ maximum: 9007199254740991 })) },
  { description: "Base serializer class which doesn't implement create/update methods" },
)

export const AlgEnumSchema = t.UnionEnum(
  ['rsa', 'ecdsa', 'ed25519', 'ed448', 'mldsa44', 'mldsa65', 'mldsa87'],
  { default: undefined },
)

export const AppSchema = t.Object(
  { name: t.String(), label: t.String() },
  { description: 'Serialize Application info' },
)

export const AppEnumSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const AppleChallengeResponseRequestSchema = t.Object(
  { component: t.Optional(t.String({ minLength: 1, default: 'ak-source-oauth-apple' })) },
  { description: 'Pseudo class for apple response' },
)

export const AppleIndependentSecureEnclaveSchema = t.Object({
  uuid: t.Optional(t.String({ format: 'uuid' })),
  user: t.Integer({
    maximum: 9007199254740991,
    description: 'The user that this device belongs to.',
  }),
  apple_secure_enclave_key: t.String(),
  apple_enclave_key_id: t.String(),
  device_type: t.String(),
})

export const AppleIndependentSecureEnclaveRequestSchema = t.Object({
  uuid: t.Optional(t.String({ format: 'uuid' })),
  user: t.Integer({
    maximum: 9007199254740991,
    description: 'The user that this device belongs to.',
  }),
  apple_secure_enclave_key: t.String({ minLength: 1 }),
  apple_enclave_key_id: t.String({ minLength: 1 }),
  device_type: t.String({ minLength: 1 }),
})

export const AppleLoginChallengeSchema = t.Object(
  {
    flow_info: t.Optional(ContextualFlowInfoSchema),
    component: t.Optional(t.String({ default: 'ak-source-oauth-apple' })),
    response_errors: t.Optional(t.Record(t.String(), t.Array(ErrorDetailSchema))),
    client_id: t.String(),
    scope: t.String(),
    redirect_uri: t.String(),
    state: t.String(),
  },
  {
    description:
      'Special challenge for apple-native authentication flow, which happens on the client.',
  },
)

export const ApplicationEntitlementSchema = t.Object(
  {
    pbm_uuid: t.Readonly(t.String({ format: 'uuid', readOnly: true })),
    name: t.String(),
    app: t.String({ format: 'uuid' }),
    app_name: t.Readonly(t.String({ description: "Application's display Name.", readOnly: true })),
    app_slug: t.Readonly(
      t.String({ description: 'Internal application name, used in URLs.', readOnly: true }),
    ),
    attributes: t.Optional(t.Record(t.String(), t.Unknown())),
  },
  { description: 'ApplicationEntitlement Serializer' },
)

export const ApplicationEntitlementRequestSchema = t.Object(
  {
    name: t.String({ minLength: 1 }),
    app: t.String({ format: 'uuid' }),
    attributes: t.Optional(t.Record(t.String(), t.Unknown())),
  },
  { description: 'ApplicationEntitlement Serializer' },
)

export const ApplicationRequestSchema = t.Object(
  {
    name: t.String({ minLength: 1, description: "Application's display Name." }),
    slug: t.String({
      pattern: '^[-a-zA-Z0-9_]+$',
      minLength: 1,
      description: 'Internal application name, used in URLs.',
    }),
    provider: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    backchannel_providers: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
    open_in_new_tab: t.Optional(
      t.Boolean({ description: 'Open launch URL in a new browser tab or window.' }),
    ),
    meta_launch_url: t.Optional(t.String({ format: 'uri' })),
    meta_icon: t.Optional(t.String()),
    meta_description: t.Optional(t.String()),
    meta_publisher: t.Optional(t.String()),
    policy_engine_mode: t.Optional(PolicyEngineModeSchema),
    group: t.Optional(t.String()),
    meta_hide: t.Optional(
      t.Boolean({ description: "Hide this application from the user's My applications page." }),
    ),
  },
  { description: 'Application Serializer' },
)

export const AuthTypeEnumSchema = t.UnionEnum(['basic', 'bearer'], { default: undefined })

export const AuthenticatedSessionSchema = t.Object(
  {
    uuid: t.Optional(t.String({ format: 'uuid' })),
    current: t.Readonly(
      t.Boolean({ description: 'Check if session is currently active session', readOnly: true }),
    ),
    user_agent: t.Readonly(
      t.Object(
        {
          device: t.Object(
            {
              brand: t.Union([t.String(), t.Null()]),
              family: t.String(),
              model: t.Union([t.String(), t.Null()]),
            },
            { description: 'User agent device' },
          ),
          os: t.Object(
            {
              family: t.String(),
              major: t.Union([t.String(), t.Null()]),
              minor: t.Union([t.String(), t.Null()]),
              patch: t.Union([t.String(), t.Null()]),
              patch_minor: t.Union([t.String(), t.Null()]),
            },
            { description: 'User agent os' },
          ),
          user_agent: t.Object(
            { family: t.String(), major: t.String(), minor: t.String(), patch: t.String() },
            { description: 'User agent browser' },
          ),
          string: t.String(),
        },
        { description: 'Get parsed user agent', readOnly: true },
      ),
    ),
    geo_ip: t.Readonly(
      t.Union([
        t.Object(
          {
            continent: t.Union([t.String(), t.Null()]),
            country: t.Union([t.String(), t.Null()]),
            lat: t.Union([t.Number({ format: 'double' }), t.Null()]),
            long: t.Union([t.Number({ format: 'double' }), t.Null()]),
            city: t.String(),
          },
          { description: 'Get GeoIP Data', readOnly: true },
        ),
        t.Null(),
      ]),
    ),
    asn: t.Readonly(
      t.Union([
        t.Object(
          {
            asn: t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
            as_org: t.Union([t.String(), t.Null()]),
            network: t.Union([t.String(), t.Null()]),
          },
          { description: 'Get ASN Data', readOnly: true },
        ),
        t.Null(),
      ]),
    ),
    user: t.Integer({ maximum: 9007199254740991 }),
    last_ip: t.Readonly(t.String({ readOnly: true })),
    last_user_agent: t.Readonly(t.String({ readOnly: true })),
    last_used: t.Readonly(t.Date({ readOnly: true })),
    expires: t.Readonly(t.Date({ readOnly: true })),
  },
  { description: 'AuthenticatedSession Serializer' },
)

export const AuthenticationEnumSchema = t.UnionEnum(
  [
    'none',
    'require_authenticated',
    'require_unauthenticated',
    'require_superuser',
    'require_redirect',
    'require_outpost',
    'require_token',
  ],
  { default: undefined },
)

export const AuthenticatorAttachmentEnumSchema = t.UnionEnum(['platform', 'cross-platform'], {
  default: undefined,
})

export const AuthenticatorDuoChallengeSchema = t.Object(
  {
    flow_info: t.Optional(ContextualFlowInfoSchema),
    component: t.Optional(t.String({ default: 'ak-stage-authenticator-duo' })),
    response_errors: t.Optional(t.Record(t.String(), t.Array(ErrorDetailSchema))),
    pending_user: t.String(),
    pending_user_avatar: t.String(),
    activation_barcode: t.String(),
    activation_code: t.String(),
    stage_uuid: t.String(),
  },
  { description: 'Duo Challenge' },
)

export const AuthenticatorDuoChallengeResponseRequestSchema = t.Object(
  { component: t.Optional(t.String({ minLength: 1, default: 'ak-stage-authenticator-duo' })) },
  { description: 'Pseudo class for duo response' },
)

export const AuthenticatorDuoStageSchema = t.Object(
  {
    pk: t.Readonly(t.String({ format: 'uuid', title: 'Stage uuid', readOnly: true })),
    name: t.String(),
    component: t.Readonly(
      t.String({
        description: 'Get object type so that we know how to edit the object',
        readOnly: true,
      }),
    ),
    verbose_name: t.Readonly(
      t.String({ description: "Return object's verbose_name", readOnly: true }),
    ),
    verbose_name_plural: t.Readonly(
      t.String({ description: "Return object's plural verbose_name", readOnly: true }),
    ),
    meta_model_name: t.Readonly(
      t.String({ description: 'Return internal model name', readOnly: true }),
    ),
    flow_set: t.Readonly(t.Array(FlowSetSchema, { readOnly: true })),
    configure_flow: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description:
            'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
        }),
        t.Null(),
      ]),
    ),
    friendly_name: t.Optional(t.String()),
    client_id: t.String(),
    api_hostname: t.String(),
    admin_integration_key: t.Optional(t.String()),
  },
  { description: 'AuthenticatorDuoStage Serializer' },
)

export const AuthenticatorDuoStageDeviceImportResponseSchema = t.Object({
  count: t.Readonly(t.Integer({ maximum: 9007199254740991, readOnly: true })),
  error: t.Readonly(t.String({ readOnly: true })),
})

export const AuthenticatorDuoStageManualDeviceImportRequestSchema = t.Object({
  duo_user_id: t.String({ minLength: 1 }),
  username: t.String({ minLength: 1 }),
})

export const AuthenticatorDuoStageRequestSchema = t.Object(
  {
    name: t.String({ minLength: 1 }),
    configure_flow: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description:
            'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
        }),
        t.Null(),
      ]),
    ),
    friendly_name: t.Optional(t.String()),
    client_id: t.String({ minLength: 1 }),
    client_secret: t.String({ minLength: 1, writeOnly: true }),
    api_hostname: t.String({ minLength: 1 }),
    admin_integration_key: t.Optional(t.String()),
    admin_secret_key: t.Optional(t.String({ writeOnly: true })),
  },
  { description: 'AuthenticatorDuoStage Serializer' },
)

export const AuthenticatorEmailChallengeSchema = t.Object(
  {
    flow_info: t.Optional(ContextualFlowInfoSchema),
    component: t.Optional(t.String({ default: 'ak-stage-authenticator-email' })),
    response_errors: t.Optional(t.Record(t.String(), t.Array(ErrorDetailSchema))),
    pending_user: t.String(),
    pending_user_avatar: t.String(),
    email: t.Optional(t.Union([t.String(), t.Null()])),
    email_required: t.Optional(t.Boolean({ default: true })),
  },
  { description: 'Authenticator Email Setup challenge' },
)

export const AuthenticatorEmailChallengeResponseRequestSchema = t.Object(
  {
    component: t.Optional(t.String({ minLength: 1, default: 'ak-stage-authenticator-email' })),
    code: t.Optional(t.String({ minLength: 1 })),
    email: t.Optional(t.String({ minLength: 1 })),
  },
  { description: 'Authenticator Email Challenge response, device is set by get_response_instance' },
)

export const AuthenticatorEmailStageSchema = t.Object(
  {
    pk: t.Readonly(t.String({ format: 'uuid', title: 'Stage uuid', readOnly: true })),
    name: t.String(),
    component: t.Readonly(
      t.String({
        description: 'Get object type so that we know how to edit the object',
        readOnly: true,
      }),
    ),
    verbose_name: t.Readonly(
      t.String({ description: "Return object's verbose_name", readOnly: true }),
    ),
    verbose_name_plural: t.Readonly(
      t.String({ description: "Return object's plural verbose_name", readOnly: true }),
    ),
    meta_model_name: t.Readonly(
      t.String({ description: 'Return internal model name', readOnly: true }),
    ),
    flow_set: t.Readonly(t.Array(FlowSetSchema, { readOnly: true })),
    configure_flow: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description:
            'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
        }),
        t.Null(),
      ]),
    ),
    friendly_name: t.Optional(t.String()),
    use_global_settings: t.Optional(
      t.Boolean({
        description:
          'When enabled, global Email connection settings will be used and connection settings below will be ignored.',
      }),
    ),
    host: t.Optional(t.String()),
    port: t.Optional(t.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    username: t.Optional(t.String()),
    use_tls: t.Optional(t.Boolean()),
    use_ssl: t.Optional(t.Boolean()),
    timeout: t.Optional(t.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    from_address: t.Optional(t.String({ format: 'email', maxLength: 254 })),
    subject: t.Optional(t.String()),
    token_expiry: t.Optional(
      t.String({
        description: 'Time the token sent is valid (Format: hours=3,minutes=17,seconds=300).',
      }),
    ),
    template: t.Optional(t.String()),
  },
  { description: 'AuthenticatorEmailStage Serializer' },
)

export const AuthenticatorEmailStageRequestSchema = t.Object(
  {
    name: t.String({ minLength: 1 }),
    configure_flow: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description:
            'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
        }),
        t.Null(),
      ]),
    ),
    friendly_name: t.Optional(t.String()),
    use_global_settings: t.Optional(
      t.Boolean({
        description:
          'When enabled, global Email connection settings will be used and connection settings below will be ignored.',
      }),
    ),
    host: t.Optional(t.String({ minLength: 1 })),
    port: t.Optional(t.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    username: t.Optional(t.String()),
    password: t.Optional(t.String({ writeOnly: true })),
    use_tls: t.Optional(t.Boolean()),
    use_ssl: t.Optional(t.Boolean()),
    timeout: t.Optional(t.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    from_address: t.Optional(t.String({ format: 'email', minLength: 1, maxLength: 254 })),
    subject: t.Optional(t.String({ minLength: 1 })),
    token_expiry: t.Optional(
      t.String({
        minLength: 1,
        description: 'Time the token sent is valid (Format: hours=3,minutes=17,seconds=300).',
      }),
    ),
    template: t.Optional(t.String({ minLength: 1 })),
  },
  { description: 'AuthenticatorEmailStage Serializer' },
)

export const AuthenticatorEndpointGDTCStageSchema = t.Object(
  {
    pk: t.Readonly(t.String({ format: 'uuid', title: 'Stage uuid', readOnly: true })),
    name: t.String(),
    component: t.Readonly(
      t.String({
        description: 'Get object type so that we know how to edit the object',
        readOnly: true,
      }),
    ),
    verbose_name: t.Readonly(
      t.String({ description: "Return object's verbose_name", readOnly: true }),
    ),
    verbose_name_plural: t.Readonly(
      t.String({ description: "Return object's plural verbose_name", readOnly: true }),
    ),
    meta_model_name: t.Readonly(
      t.String({ description: 'Return internal model name', readOnly: true }),
    ),
    flow_set: t.Readonly(t.Array(FlowSetSchema, { readOnly: true })),
    configure_flow: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description:
            'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
        }),
        t.Null(),
      ]),
    ),
    friendly_name: t.Optional(t.String()),
    credentials: t.Record(t.String(), t.Unknown()),
  },
  { description: 'AuthenticatorEndpointGDTCStage Serializer' },
)

export const AuthenticatorEndpointGDTCStageRequestSchema = t.Object(
  {
    name: t.String({ minLength: 1 }),
    configure_flow: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description:
            'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
        }),
        t.Null(),
      ]),
    ),
    friendly_name: t.Optional(t.String()),
    credentials: t.Record(t.String(), t.Unknown()),
  },
  { description: 'AuthenticatorEndpointGDTCStage Serializer' },
)

export const AuthenticatorSMSChallengeSchema = t.Object(
  {
    flow_info: t.Optional(ContextualFlowInfoSchema),
    component: t.Optional(t.String({ default: 'ak-stage-authenticator-sms' })),
    response_errors: t.Optional(t.Record(t.String(), t.Array(ErrorDetailSchema))),
    pending_user: t.String(),
    pending_user_avatar: t.String(),
    phone_number_required: t.Optional(t.Boolean({ default: true })),
  },
  { description: 'SMS Setup challenge' },
)

export const AuthenticatorSMSChallengeResponseRequestSchema = t.Object(
  {
    component: t.Optional(t.String({ minLength: 1, default: 'ak-stage-authenticator-sms' })),
    code: t.Optional(t.String({ minLength: 1 })),
    phone_number: t.Optional(t.String({ minLength: 1 })),
  },
  { description: 'SMS Challenge response, device is set by get_response_instance' },
)

export const ProviderEnumSchema = t.UnionEnum(['twilio', 'generic'], { default: undefined })

export const AuthenticatorSMSStageSchema = t.Object(
  {
    pk: t.Readonly(t.String({ format: 'uuid', title: 'Stage uuid', readOnly: true })),
    name: t.String(),
    component: t.Readonly(
      t.String({
        description: 'Get object type so that we know how to edit the object',
        readOnly: true,
      }),
    ),
    verbose_name: t.Readonly(
      t.String({ description: "Return object's verbose_name", readOnly: true }),
    ),
    verbose_name_plural: t.Readonly(
      t.String({ description: "Return object's plural verbose_name", readOnly: true }),
    ),
    meta_model_name: t.Readonly(
      t.String({ description: 'Return internal model name', readOnly: true }),
    ),
    flow_set: t.Readonly(t.Array(FlowSetSchema, { readOnly: true })),
    configure_flow: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description:
            'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
        }),
        t.Null(),
      ]),
    ),
    friendly_name: t.Optional(t.String()),
    provider: ProviderEnumSchema,
    from_number: t.String(),
    account_sid: t.String(),
    auth_type: t.Optional(AuthTypeEnumSchema),
    verify_only: t.Optional(
      t.Boolean({
        description:
          'When enabled, the Phone number is only used during enrollment to verify the users authenticity. Only a hash of the phone number is saved to ensure it is not reused in the future.',
      }),
    ),
    mapping: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'Optionally modify the payload being sent to custom providers.',
        }),
        t.Null(),
      ]),
    ),
  },
  { description: 'AuthenticatorSMSStage Serializer' },
)

export const AuthenticatorSMSStageRequestSchema = t.Object(
  {
    name: t.String({ minLength: 1 }),
    configure_flow: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description:
            'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
        }),
        t.Null(),
      ]),
    ),
    friendly_name: t.Optional(t.String()),
    provider: ProviderEnumSchema,
    from_number: t.String({ minLength: 1 }),
    account_sid: t.String({ minLength: 1 }),
    auth: t.String({ minLength: 1, writeOnly: true }),
    auth_password: t.Optional(t.String({ writeOnly: true })),
    auth_type: t.Optional(AuthTypeEnumSchema),
    verify_only: t.Optional(
      t.Boolean({
        description:
          'When enabled, the Phone number is only used during enrollment to verify the users authenticity. Only a hash of the phone number is saved to ensure it is not reused in the future.',
      }),
    ),
    mapping: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'Optionally modify the payload being sent to custom providers.',
        }),
        t.Null(),
      ]),
    ),
  },
  { description: 'AuthenticatorSMSStage Serializer' },
)

export const AuthenticatorStaticChallengeSchema = t.Object(
  {
    flow_info: t.Optional(ContextualFlowInfoSchema),
    component: t.Optional(t.String({ default: 'ak-stage-authenticator-static' })),
    response_errors: t.Optional(t.Record(t.String(), t.Array(ErrorDetailSchema))),
    pending_user: t.String(),
    pending_user_avatar: t.String(),
    codes: t.Array(t.String()),
  },
  { description: 'Static authenticator challenge' },
)

export const AuthenticatorStaticChallengeResponseRequestSchema = t.Object(
  { component: t.Optional(t.String({ minLength: 1, default: 'ak-stage-authenticator-static' })) },
  { description: 'Pseudo class for static response' },
)

export const AuthenticatorStaticStageSchema = t.Object(
  {
    pk: t.Readonly(t.String({ format: 'uuid', title: 'Stage uuid', readOnly: true })),
    name: t.String(),
    component: t.Readonly(
      t.String({
        description: 'Get object type so that we know how to edit the object',
        readOnly: true,
      }),
    ),
    verbose_name: t.Readonly(
      t.String({ description: "Return object's verbose_name", readOnly: true }),
    ),
    verbose_name_plural: t.Readonly(
      t.String({ description: "Return object's plural verbose_name", readOnly: true }),
    ),
    meta_model_name: t.Readonly(
      t.String({ description: 'Return internal model name', readOnly: true }),
    ),
    flow_set: t.Readonly(t.Array(FlowSetSchema, { readOnly: true })),
    configure_flow: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description:
            'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
        }),
        t.Null(),
      ]),
    ),
    friendly_name: t.Optional(t.String()),
    token_count: t.Optional(t.Integer({ minimum: 0, maximum: 2147483647 })),
    token_length: t.Optional(t.Integer({ minimum: 0, maximum: 100 })),
  },
  { description: 'AuthenticatorStaticStage Serializer' },
)

export const AuthenticatorStaticStageRequestSchema = t.Object(
  {
    name: t.String({ minLength: 1 }),
    configure_flow: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description:
            'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
        }),
        t.Null(),
      ]),
    ),
    friendly_name: t.Optional(t.String()),
    token_count: t.Optional(t.Integer({ minimum: 0, maximum: 2147483647 })),
    token_length: t.Optional(t.Integer({ minimum: 0, maximum: 100 })),
  },
  { description: 'AuthenticatorStaticStage Serializer' },
)

export const AuthenticatorTOTPChallengeSchema = t.Object(
  {
    flow_info: t.Optional(ContextualFlowInfoSchema),
    component: t.Optional(t.String({ default: 'ak-stage-authenticator-totp' })),
    response_errors: t.Optional(t.Record(t.String(), t.Array(ErrorDetailSchema))),
    pending_user: t.String(),
    pending_user_avatar: t.String(),
    config_url: t.String(),
  },
  { description: 'TOTP Setup challenge' },
)

export const AuthenticatorTOTPChallengeResponseRequestSchema = t.Object(
  {
    component: t.Optional(t.String({ minLength: 1, default: 'ak-stage-authenticator-totp' })),
    code: t.String({ minLength: 1 }),
  },
  { description: 'TOTP Challenge response, device is set by get_response_instance' },
)

export const DigitsEnumSchema = t.UnionEnum(['6', '8'], { default: undefined })

export const AuthenticatorTOTPStageSchema = t.Object(
  {
    pk: t.Readonly(t.String({ format: 'uuid', title: 'Stage uuid', readOnly: true })),
    name: t.String(),
    component: t.Readonly(
      t.String({
        description: 'Get object type so that we know how to edit the object',
        readOnly: true,
      }),
    ),
    verbose_name: t.Readonly(
      t.String({ description: "Return object's verbose_name", readOnly: true }),
    ),
    verbose_name_plural: t.Readonly(
      t.String({ description: "Return object's plural verbose_name", readOnly: true }),
    ),
    meta_model_name: t.Readonly(
      t.String({ description: 'Return internal model name', readOnly: true }),
    ),
    flow_set: t.Readonly(t.Array(FlowSetSchema, { readOnly: true })),
    configure_flow: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description:
            'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
        }),
        t.Null(),
      ]),
    ),
    friendly_name: t.Optional(t.String()),
    digits: DigitsEnumSchema,
  },
  { description: 'AuthenticatorTOTPStage Serializer' },
)

export const AuthenticatorTOTPStageRequestSchema = t.Object(
  {
    name: t.String({ minLength: 1 }),
    configure_flow: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description:
            'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
        }),
        t.Null(),
      ]),
    ),
    friendly_name: t.Optional(t.String()),
    digits: DigitsEnumSchema,
  },
  { description: 'AuthenticatorTOTPStage Serializer' },
)

export const NotConfiguredActionEnumSchema = t.UnionEnum(['skip', 'deny', 'configure'], {
  default: undefined,
})

export const DeviceClassesEnumSchema = t.UnionEnum(
  ['static', 'totp', 'webauthn', 'duo', 'sms', 'email'],
  { default: undefined },
)

export const UserVerificationEnumSchema = t.UnionEnum(['required', 'preferred', 'discouraged'], {
  default: undefined,
})

export const WebAuthnHintEnumSchema = t.UnionEnum(['security-key', 'client-device', 'hybrid'], {
  default: undefined,
})

export const WebAuthnDeviceTypeSchema = t.Object(
  { aaguid: t.String({ format: 'uuid' }), description: t.String() },
  { description: 'WebAuthnDeviceType Serializer' },
)

export const AuthenticatorValidateStageSchema = t.Object(
  {
    pk: t.Readonly(t.String({ format: 'uuid', title: 'Stage uuid', readOnly: true })),
    name: t.String(),
    component: t.Readonly(
      t.String({
        description: 'Get object type so that we know how to edit the object',
        readOnly: true,
      }),
    ),
    verbose_name: t.Readonly(
      t.String({ description: "Return object's verbose_name", readOnly: true }),
    ),
    verbose_name_plural: t.Readonly(
      t.String({ description: "Return object's plural verbose_name", readOnly: true }),
    ),
    meta_model_name: t.Readonly(
      t.String({ description: 'Return internal model name', readOnly: true }),
    ),
    flow_set: t.Readonly(t.Array(FlowSetSchema, { readOnly: true })),
    not_configured_action: t.Optional(NotConfiguredActionEnumSchema),
    device_classes: t.Optional(
      t.Array(DeviceClassesEnumSchema, {
        description: 'Device classes which can be used to authenticate',
      }),
    ),
    configuration_stages: t.Optional(
      t.Array(t.String({ format: 'uuid' }), {
        description:
          "Stages used to configure Authenticator when user doesn't have any compatible devices. After this configuration Stage passes, the user is not prompted again.",
      }),
    ),
    last_auth_threshold: t.Optional(
      t.String({
        description:
          "If any of the user's device has been used within this threshold, this stage will be skipped",
      }),
    ),
    webauthn_user_verification: t.Optional(UserVerificationEnumSchema),
    webauthn_hints: t.Optional(t.Array(WebAuthnHintEnumSchema)),
    webauthn_additional_accepted_origins: t.Optional(
      t.Array(t.String(), {
        description: 'Additional trusted origins for WebAuthn authentication. Matched exactly.',
      }),
    ),
    webauthn_allowed_device_types: t.Optional(t.Array(t.String({ format: 'uuid' }))),
    webauthn_allowed_device_types_obj: t.Readonly(
      t.Array(WebAuthnDeviceTypeSchema, { readOnly: true }),
    ),
    email_otp_throttling_factor: t.Optional(t.Number({ format: 'double' })),
    sms_otp_throttling_factor: t.Optional(t.Number({ format: 'double' })),
    totp_otp_throttling_factor: t.Optional(t.Number({ format: 'double' })),
    static_otp_throttling_factor: t.Optional(t.Number({ format: 'double' })),
  },
  { description: 'AuthenticatorValidateStage Serializer' },
)

export const AuthenticatorValidateStageRequestSchema = t.Object(
  {
    name: t.String({ minLength: 1 }),
    not_configured_action: t.Optional(NotConfiguredActionEnumSchema),
    device_classes: t.Optional(
      t.Array(DeviceClassesEnumSchema, {
        description: 'Device classes which can be used to authenticate',
      }),
    ),
    configuration_stages: t.Optional(
      t.Array(t.String({ format: 'uuid' }), {
        description:
          "Stages used to configure Authenticator when user doesn't have any compatible devices. After this configuration Stage passes, the user is not prompted again.",
      }),
    ),
    last_auth_threshold: t.Optional(
      t.String({
        minLength: 1,
        description:
          "If any of the user's device has been used within this threshold, this stage will be skipped",
      }),
    ),
    webauthn_user_verification: t.Optional(UserVerificationEnumSchema),
    webauthn_hints: t.Optional(t.Array(WebAuthnHintEnumSchema)),
    webauthn_additional_accepted_origins: t.Optional(
      t.Array(t.String({ minLength: 1 }), {
        description: 'Additional trusted origins for WebAuthn authentication. Matched exactly.',
      }),
    ),
    webauthn_allowed_device_types: t.Optional(t.Array(t.String({ format: 'uuid' }))),
    email_otp_throttling_factor: t.Optional(t.Number({ format: 'double' })),
    sms_otp_throttling_factor: t.Optional(t.Number({ format: 'double' })),
    totp_otp_throttling_factor: t.Optional(t.Number({ format: 'double' })),
    static_otp_throttling_factor: t.Optional(t.Number({ format: 'double' })),
  },
  { description: 'AuthenticatorValidateStage Serializer' },
)

export const DeviceChallengeSchema = t.Object(
  {
    device_class: DeviceClassesEnumSchema,
    device_uid: t.String(),
    challenge: t.Record(t.String(), t.Unknown()),
    last_used: t.Union([t.Date(), t.Null()]),
  },
  { description: 'Single device challenge' },
)

export const SelectableStageSchema = t.Object(
  {
    pk: t.String({ format: 'uuid' }),
    name: t.String(),
    verbose_name: t.String(),
    meta_model_name: t.String(),
  },
  { description: 'Serializer for stages which can be selected by users' },
)

export const AuthenticatorValidationChallengeSchema = t.Object(
  {
    flow_info: t.Optional(ContextualFlowInfoSchema),
    component: t.Optional(t.String({ default: 'ak-stage-authenticator-validate' })),
    response_errors: t.Optional(t.Record(t.String(), t.Array(ErrorDetailSchema))),
    pending_user: t.String(),
    pending_user_avatar: t.String(),
    device_challenges: t.Array(DeviceChallengeSchema),
    configuration_stages: t.Array(SelectableStageSchema),
  },
  { description: 'Authenticator challenge' },
)

export const DeviceChallengeRequestSchema = t.Object(
  {
    device_class: DeviceClassesEnumSchema,
    device_uid: t.String({ minLength: 1 }),
    challenge: t.Record(t.String(), t.Unknown()),
    last_used: t.Union([t.Date(), t.Null()]),
  },
  { description: 'Single device challenge' },
)

export const AuthenticatorValidationChallengeResponseRequestSchema = t.Object(
  {
    component: t.Optional(t.String({ minLength: 1, default: 'ak-stage-authenticator-validate' })),
    selected_challenge: t.Optional(DeviceChallengeRequestSchema),
    selected_stage: t.Optional(t.String({ minLength: 1 })),
    code: t.Optional(t.String({ minLength: 1 })),
    webauthn: t.Optional(t.Record(t.String(), t.Unknown())),
    duo: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  },
  { description: 'Challenge used for Code-based and WebAuthn authenticators' },
)

export const AuthenticatorWebAuthnChallengeSchema = t.Object(
  {
    flow_info: t.Optional(ContextualFlowInfoSchema),
    component: t.Optional(t.String({ default: 'ak-stage-authenticator-webauthn' })),
    response_errors: t.Optional(t.Record(t.String(), t.Array(ErrorDetailSchema))),
    pending_user: t.String(),
    pending_user_avatar: t.String(),
    registration: t.Record(t.String(), t.Unknown()),
  },
  { description: 'WebAuthn Challenge' },
)

export const AuthenticatorWebAuthnChallengeResponseRequestSchema = t.Object(
  {
    component: t.Optional(t.String({ minLength: 1, default: 'ak-stage-authenticator-webauthn' })),
    response: t.Record(t.String(), t.Unknown()),
  },
  { description: 'WebAuthn Challenge response' },
)

export const AuthenticatorWebAuthnStageSchema = t.Object(
  {
    pk: t.Readonly(t.String({ format: 'uuid', title: 'Stage uuid', readOnly: true })),
    name: t.String(),
    component: t.Readonly(
      t.String({
        description: 'Get object type so that we know how to edit the object',
        readOnly: true,
      }),
    ),
    verbose_name: t.Readonly(
      t.String({ description: "Return object's verbose_name", readOnly: true }),
    ),
    verbose_name_plural: t.Readonly(
      t.String({ description: "Return object's plural verbose_name", readOnly: true }),
    ),
    meta_model_name: t.Readonly(
      t.String({ description: 'Return internal model name', readOnly: true }),
    ),
    flow_set: t.Readonly(t.Array(FlowSetSchema, { readOnly: true })),
    configure_flow: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description:
            'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
        }),
        t.Null(),
      ]),
    ),
    friendly_name: t.Optional(t.String()),
    user_verification: t.Optional(UserVerificationEnumSchema),
    authenticator_attachment: t.Optional(t.Union([AuthenticatorAttachmentEnumSchema, t.Null()])),
    resident_key_requirement: t.Optional(UserVerificationEnumSchema),
    hints: t.Optional(t.Array(WebAuthnHintEnumSchema)),
    additional_accepted_origins: t.Optional(
      t.Array(t.String(), {
        description: 'Additional trusted origins for WebAuthn registration. Matched exactly.',
      }),
    ),
    device_type_restrictions: t.Optional(t.Array(t.String({ format: 'uuid' }))),
    device_type_restrictions_obj: t.Readonly(t.Array(WebAuthnDeviceTypeSchema, { readOnly: true })),
    max_attempts: t.Optional(t.Integer({ minimum: 0, maximum: 2147483647 })),
  },
  { description: 'AuthenticatorWebAuthnStage Serializer' },
)

export const AuthenticatorWebAuthnStageRequestSchema = t.Object(
  {
    name: t.String({ minLength: 1 }),
    configure_flow: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description:
            'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
        }),
        t.Null(),
      ]),
    ),
    friendly_name: t.Optional(t.String()),
    user_verification: t.Optional(UserVerificationEnumSchema),
    authenticator_attachment: t.Optional(t.Union([AuthenticatorAttachmentEnumSchema, t.Null()])),
    resident_key_requirement: t.Optional(UserVerificationEnumSchema),
    hints: t.Optional(t.Array(WebAuthnHintEnumSchema)),
    additional_accepted_origins: t.Optional(
      t.Array(t.String({ minLength: 1 }), {
        description: 'Additional trusted origins for WebAuthn registration. Matched exactly.',
      }),
    ),
    device_type_restrictions: t.Optional(t.Array(t.String({ format: 'uuid' }))),
    max_attempts: t.Optional(t.Integer({ minimum: 0, maximum: 2147483647 })),
  },
  { description: 'AuthenticatorWebAuthnStage Serializer' },
)

export const AuthorizationCodeAuthMethodEnumSchema = t.UnionEnum(['basic_auth', 'post_body'], {
  default: undefined,
})

export const AutoSubmitChallengeResponseRequestSchema = t.Object(
  { component: t.Optional(t.String({ minLength: 1, default: 'ak-stage-autosubmit' })) },
  { description: 'Pseudo class for autosubmit response' },
)

export const AutocompleteSchema = t.Record(t.String(), t.Unknown())

export const AutosubmitChallengeSchema = t.Object(
  {
    flow_info: t.Optional(ContextualFlowInfoSchema),
    component: t.Optional(t.String({ default: 'ak-stage-autosubmit' })),
    response_errors: t.Optional(t.Record(t.String(), t.Array(ErrorDetailSchema))),
    url: t.String(),
    attrs: t.Record(t.String(), t.String()),
    title: t.Optional(t.String()),
  },
  { description: 'Autosubmit challenge used to send and navigate a POST request' },
)

export const BackendsEnumSchema = t.UnionEnum(
  [
    'authentik.core.auth.InbuiltBackend',
    'authentik.core.auth.TokenBackend',
    'authentik.sources.ldap.auth.LDAPBackend',
    'authentik.sources.kerberos.auth.KerberosBackend',
  ],
  { default: undefined },
)

export const BindingTypeEnumSchema = t.UnionEnum(['REDIRECT', 'POST', 'POST_AUTO'], {
  default: undefined,
})

export const MetadataSchema = t.Object(
  { name: t.String(), labels: t.Record(t.String(), t.Unknown()) },
  { description: 'Serializer for blueprint metadata' },
)

export const BlueprintFileSchema = t.Object({
  path: t.String(),
  last_m: t.Date(),
  hash: t.String(),
  meta: t.Readonly(MetadataSchema),
})

export const LogLevelEnumSchema = t.UnionEnum(
  ['critical', 'exception', 'error', 'warn', 'warning', 'info', 'debug', 'notset'],
  { default: undefined },
)

export const LogEventSchema = t.Object(
  {
    timestamp: t.Date(),
    log_level: LogLevelEnumSchema,
    logger: t.String(),
    event: t.String(),
    attributes: t.Record(t.String(), t.Unknown()),
  },
  { description: 'Single log message with all context logged.' },
)

export const BlueprintImportResultSchema = t.Object(
  {
    logs: t.Readonly(t.Array(LogEventSchema, { readOnly: true })),
    success: t.Readonly(t.Boolean({ readOnly: true })),
    imported: t.Readonly(t.Boolean({ readOnly: true })),
  },
  { description: 'Logs of an attempted blueprint import' },
)

export const BlueprintInstanceStatusEnumSchema = t.UnionEnum(
  ['successful', 'warning', 'error', 'orphaned', 'unknown'],
  { default: undefined },
)

export const BlueprintInstanceSchema = t.Object(
  {
    pk: t.Readonly(t.String({ format: 'uuid', title: 'Instance uuid', readOnly: true })),
    name: t.String(),
    path: t.Optional(t.String({ default: '' })),
    context: t.Optional(t.Record(t.String(), t.Unknown())),
    last_applied: t.Readonly(t.Date({ readOnly: true })),
    last_applied_hash: t.Readonly(t.String({ readOnly: true })),
    status: t.Readonly(BlueprintInstanceStatusEnumSchema),
    enabled: t.Optional(t.Boolean()),
    managed_models: t.Readonly(t.Array(t.String(), { readOnly: true })),
    metadata: t.Readonly(t.Record(t.String(), t.Unknown(), { readOnly: true })),
    content: t.Optional(t.String()),
  },
  { description: 'Info about a single blueprint instance file' },
)

export const BlueprintInstanceRequestSchema = t.Object(
  {
    name: t.String({ minLength: 1 }),
    path: t.Optional(t.String({ default: '' })),
    context: t.Optional(t.Record(t.String(), t.Unknown())),
    enabled: t.Optional(t.Boolean()),
    content: t.Optional(t.String()),
  },
  { description: 'Info about a single blueprint instance file' },
)

export const BlueprintUploadRequestSchema = t.Object(
  {
    file: t.Optional(t.File()),
    path: t.Optional(t.String({ minLength: 1 })),
    context: t.Optional(t.String()),
  },
  { description: 'Serializer to upload file' },
)

export const BrandSchema = t.Object(
  {
    brand_uuid: t.Readonly(t.String({ format: 'uuid', readOnly: true })),
    domain: t.String({
      description:
        'Domain that activates this brand. Can be a superset, i.e. `a.b` for `aa.b` and `ba.b`',
    }),
    default: t.Optional(t.Boolean()),
    branding_title: t.Optional(t.String()),
    branding_logo: t.Optional(t.String()),
    branding_favicon: t.Optional(t.String()),
    branding_custom_css: t.Optional(t.String()),
    branding_default_flow_background: t.Optional(t.String()),
    branding_map_tiles: t.Optional(
      t.String({
        description:
          'URL template for the vector tile source used by the events map. Supports XYZ templates with {z}, {x} and {y} placeholders, or pmtiles:// archive URLs. When empty, the frontend uses the bundled hexworld basemap. This value is part of the brand information served to unauthenticated clients; do not embed API keys or other credentials in it.',
      }),
    ),
    flow_authentication: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
    flow_user_switch: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
    flow_invalidation: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
    flow_recovery: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
    flow_unenrollment: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
    flow_user_settings: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
    flow_device_code: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
    flow_lockdown: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
    flow_request: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
    default_application: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description:
            'When set, external users will be redirected to this application after authenticating.',
        }),
        t.Null(),
      ]),
    ),
    web_certificate: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'Web Certificate used by the authentik Core webserver.',
        }),
        t.Null(),
      ]),
    ),
    client_certificates: t.Optional(
      t.Array(t.String({ format: 'uuid' }), {
        description: 'Certificates used for client authentication.',
      }),
    ),
    attributes: t.Optional(t.Record(t.String(), t.Unknown())),
  },
  { description: 'Brand Serializer' },
)

export const BrandRequestSchema = t.Object(
  {
    domain: t.String({
      minLength: 1,
      description:
        'Domain that activates this brand. Can be a superset, i.e. `a.b` for `aa.b` and `ba.b`',
    }),
    default: t.Optional(t.Boolean()),
    branding_title: t.Optional(t.String({ minLength: 1 })),
    branding_logo: t.Optional(t.String({ minLength: 1 })),
    branding_favicon: t.Optional(t.String({ minLength: 1 })),
    branding_custom_css: t.Optional(t.String()),
    branding_default_flow_background: t.Optional(t.String({ minLength: 1 })),
    branding_map_tiles: t.Optional(
      t.String({
        description:
          'URL template for the vector tile source used by the events map. Supports XYZ templates with {z}, {x} and {y} placeholders, or pmtiles:// archive URLs. When empty, the frontend uses the bundled hexworld basemap. This value is part of the brand information served to unauthenticated clients; do not embed API keys or other credentials in it.',
      }),
    ),
    flow_authentication: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
    flow_user_switch: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
    flow_invalidation: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
    flow_recovery: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
    flow_unenrollment: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
    flow_user_settings: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
    flow_device_code: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
    flow_lockdown: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
    flow_request: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
    default_application: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description:
            'When set, external users will be redirected to this application after authenticating.',
        }),
        t.Null(),
      ]),
    ),
    web_certificate: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'Web Certificate used by the authentik Core webserver.',
        }),
        t.Null(),
      ]),
    ),
    client_certificates: t.Optional(
      t.Array(t.String({ format: 'uuid' }), {
        description: 'Certificates used for client authentication.',
      }),
    ),
    attributes: t.Optional(t.Record(t.String(), t.Unknown())),
  },
  { description: 'Brand Serializer' },
)

export const BulkDeleteSessionResponseSchema = t.Object({
  deleted: t.Integer({ maximum: 9007199254740991 }),
})

export const CacheSchema = t.Object(
  { count: t.Readonly(t.Integer({ maximum: 9007199254740991, readOnly: true })) },
  { description: 'Generic cache stats for an object' },
)

export const CaptchaChallengeSchema = t.Object(
  {
    flow_info: t.Optional(ContextualFlowInfoSchema),
    component: t.Optional(t.String({ default: 'ak-stage-captcha' })),
    response_errors: t.Optional(t.Record(t.String(), t.Array(ErrorDetailSchema))),
    pending_user: t.String(),
    pending_user_avatar: t.String(),
    site_key: t.String(),
    js_url: t.String(),
    interactive: t.Boolean(),
  },
  { description: 'Site public key' },
)

export const CaptchaChallengeResponseRequestSchema = t.Object(
  {
    component: t.Optional(t.String({ minLength: 1, default: 'ak-stage-captcha' })),
    token: t.String({ minLength: 1 }),
  },
  { description: 'Validate captcha token' },
)

export const RequestContentTypeEnumSchema = t.UnionEnum(
  ['application/x-www-form-urlencoded', 'application/json'],
  { default: undefined },
)

export const CaptchaStageSchema = t.Object(
  {
    pk: t.Readonly(t.String({ format: 'uuid', title: 'Stage uuid', readOnly: true })),
    name: t.String(),
    component: t.Readonly(
      t.String({
        description: 'Get object type so that we know how to edit the object',
        readOnly: true,
      }),
    ),
    verbose_name: t.Readonly(
      t.String({ description: "Return object's verbose_name", readOnly: true }),
    ),
    verbose_name_plural: t.Readonly(
      t.String({ description: "Return object's plural verbose_name", readOnly: true }),
    ),
    meta_model_name: t.Readonly(
      t.String({ description: 'Return internal model name', readOnly: true }),
    ),
    flow_set: t.Readonly(t.Array(FlowSetSchema, { readOnly: true })),
    public_key: t.String({ description: 'Public key, acquired your captcha Provider.' }),
    js_url: t.Optional(t.String()),
    api_url: t.Optional(t.String()),
    request_content_type: t.Optional(RequestContentTypeEnumSchema),
    interactive: t.Optional(t.Boolean()),
    score_min_threshold: t.Optional(t.Number({ format: 'double' })),
    score_max_threshold: t.Optional(t.Number({ format: 'double' })),
    error_on_invalid_score: t.Optional(
      t.Boolean({
        description:
          'When enabled and the received captcha score is outside of the given threshold, the stage will show an error message. When not enabled, the flow will continue, but the data from the captcha will be available in the context for policy decisions',
      }),
    ),
  },
  { description: 'CaptchaStage Serializer' },
)

export const CaptchaStageRequestSchema = t.Object(
  {
    name: t.String({ minLength: 1 }),
    public_key: t.String({
      minLength: 1,
      description: 'Public key, acquired your captcha Provider.',
    }),
    private_key: t.String({
      minLength: 1,
      description: 'Private key, acquired your captcha Provider.',
      writeOnly: true,
    }),
    js_url: t.Optional(t.String({ minLength: 1 })),
    api_url: t.Optional(t.String({ minLength: 1 })),
    request_content_type: t.Optional(RequestContentTypeEnumSchema),
    interactive: t.Optional(t.Boolean()),
    score_min_threshold: t.Optional(t.Number({ format: 'double' })),
    score_max_threshold: t.Optional(t.Number({ format: 'double' })),
    error_on_invalid_score: t.Optional(
      t.Boolean({
        description:
          'When enabled and the received captcha score is outside of the given threshold, the stage will show an error message. When not enabled, the flow will continue, but the data from the captcha will be available in the context for policy decisions',
      }),
    ),
  },
  { description: 'CaptchaStage Serializer' },
)

export const CertAttributeEnumSchema = t.UnionEnum(['subject', 'common_name', 'email'], {
  default: undefined,
})

export const CertificateDataSchema = t.Object(
  { data: t.Readonly(t.String({ readOnly: true })) },
  { description: "Get CertificateKeyPair's data" },
)

export const CertificateGenerationRequestSchema = t.Object(
  {
    common_name: t.String({ minLength: 1 }),
    subject_alt_name: t.Optional(t.String()),
    validity_days: t.Integer({ maximum: 9007199254740991 }),
    alg: t.Optional(AlgEnumSchema),
  },
  { description: 'Certificate generation parameters' },
)

export const CertificateKeyPairKeyTypeEnumSchema = t.UnionEnum(
  ['rsa', 'ec', 'dsa', 'ed25519', 'ed448', 'mldsa44', 'mldsa65', 'mldsa87'],
  { default: undefined },
)

export const CertificateKeyPairSchema = t.Object(
  {
    pk: t.Readonly(t.String({ format: 'uuid', title: 'Kp uuid', readOnly: true })),
    name: t.String(),
    fingerprint_sha256: t.Readonly(
      t.Union([
        t.String({ description: 'SHA256 fingerprint of the certificate', readOnly: true }),
        t.Null(),
      ]),
    ),
    fingerprint_sha1: t.Readonly(
      t.Union([
        t.String({ description: 'SHA1 fingerprint of the certificate', readOnly: true }),
        t.Null(),
      ]),
    ),
    cert_expiry: t.Readonly(
      t.Union([t.Date({ description: 'Certificate expiry date', readOnly: true }), t.Null()]),
    ),
    cert_subject: t.Readonly(
      t.Union([
        t.String({ description: 'Certificate subject as RFC4514 string', readOnly: true }),
        t.Null(),
      ]),
    ),
    private_key_available: t.Readonly(
      t.Boolean({
        description: 'Show if this keypair has a private key configured or not',
        readOnly: true,
      }),
    ),
    key_type: t.Readonly(t.Union([CertificateKeyPairKeyTypeEnumSchema, t.Null()])),
    certificate_download_url: t.Readonly(
      t.String({ description: 'Get URL to download certificate', readOnly: true }),
    ),
    private_key_download_url: t.Readonly(
      t.String({ description: 'Get URL to download private key', readOnly: true }),
    ),
    managed: t.Readonly(
      t.Union([
        t.String({
          title: 'Managed by authentik',
          description:
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
  },
  { description: 'CertificateKeyPair Serializer' },
)

export const CertificateKeyPairRequestSchema = t.Object(
  {
    name: t.String({ minLength: 1 }),
    certificate_data: t.String({
      minLength: 1,
      description: 'PEM-encoded Certificate data',
      writeOnly: true,
    }),
    key_data: t.Optional(
      t.String({
        description:
          'Optional Private Key. If this is set, you can use this keypair for encryption.',
        writeOnly: true,
      }),
    ),
  },
  { description: 'CertificateKeyPair Serializer' },
)

export const ConsentPermissionSchema = t.Object(
  { name: t.String(), id: t.String() },
  { description: 'Permission used for consent' },
)

export const ConsentChallengeSchema = t.Object(
  {
    flow_info: t.Optional(ContextualFlowInfoSchema),
    component: t.Optional(t.String({ default: 'ak-stage-consent' })),
    response_errors: t.Optional(t.Record(t.String(), t.Array(ErrorDetailSchema))),
    pending_user: t.String(),
    pending_user_avatar: t.String(),
    header_text: t.Optional(t.String()),
    permissions: t.Array(ConsentPermissionSchema),
    additional_permissions: t.Array(ConsentPermissionSchema),
    token: t.String(),
  },
  { description: 'Challenge info for consent screens' },
)

export const DummyChallengeSchema = t.Object(
  {
    flow_info: t.Optional(ContextualFlowInfoSchema),
    component: t.Optional(t.String({ default: 'ak-stage-dummy' })),
    response_errors: t.Optional(t.Record(t.String(), t.Array(ErrorDetailSchema))),
    name: t.String(),
  },
  { description: 'Dummy challenge' },
)

export const EmailChallengeSchema = t.Object(
  {
    flow_info: t.Optional(ContextualFlowInfoSchema),
    component: t.Optional(t.String({ default: 'ak-stage-email' })),
    response_errors: t.Optional(t.Record(t.String(), t.Array(ErrorDetailSchema))),
  },
  { description: 'Email challenge' },
)

export const EndpointAgentChallengeSchema = t.Object(
  {
    flow_info: t.Optional(ContextualFlowInfoSchema),
    component: t.Optional(t.String({ default: 'ak-stage-endpoint-agent' })),
    response_errors: t.Optional(t.Record(t.String(), t.Array(ErrorDetailSchema))),
    challenge: t.String(),
    challenge_idle_timeout: t.Integer({ maximum: 9007199254740991 }),
  },
  { description: 'Signed challenge for authentik agent to respond to' },
)

export const FlowErrorChallengeSchema = t.Object(
  {
    flow_info: t.Optional(ContextualFlowInfoSchema),
    component: t.Optional(t.String({ default: 'ak-stage-flow-error' })),
    response_errors: t.Optional(t.Record(t.String(), t.Array(ErrorDetailSchema))),
    request_id: t.String(),
    error: t.Optional(t.String()),
    traceback: t.Optional(t.String()),
  },
  {
    description:
      'Challenge class when an unhandled error occurs during a stage. Normal users\nare shown an error message, superusers are shown a full stacktrace.',
  },
)

export const FrameChallengeSchema = t.Object(
  {
    flow_info: t.Optional(ContextualFlowInfoSchema),
    component: t.Optional(t.String({ default: 'xak-flow-frame' })),
    response_errors: t.Optional(t.Record(t.String(), t.Array(ErrorDetailSchema))),
    url: t.String(),
    loading_overlay: t.Optional(t.Boolean({ default: false })),
    loading_text: t.String(),
  },
  { description: 'Challenge type to render a frame' },
)

export const RedirectChallengeSchema = t.Object(
  {
    flow_info: t.Optional(ContextualFlowInfoSchema),
    component: t.Optional(t.String({ default: 'xak-flow-redirect' })),
    response_errors: t.Optional(t.Record(t.String(), t.Array(ErrorDetailSchema))),
    to: t.String(),
    final_redirect: t.Optional(t.Boolean({ default: false })),
    continuous_login_hold: t.Optional(t.Boolean()),
  },
  { description: 'Challenge type to redirect the client' },
)

export const PlexAuthenticationChallengeSchema = t.Object(
  {
    flow_info: t.Optional(ContextualFlowInfoSchema),
    component: t.Optional(t.String({ default: 'ak-source-plex' })),
    response_errors: t.Optional(t.Record(t.String(), t.Array(ErrorDetailSchema))),
    client_id: t.String(),
    slug: t.String(),
  },
  { description: 'Challenge shown to the user in identification stage' },
)

export const TelegramLoginChallengeSchema = t.Object(
  {
    flow_info: t.Optional(ContextualFlowInfoSchema),
    component: t.Optional(t.String({ default: 'ak-source-telegram' })),
    response_errors: t.Optional(t.Record(t.String(), t.Array(ErrorDetailSchema))),
    bot_username: t.String({ description: 'Telegram bot username' }),
    request_message_access: t.Boolean(),
  },
  { description: 'Base login challenge for Identification stage' },
)

export const LoginChallengeTypesSchema = t.Union([
  RedirectChallengeSchema,
  AppleLoginChallengeSchema,
  PlexAuthenticationChallengeSchema,
  TelegramLoginChallengeSchema,
])

export const LoginSourceSchema = t.Object(
  {
    name: t.String(),
    icon_url: t.Optional(t.Union([t.String(), t.Null()])),
    icon_themed_urls: t.Optional(t.Union([ThemedUrlsSchema, t.Null()])),
    promoted: t.Optional(t.Boolean({ default: false })),
    challenge: LoginChallengeTypesSchema,
  },
  { description: 'Serializer for Login buttons of sources' },
)

export const IdentificationChallengeSchema = t.Object(
  {
    flow_info: t.Optional(ContextualFlowInfoSchema),
    component: t.Optional(t.String({ default: 'ak-stage-identification' })),
    response_errors: t.Optional(t.Record(t.String(), t.Array(ErrorDetailSchema))),
    user_fields: t.Union([t.Array(t.String()), t.Null()]),
    pending_user_identifier: t.Optional(t.Union([t.String(), t.Null()])),
    password_fields: t.Boolean(),
    allow_show_password: t.Optional(t.Boolean({ default: false })),
    application_pre: t.Optional(t.String()),
    application_pre_launch: t.Optional(t.String()),
    flow_designation: FlowDesignationEnumSchema,
    captcha_stage: t.Optional(t.Union([CaptchaChallengeSchema, t.Null()])),
    enroll_url: t.Optional(t.String()),
    recovery_url: t.Optional(t.String()),
    passwordless_url: t.Optional(t.String()),
    primary_action: t.String(),
    sources: t.Optional(t.Array(LoginSourceSchema)),
    show_source_labels: t.Boolean(),
    enable_remember_me: t.Optional(t.Boolean({ default: true })),
    passkey_challenge: t.Optional(t.Union([t.Record(t.String(), t.Unknown()), t.Null()])),
  },
  { description: 'Identification challenges with all UI elements' },
)

export const LogoutURLSchema = t.Object(
  {
    url: t.String(),
    provider_name: t.Optional(t.Union([t.String(), t.Null()])),
    binding: t.Optional(t.Union([t.String(), t.Null()])),
    saml_request: t.Optional(t.Union([t.String(), t.Null()])),
    saml_response: t.Optional(t.Union([t.String(), t.Null()])),
    saml_relay_state: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { description: 'Data for a single logout URL' },
)

export const IframeLogoutChallengeSchema = t.Object(
  {
    flow_info: t.Optional(ContextualFlowInfoSchema),
    component: t.Optional(t.String({ default: 'ak-provider-iframe-logout' })),
    response_errors: t.Optional(t.Record(t.String(), t.Array(ErrorDetailSchema))),
    logout_urls: t.Optional(t.Array(LogoutURLSchema)),
  },
  { description: 'Challenge for iframe logout' },
)

export const SAMLBindingsEnumSchema = t.UnionEnum(['redirect', 'post'], { default: undefined })

export const NativeLogoutChallengeSchema = t.Object(
  {
    flow_info: t.Optional(ContextualFlowInfoSchema),
    component: t.Optional(t.String({ default: 'ak-provider-saml-native-logout' })),
    response_errors: t.Optional(t.Record(t.String(), t.Array(ErrorDetailSchema))),
    provider_name: t.Optional(t.String()),
    is_complete: t.Optional(t.Boolean({ default: false })),
    post_url: t.Optional(t.String()),
    redirect_url: t.Optional(t.String()),
    saml_binding: t.Optional(SAMLBindingsEnumSchema),
    saml_request: t.Optional(t.String()),
    saml_response: t.Optional(t.String()),
    saml_relay_state: t.Optional(t.String()),
  },
  { description: 'Challenge for native browser logout' },
)

export const OAuthDeviceCodeChallengeSchema = t.Object(
  {
    flow_info: t.Optional(ContextualFlowInfoSchema),
    component: t.Optional(t.String({ default: 'ak-provider-oauth2-device-code' })),
    response_errors: t.Optional(t.Record(t.String(), t.Array(ErrorDetailSchema))),
  },
  { description: 'OAuth Device code challenge' },
)

export const OAuthDeviceCodeFinishChallengeSchema = t.Object(
  {
    flow_info: t.Optional(ContextualFlowInfoSchema),
    component: t.Optional(t.String({ default: 'ak-provider-oauth2-device-code-finish' })),
    response_errors: t.Optional(t.Record(t.String(), t.Array(ErrorDetailSchema))),
  },
  { description: 'Final challenge after user enters their code' },
)

export const PasswordChallengeSchema = t.Object(
  {
    flow_info: t.Optional(ContextualFlowInfoSchema),
    component: t.Optional(t.String({ default: 'ak-stage-password' })),
    response_errors: t.Optional(t.Record(t.String(), t.Array(ErrorDetailSchema))),
    pending_user: t.String(),
    pending_user_avatar: t.String(),
    recovery_url: t.Optional(t.String()),
    allow_show_password: t.Optional(t.Boolean({ default: false })),
  },
  { description: 'Password challenge UI fields' },
)

export const PromptTypeEnumSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const PromptChoiceSchema = t.Object(
  { value: t.String(), label: t.String() },
  { description: 'Serializer for a single Choice field' },
)

export const StagePromptSchema = t.Object(
  {
    field_key: t.String(),
    label: t.String(),
    type: PromptTypeEnumSchema,
    required: t.Boolean(),
    placeholder: t.String(),
    initial_value: t.String(),
    order: t.Integer({ maximum: 9007199254740991 }),
    sub_text: t.String(),
    choices: t.Union([t.Array(PromptChoiceSchema), t.Null()]),
  },
  { description: 'Serializer for a single Prompt field' },
)

export const PromptChallengeSchema = t.Object(
  {
    flow_info: t.Optional(ContextualFlowInfoSchema),
    component: t.Optional(t.String({ default: 'ak-stage-prompt' })),
    response_errors: t.Optional(t.Record(t.String(), t.Array(ErrorDetailSchema))),
    fields: t.Array(StagePromptSchema),
  },
  { description: 'Initial challenge being sent, define fields' },
)

export const SessionEndChallengeSchema = t.Object(
  {
    flow_info: t.Optional(ContextualFlowInfoSchema),
    component: t.Optional(t.String({ default: 'ak-stage-session-end' })),
    response_errors: t.Optional(t.Record(t.String(), t.Array(ErrorDetailSchema))),
    pending_user: t.String(),
    pending_user_avatar: t.String(),
    application_name: t.Optional(t.String()),
    application_launch_url: t.Optional(t.String()),
    invalidation_flow_url: t.Optional(t.String()),
    overview_url: t.Optional(t.String()),
    brand_name: t.String(),
  },
  { description: 'Challenge for ending a session' },
)

export const ShellChallengeSchema = t.Object(
  {
    flow_info: t.Optional(ContextualFlowInfoSchema),
    component: t.Optional(t.String({ default: 'xak-flow-shell' })),
    response_errors: t.Optional(t.Record(t.String(), t.Array(ErrorDetailSchema))),
    body: t.String(),
  },
  { description: 'challenge type to render HTML as-is' },
)

export const UserLoginChallengeSchema = t.Object(
  {
    flow_info: t.Optional(ContextualFlowInfoSchema),
    component: t.Optional(t.String({ default: 'ak-stage-user-login' })),
    response_errors: t.Optional(t.Record(t.String(), t.Array(ErrorDetailSchema))),
    pending_user: t.String(),
    pending_user_avatar: t.String(),
  },
  { description: 'Empty challenge' },
)

export const ChallengeTypesSchema = t.Union([
  AccessDeniedChallengeSchema,
  AppleLoginChallengeSchema,
  AuthenticatorDuoChallengeSchema,
  AuthenticatorEmailChallengeSchema,
  AuthenticatorSMSChallengeSchema,
  AuthenticatorStaticChallengeSchema,
  AuthenticatorTOTPChallengeSchema,
  AuthenticatorValidationChallengeSchema,
  AuthenticatorWebAuthnChallengeSchema,
  AutosubmitChallengeSchema,
  CaptchaChallengeSchema,
  ConsentChallengeSchema,
  DummyChallengeSchema,
  EmailChallengeSchema,
  EndpointAgentChallengeSchema,
  FlowErrorChallengeSchema,
  FrameChallengeSchema,
  IdentificationChallengeSchema,
  IframeLogoutChallengeSchema,
  NativeLogoutChallengeSchema,
  OAuthDeviceCodeChallengeSchema,
  OAuthDeviceCodeFinishChallengeSchema,
  PasswordChallengeSchema,
  PlexAuthenticationChallengeSchema,
  PromptChallengeSchema,
  RedirectChallengeSchema,
  SessionEndChallengeSchema,
  ShellChallengeSchema,
  TelegramLoginChallengeSchema,
  UserLoginChallengeSchema,
])

export const ClientTypeEnumSchema = t.UnionEnum(['confidential', 'public'], { default: undefined })

export const CompatibilityModeEnumSchema = t.UnionEnum(
  ['default', 'aws', 'slack', 'sfdc', 'gitlab', 'webex', 'vcenter'],
  { default: undefined },
)

export const RACProviderAuthModeEnumSchema = t.UnionEnum(['static', 'prompt'], {
  default: undefined,
})

export const RACProviderSchema = t.Object(
  {
    pk: t.Readonly(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
    name: t.String(),
    authentication_flow: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description:
            'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
        }),
        t.Null(),
      ]),
    ),
    authorization_flow: t.String({
      format: 'uuid',
      description: 'Flow used when authorizing this provider.',
    }),
    property_mappings: t.Optional(t.Array(t.String({ format: 'uuid' }))),
    component: t.Readonly(
      t.String({
        description: 'Get object component so that we know how to edit the object',
        readOnly: true,
      }),
    ),
    assigned_application_slug: t.Readonly(
      t.Union([
        t.String({ description: 'Internal application name, used in URLs.', readOnly: true }),
        t.Null(),
      ]),
    ),
    assigned_application_name: t.Readonly(
      t.Union([t.String({ description: "Application's display Name.", readOnly: true }), t.Null()]),
    ),
    assigned_backchannel_application_slug: t.Readonly(
      t.Union([
        t.String({ description: 'Internal application name, used in URLs.', readOnly: true }),
        t.Null(),
      ]),
    ),
    assigned_backchannel_application_name: t.Readonly(
      t.Union([t.String({ description: "Application's display Name.", readOnly: true }), t.Null()]),
    ),
    verbose_name: t.Readonly(
      t.String({ description: "Return object's verbose_name", readOnly: true }),
    ),
    verbose_name_plural: t.Readonly(
      t.String({ description: "Return object's plural verbose_name", readOnly: true }),
    ),
    meta_model_name: t.Readonly(
      t.String({ description: 'Return internal model name', readOnly: true }),
    ),
    settings: t.Optional(t.Record(t.String(), t.Unknown())),
    outpost_set: t.Readonly(t.Array(t.String(), { readOnly: true })),
    access_group: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description:
            'Only devices in this access group can be accessed through this provider. When left empty, every device the user has access to can be accessed.',
        }),
        t.Null(),
      ]),
    ),
    maximum_connections: t.Optional(
      t.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Maximum concurrent connections to a single device. Can be set to -1 to disable the limit.',
      }),
    ),
    auth_mode: t.Optional(RACProviderAuthModeEnumSchema),
    connection_expiry: t.Optional(
      t.String({
        description:
          'Determines how long a session lasts. Default of 0 means that the sessions lasts until the browser is closed. (Format: hours=-1;minutes=-2;seconds=-3)',
      }),
    ),
    delete_token_on_disconnect: t.Optional(
      t.Boolean({
        description: 'When set to true, connection tokens will be deleted upon disconnect.',
      }),
    ),
  },
  { description: 'RACProvider Serializer' },
)

export const ConnectionTokenSchema = t.Object(
  {
    pk: t.Optional(t.String({ format: 'uuid', title: 'Connection token uuid' })),
    provider: t.Integer({ maximum: 9007199254740991 }),
    provider_obj: t.Readonly(RACProviderSchema),
    device: t.String({ format: 'uuid' }),
    device_name: t.Readonly(t.String({ readOnly: true })),
    user: t.Readonly(PartialUserSchema),
  },
  { description: 'ConnectionToken Serializer' },
)

export const ConnectionTokenRequestSchema = t.Object(
  {
    pk: t.Optional(t.String({ format: 'uuid', title: 'Connection token uuid' })),
    provider: t.Integer({ maximum: 9007199254740991 }),
    device: t.String({ format: 'uuid' }),
  },
  { description: 'ConnectionToken Serializer' },
)

export const ConnectorSchema = t.Object({
  connector_uuid: t.Optional(t.String({ format: 'uuid' })),
  name: t.String(),
  enabled: t.Optional(t.Boolean()),
  component: t.Readonly(
    t.String({
      description: 'Get object component so that we know how to edit the object',
      readOnly: true,
    }),
  ),
  verbose_name: t.Readonly(
    t.String({ description: "Return object's verbose_name", readOnly: true }),
  ),
  verbose_name_plural: t.Readonly(
    t.String({ description: "Return object's plural verbose_name", readOnly: true }),
  ),
  meta_model_name: t.Readonly(
    t.String({ description: 'Return internal model name', readOnly: true }),
  ),
})

export const ConsentChallengeResponseRequestSchema = t.Object(
  {
    component: t.Optional(t.String({ minLength: 1, default: 'ak-stage-consent' })),
    token: t.String({ minLength: 1 }),
  },
  { description: 'Consent challenge response, any valid response request is valid' },
)

export const ConsentModeEnumSchema = t.UnionEnum(['always_require', 'permanent', 'expiring'], {
  default: undefined,
})

export const ConsentStageSchema = t.Object(
  {
    pk: t.Readonly(t.String({ format: 'uuid', title: 'Stage uuid', readOnly: true })),
    name: t.String(),
    component: t.Readonly(
      t.String({
        description: 'Get object type so that we know how to edit the object',
        readOnly: true,
      }),
    ),
    verbose_name: t.Readonly(
      t.String({ description: "Return object's verbose_name", readOnly: true }),
    ),
    verbose_name_plural: t.Readonly(
      t.String({ description: "Return object's plural verbose_name", readOnly: true }),
    ),
    meta_model_name: t.Readonly(
      t.String({ description: 'Return internal model name', readOnly: true }),
    ),
    flow_set: t.Readonly(t.Array(FlowSetSchema, { readOnly: true })),
    mode: t.Optional(ConsentModeEnumSchema),
    consent_expire_in: t.Optional(
      t.String({
        title: 'Consent expires in',
        description: 'Offset after which consent expires. (Format: hours=1;minutes=2;seconds=3).',
      }),
    ),
  },
  { description: 'ConsentStage Serializer' },
)

export const ConsentStageRequestSchema = t.Object(
  {
    name: t.String({ minLength: 1 }),
    mode: t.Optional(ConsentModeEnumSchema),
    consent_expire_in: t.Optional(
      t.String({
        minLength: 1,
        title: 'Consent expires in',
        description: 'Offset after which consent expires. (Format: hours=1;minutes=2;seconds=3).',
      }),
    ),
  },
  { description: 'ConsentStage Serializer' },
)

export const ContentTypeSchema = t.Object({
  id: t.Readonly(t.Integer({ maximum: 9007199254740991, readOnly: true })),
  app_label: t.Readonly(t.String({ readOnly: true })),
  model: t.Readonly(t.String({ readOnly: true })),
  verbose_name_plural: t.Readonly(t.String({ readOnly: true })),
  fully_qualified_model: t.Readonly(t.String({ readOnly: true })),
})

export const ContentTypeEnumSchema = t.UnionEnum(
  ['authentik_core.application', 'authentik_core.group', 'authentik_rbac.role'],
  { default: undefined },
)

export const CountryCodeEnumSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const FooterLinkSchema = t.Object(
  {
    href: t.Readonly(t.Union([t.String({ readOnly: true }), t.Null()])),
    name: t.Readonly(t.String({ readOnly: true })),
  },
  { description: 'Links returned in Config API' },
)

export const UiThemeEnumSchema = t.UnionEnum(['automatic', 'light', 'dark'], { default: undefined })

export const CurrentBrandSchema = t.Object(
  {
    matched_domain: t.String(),
    branding_title: t.String(),
    branding_logo: t.String(),
    branding_logo_themed_urls: t.Readonly(t.Union([ThemedUrlsSchema, t.Null()])),
    branding_favicon: t.String(),
    branding_favicon_themed_urls: t.Readonly(t.Union([ThemedUrlsSchema, t.Null()])),
    branding_custom_css: t.String(),
    branding_map_tiles: t.String(),
    ui_footer_links: t.Readonly(t.Array(FooterLinkSchema, { readOnly: true })),
    ui_theme: t.Readonly(UiThemeEnumSchema),
    flow_authentication: t.Optional(t.String()),
    flow_user_switch: t.Optional(t.String()),
    flow_invalidation: t.Optional(t.String()),
    flow_recovery: t.Optional(t.String()),
    flow_unenrollment: t.Optional(t.String()),
    flow_user_settings: t.Optional(t.String()),
    flow_device_code: t.Optional(t.String()),
    flow_lockdown: t.Optional(t.String()),
    flow_request: t.Optional(t.String()),
    default_locale: t.Readonly(t.String({ readOnly: true })),
    flags: t.Readonly(
      t.Object(
        {
          flows_continuous_login: t.Boolean({
            description:
              'Upon successful authentication, re-start authentication in other open tabs.',
          }),
        },
        { readOnly: true },
      ),
    ),
  },
  { description: 'Partial brand information for styling' },
)

export const CustomPermissionSchema = t.Object({
  pk: t.Readonly(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
  codename: t.String({ maxLength: 100 }),
  name: t.String({ maxLength: 255 }),
  model: t.String(),
  permission: t.Readonly(t.String({ readOnly: true })),
})

export const CustomPermissionRequestSchema = t.Object({
  codename: t.String({ minLength: 1, maxLength: 100 }),
  name: t.String({ minLength: 1, maxLength: 255 }),
  model: t.String({ minLength: 1 }),
})

export const DataExportSchema = t.Object(
  {
    id: t.Readonly(t.String({ format: 'uuid', readOnly: true })),
    requested_by: t.Readonly(PartialUserSchema),
    requested_on: t.Readonly(t.Date({ readOnly: true })),
    content_type: t.Readonly(ContentTypeSchema),
    query_params: t.Record(t.String(), t.Unknown()),
    file_url: t.Readonly(t.String({ readOnly: true })),
    completed: t.Readonly(t.Boolean({ readOnly: true })),
  },
  {
    description:
      'Mixin to validate that a valid enterprise license\nexists before allowing to save the object',
  },
)

export const DeliveryMethodEnumSchema = t.UnionEnum(
  [
    'https://schemas.openid.net/secevent/risc/delivery-method/push',
    'https://schemas.openid.net/secevent/risc/delivery-method/poll',
    'urn:ietf:rfc:8935',
    'urn:ietf:rfc:8936',
  ],
  { default: undefined },
)

export const DenyStageSchema = t.Object(
  {
    pk: t.Readonly(t.String({ format: 'uuid', title: 'Stage uuid', readOnly: true })),
    name: t.String(),
    component: t.Readonly(
      t.String({
        description: 'Get object type so that we know how to edit the object',
        readOnly: true,
      }),
    ),
    verbose_name: t.Readonly(
      t.String({ description: "Return object's verbose_name", readOnly: true }),
    ),
    verbose_name_plural: t.Readonly(
      t.String({ description: "Return object's plural verbose_name", readOnly: true }),
    ),
    meta_model_name: t.Readonly(
      t.String({ description: 'Return internal model name', readOnly: true }),
    ),
    flow_set: t.Readonly(t.Array(FlowSetSchema, { readOnly: true })),
    deny_message: t.Optional(t.String()),
  },
  { description: 'DenyStage Serializer' },
)

export const DenyStageRequestSchema = t.Object(
  { name: t.String({ minLength: 1 }), deny_message: t.Optional(t.String()) },
  { description: 'DenyStage Serializer' },
)

export const DetailedCountrySchema = t.Object({ code: CountryCodeEnumSchema, name: t.String() })

export const DeviceSchema = t.Object(
  {
    verbose_name: t.Readonly(
      t.String({ description: "Return object's verbose_name", readOnly: true }),
    ),
    verbose_name_plural: t.Readonly(
      t.String({ description: "Return object's plural verbose_name", readOnly: true }),
    ),
    meta_model_name: t.Readonly(
      t.String({ description: 'Return internal model name', readOnly: true }),
    ),
    pk: t.String(),
    name: t.String(),
    type: t.Readonly(t.String({ description: 'Get type of device', readOnly: true })),
    confirmed: t.Boolean(),
    created: t.Readonly(t.Date({ readOnly: true })),
    last_updated: t.Readonly(t.Date({ readOnly: true })),
    last_used: t.Readonly(t.Union([t.Date({ readOnly: true }), t.Null()])),
    extra_description: t.Readonly(
      t.Union([t.String({ description: 'Get extra description', readOnly: true }), t.Null()]),
    ),
    external_id: t.Readonly(
      t.Union([t.String({ description: 'Get external Device ID', readOnly: true }), t.Null()]),
    ),
  },
  { description: 'Serializer for authenticator devices' },
)

export const DeviceAccessGroupSchema = t.Object({
  pbm_uuid: t.Readonly(t.String({ format: 'uuid', readOnly: true })),
  name: t.String(),
  attributes: t.Optional(t.Record(t.String(), t.Unknown())),
})

export const DeviceAccessGroupRequestSchema = t.Object({
  name: t.String({ minLength: 1 }),
  attributes: t.Optional(t.Record(t.String(), t.Unknown())),
})

export const DeviceFactsOSFamilySchema = t.UnionEnum(
  ['linux', 'unix', 'bsd', 'windows', 'mac_os', 'android', 'i_os', 'other'],
  { default: undefined },
)

export const OperatingSystemSchema = t.Object(
  {
    family: DeviceFactsOSFamilySchema,
    name: t.Optional(
      t.String({ description: "Operating System name, such as 'Server 2022' or 'Ubuntu'" }),
    ),
    version: t.Optional(
      t.String({
        description:
          'Operating System version, must always be the version number but may contain build name',
      }),
    ),
    arch: t.Optional(t.String()),
  },
  {
    description:
      'For example:\n{"family":"linux","name":"Ubuntu","version":"24.04.3 LTS (Noble Numbat)","arch":"amd64"}\n{"family": "windows","name":"Server 2022 Datacenter","version":"10.0.20348.4405","arch":"amd64"}\n{"family": "windows","name":"Server 2022 Datacenter","version":"10.0.20348.4405","arch":"amd64"}\n{"family": "mac_os", "name": "", "version": "26.2", "arch": "arm64"}',
  },
)

export const DiskSchema = t.Object({
  name: t.String(),
  mountpoint: t.String(),
  label: t.Optional(t.String()),
  capacity_total_bytes: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  capacity_used_bytes: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  encryption_enabled: t.Optional(t.Boolean({ default: false })),
})

export const NetworkInterfaceSchema = t.Object({
  name: t.String(),
  hardware_address: t.String(),
  ip_addresses: t.Optional(t.Array(t.String())),
  dns_servers: t.Optional(t.Array(t.String())),
})

export const NetworkSchema = t.Object({
  hostname: t.String(),
  firewall_enabled: t.Optional(t.Boolean()),
  interfaces: t.Array(NetworkInterfaceSchema),
  gateway: t.Optional(t.String()),
})

export const HardwareSchema = t.Object({
  model: t.Optional(t.String()),
  manufacturer: t.Optional(t.String()),
  serial: t.String(),
  cpu_name: t.Optional(t.String()),
  cpu_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  memory_bytes: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const SoftwareSchema = t.Object({
  name: t.String(),
  version: t.Optional(t.String()),
  source: t.String(),
  path: t.Optional(t.String()),
})

export const ProcessSchema = t.Object({
  id: t.Integer({ maximum: 9007199254740991 }),
  name: t.String(),
  user: t.Optional(t.String()),
})

export const DeviceUserSchema = t.Object({
  id: t.String(),
  username: t.Optional(t.String()),
  name: t.Optional(t.String()),
  home: t.Optional(t.String()),
})

export const DeviceGroupSchema = t.Object({ id: t.String(), name: t.Optional(t.String()) })

export const DeviceFactsSchema = t.Object({
  os: t.Optional(t.Union([OperatingSystemSchema, t.Null()])),
  disks: t.Optional(t.Union([t.Array(DiskSchema), t.Null()])),
  network: t.Optional(t.Union([NetworkSchema, t.Null()])),
  hardware: t.Optional(t.Union([HardwareSchema, t.Null()])),
  software: t.Optional(t.Union([t.Array(SoftwareSchema), t.Null()])),
  processes: t.Optional(t.Union([t.Array(ProcessSchema), t.Null()])),
  users: t.Optional(t.Union([t.Array(DeviceUserSchema), t.Null()])),
  groups: t.Optional(t.Union([t.Array(DeviceGroupSchema), t.Null()])),
  vendor: t.Optional(t.Record(t.String(), t.Unknown())),
})

export const VendorEnumSchema = t.UnionEnum(
  [
    'goauthentik.io/@merged',
    'goauthentik.io/platform',
    'fleetdm.com',
    'chrome.google.com',
    'intune.microsoft.com',
  ],
  { default: undefined },
)

export const DeviceFactSnapshotSchema = t.Object({
  data: DeviceFactsSchema,
  connection: t.String({ format: 'uuid' }),
  created: t.Readonly(t.Date({ readOnly: true })),
  expires: t.Readonly(t.Union([t.Date({ readOnly: true }), t.Null()])),
  vendor: t.Readonly(VendorEnumSchema),
})

export const DeviceConnectionSchema = t.Object({
  device: t.String({ format: 'uuid' }),
  connector: t.String({ format: 'uuid' }),
  connector_obj: t.Readonly(ConnectorSchema),
  latest_snapshot: t.Readonly(t.Union([DeviceFactSnapshotSchema, t.Null()])),
})

export const OperatingSystemRequestSchema = t.Object(
  {
    family: DeviceFactsOSFamilySchema,
    name: t.Optional(
      t.String({
        minLength: 1,
        description: "Operating System name, such as 'Server 2022' or 'Ubuntu'",
      }),
    ),
    version: t.Optional(
      t.String({
        minLength: 1,
        description:
          'Operating System version, must always be the version number but may contain build name',
      }),
    ),
    arch: t.Optional(t.String({ minLength: 1 })),
  },
  {
    description:
      'For example:\n{"family":"linux","name":"Ubuntu","version":"24.04.3 LTS (Noble Numbat)","arch":"amd64"}\n{"family": "windows","name":"Server 2022 Datacenter","version":"10.0.20348.4405","arch":"amd64"}\n{"family": "windows","name":"Server 2022 Datacenter","version":"10.0.20348.4405","arch":"amd64"}\n{"family": "mac_os", "name": "", "version": "26.2", "arch": "arm64"}',
  },
)

export const DiskRequestSchema = t.Object({
  name: t.String({ minLength: 1 }),
  mountpoint: t.String({ minLength: 1 }),
  label: t.Optional(t.String()),
  capacity_total_bytes: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  capacity_used_bytes: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  encryption_enabled: t.Optional(t.Boolean({ default: false })),
})

export const NetworkInterfaceRequestSchema = t.Object({
  name: t.String({ minLength: 1 }),
  hardware_address: t.String({ minLength: 1 }),
  ip_addresses: t.Optional(t.Array(t.String({ minLength: 1 }))),
  dns_servers: t.Optional(t.Array(t.String({ minLength: 1 }))),
})

export const NetworkRequestSchema = t.Object({
  hostname: t.String({ minLength: 1 }),
  firewall_enabled: t.Optional(t.Boolean()),
  interfaces: t.Array(NetworkInterfaceRequestSchema),
  gateway: t.Optional(t.String({ minLength: 1 })),
})

export const HardwareRequestSchema = t.Object({
  model: t.Optional(t.String({ minLength: 1 })),
  manufacturer: t.Optional(t.String({ minLength: 1 })),
  serial: t.String({ minLength: 1 }),
  cpu_name: t.Optional(t.String({ minLength: 1 })),
  cpu_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  memory_bytes: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const SoftwareRequestSchema = t.Object({
  name: t.String({ minLength: 1 }),
  version: t.Optional(t.String()),
  source: t.String({ minLength: 1 }),
  path: t.Optional(t.String({ minLength: 1 })),
})

export const ProcessRequestSchema = t.Object({
  id: t.Integer({ maximum: 9007199254740991 }),
  name: t.String({ minLength: 1 }),
  user: t.Optional(t.String({ minLength: 1 })),
})

export const DeviceUserRequestSchema = t.Object({
  id: t.String({ minLength: 1 }),
  username: t.Optional(t.String({ minLength: 1 })),
  name: t.Optional(t.String({ minLength: 1 })),
  home: t.Optional(t.String({ minLength: 1 })),
})

export const DeviceGroupRequestSchema = t.Object({
  id: t.String({ minLength: 1 }),
  name: t.Optional(t.String({ minLength: 1 })),
})

export const DeviceFactsRequestSchema = t.Object({
  os: t.Optional(t.Union([OperatingSystemRequestSchema, t.Null()])),
  disks: t.Optional(t.Union([t.Array(DiskRequestSchema), t.Null()])),
  network: t.Optional(t.Union([NetworkRequestSchema, t.Null()])),
  hardware: t.Optional(t.Union([HardwareRequestSchema, t.Null()])),
  software: t.Optional(t.Union([t.Array(SoftwareRequestSchema), t.Null()])),
  processes: t.Optional(t.Union([t.Array(ProcessRequestSchema), t.Null()])),
  users: t.Optional(t.Union([t.Array(DeviceUserRequestSchema), t.Null()])),
  groups: t.Optional(t.Union([t.Array(DeviceGroupRequestSchema), t.Null()])),
  vendor: t.Optional(t.Record(t.String(), t.Unknown())),
})

export const DeviceSummarySchema = t.Object(
  {
    total_count: t.Integer({ maximum: 9007199254740991 }),
    unreachable_count: t.Integer({ maximum: 9007199254740991 }),
    outdated_agent_count: t.Integer({ maximum: 9007199254740991 }),
  },
  { description: 'Summary of registered devices' },
)

export const PolicySchema = t.Object(
  {
    pk: t.Readonly(t.String({ format: 'uuid', title: 'Policy uuid', readOnly: true })),
    name: t.String(),
    execution_logging: t.Optional(
      t.Boolean({
        description:
          'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
      }),
    ),
    component: t.Readonly(
      t.String({
        description: 'Get object component so that we know how to edit the object',
        readOnly: true,
      }),
    ),
    verbose_name: t.Readonly(
      t.String({ description: "Return object's verbose_name", readOnly: true }),
    ),
    verbose_name_plural: t.Readonly(
      t.String({ description: "Return object's plural verbose_name", readOnly: true }),
    ),
    meta_model_name: t.Readonly(
      t.String({ description: 'Return internal model name', readOnly: true }),
    ),
    bound_to: t.Readonly(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Return objects policy is bound to',
        readOnly: true,
      }),
    ),
    last_updated: t.Readonly(t.Date({ readOnly: true })),
    created: t.Readonly(t.Date({ readOnly: true })),
  },
  { description: 'Policy Serializer' },
)

export const PartialGroupSchema = t.Object(
  {
    pk: t.Readonly(t.String({ format: 'uuid', title: 'Group uuid', readOnly: true })),
    num_pk: t.Readonly(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Get a numerical, int32 ID for the group',
        readOnly: true,
      }),
    ),
    name: t.String(),
    is_superuser: t.Optional(
      t.Boolean({ description: 'Users added to this group will be superusers.' }),
    ),
    attributes: t.Optional(t.Record(t.String(), t.Unknown())),
  },
  { description: 'Partial Group Serializer, does not include child relations.' },
)

export const DeviceUserBindingSchema = t.Object(
  {
    pk: t.Readonly(t.String({ format: 'uuid', title: 'Policy binding uuid', readOnly: true })),
    policy: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
    group: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
    user: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    policy_obj: t.Readonly(t.Union([PolicySchema, t.Null()])),
    group_obj: t.Readonly(t.Union([PartialGroupSchema, t.Null()])),
    user_obj: t.Readonly(t.Union([PartialUserSchema, t.Null()])),
    target: t.String({ format: 'uuid' }),
    negate: t.Optional(
      t.Boolean({ description: 'Negates the outcome of the policy. Messages are unaffected.' }),
    ),
    enabled: t.Optional(t.Boolean()),
    dry_run: t.Optional(t.Boolean({ description: 'Execute the policy but ignore its result.' })),
    order: t.Integer({ minimum: -2147483648, maximum: 2147483647 }),
    timeout: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 2147483647,
        description: 'Timeout after which Policy execution is terminated.',
      }),
    ),
    failure_result: t.Optional(t.Boolean({ description: 'Result if the Policy execution fails.' })),
    expires: t.Readonly(t.Union([t.Date({ readOnly: true }), t.Null()])),
    expiring: t.Readonly(t.Boolean({ readOnly: true })),
    is_primary: t.Optional(t.Boolean()),
    connector: t.Readonly(t.Union([t.String({ format: 'uuid', readOnly: true }), t.Null()])),
    connector_obj: t.Readonly(ConnectorSchema),
  },
  { description: 'PolicyBinding Serializer' },
)

export const DeviceUserBindingRequestSchema = t.Object(
  {
    policy: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
    group: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
    user: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    target: t.String({ format: 'uuid' }),
    negate: t.Optional(
      t.Boolean({ description: 'Negates the outcome of the policy. Messages are unaffected.' }),
    ),
    enabled: t.Optional(t.Boolean()),
    dry_run: t.Optional(t.Boolean({ description: 'Execute the policy but ignore its result.' })),
    order: t.Integer({ minimum: -2147483648, maximum: 2147483647 }),
    timeout: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 2147483647,
        description: 'Timeout after which Policy execution is terminated.',
      }),
    ),
    failure_result: t.Optional(t.Boolean({ description: 'Result if the Policy execution fails.' })),
    is_primary: t.Optional(t.Boolean()),
  },
  { description: 'PolicyBinding Serializer' },
)

export const DiagramEdgeTypeEnumSchema = t.UnionEnum(
  [
    'proceed',
    'binding',
    'policy-passed',
    'policy-denied',
    'requirement-fulfilled',
    'requirement-unfulfilled',
  ],
  { default: undefined },
)

export const DiagramEdgeSchema = t.Object(
  {
    origin: t.Readonly(t.String({ readOnly: true })),
    target: t.Readonly(t.String({ readOnly: true })),
    type: t.Readonly(DiagramEdgeTypeEnumSchema),
  },
  { description: "Base serializer class which doesn't implement create/update methods" },
)

export const DiagramNodeTypeEnumSchema = t.UnionEnum(
  ['flow-start', 'pre-flow-policies', 'authentication-requirement', 'stage', 'policy', 'flow-end'],
  { default: undefined },
)

export const DiagramNodeSchema = t.Object(
  {
    identifier: t.Readonly(t.String({ readOnly: true })),
    type: t.Readonly(DiagramNodeTypeEnumSchema),
    name: t.Readonly(t.String({ readOnly: true })),
    verbose_name: t.Readonly(t.String({ readOnly: true })),
    model: t.Readonly(t.String({ readOnly: true })),
    pk: t.Readonly(t.String({ readOnly: true })),
    component: t.Readonly(t.String({ readOnly: true })),
    binding_model: t.Readonly(t.String({ readOnly: true })),
    binding_pk: t.Readonly(t.String({ readOnly: true })),
    binding_order: t.Readonly(
      t.Union([t.Integer({ maximum: 9007199254740991, readOnly: true }), t.Null()]),
    ),
  },
  { description: "Base serializer class which doesn't implement create/update methods" },
)

export const DigestAlgorithmEnumSchema = t.UnionEnum(
  [
    'http://www.w3.org/2000/09/xmldsig#sha1',
    'http://www.w3.org/2001/04/xmlenc#sha256',
    'http://www.w3.org/2001/04/xmldsig-more#sha384',
    'http://www.w3.org/2001/04/xmlenc#sha512',
  ],
  { default: undefined },
)

export const DockerServiceConnectionSchema = t.Object(
  {
    pk: t.Readonly(t.String({ format: 'uuid', title: 'Uuid', readOnly: true })),
    name: t.String(),
    local: t.Optional(
      t.Boolean({
        description:
          'If enabled, use the local connection. Required Docker socket/Kubernetes Integration',
      }),
    ),
    component: t.Readonly(t.String({ readOnly: true })),
    verbose_name: t.Readonly(
      t.String({ description: "Return object's verbose_name", readOnly: true }),
    ),
    verbose_name_plural: t.Readonly(
      t.String({ description: "Return object's plural verbose_name", readOnly: true }),
    ),
    meta_model_name: t.Readonly(
      t.String({ description: 'Return internal model name', readOnly: true }),
    ),
    url: t.String({
      description:
        "Can be in the format of 'unix://<path>' when connecting to a local docker daemon, or 'https://<hostname>:2376' when connecting to a remote system.",
    }),
    tls_verification: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description:
            "CA which the endpoint's Certificate is verified against. Can be left empty for no validation.",
        }),
        t.Null(),
      ]),
    ),
    tls_authentication: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description:
            'Certificate/Key used for authentication. Can be left empty for no authentication.',
        }),
        t.Null(),
      ]),
    ),
  },
  { description: 'DockerServiceConnection Serializer' },
)

export const DockerServiceConnectionRequestSchema = t.Object(
  {
    name: t.String({ minLength: 1 }),
    local: t.Optional(
      t.Boolean({
        description:
          'If enabled, use the local connection. Required Docker socket/Kubernetes Integration',
      }),
    ),
    url: t.String({
      minLength: 1,
      description:
        "Can be in the format of 'unix://<path>' when connecting to a local docker daemon, or 'https://<hostname>:2376' when connecting to a remote system.",
    }),
    tls_verification: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description:
            "CA which the endpoint's Certificate is verified against. Can be left empty for no validation.",
        }),
        t.Null(),
      ]),
    ),
    tls_authentication: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description:
            'Certificate/Key used for authentication. Can be left empty for no authentication.',
        }),
        t.Null(),
      ]),
    ),
  },
  { description: 'DockerServiceConnection Serializer' },
)

export const DummyChallengeResponseRequestSchema = t.Object(
  { component: t.Optional(t.String({ minLength: 1, default: 'ak-stage-dummy' })) },
  { description: 'Dummy challenge response' },
)

export const DummyPolicySchema = t.Object(
  {
    pk: t.Readonly(t.String({ format: 'uuid', title: 'Policy uuid', readOnly: true })),
    name: t.String(),
    execution_logging: t.Optional(
      t.Boolean({
        description:
          'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
      }),
    ),
    component: t.Readonly(
      t.String({
        description: 'Get object component so that we know how to edit the object',
        readOnly: true,
      }),
    ),
    verbose_name: t.Readonly(
      t.String({ description: "Return object's verbose_name", readOnly: true }),
    ),
    verbose_name_plural: t.Readonly(
      t.String({ description: "Return object's plural verbose_name", readOnly: true }),
    ),
    meta_model_name: t.Readonly(
      t.String({ description: 'Return internal model name', readOnly: true }),
    ),
    bound_to: t.Readonly(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Return objects policy is bound to',
        readOnly: true,
      }),
    ),
    last_updated: t.Readonly(t.Date({ readOnly: true })),
    created: t.Readonly(t.Date({ readOnly: true })),
    result: t.Optional(t.Boolean()),
    wait_min: t.Optional(t.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    wait_max: t.Optional(t.Integer({ minimum: -2147483648, maximum: 2147483647 })),
  },
  { description: 'Dummy Policy Serializer' },
)

export const DummyPolicyRequestSchema = t.Object(
  {
    name: t.String({ minLength: 1 }),
    execution_logging: t.Optional(
      t.Boolean({
        description:
          'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
      }),
    ),
    result: t.Optional(t.Boolean()),
    wait_min: t.Optional(t.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    wait_max: t.Optional(t.Integer({ minimum: -2147483648, maximum: 2147483647 })),
  },
  { description: 'Dummy Policy Serializer' },
)

export const DummyStageSchema = t.Object(
  {
    pk: t.Readonly(t.String({ format: 'uuid', title: 'Stage uuid', readOnly: true })),
    name: t.String(),
    component: t.Readonly(
      t.String({
        description: 'Get object type so that we know how to edit the object',
        readOnly: true,
      }),
    ),
    verbose_name: t.Readonly(
      t.String({ description: "Return object's verbose_name", readOnly: true }),
    ),
    verbose_name_plural: t.Readonly(
      t.String({ description: "Return object's plural verbose_name", readOnly: true }),
    ),
    meta_model_name: t.Readonly(
      t.String({ description: 'Return internal model name', readOnly: true }),
    ),
    flow_set: t.Readonly(t.Array(FlowSetSchema, { readOnly: true })),
    throw_error: t.Optional(t.Boolean()),
  },
  { description: 'DummyStage Serializer' },
)

export const DummyStageRequestSchema = t.Object(
  { name: t.String({ minLength: 1 }), throw_error: t.Optional(t.Boolean()) },
  { description: 'DummyStage Serializer' },
)

export const DuoDeviceSchema = t.Object(
  {
    pk: t.Readonly(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
    name: t.String({ maxLength: 64, description: 'The human-readable name of this device.' }),
    user: t.Readonly(PartialUserSchema),
  },
  { description: 'Serializer for Duo authenticator devices' },
)

export const DuoResponseEnumSchema = t.UnionEnum(['success', 'waiting', 'invalid'], {
  default: undefined,
})

export const DuoDeviceEnrollmentStatusSchema = t.Object({ duo_response: DuoResponseEnumSchema })

export const DuoDeviceRequestSchema = t.Object(
  {
    name: t.String({
      minLength: 1,
      maxLength: 64,
      description: 'The human-readable name of this device.',
    }),
  },
  { description: 'Serializer for Duo authenticator devices' },
)

export const EmailChallengeResponseRequestSchema = t.Object(
  { component: t.Optional(t.String({ minLength: 1, default: 'ak-stage-email' })) },
  {
    description:
      'Email challenge resposen. No fields. This challenge is\nalways declared invalid to give the user a chance to retry',
  },
)

export const EmailDeviceSchema = t.Object(
  {
    name: t.String({ maxLength: 64, description: 'The human-readable name of this device.' }),
    pk: t.Readonly(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
    email: t.Readonly(t.String({ format: 'email', readOnly: true })),
    user: t.Readonly(PartialUserSchema),
  },
  { description: 'Serializer for email authenticator devices' },
)

export const EmailDeviceRequestSchema = t.Object(
  {
    name: t.String({
      minLength: 1,
      maxLength: 64,
      description: 'The human-readable name of this device.',
    }),
  },
  { description: 'Serializer for email authenticator devices' },
)

export const EmailStageSchema = t.Object(
  {
    pk: t.Readonly(t.String({ format: 'uuid', title: 'Stage uuid', readOnly: true })),
    name: t.String(),
    component: t.Readonly(
      t.String({
        description: 'Get object type so that we know how to edit the object',
        readOnly: true,
      }),
    ),
    verbose_name: t.Readonly(
      t.String({ description: "Return object's verbose_name", readOnly: true }),
    ),
    verbose_name_plural: t.Readonly(
      t.String({ description: "Return object's plural verbose_name", readOnly: true }),
    ),
    meta_model_name: t.Readonly(
      t.String({ description: 'Return internal model name', readOnly: true }),
    ),
    flow_set: t.Readonly(t.Array(FlowSetSchema, { readOnly: true })),
    use_global_settings: t.Optional(
      t.Boolean({
        description:
          'When enabled, global Email connection settings will be used and connection settings below will be ignored.',
      }),
    ),
    host: t.Optional(t.String()),
    port: t.Optional(t.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    username: t.Optional(t.String()),
    use_tls: t.Optional(t.Boolean()),
    use_ssl: t.Optional(t.Boolean()),
    timeout: t.Optional(t.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    from_address: t.Optional(t.String({ format: 'email', maxLength: 254 })),
    token_expiry: t.Optional(
      t.String({
        description: 'Time the token sent is valid (Format: hours=3,minutes=17,seconds=300).',
      }),
    ),
    subject: t.Optional(t.String()),
    template: t.Optional(t.String()),
    activate_user_on_success: t.Optional(
      t.Boolean({ description: 'Activate users upon completion of stage.' }),
    ),
    recovery_max_attempts: t.Optional(t.Integer({ minimum: 0, maximum: 2147483647 })),
    recovery_cache_timeout: t.Optional(
      t.String({
        description:
          'The time window used to count recent account recovery attempts. If the number of attempts exceed recovery_max_attempts within this period, further attempts will be rate-limited. (Format: hours=1;minutes=2;seconds=3).',
      }),
    ),
  },
  { description: 'EmailStage Serializer' },
)

export const EmailStageRequestSchema = t.Object(
  {
    name: t.String({ minLength: 1 }),
    use_global_settings: t.Optional(
      t.Boolean({
        description:
          'When enabled, global Email connection settings will be used and connection settings below will be ignored.',
      }),
    ),
    host: t.Optional(t.String({ minLength: 1 })),
    port: t.Optional(t.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    username: t.Optional(t.String()),
    password: t.Optional(t.String({ writeOnly: true })),
    use_tls: t.Optional(t.Boolean()),
    use_ssl: t.Optional(t.Boolean()),
    timeout: t.Optional(t.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    from_address: t.Optional(t.String({ format: 'email', minLength: 1, maxLength: 254 })),
    token_expiry: t.Optional(
      t.String({
        minLength: 1,
        description: 'Time the token sent is valid (Format: hours=3,minutes=17,seconds=300).',
      }),
    ),
    subject: t.Optional(t.String({ minLength: 1 })),
    template: t.Optional(t.String({ minLength: 1 })),
    activate_user_on_success: t.Optional(
      t.Boolean({ description: 'Activate users upon completion of stage.' }),
    ),
    recovery_max_attempts: t.Optional(t.Integer({ minimum: 0, maximum: 2147483647 })),
    recovery_cache_timeout: t.Optional(
      t.String({
        minLength: 1,
        description:
          'The time window used to count recent account recovery attempts. If the number of attempts exceed recovery_max_attempts within this period, further attempts will be rate-limited. (Format: hours=1;minutes=2;seconds=3).',
      }),
    ),
  },
  { description: 'EmailStage Serializer' },
)

export const EncryptionAlgorithmEnumSchema = t.UnionEnum(
  [
    'http://www.w3.org/2001/04/xmlenc#aes128-cbc',
    'http://www.w3.org/2001/04/xmlenc#aes256-cbc',
    'http://www.w3.org/2009/xmlenc11#aes128-gcm',
    'http://www.w3.org/2009/xmlenc11#aes256-gcm',
  ],
  { default: undefined },
)

export const EndpointSchema = t.Object(
  { id: t.String(), functions: t.Array(t.String()) },
  { description: "Base serializer class which doesn't implement create/update methods" },
)

export const EndpointAgentChallengeResponseRequestSchema = t.Object(
  {
    component: t.Optional(t.String({ minLength: 1, default: 'ak-stage-endpoint-agent' })),
    response: t.Optional(t.Union([t.String({ minLength: 1 }), t.Null()])),
  },
  { description: 'Response to signed challenge' },
)

export const ProtocolEnumSchema = t.UnionEnum(['rdp', 'vnc', 'ssh'], { default: undefined })

export const RACConnectionOverrideSchema = t.Object(
  {
    host: t.String({ description: 'Hostname/IP to connect to. Optionally specify the port.' }),
    protocol: ProtocolEnumSchema,
  },
  { description: 'RACConnectionOverride Serializer' },
)

export const EndpointDeviceSchema = t.Object({
  device_uuid: t.Optional(t.String({ format: 'uuid' })),
  pbm_uuid: t.Readonly(t.String({ format: 'uuid', readOnly: true })),
  name: t.String(),
  access_group: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
  access_group_obj: t.Optional(DeviceAccessGroupSchema),
  expiring: t.Optional(t.Boolean()),
  expires: t.Optional(t.Union([t.Date(), t.Null()])),
  facts: t.Readonly(t.Union([DeviceFactSnapshotSchema, t.Null()])),
  attributes: t.Optional(t.Record(t.String(), t.Unknown())),
  primary_binding_obj: t.Readonly(t.Union([DeviceUserBindingSchema, t.Null()])),
  rac: t.Union([RACConnectionOverrideSchema, t.Null()]),
})

export const EndpointDeviceDetailsSchema = t.Object({
  device_uuid: t.Optional(t.String({ format: 'uuid' })),
  pbm_uuid: t.Readonly(t.String({ format: 'uuid', readOnly: true })),
  name: t.String(),
  access_group: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
  access_group_obj: t.Optional(DeviceAccessGroupSchema),
  expiring: t.Optional(t.Boolean()),
  expires: t.Optional(t.Union([t.Date(), t.Null()])),
  facts: t.Readonly(t.Union([DeviceFactSnapshotSchema, t.Null()])),
  attributes: t.Optional(t.Record(t.String(), t.Unknown())),
  primary_binding_obj: t.Readonly(t.Union([DeviceUserBindingSchema, t.Null()])),
  rac: t.Union([RACConnectionOverrideSchema, t.Null()]),
  connections_obj: t.Array(DeviceConnectionSchema),
  policies: t.Readonly(t.Array(t.String({ format: 'uuid' }), { readOnly: true })),
  connections: t.Readonly(t.Array(t.String({ format: 'uuid' }), { readOnly: true })),
})

export const RACConnectionOverrideRequestSchema = t.Object(
  {
    host: t.String({
      minLength: 1,
      description: 'Hostname/IP to connect to. Optionally specify the port.',
    }),
    protocol: ProtocolEnumSchema,
  },
  { description: 'RACConnectionOverride Serializer' },
)

export const EndpointDeviceRequestSchema = t.Object({
  device_uuid: t.Optional(t.String({ format: 'uuid' })),
  name: t.String({ minLength: 1 }),
  access_group: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
  access_group_obj: t.Optional(DeviceAccessGroupRequestSchema),
  expiring: t.Optional(t.Boolean()),
  expires: t.Optional(t.Union([t.Date(), t.Null()])),
  attributes: t.Optional(t.Record(t.String(), t.Unknown())),
  rac: t.Union([RACConnectionOverrideRequestSchema, t.Null()]),
})

export const StageModeEnumSchema = t.UnionEnum(['optional', 'required'], { default: undefined })

export const EndpointStageSchema = t.Object(
  {
    pk: t.Readonly(t.String({ format: 'uuid', title: 'Stage uuid', readOnly: true })),
    name: t.String(),
    component: t.Readonly(
      t.String({
        description: 'Get object type so that we know how to edit the object',
        readOnly: true,
      }),
    ),
    verbose_name: t.Readonly(
      t.String({ description: "Return object's verbose_name", readOnly: true }),
    ),
    verbose_name_plural: t.Readonly(
      t.String({ description: "Return object's plural verbose_name", readOnly: true }),
    ),
    meta_model_name: t.Readonly(
      t.String({ description: 'Return internal model name', readOnly: true }),
    ),
    flow_set: t.Readonly(t.Array(FlowSetSchema, { readOnly: true })),
    connector: t.String({ format: 'uuid' }),
    connector_obj: t.Readonly(ConnectorSchema),
    mode: t.Optional(StageModeEnumSchema),
  },
  { description: 'EndpointStage Serializer' },
)

export const EndpointStageRequestSchema = t.Object(
  {
    name: t.String({ minLength: 1 }),
    connector: t.String({ format: 'uuid' }),
    mode: t.Optional(StageModeEnumSchema),
  },
  { description: 'EndpointStage Serializer' },
)

export const EnrollRequestSchema = t.Object(
  { device_serial: t.String({ minLength: 1 }), device_name: t.String({ minLength: 1 }) },
  { description: "Base serializer class which doesn't implement create/update methods" },
)

export const EnrollmentTokenSchema = t.Object({
  token_uuid: t.Readonly(t.String({ format: 'uuid', readOnly: true })),
  device_group: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
  device_group_obj: t.Readonly(t.Union([DeviceAccessGroupSchema, t.Null()])),
  connector: t.String({ format: 'uuid' }),
  name: t.String(),
  expiring: t.Optional(t.Boolean()),
  expires: t.Optional(t.Union([t.Date(), t.Null()])),
})

export const EnrollmentTokenRequestSchema = t.Object({
  device_group: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
  connector: t.String({ format: 'uuid' }),
  name: t.String({ minLength: 1 }),
  expiring: t.Optional(t.Boolean()),
  expires: t.Optional(t.Union([t.Date(), t.Null()])),
})

export const EventActionsSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const EventSchema = t.Object(
  {
    pk: t.Readonly(t.String({ format: 'uuid', title: 'Event uuid', readOnly: true })),
    user: t.Optional(t.Record(t.String(), t.Unknown())),
    action: EventActionsSchema,
    app: t.String(),
    context: t.Optional(t.Record(t.String(), t.Unknown())),
    client_ip: t.Optional(t.Union([t.String(), t.Null()])),
    created: t.Readonly(t.Date({ readOnly: true })),
    expires: t.Optional(t.Date()),
    brand: t.Optional(t.Record(t.String(), t.Unknown())),
  },
  { description: 'Event Serializer' },
)

export const ModelEnumSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const EventMatcherPolicySchema = t.Object(
  {
    pk: t.Readonly(t.String({ format: 'uuid', title: 'Policy uuid', readOnly: true })),
    name: t.String(),
    execution_logging: t.Optional(
      t.Boolean({
        description:
          'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
      }),
    ),
    component: t.Readonly(
      t.String({
        description: 'Get object component so that we know how to edit the object',
        readOnly: true,
      }),
    ),
    verbose_name: t.Readonly(
      t.String({ description: "Return object's verbose_name", readOnly: true }),
    ),
    verbose_name_plural: t.Readonly(
      t.String({ description: "Return object's plural verbose_name", readOnly: true }),
    ),
    meta_model_name: t.Readonly(
      t.String({ description: 'Return internal model name', readOnly: true }),
    ),
    bound_to: t.Readonly(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Return objects policy is bound to',
        readOnly: true,
      }),
    ),
    last_updated: t.Readonly(t.Date({ readOnly: true })),
    created: t.Readonly(t.Date({ readOnly: true })),
    action: t.Optional(t.Union([EventActionsSchema, t.Null()])),
    client_ip: t.Optional(
      t.Union([
        t.String({
          description:
            "Matches Event's Client IP (strict matching, for network matching use an Expression Policy)",
        }),
        t.Null(),
      ]),
    ),
    app: t.Optional(t.Union([AppEnumSchema, t.Null()])),
    model: t.Optional(t.Union([ModelEnumSchema, t.Null()])),
    query: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { description: 'Event Matcher Policy Serializer' },
)

export const EventMatcherPolicyRequestSchema = t.Object(
  {
    name: t.String({ minLength: 1 }),
    execution_logging: t.Optional(
      t.Boolean({
        description:
          'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
      }),
    ),
    action: t.Optional(t.Union([EventActionsSchema, t.Null()])),
    client_ip: t.Optional(
      t.Union([
        t.String({
          minLength: 1,
          description:
            "Matches Event's Client IP (strict matching, for network matching use an Expression Policy)",
        }),
        t.Null(),
      ]),
    ),
    app: t.Optional(t.Union([AppEnumSchema, t.Null()])),
    model: t.Optional(t.Union([ModelEnumSchema, t.Null()])),
    query: t.Optional(t.Union([t.String({ minLength: 1 }), t.Null()])),
  },
  { description: 'Event Matcher Policy Serializer' },
)

export const EventRequestSchema = t.Object(
  {
    user: t.Optional(t.Record(t.String(), t.Unknown())),
    action: EventActionsSchema,
    app: t.String({ minLength: 1 }),
    context: t.Optional(t.Record(t.String(), t.Unknown())),
    client_ip: t.Optional(t.Union([t.String({ minLength: 1 }), t.Null()])),
    expires: t.Optional(t.Date()),
    brand: t.Optional(t.Record(t.String(), t.Unknown())),
  },
  { description: 'Event Serializer' },
)

export const EventStatsSchema = t.Object(
  {
    unique_users: t.Integer({ maximum: 9007199254740991 }),
    count_step: t.Record(t.String(), t.Unknown()),
  },
  { description: 'Count of unique users in events and aggregated counts per specified deltas' },
)

export const EventTopPerUserSchema = t.Object(
  {
    application: t.Record(t.String(), t.Unknown()),
    counted_events: t.Integer({ maximum: 9007199254740991 }),
    unique_users: t.Integer({ maximum: 9007199254740991 }),
  },
  { description: "Response object of Event's top_per_user" },
)

export const EventVolumeSchema = t.Object(
  { action: EventActionsSchema, time: t.Date(), count: t.Integer({ maximum: 9007199254740991 }) },
  { description: 'Count of events of action created on day for a single event action' },
)

export const EventsRequestedEnumSchema = t.UnionEnum(
  [
    'https://schemas.openid.net/secevent/caep/event-type/session-revoked',
    'https://schemas.openid.net/secevent/caep/event-type/token-claims-change',
    'https://schemas.openid.net/secevent/caep/event-type/credential-change',
    'https://schemas.openid.net/secevent/caep/event-type/assurance-level-change',
    'https://schemas.openid.net/secevent/caep/event-type/device-compliance-change',
    'https://schemas.openid.net/secevent/caep/event-type/session-established',
    'https://schemas.openid.net/secevent/caep/event-type/session-presented',
    'https://schemas.openid.net/secevent/caep/event-type/risk-level-change',
    'https://schemas.openid.net/secevent/ssf/event-type/verification',
  ],
  { default: undefined },
)

export const RoleSchema = t.Object(
  { pk: t.Readonly(t.String({ format: 'uuid', title: 'Uuid', readOnly: true })), name: t.String() },
  { description: 'Role serializer' },
)

export const UserTypeEnumSchema = t.UnionEnum(
  ['internal', 'external', 'service_account', 'internal_service_account'],
  { default: undefined },
)

export const UserSchema = t.Object(
  {
    pk: t.Readonly(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
    username: t.String({ maxLength: 150 }),
    name: t.String({ description: "User's display name." }),
    is_active: t.Optional(
      t.Boolean({
        title: 'Active',
        description:
          'Designates whether this user should be treated as active. Unselect this instead of deleting accounts.',
      }),
    ),
    last_login: t.Optional(t.Union([t.Date(), t.Null()])),
    date_joined: t.Readonly(t.Date({ readOnly: true })),
    is_superuser: t.Readonly(t.Boolean({ readOnly: true })),
    groups: t.Optional(t.Array(t.String({ format: 'uuid' }))),
    groups_obj: t.Readonly(t.Union([t.Array(PartialGroupSchema, { readOnly: true }), t.Null()])),
    roles: t.Optional(t.Array(t.String({ format: 'uuid' }))),
    roles_obj: t.Readonly(t.Union([t.Array(RoleSchema, { readOnly: true }), t.Null()])),
    email: t.Optional(t.String({ format: 'email', maxLength: 254, title: 'Email address' })),
    avatar: t.Readonly(
      t.String({
        description: "User's avatar, either a http/https URL or a data URI",
        readOnly: true,
      }),
    ),
    attributes: t.Optional(t.Record(t.String(), t.Unknown())),
    uid: t.Readonly(t.String({ readOnly: true })),
    path: t.Optional(t.String()),
    type: t.Optional(UserTypeEnumSchema),
    uuid: t.Readonly(t.String({ format: 'uuid', readOnly: true })),
    password_change_date: t.Readonly(t.Date({ readOnly: true })),
    password_locked: t.Readonly(
      t.Boolean({
        description: "Whether the user's password currently refuses authentication.",
        readOnly: true,
      }),
    ),
    password_device: t.Readonly(
      t.Union([t.Integer({ maximum: 9007199254740991, readOnly: true }), t.Null()]),
    ),
    last_updated: t.Readonly(t.Date({ readOnly: true })),
  },
  { description: 'User Serializer' },
)

export const ExpiringBaseGrantModelSchema = t.Object(
  {
    pk: t.Readonly(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
    provider: ProviderSchema,
    user: UserSchema,
    is_expired: t.Readonly(
      t.Boolean({ description: 'Check if token is expired yet.', readOnly: true }),
    ),
    expires: t.Optional(t.Union([t.Date(), t.Null()])),
    scope: t.Array(t.String()),
  },
  { description: 'Serializer for BaseGrantModel and ExpiringBaseGrant' },
)

export const ExpressionPolicySchema = t.Object(
  {
    pk: t.Readonly(t.String({ format: 'uuid', title: 'Policy uuid', readOnly: true })),
    name: t.String(),
    execution_logging: t.Optional(
      t.Boolean({
        description:
          'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
      }),
    ),
    component: t.Readonly(
      t.String({
        description: 'Get object component so that we know how to edit the object',
        readOnly: true,
      }),
    ),
    verbose_name: t.Readonly(
      t.String({ description: "Return object's verbose_name", readOnly: true }),
    ),
    verbose_name_plural: t.Readonly(
      t.String({ description: "Return object's plural verbose_name", readOnly: true }),
    ),
    meta_model_name: t.Readonly(
      t.String({ description: 'Return internal model name', readOnly: true }),
    ),
    bound_to: t.Readonly(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Return objects policy is bound to',
        readOnly: true,
      }),
    ),
    last_updated: t.Readonly(t.Date({ readOnly: true })),
    created: t.Readonly(t.Date({ readOnly: true })),
    expression: t.String(),
  },
  { description: 'Group Membership Policy Serializer' },
)

export const ExpressionPolicyRequestSchema = t.Object(
  {
    name: t.String({ minLength: 1 }),
    execution_logging: t.Optional(
      t.Boolean({
        description:
          'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
      }),
    ),
    expression: t.String({ minLength: 1 }),
  },
  { description: 'Group Membership Policy Serializer' },
)

export const ExtraRoleObjectPermissionSchema = t.Object(
  {
    id: t.Readonly(t.Integer({ maximum: 9007199254740991, readOnly: true })),
    codename: t.Readonly(t.String({ readOnly: true })),
    model: t.Readonly(t.String({ title: 'Python model class name', readOnly: true })),
    app_label: t.Readonly(t.String({ readOnly: true })),
    object_pk: t.String(),
    name: t.Readonly(t.String({ readOnly: true })),
    app_label_verbose: t.Readonly(
      t.String({ description: "Get app label from permission's model", readOnly: true }),
    ),
    model_verbose: t.Readonly(
      t.String({ description: "Get model label from permission's model", readOnly: true }),
    ),
    object_description: t.Readonly(
      t.Union([
        t.String({
          description:
            'Get model description from attached model. This operation takes at least\none additional query, and the description is only shown if the role has the\nview_ permission on the object',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
  },
  { description: 'Role permission with additional object-related data' },
)

export const FileListSchema = t.Object(
  {
    name: t.String(),
    mime_type: t.String(),
    url: t.String(),
    themed_urls: t.Optional(t.Union([ThemedUrlsSchema, t.Null()])),
  },
  { description: "Base serializer class which doesn't implement create/update methods" },
)

export const FileUploadRequestSchema = t.Object(
  {
    file: t.File(),
    name: t.Optional(t.String()),
    usage: t.Optional(t.String({ minLength: 1, default: 'media' })),
  },
  { description: "Base serializer class which doesn't implement create/update methods" },
)

export const FleetConnectorSchema = t.Object(
  {
    connector_uuid: t.Optional(t.String({ format: 'uuid' })),
    name: t.String(),
    enabled: t.Optional(t.Boolean()),
    component: t.Readonly(
      t.String({
        description: 'Get object component so that we know how to edit the object',
        readOnly: true,
      }),
    ),
    verbose_name: t.Readonly(
      t.String({ description: "Return object's verbose_name", readOnly: true }),
    ),
    verbose_name_plural: t.Readonly(
      t.String({ description: "Return object's plural verbose_name", readOnly: true }),
    ),
    meta_model_name: t.Readonly(
      t.String({ description: 'Return internal model name', readOnly: true }),
    ),
    url: t.String({ format: 'uri', maxLength: 200 }),
    headers_mapping: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description:
            'Configure additional headers to be sent. Mapping should return a dictionary of key-value pairs',
        }),
        t.Null(),
      ]),
    ),
    map_users: t.Optional(t.Boolean()),
    map_teams_access_group: t.Optional(t.Boolean()),
  },
  { description: 'FleetConnector Serializer' },
)

export const FleetConnectorRequestSchema = t.Object(
  {
    connector_uuid: t.Optional(t.String({ format: 'uuid' })),
    name: t.String({ minLength: 1 }),
    enabled: t.Optional(t.Boolean()),
    url: t.String({ format: 'uri', minLength: 1, maxLength: 200 }),
    token: t.String({ minLength: 1, writeOnly: true }),
    headers_mapping: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description:
            'Configure additional headers to be sent. Mapping should return a dictionary of key-value pairs',
        }),
        t.Null(),
      ]),
    ),
    map_users: t.Optional(t.Boolean()),
    map_teams_access_group: t.Optional(t.Boolean()),
  },
  { description: 'FleetConnector Serializer' },
)

export const FlowSchema = t.Object(
  {
    pk: t.Readonly(t.String({ format: 'uuid', title: 'Flow uuid', readOnly: true })),
    policybindingmodel_ptr_id: t.Readonly(t.String({ format: 'uuid', readOnly: true })),
    name: t.String(),
    slug: t.String({ pattern: '^[-a-zA-Z0-9_]+$', description: 'Visible in the URL.' }),
    title: t.String({ description: 'Shown as the Title in Flow pages.' }),
    designation: FlowDesignationEnumSchema,
    background: t.Optional(t.String({ description: 'Background shown during execution' })),
    background_url: t.Readonly(
      t.String({ description: 'Get the URL to the background image', readOnly: true }),
    ),
    background_themed_urls: t.Readonly(t.Union([ThemedUrlsSchema, t.Null()])),
    stages: t.Readonly(t.Array(t.String({ format: 'uuid' }), { readOnly: true })),
    policies: t.Readonly(t.Array(t.String({ format: 'uuid' }), { readOnly: true })),
    cache_count: t.Readonly(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Get count of cached flows',
        readOnly: true,
      }),
    ),
    policy_engine_mode: t.Optional(PolicyEngineModeSchema),
    compatibility_mode: t.Optional(
      t.Boolean({
        description:
          'Enable compatibility mode, increases compatibility with password managers on mobile devices.',
      }),
    ),
    export_url: t.Readonly(t.String({ description: 'Get export URL for flow', readOnly: true })),
    layout: t.Optional(FlowLayoutEnumSchema),
    denied_action: t.Optional(DeniedActionEnumSchema),
    authentication: t.Optional(AuthenticationEnumSchema),
  },
  { description: 'Flow Serializer' },
)

export const FrameChallengeResponseRequestSchema = t.Object(
  { component: t.Optional(t.String({ minLength: 1, default: 'xak-flow-frame' })) },
  { description: 'Base class for all challenge responses' },
)

export const IdentificationChallengeResponseRequestSchema = t.Object(
  {
    component: t.Optional(t.String({ minLength: 1, default: 'ak-stage-identification' })),
    uid_field: t.Optional(t.Union([t.String(), t.Null()])),
    password: t.Optional(t.Union([t.String(), t.Null()])),
    captcha_token: t.Optional(t.Union([t.String(), t.Null()])),
    passkey: t.Optional(t.Union([t.Record(t.String(), t.Unknown()), t.Null()])),
  },
  { description: 'Identification challenge' },
)

export const IframeLogoutChallengeResponseRequestSchema = t.Object(
  { component: t.Optional(t.String({ minLength: 1, default: 'ak-provider-iframe-logout' })) },
  { description: 'Response for iframe logout' },
)

export const NativeLogoutChallengeResponseRequestSchema = t.Object(
  { component: t.Optional(t.String({ minLength: 1, default: 'ak-provider-saml-native-logout' })) },
  { description: 'Response for native browser logout' },
)

export const OAuthDeviceCodeChallengeResponseRequestSchema = t.Object(
  {
    component: t.Optional(t.String({ minLength: 1, default: 'ak-provider-oauth2-device-code' })),
    code: t.String({ minLength: 1 }),
  },
  { description: 'Response that includes the user-entered device code' },
)

export const OAuthDeviceCodeFinishChallengeResponseRequestSchema = t.Object(
  {
    component: t.Optional(
      t.String({ minLength: 1, default: 'ak-provider-oauth2-device-code-finish' }),
    ),
  },
  { description: 'Response that device has been authenticated and tab can be closed' },
)

export const PasswordChallengeResponseRequestSchema = t.Object(
  {
    component: t.Optional(t.String({ minLength: 1, default: 'ak-stage-password' })),
    password: t.String({ minLength: 1 }),
  },
  { description: 'Password challenge response' },
)

export const PlexAuthenticationChallengeResponseRequestSchema = t.Object(
  { component: t.Optional(t.String({ minLength: 1, default: 'ak-source-plex' })) },
  { description: 'Pseudo class for plex response' },
)

export const PromptChallengeResponseRequestSchema = t.Object(
  { component: t.Optional(t.String({ minLength: 1, default: 'ak-stage-prompt' })) },
  {
    additionalProperties: t.Unknown(),
    description: 'Validate response, fields are dynamically created based\non the stage',
  },
)

export const RedirectChallengeResponseRequestSchema = t.Object(
  {
    component: t.Optional(t.String({ minLength: 1, default: 'xak-flow-redirect' })),
    to: t.String({ minLength: 1 }),
  },
  { description: 'Redirect challenge response' },
)

export const TelegramChallengeResponseRequestSchema = t.Object(
  {
    id: t.Integer({ maximum: 9007199254740991 }),
    first_name: t.Optional(t.String({ minLength: 1, maxLength: 255 })),
    last_name: t.Optional(t.String({ minLength: 1, maxLength: 255 })),
    username: t.Optional(t.String({ minLength: 1, maxLength: 255 })),
    photo_url: t.Optional(t.String({ format: 'uri', minLength: 1 })),
    auth_date: t.Integer({ maximum: 9007199254740991 }),
    hash: t.String({ minLength: 1, maxLength: 64 }),
    component: t.Optional(t.String({ minLength: 1, default: 'ak-source-telegram' })),
  },
  { description: 'Base class for all challenge responses' },
)

export const UserLoginChallengeResponseRequestSchema = t.Object(
  {
    component: t.Optional(t.String({ minLength: 1, default: 'ak-stage-user-login' })),
    remember_me: t.Boolean(),
  },
  { description: 'User login challenge' },
)

export const FlowChallengeResponseRequestSchema = t.Union([
  AppleChallengeResponseRequestSchema,
  AuthenticatorDuoChallengeResponseRequestSchema,
  AuthenticatorEmailChallengeResponseRequestSchema,
  AuthenticatorSMSChallengeResponseRequestSchema,
  AuthenticatorStaticChallengeResponseRequestSchema,
  AuthenticatorTOTPChallengeResponseRequestSchema,
  AuthenticatorValidationChallengeResponseRequestSchema,
  AuthenticatorWebAuthnChallengeResponseRequestSchema,
  AutoSubmitChallengeResponseRequestSchema,
  CaptchaChallengeResponseRequestSchema,
  ConsentChallengeResponseRequestSchema,
  DummyChallengeResponseRequestSchema,
  EmailChallengeResponseRequestSchema,
  EndpointAgentChallengeResponseRequestSchema,
  FrameChallengeResponseRequestSchema,
  IdentificationChallengeResponseRequestSchema,
  IframeLogoutChallengeResponseRequestSchema,
  NativeLogoutChallengeResponseRequestSchema,
  OAuthDeviceCodeChallengeResponseRequestSchema,
  OAuthDeviceCodeFinishChallengeResponseRequestSchema,
  PasswordChallengeResponseRequestSchema,
  PlexAuthenticationChallengeResponseRequestSchema,
  PromptChallengeResponseRequestSchema,
  RedirectChallengeResponseRequestSchema,
  TelegramChallengeResponseRequestSchema,
  UserLoginChallengeResponseRequestSchema,
])

export const FlowDiagramSchema = t.Object(
  {
    nodes: t.Readonly(t.Array(DiagramNodeSchema, { readOnly: true })),
    edges: t.Readonly(t.Array(DiagramEdgeSchema, { readOnly: true })),
  },
  { description: "Base serializer class which doesn't implement create/update methods" },
)

export const StageSchema = t.Object(
  {
    pk: t.Readonly(t.String({ format: 'uuid', title: 'Stage uuid', readOnly: true })),
    name: t.String(),
    component: t.Readonly(
      t.String({
        description: 'Get object type so that we know how to edit the object',
        readOnly: true,
      }),
    ),
    verbose_name: t.Readonly(
      t.String({ description: "Return object's verbose_name", readOnly: true }),
    ),
    verbose_name_plural: t.Readonly(
      t.String({ description: "Return object's plural verbose_name", readOnly: true }),
    ),
    meta_model_name: t.Readonly(
      t.String({ description: 'Return internal model name', readOnly: true }),
    ),
    flow_set: t.Readonly(t.Array(FlowSetSchema, { readOnly: true })),
  },
  { description: 'Stage Serializer' },
)

export const InvalidResponseActionEnumSchema = t.UnionEnum(
  ['retry', 'restart', 'restart_with_context'],
  { default: undefined },
)

export const FlowStageBindingSchema = t.Object(
  {
    pk: t.Readonly(t.String({ format: 'uuid', title: 'Fsb uuid', readOnly: true })),
    policybindingmodel_ptr_id: t.Readonly(t.String({ format: 'uuid', readOnly: true })),
    target: t.String({ format: 'uuid' }),
    stage: t.String({ format: 'uuid' }),
    stage_obj: t.Readonly(StageSchema),
    evaluate_on_plan: t.Optional(
      t.Boolean({ description: 'Evaluate policies during the Flow planning process.' }),
    ),
    re_evaluate_policies: t.Optional(
      t.Boolean({ description: 'Evaluate policies when the Stage is presented to the user.' }),
    ),
    order: t.Integer({ minimum: -2147483648, maximum: 2147483647 }),
    policy_engine_mode: t.Optional(PolicyEngineModeSchema),
    invalid_response_action: t.Optional(InvalidResponseActionEnumSchema),
  },
  { description: 'FlowStageBinding Serializer' },
)

export const FlowInspectorPlanSchema = t.Object(
  {
    current_stage: t.Readonly(FlowStageBindingSchema),
    next_planned_stage: t.Readonly(FlowStageBindingSchema),
    plan_context: t.Readonly(
      t.Record(t.String(), t.Unknown(), {
        description: "Get the plan's context, sanitized",
        readOnly: true,
      }),
    ),
    session_id: t.Readonly(t.String({ description: 'Get a unique session ID', readOnly: true })),
  },
  { description: 'Serializer for an active FlowPlan' },
)

export const FlowInspectionSchema = t.Object(
  {
    plans: t.Array(FlowInspectorPlanSchema),
    current_plan: t.Optional(FlowInspectorPlanSchema),
    is_completed: t.Boolean(),
  },
  { description: 'Serializer for inspect endpoint' },
)

export const FlowRequestSchema = t.Object(
  {
    name: t.String({ minLength: 1 }),
    slug: t.String({
      pattern: '^[-a-zA-Z0-9_]+$',
      minLength: 1,
      description: 'Visible in the URL.',
    }),
    title: t.String({ minLength: 1, description: 'Shown as the Title in Flow pages.' }),
    designation: FlowDesignationEnumSchema,
    background: t.Optional(t.String({ description: 'Background shown during execution' })),
    policy_engine_mode: t.Optional(PolicyEngineModeSchema),
    compatibility_mode: t.Optional(
      t.Boolean({
        description:
          'Enable compatibility mode, increases compatibility with password managers on mobile devices.',
      }),
    ),
    layout: t.Optional(FlowLayoutEnumSchema),
    denied_action: t.Optional(DeniedActionEnumSchema),
    authentication: t.Optional(AuthenticationEnumSchema),
  },
  { description: 'Flow Serializer' },
)

export const FlowStageBindingRequestSchema = t.Object(
  {
    target: t.String({ format: 'uuid' }),
    stage: t.String({ format: 'uuid' }),
    evaluate_on_plan: t.Optional(
      t.Boolean({ description: 'Evaluate policies during the Flow planning process.' }),
    ),
    re_evaluate_policies: t.Optional(
      t.Boolean({ description: 'Evaluate policies when the Stage is presented to the user.' }),
    ),
    order: t.Integer({ minimum: -2147483648, maximum: 2147483647 }),
    policy_engine_mode: t.Optional(PolicyEngineModeSchema),
    invalid_response_action: t.Optional(InvalidResponseActionEnumSchema),
  },
  { description: 'FlowStageBinding Serializer' },
)

export const ForceBindingEnumSchema = t.UnionEnum(
  [
    'urn:oasis:names:tc:SAML:2.0:bindings:HTTP-POST',
    'urn:oasis:names:tc:SAML:2.0:bindings:HTTP-Redirect',
  ],
  { default: undefined },
)

export const FormatEnumSchema = t.UnionEnum(['json', 'yaml'], { default: undefined })

export const GenericErrorSchema = t.Object(
  { detail: t.String(), code: t.Optional(t.String()) },
  { description: 'Generic API Error' },
)

export const GeoIPPolicySchema = t.Object(
  {
    pk: t.Readonly(t.String({ format: 'uuid', title: 'Policy uuid', readOnly: true })),
    name: t.String(),
    execution_logging: t.Optional(
      t.Boolean({
        description:
          'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
      }),
    ),
    component: t.Readonly(
      t.String({
        description: 'Get object component so that we know how to edit the object',
        readOnly: true,
      }),
    ),
    verbose_name: t.Readonly(
      t.String({ description: "Return object's verbose_name", readOnly: true }),
    ),
    verbose_name_plural: t.Readonly(
      t.String({ description: "Return object's plural verbose_name", readOnly: true }),
    ),
    meta_model_name: t.Readonly(
      t.String({ description: 'Return internal model name', readOnly: true }),
    ),
    bound_to: t.Readonly(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Return objects policy is bound to',
        readOnly: true,
      }),
    ),
    last_updated: t.Readonly(t.Date({ readOnly: true })),
    created: t.Readonly(t.Date({ readOnly: true })),
    asns: t.Optional(t.Array(t.Integer({ minimum: -2147483648, maximum: 2147483647 }))),
    countries: t.Array(CountryCodeEnumSchema, { maxItems: 249 }),
    countries_obj: t.Readonly(
      t.Array(t.Object({ code: t.String({ minLength: 2, maxLength: 2 }), name: t.String() }), {
        readOnly: true,
      }),
    ),
    check_history_distance: t.Optional(t.Boolean()),
    history_max_distance_km: t.Optional(
      t.Integer({ format: 'int64', minimum: 0, maximum: 9223372036854776000 }),
    ),
    distance_tolerance_km: t.Optional(t.Integer({ minimum: 0, maximum: 2147483647 })),
    history_login_count: t.Optional(t.Integer({ minimum: 0, maximum: 2147483647 })),
    check_impossible_travel: t.Optional(t.Boolean()),
    impossible_tolerance_km: t.Optional(t.Integer({ minimum: 0, maximum: 2147483647 })),
  },
  { description: 'GeoIP Policy Serializer' },
)

export const GeoIPPolicyRequestSchema = t.Object(
  {
    name: t.String({ minLength: 1 }),
    execution_logging: t.Optional(
      t.Boolean({
        description:
          'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
      }),
    ),
    asns: t.Optional(t.Array(t.Integer({ minimum: -2147483648, maximum: 2147483647 }))),
    countries: t.Array(CountryCodeEnumSchema, { maxItems: 249 }),
    check_history_distance: t.Optional(t.Boolean()),
    history_max_distance_km: t.Optional(
      t.Integer({ format: 'int64', minimum: 0, maximum: 9223372036854776000 }),
    ),
    distance_tolerance_km: t.Optional(t.Integer({ minimum: 0, maximum: 2147483647 })),
    history_login_count: t.Optional(t.Integer({ minimum: 0, maximum: 2147483647 })),
    check_impossible_travel: t.Optional(t.Boolean()),
    impossible_tolerance_km: t.Optional(t.Integer({ minimum: 0, maximum: 2147483647 })),
  },
  { description: 'GeoIP Policy Serializer' },
)

export const GeoipBindingEnumSchema = t.UnionEnum(
  ['no_binding', 'bind_continent', 'bind_continent_country', 'bind_continent_country_city'],
  { default: undefined },
)

export const GlobalTaskStatusSchema = t.Object({
  queued: t.Readonly(t.Integer({ maximum: 9007199254740991, readOnly: true })),
  consumed: t.Readonly(t.Integer({ maximum: 9007199254740991, readOnly: true })),
  preprocess: t.Readonly(t.Integer({ maximum: 9007199254740991, readOnly: true })),
  running: t.Readonly(t.Integer({ maximum: 9007199254740991, readOnly: true })),
  postprocess: t.Readonly(t.Integer({ maximum: 9007199254740991, readOnly: true })),
  rejected: t.Readonly(t.Integer({ maximum: 9007199254740991, readOnly: true })),
  done: t.Readonly(t.Integer({ maximum: 9007199254740991, readOnly: true })),
  info: t.Readonly(t.Integer({ maximum: 9007199254740991, readOnly: true })),
  warning: t.Readonly(t.Integer({ maximum: 9007199254740991, readOnly: true })),
  error: t.Readonly(t.Integer({ maximum: 9007199254740991, readOnly: true })),
})

export const GoogleChromeConnectorSchema = t.Object(
  {
    connector_uuid: t.Optional(t.String({ format: 'uuid' })),
    name: t.String(),
    enabled: t.Optional(t.Boolean()),
    component: t.Readonly(
      t.String({
        description: 'Get object component so that we know how to edit the object',
        readOnly: true,
      }),
    ),
    verbose_name: t.Readonly(
      t.String({ description: "Return object's verbose_name", readOnly: true }),
    ),
    verbose_name_plural: t.Readonly(
      t.String({ description: "Return object's plural verbose_name", readOnly: true }),
    ),
    meta_model_name: t.Readonly(
      t.String({ description: 'Return internal model name', readOnly: true }),
    ),
    credentials: t.Record(t.String(), t.Unknown()),
    chrome_url: t.Readonly(
      t.Union([
        t.String({
          description: 'Full URL to be used in Google Workspace configuration',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
  },
  { description: 'GoogleChromeConnector Serializer' },
)

export const GoogleChromeConnectorRequestSchema = t.Object(
  {
    connector_uuid: t.Optional(t.String({ format: 'uuid' })),
    name: t.String({ minLength: 1 }),
    enabled: t.Optional(t.Boolean()),
    credentials: t.Record(t.String(), t.Unknown()),
  },
  { description: 'GoogleChromeConnector Serializer' },
)

export const GoogleEndpointDeviceSchema = t.Object(
  {
    pk: t.Optional(t.String({ format: 'uuid', title: 'Uuid' })),
    name: t.String({ maxLength: 64, description: 'The human-readable name of this device.' }),
  },
  { description: 'Serializer for Endpoint authenticator devices' },
)

export const GoogleEndpointDeviceRequestSchema = t.Object(
  {
    pk: t.Optional(t.String({ format: 'uuid', title: 'Uuid' })),
    name: t.String({
      minLength: 1,
      maxLength: 64,
      description: 'The human-readable name of this device.',
    }),
  },
  { description: 'Serializer for Endpoint authenticator devices' },
)

export const OutgoingSyncDeleteActionSchema = t.UnionEnum(['do_nothing', 'delete', 'suspend'], {
  default: undefined,
})

export const GoogleWorkspaceProviderSchema = t.Object(
  {
    pk: t.Readonly(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
    name: t.String(),
    property_mappings: t.Optional(t.Array(t.String({ format: 'uuid' }))),
    property_mappings_group: t.Optional(
      t.Array(t.String({ format: 'uuid' }), {
        description: 'Property mappings used for group creation/updating.',
      }),
    ),
    component: t.Readonly(
      t.String({
        description: 'Get object component so that we know how to edit the object',
        readOnly: true,
      }),
    ),
    assigned_backchannel_application_slug: t.Readonly(
      t.Union([
        t.String({ description: 'Internal application name, used in URLs.', readOnly: true }),
        t.Null(),
      ]),
    ),
    assigned_backchannel_application_name: t.Readonly(
      t.Union([t.String({ description: "Application's display Name.", readOnly: true }), t.Null()]),
    ),
    verbose_name: t.Readonly(
      t.String({ description: "Return object's verbose_name", readOnly: true }),
    ),
    verbose_name_plural: t.Readonly(
      t.String({ description: "Return object's plural verbose_name", readOnly: true }),
    ),
    meta_model_name: t.Readonly(
      t.String({ description: 'Return internal model name', readOnly: true }),
    ),
    delegated_subject: t.String({ format: 'email', maxLength: 254 }),
    credentials: t.Record(t.String(), t.Unknown()),
    scopes: t.Optional(t.String()),
    exclude_users_service_account: t.Optional(t.Boolean()),
    group_filters: t.Optional(
      t.Array(t.String({ format: 'uuid' }), {
        description: 'Group filters used to define sync-scope for groups.',
      }),
    ),
    user_delete_action: t.Optional(OutgoingSyncDeleteActionSchema),
    group_delete_action: t.Optional(OutgoingSyncDeleteActionSchema),
    default_group_email_domain: t.String(),
    sync_page_size: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 2147483647,
        description: 'Controls the number of objects synced in a single task',
      }),
    ),
    sync_page_timeout: t.Optional(
      t.String({ description: 'Timeout for synchronization of a single page' }),
    ),
    dry_run: t.Optional(
      t.Boolean({
        description:
          'When enabled, provider will not modify or create objects in the remote system.',
      }),
    ),
    discovery_enabled: t.Optional(
      t.Boolean({
        description:
          'When enabled, authentik will attempt to discover existing resources in the remote system.',
      }),
    ),
  },
  { description: 'GoogleWorkspaceProvider Serializer' },
)

export const GoogleWorkspaceProviderGroupSchema = t.Object(
  {
    id: t.Readonly(t.String({ format: 'uuid', readOnly: true })),
    google_id: t.String(),
    group: t.String({ format: 'uuid' }),
    group_obj: t.Readonly(PartialGroupSchema),
    provider: t.Integer({ maximum: 9007199254740991 }),
    attributes: t.Readonly(t.Record(t.String(), t.Unknown(), { readOnly: true })),
  },
  { description: 'GoogleWorkspaceProviderGroup Serializer' },
)

export const GoogleWorkspaceProviderGroupRequestSchema = t.Object(
  {
    google_id: t.String({ minLength: 1 }),
    group: t.String({ format: 'uuid' }),
    provider: t.Integer({ maximum: 9007199254740991 }),
  },
  { description: 'GoogleWorkspaceProviderGroup Serializer' },
)

export const GoogleWorkspaceProviderMappingSchema = t.Object(
  {
    pk: t.Readonly(t.String({ format: 'uuid', title: 'Pm uuid', readOnly: true })),
    managed: t.Optional(
      t.Union([
        t.String({
          title: 'Managed by authentik',
          description:
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
        }),
        t.Null(),
      ]),
    ),
    name: t.String(),
    expression: t.String(),
    component: t.Readonly(
      t.String({
        description: "Get object's component so that we know how to edit the object",
        readOnly: true,
      }),
    ),
    verbose_name: t.Readonly(
      t.String({ description: "Return object's verbose_name", readOnly: true }),
    ),
    verbose_name_plural: t.Readonly(
      t.String({ description: "Return object's plural verbose_name", readOnly: true }),
    ),
    meta_model_name: t.Readonly(
      t.String({ description: 'Return internal model name', readOnly: true }),
    ),
  },
  { description: 'GoogleWorkspaceProviderMapping Serializer' },
)

export const GoogleWorkspaceProviderMappingRequestSchema = t.Object(
  {
    managed: t.Optional(
      t.Union([
        t.String({
          minLength: 1,
          title: 'Managed by authentik',
          description:
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
        }),
        t.Null(),
      ]),
    ),
    name: t.String({ minLength: 1 }),
    expression: t.String({ minLength: 1 }),
  },
  { description: 'GoogleWorkspaceProviderMapping Serializer' },
)

export const GoogleWorkspaceProviderRequestSchema = t.Object(
  {
    name: t.String({ minLength: 1 }),
    property_mappings: t.Optional(t.Array(t.String({ format: 'uuid' }))),
    property_mappings_group: t.Optional(
      t.Array(t.String({ format: 'uuid' }), {
        description: 'Property mappings used for group creation/updating.',
      }),
    ),
    delegated_subject: t.String({ format: 'email', minLength: 1, maxLength: 254 }),
    credentials: t.Record(t.String(), t.Unknown()),
    scopes: t.Optional(t.String({ minLength: 1 })),
    exclude_users_service_account: t.Optional(t.Boolean()),
    group_filters: t.Optional(
      t.Array(t.String({ format: 'uuid' }), {
        description: 'Group filters used to define sync-scope for groups.',
      }),
    ),
    user_delete_action: t.Optional(OutgoingSyncDeleteActionSchema),
    group_delete_action: t.Optional(OutgoingSyncDeleteActionSchema),
    default_group_email_domain: t.String({ minLength: 1 }),
    sync_page_size: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 2147483647,
        description: 'Controls the number of objects synced in a single task',
      }),
    ),
    sync_page_timeout: t.Optional(
      t.String({ minLength: 1, description: 'Timeout for synchronization of a single page' }),
    ),
    dry_run: t.Optional(
      t.Boolean({
        description:
          'When enabled, provider will not modify or create objects in the remote system.',
      }),
    ),
    discovery_enabled: t.Optional(
      t.Boolean({
        description:
          'When enabled, authentik will attempt to discover existing resources in the remote system.',
      }),
    ),
  },
  { description: 'GoogleWorkspaceProvider Serializer' },
)

export const GoogleWorkspaceProviderUserSchema = t.Object(
  {
    id: t.Readonly(t.String({ format: 'uuid', readOnly: true })),
    google_id: t.String(),
    user: t.Integer({ maximum: 9007199254740991 }),
    user_obj: t.Readonly(PartialUserSchema),
    provider: t.Integer({ maximum: 9007199254740991 }),
    attributes: t.Readonly(t.Record(t.String(), t.Unknown(), { readOnly: true })),
  },
  { description: 'GoogleWorkspaceProviderUser Serializer' },
)

export const GoogleWorkspaceProviderUserRequestSchema = t.Object(
  {
    google_id: t.String({ minLength: 1 }),
    user: t.Integer({ maximum: 9007199254740991 }),
    provider: t.Integer({ maximum: 9007199254740991 }),
  },
  { description: 'GoogleWorkspaceProviderUser Serializer' },
)

export const GrantRequestCreateRequestSchema = t.Object(
  {
    pbms: t.Array(t.String({ format: 'uuid' })),
    expiry: t.Optional(
      t.String({
        description:
          "Optional override for how long the grant should last once approved. Clamped to the granting rule binding(s)' expiry_granted_max.",
      }),
    ),
  },
  { description: "Base serializer class which doesn't implement create/update methods" },
)

export const GrantTypeEnumSchema = t.UnionEnum(
  [
    'authorization_code',
    'implicit',
    'hybrid',
    'refresh_token',
    'client_credentials',
    'password',
    'urn:ietf:params:oauth:grant-type:device_code',
    'urn:ietf:params:oauth:grant-type:token-exchange',
  ],
  { default: undefined },
)

export const RelatedGroupSchema = t.Object(
  {
    pk: t.Readonly(t.String({ format: 'uuid', title: 'Group uuid', readOnly: true })),
    name: t.String(),
    is_superuser: t.Optional(
      t.Boolean({ description: 'Users added to this group will be superusers.' }),
    ),
    attributes: t.Optional(t.Record(t.String(), t.Unknown())),
    group_uuid: t.Readonly(t.String({ format: 'uuid', readOnly: true })),
  },
  { description: 'Stripped down group serializer to show relevant children/parents for groups' },
)

export const GroupSchema = t.Object(
  {
    pk: t.Readonly(t.String({ format: 'uuid', title: 'Group uuid', readOnly: true })),
    num_pk: t.Readonly(t.Integer({ maximum: 9007199254740991, readOnly: true })),
    name: t.String(),
    is_superuser: t.Optional(
      t.Boolean({ description: 'Users added to this group will be superusers.' }),
    ),
    parents: t.Optional(t.Array(t.String({ format: 'uuid' }))),
    parents_obj: t.Readonly(t.Union([t.Array(RelatedGroupSchema, { readOnly: true }), t.Null()])),
    users: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
    users_obj: t.Readonly(t.Union([t.Array(PartialUserSchema, { readOnly: true }), t.Null()])),
    attributes: t.Optional(t.Record(t.String(), t.Unknown())),
    roles: t.Optional(t.Array(t.String({ format: 'uuid' }))),
    roles_obj: t.Readonly(t.Array(RoleSchema, { readOnly: true })),
    inherited_roles_obj: t.Readonly(t.Union([t.Array(RoleSchema, { readOnly: true }), t.Null()])),
    children: t.Readonly(t.Array(t.String({ format: 'uuid' }), { readOnly: true })),
    children_obj: t.Readonly(t.Union([t.Array(RelatedGroupSchema, { readOnly: true }), t.Null()])),
  },
  { description: 'Group Serializer' },
)

export const UserMatchingModeEnumSchema = t.UnionEnum(
  ['identifier', 'email_link', 'email_deny', 'username_link', 'username_deny'],
  { default: undefined },
)

export const SourceSchema = t.Object(
  {
    pk: t.Readonly(t.String({ format: 'uuid', title: 'Pbm uuid', readOnly: true })),
    name: t.String({ description: "Source's display Name." }),
    slug: t.String({
      pattern: '^[-a-zA-Z0-9_]+$',
      description: 'Internal source name, used in URLs.',
    }),
    enabled: t.Optional(t.Boolean()),
    promoted: t.Optional(
      t.Boolean({
        description:
          'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
      }),
    ),
    authentication_flow: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'Flow to use when authenticating existing users.',
        }),
        t.Null(),
      ]),
    ),
    enrollment_flow: t.Optional(
      t.Union([
        t.String({ format: 'uuid', description: 'Flow to use when enrolling new users.' }),
        t.Null(),
      ]),
    ),
    user_property_mappings: t.Optional(t.Array(t.String({ format: 'uuid' }))),
    group_property_mappings: t.Optional(t.Array(t.String({ format: 'uuid' }))),
    component: t.Readonly(
      t.String({
        description: 'Get object component so that we know how to edit the object',
        readOnly: true,
      }),
    ),
    verbose_name: t.Readonly(
      t.String({ description: "Return object's verbose_name", readOnly: true }),
    ),
    verbose_name_plural: t.Readonly(
      t.String({ description: "Return object's plural verbose_name", readOnly: true }),
    ),
    meta_model_name: t.Readonly(
      t.String({ description: 'Return internal model name', readOnly: true }),
    ),
    policy_engine_mode: t.Optional(PolicyEngineModeSchema),
    user_matching_mode: t.Optional(UserMatchingModeEnumSchema),
    managed: t.Readonly(
      t.Union([
        t.String({
          title: 'Managed by authentik',
          description:
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    user_path_template: t.Optional(t.String()),
    icon: t.Optional(t.String()),
    icon_url: t.Readonly(
      t.Union([
        t.String({ description: 'Get the URL to the source icon', readOnly: true }),
        t.Null(),
      ]),
    ),
    icon_themed_urls: t.Readonly(t.Union([ThemedUrlsSchema, t.Null()])),
  },
  { description: 'Source Serializer' },
)

export const GroupKerberosSourceConnectionSchema = t.Object(
  {
    pk: t.Readonly(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
    group: t.Readonly(t.String({ format: 'uuid', readOnly: true })),
    source: t.String({ format: 'uuid' }),
    source_obj: t.Readonly(SourceSchema),
    identifier: t.String(),
    created: t.Readonly(t.Date({ readOnly: true })),
    last_updated: t.Readonly(t.Date({ readOnly: true })),
  },
  { description: 'Group Source Connection' },
)

export const GroupKerberosSourceConnectionRequestSchema = t.Object(
  { source: t.String({ format: 'uuid' }), identifier: t.String({ minLength: 1 }) },
  { description: 'Group Source Connection' },
)

export const GroupLDAPSourceConnectionSchema = t.Object(
  {
    pk: t.Readonly(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
    group: t.Readonly(t.String({ format: 'uuid', readOnly: true })),
    source: t.String({ format: 'uuid' }),
    source_obj: t.Readonly(SourceSchema),
    identifier: t.String(),
    created: t.Readonly(t.Date({ readOnly: true })),
    last_updated: t.Readonly(t.Date({ readOnly: true })),
    group_obj: t.Readonly(PartialGroupSchema),
  },
  { description: 'Group Source Connection' },
)

export const GroupLDAPSourceConnectionRequestSchema = t.Object(
  { source: t.String({ format: 'uuid' }), identifier: t.String({ minLength: 1 }) },
  { description: 'Group Source Connection' },
)

export const GroupMatchingModeEnumSchema = t.UnionEnum(['identifier', 'name_link', 'name_deny'], {
  default: undefined,
})

export const GroupOAuthSourceConnectionSchema = t.Object(
  {
    pk: t.Readonly(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
    group: t.Readonly(t.String({ format: 'uuid', readOnly: true })),
    source: t.String({ format: 'uuid' }),
    source_obj: t.Readonly(SourceSchema),
    identifier: t.String(),
    created: t.Readonly(t.Date({ readOnly: true })),
    last_updated: t.Readonly(t.Date({ readOnly: true })),
  },
  { description: 'Group Source Connection' },
)

export const GroupOAuthSourceConnectionRequestSchema = t.Object(
  { source: t.String({ format: 'uuid' }), identifier: t.String({ minLength: 1 }) },
  { description: 'Group Source Connection' },
)

export const GroupPlexSourceConnectionSchema = t.Object(
  {
    pk: t.Readonly(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
    group: t.Readonly(t.String({ format: 'uuid', readOnly: true })),
    source: t.String({ format: 'uuid' }),
    source_obj: t.Readonly(SourceSchema),
    identifier: t.String(),
    created: t.Readonly(t.Date({ readOnly: true })),
    last_updated: t.Readonly(t.Date({ readOnly: true })),
  },
  { description: 'Group Source Connection' },
)

export const GroupPlexSourceConnectionRequestSchema = t.Object(
  { source: t.String({ format: 'uuid' }), identifier: t.String({ minLength: 1 }) },
  { description: 'Group Source Connection' },
)

export const GroupRequestSchema = t.Object(
  {
    name: t.String({ minLength: 1 }),
    is_superuser: t.Optional(
      t.Boolean({ description: 'Users added to this group will be superusers.' }),
    ),
    parents: t.Optional(t.Array(t.String({ format: 'uuid' }))),
    users: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
    attributes: t.Optional(t.Record(t.String(), t.Unknown())),
    roles: t.Optional(t.Array(t.String({ format: 'uuid' }))),
  },
  { description: 'Group Serializer' },
)

export const GroupSAMLSourceConnectionSchema = t.Object(
  {
    pk: t.Readonly(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
    group: t.Readonly(t.String({ format: 'uuid', readOnly: true })),
    source: t.String({ format: 'uuid' }),
    source_obj: t.Readonly(SourceSchema),
    identifier: t.String(),
    created: t.Readonly(t.Date({ readOnly: true })),
    last_updated: t.Readonly(t.Date({ readOnly: true })),
  },
  { description: 'Group Source Connection' },
)

export const GroupSAMLSourceConnectionRequestSchema = t.Object(
  { source: t.String({ format: 'uuid' }), identifier: t.String({ minLength: 1 }) },
  { description: 'Group Source Connection' },
)

export const GroupSourceConnectionSchema = t.Object(
  {
    pk: t.Readonly(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
    group: t.Readonly(t.String({ format: 'uuid', readOnly: true })),
    source: t.String({ format: 'uuid' }),
    source_obj: t.Readonly(SourceSchema),
    identifier: t.String(),
    created: t.Readonly(t.Date({ readOnly: true })),
    last_updated: t.Readonly(t.Date({ readOnly: true })),
  },
  { description: 'Group Source Connection' },
)

export const GroupSourceConnectionRequestSchema = t.Object(
  { source: t.String({ format: 'uuid' }), identifier: t.String({ minLength: 1 }) },
  { description: 'Group Source Connection' },
)

export const GroupTelegramSourceConnectionSchema = t.Object(
  {
    pk: t.Readonly(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
    group: t.Readonly(t.String({ format: 'uuid', readOnly: true })),
    source: t.String({ format: 'uuid' }),
    source_obj: t.Readonly(SourceSchema),
    identifier: t.String(),
    created: t.Readonly(t.Date({ readOnly: true })),
    last_updated: t.Readonly(t.Date({ readOnly: true })),
  },
  { description: 'Group Source Connection' },
)

export const GroupTelegramSourceConnectionRequestSchema = t.Object(
  { source: t.String({ format: 'uuid' }), identifier: t.String({ minLength: 1 }) },
  { description: 'Group Source Connection' },
)

export const UserFieldsEnumSchema = t.UnionEnum(['email', 'username', 'upn'], {
  default: undefined,
})

export const IdentificationStageSchema = t.Object(
  {
    pk: t.Readonly(t.String({ format: 'uuid', title: 'Stage uuid', readOnly: true })),
    name: t.String(),
    component: t.Readonly(
      t.String({
        description: 'Get object type so that we know how to edit the object',
        readOnly: true,
      }),
    ),
    verbose_name: t.Readonly(
      t.String({ description: "Return object's verbose_name", readOnly: true }),
    ),
    verbose_name_plural: t.Readonly(
      t.String({ description: "Return object's plural verbose_name", readOnly: true }),
    ),
    meta_model_name: t.Readonly(
      t.String({ description: 'Return internal model name', readOnly: true }),
    ),
    flow_set: t.Readonly(t.Array(FlowSetSchema, { readOnly: true })),
    user_fields: t.Optional(
      t.Array(UserFieldsEnumSchema, {
        description:
          'Fields of the user object to match against. (Hold shift to select multiple options)',
      }),
    ),
    password_stage: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description:
            'When set, shows a password field, instead of showing the password field as separate step.',
        }),
        t.Null(),
      ]),
    ),
    captcha_stage: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description:
            'When set, adds functionality exactly like a Captcha stage, but baked into the Identification stage.',
        }),
        t.Null(),
      ]),
    ),
    case_insensitive_matching: t.Optional(
      t.Boolean({
        description: 'When enabled, user fields are matched regardless of their casing.',
      }),
    ),
    show_matched_user: t.Optional(
      t.Boolean({
        description:
          "When a valid username/email has been entered, and this option is enabled, the user's username and avatar will be shown. Otherwise, the text that the user entered will be shown",
      }),
    ),
    enrollment_flow: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'Optional enrollment flow, which is linked at the bottom of the page.',
        }),
        t.Null(),
      ]),
    ),
    recovery_flow: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'Optional recovery flow, which is linked at the bottom of the page.',
        }),
        t.Null(),
      ]),
    ),
    passwordless_flow: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'Optional passwordless flow, which is linked at the bottom of the page.',
        }),
        t.Null(),
      ]),
    ),
    sources: t.Optional(
      t.Array(t.String({ format: 'uuid' }), {
        description: 'Specify which sources should be shown.',
      }),
    ),
    show_source_labels: t.Optional(t.Boolean()),
    pretend_user_exists: t.Optional(
      t.Boolean({
        description:
          'When enabled, the stage will succeed and continue even when incorrect user info is entered.',
      }),
    ),
    enable_remember_me: t.Optional(
      t.Boolean({
        description:
          "Show the user the 'Remember me on this device' toggle, allowing repeat users to skip straight to entering their password.",
      }),
    ),
    webauthn_stage: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description:
            'When set, and conditional WebAuthn is available, allow the user to use their passkey as a first factor.',
        }),
        t.Null(),
      ]),
    ),
  },
  { description: 'IdentificationStage Serializer' },
)

export const IdentificationStageRequestSchema = t.Object(
  {
    name: t.String({ minLength: 1 }),
    user_fields: t.Optional(
      t.Array(UserFieldsEnumSchema, {
        description:
          'Fields of the user object to match against. (Hold shift to select multiple options)',
      }),
    ),
    password_stage: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description:
            'When set, shows a password field, instead of showing the password field as separate step.',
        }),
        t.Null(),
      ]),
    ),
    captcha_stage: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description:
            'When set, adds functionality exactly like a Captcha stage, but baked into the Identification stage.',
        }),
        t.Null(),
      ]),
    ),
    case_insensitive_matching: t.Optional(
      t.Boolean({
        description: 'When enabled, user fields are matched regardless of their casing.',
      }),
    ),
    show_matched_user: t.Optional(
      t.Boolean({
        description:
          "When a valid username/email has been entered, and this option is enabled, the user's username and avatar will be shown. Otherwise, the text that the user entered will be shown",
      }),
    ),
    enrollment_flow: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'Optional enrollment flow, which is linked at the bottom of the page.',
        }),
        t.Null(),
      ]),
    ),
    recovery_flow: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'Optional recovery flow, which is linked at the bottom of the page.',
        }),
        t.Null(),
      ]),
    ),
    passwordless_flow: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'Optional passwordless flow, which is linked at the bottom of the page.',
        }),
        t.Null(),
      ]),
    ),
    sources: t.Optional(
      t.Array(t.String({ format: 'uuid' }), {
        description: 'Specify which sources should be shown.',
      }),
    ),
    show_source_labels: t.Optional(t.Boolean()),
    pretend_user_exists: t.Optional(
      t.Boolean({
        description:
          'When enabled, the stage will succeed and continue even when incorrect user info is entered.',
      }),
    ),
    enable_remember_me: t.Optional(
      t.Boolean({
        description:
          "Show the user the 'Remember me on this device' toggle, allowing repeat users to skip straight to entering their password.",
      }),
    ),
    webauthn_stage: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description:
            'When set, and conditional WebAuthn is available, allow the user to use their passkey as a first factor.',
        }),
        t.Null(),
      ]),
    ),
  },
  { description: 'IdentificationStage Serializer' },
)

export const ImpersonationRequestSchema = t.Object({ reason: t.String({ minLength: 1 }) })

export const PermissionSchema = t.Object(
  {
    id: t.Readonly(t.Integer({ maximum: 9007199254740991, readOnly: true })),
    name: t.String({ maxLength: 255 }),
    codename: t.String({ maxLength: 100 }),
    model: t.Readonly(t.String({ title: 'Python model class name', readOnly: true })),
    app_label: t.Readonly(t.String({ readOnly: true })),
    app_label_verbose: t.Readonly(
      t.String({ description: 'Human-readable app label', readOnly: true }),
    ),
    model_verbose: t.Readonly(
      t.String({ description: 'Human-readable model name', readOnly: true }),
    ),
  },
  { description: 'Global permission' },
)

export const InitialPermissionsSchema = t.Object(
  {
    pk: t.Readonly(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
    name: t.String({ maxLength: 150 }),
    role: t.String({ format: 'uuid' }),
    permissions: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
    permissions_obj: t.Readonly(t.Array(PermissionSchema, { readOnly: true })),
  },
  { description: 'InitialPermissions serializer' },
)

export const InitialPermissionsRequestSchema = t.Object(
  {
    name: t.String({ minLength: 1, maxLength: 150 }),
    role: t.String({ format: 'uuid' }),
    permissions: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
  },
  { description: 'InitialPermissions serializer' },
)

export const InstallIDSchema = t.Object({ install_id: t.String() })

export const IntentEnumSchema = t.UnionEnum(['verification', 'api', 'recovery', 'app_password'], {
  default: undefined,
})

export const InvitationSchema = t.Object(
  {
    pk: t.Readonly(t.String({ format: 'uuid', title: 'Invite uuid', readOnly: true })),
    name: t.String({ pattern: '^[-a-zA-Z0-9_]+$' }),
    expires: t.Optional(t.Union([t.Date(), t.Null()])),
    fixed_data: t.Optional(t.Record(t.String(), t.Unknown())),
    created_by: t.Readonly(PartialUserSchema),
    single_use: t.Optional(
      t.Boolean({ description: 'When enabled, the invitation will be deleted after usage.' }),
    ),
    flow: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'When set, only the configured flow can use this invitation.',
        }),
        t.Null(),
      ]),
    ),
    flow_obj: t.Readonly(FlowSchema),
  },
  { description: 'Invitation Serializer' },
)

export const InvitationRequestSchema = t.Object(
  {
    name: t.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1 }),
    expires: t.Optional(t.Union([t.Date(), t.Null()])),
    fixed_data: t.Optional(t.Record(t.String(), t.Unknown())),
    single_use: t.Optional(
      t.Boolean({ description: 'When enabled, the invitation will be deleted after usage.' }),
    ),
    flow: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'When set, only the configured flow can use this invitation.',
        }),
        t.Null(),
      ]),
    ),
  },
  { description: 'Invitation Serializer' },
)

export const InvitationSendEmailRequestSchema = t.Object(
  {
    email_addresses: t.Array(t.Unknown()),
    cc_addresses: t.Optional(t.Array(t.Unknown())),
    bcc_addresses: t.Optional(t.Array(t.Unknown())),
    template: t.Optional(t.String({ minLength: 1, default: 'invitation' })),
  },
  { description: 'Serializer for sending invitation emails' },
)

export const InvitationStageSchema = t.Object(
  {
    pk: t.Readonly(t.String({ format: 'uuid', title: 'Stage uuid', readOnly: true })),
    name: t.String(),
    component: t.Readonly(
      t.String({
        description: 'Get object type so that we know how to edit the object',
        readOnly: true,
      }),
    ),
    verbose_name: t.Readonly(
      t.String({ description: "Return object's verbose_name", readOnly: true }),
    ),
    verbose_name_plural: t.Readonly(
      t.String({ description: "Return object's plural verbose_name", readOnly: true }),
    ),
    meta_model_name: t.Readonly(
      t.String({ description: 'Return internal model name', readOnly: true }),
    ),
    flow_set: t.Readonly(t.Array(FlowSetSchema, { readOnly: true })),
    continue_flow_without_invitation: t.Optional(
      t.Boolean({
        description:
          'If this flag is set, this Stage will jump to the next Stage when no Invitation is given. By default this Stage will cancel the Flow when no invitation is given.',
      }),
    ),
  },
  { description: 'InvitationStage Serializer' },
)

export const InvitationStageRequestSchema = t.Object(
  {
    name: t.String({ minLength: 1 }),
    continue_flow_without_invitation: t.Optional(
      t.Boolean({
        description:
          'If this flag is set, this Stage will jump to the next Stage when no Invitation is given. By default this Stage will cancel the Flow when no invitation is given.',
      }),
    ),
  },
  { description: 'InvitationStage Serializer' },
)

export const IssuerModeEnumSchema = t.UnionEnum(['global', 'per_provider'], { default: undefined })

export const KadminTypeEnumSchema = t.UnionEnum(['MIT', 'Heimdal'], { default: undefined })

export const SyncOutgoingTriggerModeEnumSchema = t.UnionEnum(
  ['none', 'immediate', 'deferred_end'],
  { default: undefined },
)

export const KerberosSourceSchema = t.Object(
  {
    pk: t.Readonly(t.String({ format: 'uuid', title: 'Pbm uuid', readOnly: true })),
    name: t.String({ description: "Source's display Name." }),
    slug: t.String({
      pattern: '^[-a-zA-Z0-9_]+$',
      description: 'Internal source name, used in URLs.',
    }),
    enabled: t.Optional(t.Boolean()),
    promoted: t.Optional(
      t.Boolean({
        description:
          'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
      }),
    ),
    authentication_flow: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'Flow to use when authenticating existing users.',
        }),
        t.Null(),
      ]),
    ),
    enrollment_flow: t.Optional(
      t.Union([
        t.String({ format: 'uuid', description: 'Flow to use when enrolling new users.' }),
        t.Null(),
      ]),
    ),
    user_property_mappings: t.Optional(t.Array(t.String({ format: 'uuid' }))),
    group_property_mappings: t.Optional(t.Array(t.String({ format: 'uuid' }))),
    component: t.Readonly(
      t.String({
        description: 'Get object component so that we know how to edit the object',
        readOnly: true,
      }),
    ),
    verbose_name: t.Readonly(
      t.String({ description: "Return object's verbose_name", readOnly: true }),
    ),
    verbose_name_plural: t.Readonly(
      t.String({ description: "Return object's plural verbose_name", readOnly: true }),
    ),
    meta_model_name: t.Readonly(
      t.String({ description: 'Return internal model name', readOnly: true }),
    ),
    policy_engine_mode: t.Optional(PolicyEngineModeSchema),
    user_matching_mode: t.Optional(UserMatchingModeEnumSchema),
    managed: t.Readonly(
      t.Union([
        t.String({
          title: 'Managed by authentik',
          description:
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    user_path_template: t.Optional(t.String()),
    icon: t.Optional(t.String()),
    icon_url: t.Readonly(t.String({ readOnly: true })),
    icon_themed_urls: t.Readonly(t.Union([ThemedUrlsSchema, t.Null()])),
    group_matching_mode: t.Optional(GroupMatchingModeEnumSchema),
    realm: t.String({ description: 'Kerberos realm' }),
    krb5_conf: t.Optional(
      t.String({ description: 'Custom krb5.conf to use. Uses the system one by default' }),
    ),
    kadmin_type: t.Optional(KadminTypeEnumSchema),
    sync_users: t.Optional(t.Boolean({ description: 'Sync users from Kerberos into authentik' })),
    sync_users_password: t.Optional(
      t.Boolean({ description: 'When a user changes their password, sync it back to Kerberos' }),
    ),
    sync_principal: t.Optional(
      t.String({ description: 'Principal to authenticate to kadmin for sync.' }),
    ),
    connectivity: t.Readonly(
      t.Union([
        t.Record(t.String(), t.String(), {
          description: 'Get cached source connectivity',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    spnego_server_name: t.Optional(
      t.String({
        description:
          'Force the use of a specific server name for SPNEGO. Must be in the form HTTP@hostname',
      }),
    ),
    password_login_update_internal_password: t.Optional(
      t.Boolean({
        description:
          'If enabled, the authentik-stored password will be updated upon login with the Kerberos password backend',
      }),
    ),
    sync_outgoing_trigger_mode: t.Optional(SyncOutgoingTriggerModeEnumSchema),
  },
  { description: 'Kerberos Source Serializer' },
)

export const KerberosSourcePropertyMappingSchema = t.Object(
  {
    pk: t.Readonly(t.String({ format: 'uuid', title: 'Pm uuid', readOnly: true })),
    managed: t.Optional(
      t.Union([
        t.String({
          title: 'Managed by authentik',
          description:
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
        }),
        t.Null(),
      ]),
    ),
    name: t.String(),
    expression: t.String(),
    component: t.Readonly(
      t.String({
        description: "Get object's component so that we know how to edit the object",
        readOnly: true,
      }),
    ),
    verbose_name: t.Readonly(
      t.String({ description: "Return object's verbose_name", readOnly: true }),
    ),
    verbose_name_plural: t.Readonly(
      t.String({ description: "Return object's plural verbose_name", readOnly: true }),
    ),
    meta_model_name: t.Readonly(
      t.String({ description: 'Return internal model name', readOnly: true }),
    ),
  },
  { description: 'Kerberos PropertyMapping Serializer' },
)

export const KerberosSourcePropertyMappingRequestSchema = t.Object(
  {
    managed: t.Optional(
      t.Union([
        t.String({
          minLength: 1,
          title: 'Managed by authentik',
          description:
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
        }),
        t.Null(),
      ]),
    ),
    name: t.String({ minLength: 1 }),
    expression: t.String({ minLength: 1 }),
  },
  { description: 'Kerberos PropertyMapping Serializer' },
)

export const KerberosSourceRequestSchema = t.Object(
  {
    name: t.String({ minLength: 1, description: "Source's display Name." }),
    slug: t.String({
      pattern: '^[-a-zA-Z0-9_]+$',
      minLength: 1,
      description: 'Internal source name, used in URLs.',
    }),
    enabled: t.Optional(t.Boolean()),
    promoted: t.Optional(
      t.Boolean({
        description:
          'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
      }),
    ),
    authentication_flow: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'Flow to use when authenticating existing users.',
        }),
        t.Null(),
      ]),
    ),
    enrollment_flow: t.Optional(
      t.Union([
        t.String({ format: 'uuid', description: 'Flow to use when enrolling new users.' }),
        t.Null(),
      ]),
    ),
    user_property_mappings: t.Optional(t.Array(t.String({ format: 'uuid' }))),
    group_property_mappings: t.Optional(t.Array(t.String({ format: 'uuid' }))),
    policy_engine_mode: t.Optional(PolicyEngineModeSchema),
    user_matching_mode: t.Optional(UserMatchingModeEnumSchema),
    user_path_template: t.Optional(t.String({ minLength: 1 })),
    icon: t.Optional(t.String()),
    group_matching_mode: t.Optional(GroupMatchingModeEnumSchema),
    realm: t.String({ minLength: 1, description: 'Kerberos realm' }),
    krb5_conf: t.Optional(
      t.String({ description: 'Custom krb5.conf to use. Uses the system one by default' }),
    ),
    kadmin_type: t.Optional(KadminTypeEnumSchema),
    sync_users: t.Optional(t.Boolean({ description: 'Sync users from Kerberos into authentik' })),
    sync_users_password: t.Optional(
      t.Boolean({ description: 'When a user changes their password, sync it back to Kerberos' }),
    ),
    sync_principal: t.Optional(
      t.String({ description: 'Principal to authenticate to kadmin for sync.' }),
    ),
    sync_password: t.Optional(
      t.String({ description: 'Password to authenticate to kadmin for sync', writeOnly: true }),
    ),
    sync_keytab: t.Optional(
      t.String({
        description:
          'Keytab to authenticate to kadmin for sync. Must be base64-encoded or in the form TYPE:residual',
        writeOnly: true,
      }),
    ),
    sync_ccache: t.Optional(
      t.String({
        description:
          'Credentials cache to authenticate to kadmin for sync. Must be in the form TYPE:residual',
        writeOnly: true,
      }),
    ),
    spnego_server_name: t.Optional(
      t.String({
        description:
          'Force the use of a specific server name for SPNEGO. Must be in the form HTTP@hostname',
      }),
    ),
    spnego_keytab: t.Optional(
      t.String({
        description: 'SPNEGO keytab base64-encoded or path to keytab in the form FILE:path',
        writeOnly: true,
      }),
    ),
    spnego_ccache: t.Optional(
      t.String({
        description: 'Credential cache to use for SPNEGO in form type:residual',
        writeOnly: true,
      }),
    ),
    password_login_update_internal_password: t.Optional(
      t.Boolean({
        description:
          'If enabled, the authentik-stored password will be updated upon login with the Kerberos password backend',
      }),
    ),
    sync_outgoing_trigger_mode: t.Optional(SyncOutgoingTriggerModeEnumSchema),
  },
  { description: 'Kerberos Source Serializer' },
)

export const KeyTypeEnumSchema = t.UnionEnum(
  ['dsa', 'ec', 'ed25519', 'ed448', 'mldsa44', 'mldsa65', 'mldsa87', 'rsa'],
  { default: undefined },
)

export const KubernetesServiceConnectionSchema = t.Object(
  {
    pk: t.Readonly(t.String({ format: 'uuid', title: 'Uuid', readOnly: true })),
    name: t.String(),
    local: t.Optional(
      t.Boolean({
        description:
          'If enabled, use the local connection. Required Docker socket/Kubernetes Integration',
      }),
    ),
    component: t.Readonly(t.String({ readOnly: true })),
    verbose_name: t.Readonly(
      t.String({ description: "Return object's verbose_name", readOnly: true }),
    ),
    verbose_name_plural: t.Readonly(
      t.String({ description: "Return object's plural verbose_name", readOnly: true }),
    ),
    meta_model_name: t.Readonly(
      t.String({ description: 'Return internal model name', readOnly: true }),
    ),
    kubeconfig: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'Paste your kubeconfig here. authentik will automatically use the currently selected context.',
      }),
    ),
    verify_ssl: t.Optional(
      t.Boolean({ description: 'Verify SSL Certificates of the Kubernetes API endpoint' }),
    ),
  },
  { description: 'KubernetesServiceConnection Serializer' },
)

export const KubernetesServiceConnectionRequestSchema = t.Object(
  {
    name: t.String({ minLength: 1 }),
    local: t.Optional(
      t.Boolean({
        description:
          'If enabled, use the local connection. Required Docker socket/Kubernetes Integration',
      }),
    ),
    kubeconfig: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'Paste your kubeconfig here. authentik will automatically use the currently selected context.',
      }),
    ),
    verify_ssl: t.Optional(
      t.Boolean({ description: 'Verify SSL Certificates of the Kubernetes API endpoint' }),
    ),
  },
  { description: 'KubernetesServiceConnection Serializer' },
)

export const LDAPAPIAccessModeSchema = t.UnionEnum(['direct', 'cached'], { default: undefined })

export const PolicyTestResultSchema = t.Object(
  {
    passing: t.Boolean(),
    messages: t.Readonly(t.Array(t.String(), { readOnly: true })),
    log_messages: t.Readonly(t.Array(LogEventSchema, { readOnly: true })),
  },
  { description: 'result of a policy test' },
)

export const LDAPCheckAccessSchema = t.Object(
  { has_search_permission: t.Optional(t.Boolean()), access: PolicyTestResultSchema },
  { description: "Base serializer class which doesn't implement create/update methods" },
)

export const LDAPDebugSchema = t.Object({
  user: t.Readonly(t.Array(t.Record(t.String(), t.Unknown()), { readOnly: true })),
  group: t.Readonly(t.Array(t.Record(t.String(), t.Unknown()), { readOnly: true })),
  membership: t.Readonly(t.Array(t.Record(t.String(), t.Unknown()), { readOnly: true })),
})

export const LDAPOutpostConfigSchema = t.Object(
  {
    pk: t.Readonly(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
    name: t.String(),
    base_dn: t.Optional(t.String({ description: 'DN under which objects are accessible.' })),
    bind_flow_slug: t.String(),
    unbind_flow_slug: t.Readonly(
      t.Union([
        t.String({
          description: "Get slug for unbind flow, defaulting to brand's default flow.",
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    application_slug: t.Readonly(
      t.String({
        description: 'Prioritize backchannel slug over direct application slug',
        readOnly: true,
      }),
    ),
    certificate: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
    tls_server_name: t.Optional(t.String()),
    uid_start_number: t.Optional(
      t.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "The start for uidNumbers, this number is added to the user.pk to make sure that the numbers aren't too low for POSIX users. Default is 2000 to ensure that we don't collide with local users uidNumber",
      }),
    ),
    gid_start_number: t.Optional(
      t.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "The start for gidNumbers, this number is added to a number generated from the group.pk to make sure that the numbers aren't too low for POSIX groups. Default is 4000 to ensure that we don't collide with local groups or users primary groups gidNumber",
      }),
    ),
    search_mode: t.Optional(LDAPAPIAccessModeSchema),
    bind_mode: t.Optional(LDAPAPIAccessModeSchema),
    mfa_support: t.Optional(
      t.Boolean({
        description:
          'When enabled, code-based multi-factor authentication can be used by appending a semicolon and the TOTP code to the password. This should only be enabled if all users that will bind to this provider have a TOTP device configured, as otherwise a password may incorrectly be rejected if it contains a semicolon.',
      }),
    ),
  },
  { description: 'LDAPProvider Serializer' },
)

export const LDAPProviderSchema = t.Object(
  {
    pk: t.Readonly(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
    name: t.String(),
    authentication_flow: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description:
            'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
        }),
        t.Null(),
      ]),
    ),
    authorization_flow: t.String({
      format: 'uuid',
      description: 'Flow used when authorizing this provider.',
    }),
    invalidation_flow: t.String({
      format: 'uuid',
      description: 'Flow used ending the session from a provider.',
    }),
    property_mappings: t.Optional(t.Array(t.String({ format: 'uuid' }))),
    component: t.Readonly(
      t.String({
        description: 'Get object component so that we know how to edit the object',
        readOnly: true,
      }),
    ),
    assigned_application_slug: t.Readonly(
      t.Union([
        t.String({ description: 'Internal application name, used in URLs.', readOnly: true }),
        t.Null(),
      ]),
    ),
    assigned_application_name: t.Readonly(
      t.Union([t.String({ description: "Application's display Name.", readOnly: true }), t.Null()]),
    ),
    assigned_backchannel_application_slug: t.Readonly(
      t.Union([
        t.String({ description: 'Internal application name, used in URLs.', readOnly: true }),
        t.Null(),
      ]),
    ),
    assigned_backchannel_application_name: t.Readonly(
      t.Union([t.String({ description: "Application's display Name.", readOnly: true }), t.Null()]),
    ),
    verbose_name: t.Readonly(
      t.String({ description: "Return object's verbose_name", readOnly: true }),
    ),
    verbose_name_plural: t.Readonly(
      t.String({ description: "Return object's plural verbose_name", readOnly: true }),
    ),
    meta_model_name: t.Readonly(
      t.String({ description: 'Return internal model name', readOnly: true }),
    ),
    base_dn: t.Optional(t.String({ description: 'DN under which objects are accessible.' })),
    certificate: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
    tls_server_name: t.Optional(t.String()),
    uid_start_number: t.Optional(
      t.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "The start for uidNumbers, this number is added to the user.pk to make sure that the numbers aren't too low for POSIX users. Default is 2000 to ensure that we don't collide with local users uidNumber",
      }),
    ),
    gid_start_number: t.Optional(
      t.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "The start for gidNumbers, this number is added to a number generated from the group.pk to make sure that the numbers aren't too low for POSIX groups. Default is 4000 to ensure that we don't collide with local groups or users primary groups gidNumber",
      }),
    ),
    outpost_set: t.Readonly(t.Array(t.String(), { readOnly: true })),
    search_mode: t.Optional(LDAPAPIAccessModeSchema),
    bind_mode: t.Optional(LDAPAPIAccessModeSchema),
    mfa_support: t.Optional(
      t.Boolean({
        description:
          'When enabled, code-based multi-factor authentication can be used by appending a semicolon and the TOTP code to the password. This should only be enabled if all users that will bind to this provider have a TOTP device configured, as otherwise a password may incorrectly be rejected if it contains a semicolon.',
      }),
    ),
  },
  { description: 'LDAPProvider Serializer' },
)

export const LDAPProviderRequestSchema = t.Object(
  {
    name: t.String({ minLength: 1 }),
    authentication_flow: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description:
            'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
        }),
        t.Null(),
      ]),
    ),
    authorization_flow: t.String({
      format: 'uuid',
      description: 'Flow used when authorizing this provider.',
    }),
    invalidation_flow: t.String({
      format: 'uuid',
      description: 'Flow used ending the session from a provider.',
    }),
    property_mappings: t.Optional(t.Array(t.String({ format: 'uuid' }))),
    base_dn: t.Optional(
      t.String({ minLength: 1, description: 'DN under which objects are accessible.' }),
    ),
    certificate: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
    tls_server_name: t.Optional(t.String()),
    uid_start_number: t.Optional(
      t.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "The start for uidNumbers, this number is added to the user.pk to make sure that the numbers aren't too low for POSIX users. Default is 2000 to ensure that we don't collide with local users uidNumber",
      }),
    ),
    gid_start_number: t.Optional(
      t.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "The start for gidNumbers, this number is added to a number generated from the group.pk to make sure that the numbers aren't too low for POSIX groups. Default is 4000 to ensure that we don't collide with local groups or users primary groups gidNumber",
      }),
    ),
    search_mode: t.Optional(LDAPAPIAccessModeSchema),
    bind_mode: t.Optional(LDAPAPIAccessModeSchema),
    mfa_support: t.Optional(
      t.Boolean({
        description:
          'When enabled, code-based multi-factor authentication can be used by appending a semicolon and the TOTP code to the password. This should only be enabled if all users that will bind to this provider have a TOTP device configured, as otherwise a password may incorrectly be rejected if it contains a semicolon.',
      }),
    ),
  },
  { description: 'LDAPProvider Serializer' },
)

export const ServiceBindMethodEnumSchema = t.UnionEnum(['simple', 'sasl_external'], {
  default: undefined,
})

export const LDAPSourceSchema = t.Object(
  {
    pk: t.Readonly(t.String({ format: 'uuid', title: 'Pbm uuid', readOnly: true })),
    name: t.String({ description: "Source's display Name." }),
    slug: t.String({
      pattern: '^[-a-zA-Z0-9_]+$',
      description: 'Internal source name, used in URLs.',
    }),
    enabled: t.Optional(t.Boolean()),
    promoted: t.Optional(
      t.Boolean({
        description:
          'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
      }),
    ),
    authentication_flow: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'Flow to use when authenticating existing users.',
        }),
        t.Null(),
      ]),
    ),
    enrollment_flow: t.Optional(
      t.Union([
        t.String({ format: 'uuid', description: 'Flow to use when enrolling new users.' }),
        t.Null(),
      ]),
    ),
    user_property_mappings: t.Optional(t.Array(t.String({ format: 'uuid' }))),
    group_property_mappings: t.Optional(t.Array(t.String({ format: 'uuid' }))),
    component: t.Readonly(
      t.String({
        description: 'Get object component so that we know how to edit the object',
        readOnly: true,
      }),
    ),
    verbose_name: t.Readonly(
      t.String({ description: "Return object's verbose_name", readOnly: true }),
    ),
    verbose_name_plural: t.Readonly(
      t.String({ description: "Return object's plural verbose_name", readOnly: true }),
    ),
    meta_model_name: t.Readonly(
      t.String({ description: 'Return internal model name', readOnly: true }),
    ),
    policy_engine_mode: t.Optional(PolicyEngineModeSchema),
    user_matching_mode: t.Optional(UserMatchingModeEnumSchema),
    managed: t.Readonly(
      t.Union([
        t.String({
          title: 'Managed by authentik',
          description:
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    user_path_template: t.Optional(t.String()),
    icon: t.Optional(t.String()),
    icon_url: t.Readonly(t.String({ readOnly: true })),
    icon_themed_urls: t.Readonly(t.Union([ThemedUrlsSchema, t.Null()])),
    server_uri: t.String({ format: 'uri' }),
    peer_certificate: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description:
            "Optionally verify the LDAP Server's Certificate against the CA Chain in this keypair.",
        }),
        t.Null(),
      ]),
    ),
    client_certificate: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description: "Client certificate to authenticate against the LDAP Server's Certificate.",
        }),
        t.Null(),
      ]),
    ),
    bind_cn: t.Optional(t.String()),
    service_bind_method: t.Optional(ServiceBindMethodEnumSchema),
    start_tls: t.Optional(t.Boolean({ title: 'Enable Start TLS' })),
    sni: t.Optional(t.Boolean({ title: 'Use Server URI for SNI verification' })),
    base_dn: t.String(),
    additional_user_dn: t.Optional(
      t.String({
        title: 'Addition User DN',
        description: 'Prepended to Base DN for User-queries.',
      }),
    ),
    additional_group_dn: t.Optional(
      t.String({
        title: 'Addition Group DN',
        description: 'Prepended to Base DN for Group-queries.',
      }),
    ),
    user_object_filter: t.Optional(
      t.String({ description: 'Consider Objects matching this filter to be Users.' }),
    ),
    group_object_filter: t.Optional(
      t.String({ description: 'Consider Objects matching this filter to be Groups.' }),
    ),
    group_membership_field: t.Optional(
      t.String({ description: 'Field which contains members of a group.' }),
    ),
    user_membership_attribute: t.Optional(
      t.String({ description: 'Attribute which matches the value of `group_membership_field`.' }),
    ),
    object_uniqueness_field: t.Optional(
      t.String({ description: 'Field which contains a unique Identifier.' }),
    ),
    password_login_update_internal_password: t.Optional(
      t.Boolean({
        description: 'Update internal authentik password when login succeeds with LDAP',
      }),
    ),
    sync_users: t.Optional(t.Boolean()),
    sync_users_password: t.Optional(
      t.Boolean({
        description:
          'When a user changes their password, sync it back to LDAP. This can only be enabled on a single LDAP source.',
      }),
    ),
    sync_groups: t.Optional(t.Boolean()),
    sync_parent_group: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
    connectivity: t.Readonly(
      t.Union([
        t.Record(t.String(), t.Record(t.String(), t.String()), {
          description: 'Get cached source connectivity',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    lookup_groups_from_user: t.Optional(
      t.Boolean({
        description:
          'Lookup group membership based on a user attribute instead of a group attribute. This allows nested group resolution on systems like FreeIPA and Active Directory',
      }),
    ),
    delete_not_found_objects: t.Optional(
      t.Boolean({
        description:
          'Delete authentik users and groups which were previously supplied by this source, but are now missing from it.',
      }),
    ),
    sync_outgoing_trigger_mode: t.Optional(SyncOutgoingTriggerModeEnumSchema),
    sync_group_hierarchy: t.Optional(
      t.Boolean({ description: 'Sync group parentage/hierarchy from LDAP directories.' }),
    ),
  },
  { description: 'LDAP Source Serializer' },
)

export const LDAPSourcePropertyMappingSchema = t.Object(
  {
    pk: t.Readonly(t.String({ format: 'uuid', title: 'Pm uuid', readOnly: true })),
    managed: t.Optional(
      t.Union([
        t.String({
          title: 'Managed by authentik',
          description:
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
        }),
        t.Null(),
      ]),
    ),
    name: t.String(),
    expression: t.String(),
    component: t.Readonly(
      t.String({
        description: "Get object's component so that we know how to edit the object",
        readOnly: true,
      }),
    ),
    verbose_name: t.Readonly(
      t.String({ description: "Return object's verbose_name", readOnly: true }),
    ),
    verbose_name_plural: t.Readonly(
      t.String({ description: "Return object's plural verbose_name", readOnly: true }),
    ),
    meta_model_name: t.Readonly(
      t.String({ description: 'Return internal model name', readOnly: true }),
    ),
  },
  { description: 'LDAP PropertyMapping Serializer' },
)

export const LDAPSourcePropertyMappingRequestSchema = t.Object(
  {
    managed: t.Optional(
      t.Union([
        t.String({
          minLength: 1,
          title: 'Managed by authentik',
          description:
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
        }),
        t.Null(),
      ]),
    ),
    name: t.String({ minLength: 1 }),
    expression: t.String({ minLength: 1 }),
  },
  { description: 'LDAP PropertyMapping Serializer' },
)

export const LDAPSourceRequestSchema = t.Object(
  {
    name: t.String({ minLength: 1, description: "Source's display Name." }),
    slug: t.String({
      pattern: '^[-a-zA-Z0-9_]+$',
      minLength: 1,
      description: 'Internal source name, used in URLs.',
    }),
    enabled: t.Optional(t.Boolean()),
    promoted: t.Optional(
      t.Boolean({
        description:
          'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
      }),
    ),
    authentication_flow: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'Flow to use when authenticating existing users.',
        }),
        t.Null(),
      ]),
    ),
    enrollment_flow: t.Optional(
      t.Union([
        t.String({ format: 'uuid', description: 'Flow to use when enrolling new users.' }),
        t.Null(),
      ]),
    ),
    user_property_mappings: t.Optional(t.Array(t.String({ format: 'uuid' }))),
    group_property_mappings: t.Optional(t.Array(t.String({ format: 'uuid' }))),
    policy_engine_mode: t.Optional(PolicyEngineModeSchema),
    user_matching_mode: t.Optional(UserMatchingModeEnumSchema),
    user_path_template: t.Optional(t.String({ minLength: 1 })),
    icon: t.Optional(t.String()),
    server_uri: t.String({ format: 'uri', minLength: 1 }),
    peer_certificate: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description:
            "Optionally verify the LDAP Server's Certificate against the CA Chain in this keypair.",
        }),
        t.Null(),
      ]),
    ),
    client_certificate: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description: "Client certificate to authenticate against the LDAP Server's Certificate.",
        }),
        t.Null(),
      ]),
    ),
    bind_cn: t.Optional(t.String()),
    bind_password: t.Optional(t.String({ writeOnly: true })),
    service_bind_method: t.Optional(ServiceBindMethodEnumSchema),
    start_tls: t.Optional(t.Boolean({ title: 'Enable Start TLS' })),
    sni: t.Optional(t.Boolean({ title: 'Use Server URI for SNI verification' })),
    base_dn: t.String({ minLength: 1 }),
    additional_user_dn: t.Optional(
      t.String({
        title: 'Addition User DN',
        description: 'Prepended to Base DN for User-queries.',
      }),
    ),
    additional_group_dn: t.Optional(
      t.String({
        title: 'Addition Group DN',
        description: 'Prepended to Base DN for Group-queries.',
      }),
    ),
    user_object_filter: t.Optional(
      t.String({ minLength: 1, description: 'Consider Objects matching this filter to be Users.' }),
    ),
    group_object_filter: t.Optional(
      t.String({
        minLength: 1,
        description: 'Consider Objects matching this filter to be Groups.',
      }),
    ),
    group_membership_field: t.Optional(
      t.String({ minLength: 1, description: 'Field which contains members of a group.' }),
    ),
    user_membership_attribute: t.Optional(
      t.String({
        minLength: 1,
        description: 'Attribute which matches the value of `group_membership_field`.',
      }),
    ),
    object_uniqueness_field: t.Optional(
      t.String({ minLength: 1, description: 'Field which contains a unique Identifier.' }),
    ),
    password_login_update_internal_password: t.Optional(
      t.Boolean({
        description: 'Update internal authentik password when login succeeds with LDAP',
      }),
    ),
    sync_users: t.Optional(t.Boolean()),
    sync_users_password: t.Optional(
      t.Boolean({
        description:
          'When a user changes their password, sync it back to LDAP. This can only be enabled on a single LDAP source.',
      }),
    ),
    sync_groups: t.Optional(t.Boolean()),
    sync_parent_group: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
    lookup_groups_from_user: t.Optional(
      t.Boolean({
        description:
          'Lookup group membership based on a user attribute instead of a group attribute. This allows nested group resolution on systems like FreeIPA and Active Directory',
      }),
    ),
    delete_not_found_objects: t.Optional(
      t.Boolean({
        description:
          'Delete authentik users and groups which were previously supplied by this source, but are now missing from it.',
      }),
    ),
    sync_outgoing_trigger_mode: t.Optional(SyncOutgoingTriggerModeEnumSchema),
    sync_group_hierarchy: t.Optional(
      t.Boolean({ description: 'Sync group parentage/hierarchy from LDAP directories.' }),
    ),
  },
  { description: 'LDAP Source Serializer' },
)

export const LangEnumSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const LastTaskStatusEnumSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const LicenseSchema = t.Object(
  {
    license_uuid: t.Readonly(t.String({ format: 'uuid', readOnly: true })),
    name: t.Readonly(t.String({ readOnly: true })),
    key: t.String(),
    expiry: t.Readonly(t.Date({ readOnly: true })),
    internal_users: t.Readonly(t.Integer({ maximum: 9007199254740991, readOnly: true })),
    external_users: t.Readonly(t.Integer({ maximum: 9007199254740991, readOnly: true })),
  },
  { description: 'License Serializer' },
)

export const LicenseFlagsEnumSchema = t.UnionEnum(['trial', 'non_production'], {
  default: undefined,
})

export const LicenseRequestSchema = t.Object(
  { key: t.String({ minLength: 1 }) },
  { description: 'License Serializer' },
)

export const LicenseSummaryStatusEnumSchema = t.UnionEnum(
  [
    'unlicensed',
    'valid',
    'expired',
    'expiry_soon',
    'limit_exceeded_admin',
    'limit_exceeded_user',
    'read_only',
  ],
  { default: undefined },
)

export const LicenseSummarySchema = t.Object(
  {
    internal_users: t.Integer({ maximum: 9007199254740991 }),
    external_users: t.Integer({ maximum: 9007199254740991 }),
    status: LicenseSummaryStatusEnumSchema,
    latest_valid: t.Date(),
    license_flags: t.Array(LicenseFlagsEnumSchema),
  },
  { description: 'Serializer for license status' },
)

export const LicenseUserCountRangeSchema = t.Object(
  {
    start: t.Date(),
    end: t.Date(),
    interval: t.Union([t.String(), t.Null()]),
    internal_users_added: t.Integer({ maximum: 9007199254740991 }),
    external_users_added: t.Integer({ maximum: 9007199254740991 }),
  },
  { description: 'Counts of active users added within a date range.' },
)

export const LicenseUserCountsSchema = t.Object(
  {
    active_internal_users: t.Integer({ maximum: 9007199254740991 }),
    active_external_users: t.Integer({ maximum: 9007199254740991 }),
    ranges: t.Array(LicenseUserCountRangeSchema),
  },
  { description: 'Current active user totals and counts for requested date ranges.' },
)

export const LifecycleIterationStateEnumSchema = t.UnionEnum(
  ['REVIEWED', 'PENDING', 'OVERDUE', 'CANCELED'],
  { default: undefined },
)

export const ReviewSchema = t.Object(
  {
    id: t.Readonly(t.String({ format: 'uuid', readOnly: true })),
    iteration: t.String({ format: 'uuid' }),
    reviewer: t.Readonly(PartialUserSchema),
    timestamp: t.Readonly(t.Date({ readOnly: true })),
    note: t.Optional(t.Union([t.String(), t.Null()])),
  },
  {
    description:
      'Mixin to validate that a valid enterprise license\nexists before allowing to save the object',
  },
)

export const RelatedRuleSchema = t.Object(
  {
    id: t.Optional(t.String({ format: 'uuid' })),
    name: t.String(),
    reviewer_groups: t.Readonly(t.Array(PartialGroupSchema, { readOnly: true })),
    min_reviewers: t.Readonly(t.Integer({ maximum: 9007199254740991, readOnly: true })),
    reviewers: t.Readonly(t.Array(PartialUserSchema, { readOnly: true })),
  },
  {
    description:
      'Mixin to validate that a valid enterprise license\nexists before allowing to save the object',
  },
)

export const LifecycleIterationSchema = t.Object(
  {
    id: t.Readonly(t.String({ format: 'uuid', readOnly: true })),
    content_type: ContentTypeEnumSchema,
    object_id: t.Readonly(t.String({ readOnly: true })),
    object_verbose: t.Readonly(t.String({ readOnly: true })),
    object_admin_url: t.Readonly(t.String({ readOnly: true })),
    state: t.Readonly(LifecycleIterationStateEnumSchema),
    opened_on: t.Readonly(t.Date({ readOnly: true })),
    grace_period_end: t.Readonly(t.Date({ readOnly: true })),
    next_review_date: t.Readonly(t.Date({ readOnly: true })),
    reviews: t.Readonly(t.Array(ReviewSchema, { readOnly: true })),
    rule: t.Readonly(RelatedRuleSchema),
    user_can_review: t.Readonly(t.Boolean({ readOnly: true })),
  },
  {
    description:
      'Mixin to validate that a valid enterprise license\nexists before allowing to save the object',
  },
)

export const LifecycleIterationRequestSchema = t.Object(
  { content_type: ContentTypeEnumSchema },
  {
    description:
      'Mixin to validate that a valid enterprise license\nexists before allowing to save the object',
  },
)

export const LifecycleRuleSchema = t.Object(
  {
    id: t.Readonly(t.String({ format: 'uuid', readOnly: true })),
    name: t.String(),
    content_type: ContentTypeEnumSchema,
    object_id: t.Optional(t.Union([t.String(), t.Null()])),
    interval: t.Optional(t.String()),
    grace_period: t.Optional(t.String()),
    reviewer_groups: t.Optional(t.Array(t.String({ format: 'uuid' }))),
    reviewer_groups_obj: t.Readonly(t.Array(PartialGroupSchema, { readOnly: true })),
    min_reviewers: t.Optional(t.Integer({ minimum: 0, maximum: 32767 })),
    min_reviewers_is_per_group: t.Optional(t.Boolean()),
    reviewers: t.Array(t.String({ format: 'uuid' })),
    reviewers_obj: t.Readonly(t.Array(PartialUserSchema, { readOnly: true })),
    notification_transports: t.Optional(
      t.Array(t.String({ format: 'uuid' }), {
        description:
          'Select which transports should be used to notify the reviewers. If none are selected, the notification will only be shown in the authentik UI.',
      }),
    ),
    target_verbose: t.Readonly(t.String({ readOnly: true })),
  },
  {
    description:
      'Mixin to validate that a valid enterprise license\nexists before allowing to save the object',
  },
)

export const LifecycleRuleRequestSchema = t.Object(
  {
    name: t.String({ minLength: 1 }),
    content_type: ContentTypeEnumSchema,
    object_id: t.Optional(t.Union([t.String({ minLength: 1 }), t.Null()])),
    interval: t.Optional(t.String({ minLength: 1 })),
    grace_period: t.Optional(t.String({ minLength: 1 })),
    reviewer_groups: t.Optional(t.Array(t.String({ format: 'uuid' }))),
    min_reviewers: t.Optional(t.Integer({ minimum: 0, maximum: 32767 })),
    min_reviewers_is_per_group: t.Optional(t.Boolean()),
    reviewers: t.Array(t.String({ format: 'uuid' })),
    notification_transports: t.Optional(
      t.Array(t.String({ format: 'uuid' }), {
        description:
          'Select which transports should be used to notify the reviewers. If none are selected, the notification will only be shown in the authentik UI.',
      }),
    ),
  },
  {
    description:
      'Mixin to validate that a valid enterprise license\nexists before allowing to save the object',
  },
)

export const LinkSchema = t.Object({ link: t.String() }, { description: 'Returns a single link' })

export const MDMConfigRequestSchema = t.Object(
  { platform: DeviceFactsOSFamilySchema, enrollment_token: t.String({ format: 'uuid' }) },
  { description: "Base serializer class which doesn't implement create/update methods" },
)

export const MDMConfigResponseSchema = t.Object(
  { config: t.String(), mime_type: t.String(), filename: t.String() },
  { description: "Base serializer class which doesn't implement create/update methods" },
)

export const MatchingModeEnumSchema = t.UnionEnum(['strict', 'regex'], { default: undefined })

export const MicrosoftEntraProviderSchema = t.Object(
  {
    pk: t.Readonly(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
    name: t.String(),
    property_mappings: t.Optional(t.Array(t.String({ format: 'uuid' }))),
    property_mappings_group: t.Optional(
      t.Array(t.String({ format: 'uuid' }), {
        description: 'Property mappings used for group creation/updating.',
      }),
    ),
    component: t.Readonly(
      t.String({
        description: 'Get object component so that we know how to edit the object',
        readOnly: true,
      }),
    ),
    assigned_backchannel_application_slug: t.Readonly(
      t.Union([
        t.String({ description: 'Internal application name, used in URLs.', readOnly: true }),
        t.Null(),
      ]),
    ),
    assigned_backchannel_application_name: t.Readonly(
      t.Union([t.String({ description: "Application's display Name.", readOnly: true }), t.Null()]),
    ),
    verbose_name: t.Readonly(
      t.String({ description: "Return object's verbose_name", readOnly: true }),
    ),
    verbose_name_plural: t.Readonly(
      t.String({ description: "Return object's plural verbose_name", readOnly: true }),
    ),
    meta_model_name: t.Readonly(
      t.String({ description: 'Return internal model name', readOnly: true }),
    ),
    client_id: t.String(),
    tenant_id: t.String(),
    exclude_users_service_account: t.Optional(t.Boolean()),
    group_filters: t.Optional(
      t.Array(t.String({ format: 'uuid' }), {
        description: 'Group filters used to define sync-scope for groups.',
      }),
    ),
    user_delete_action: t.Optional(OutgoingSyncDeleteActionSchema),
    group_delete_action: t.Optional(OutgoingSyncDeleteActionSchema),
    sync_page_size: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 2147483647,
        description: 'Controls the number of objects synced in a single task',
      }),
    ),
    discovery_enabled: t.Optional(
      t.Boolean({
        description:
          'When enabled, authentik will attempt to discover existing resources in the remote system.',
      }),
    ),
    sync_page_timeout: t.Optional(
      t.String({ description: 'Timeout for synchronization of a single page' }),
    ),
    dry_run: t.Optional(
      t.Boolean({
        description:
          'When enabled, provider will not modify or create objects in the remote system.',
      }),
    ),
  },
  { description: 'MicrosoftEntraProvider Serializer' },
)

export const MicrosoftEntraProviderGroupSchema = t.Object(
  {
    id: t.Readonly(t.String({ format: 'uuid', readOnly: true })),
    microsoft_id: t.String(),
    group: t.String({ format: 'uuid' }),
    group_obj: t.Readonly(PartialGroupSchema),
    provider: t.Integer({ maximum: 9007199254740991 }),
    attributes: t.Readonly(t.Record(t.String(), t.Unknown(), { readOnly: true })),
  },
  { description: 'MicrosoftEntraProviderGroup Serializer' },
)

export const MicrosoftEntraProviderGroupRequestSchema = t.Object(
  {
    microsoft_id: t.String({ minLength: 1 }),
    group: t.String({ format: 'uuid' }),
    provider: t.Integer({ maximum: 9007199254740991 }),
  },
  { description: 'MicrosoftEntraProviderGroup Serializer' },
)

export const MicrosoftEntraProviderMappingSchema = t.Object(
  {
    pk: t.Readonly(t.String({ format: 'uuid', title: 'Pm uuid', readOnly: true })),
    managed: t.Optional(
      t.Union([
        t.String({
          title: 'Managed by authentik',
          description:
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
        }),
        t.Null(),
      ]),
    ),
    name: t.String(),
    expression: t.String(),
    component: t.Readonly(
      t.String({
        description: "Get object's component so that we know how to edit the object",
        readOnly: true,
      }),
    ),
    verbose_name: t.Readonly(
      t.String({ description: "Return object's verbose_name", readOnly: true }),
    ),
    verbose_name_plural: t.Readonly(
      t.String({ description: "Return object's plural verbose_name", readOnly: true }),
    ),
    meta_model_name: t.Readonly(
      t.String({ description: 'Return internal model name', readOnly: true }),
    ),
  },
  { description: 'MicrosoftEntraProviderMapping Serializer' },
)

export const MicrosoftEntraProviderMappingRequestSchema = t.Object(
  {
    managed: t.Optional(
      t.Union([
        t.String({
          minLength: 1,
          title: 'Managed by authentik',
          description:
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
        }),
        t.Null(),
      ]),
    ),
    name: t.String({ minLength: 1 }),
    expression: t.String({ minLength: 1 }),
  },
  { description: 'MicrosoftEntraProviderMapping Serializer' },
)

export const MicrosoftEntraProviderRequestSchema = t.Object(
  {
    name: t.String({ minLength: 1 }),
    property_mappings: t.Optional(t.Array(t.String({ format: 'uuid' }))),
    property_mappings_group: t.Optional(
      t.Array(t.String({ format: 'uuid' }), {
        description: 'Property mappings used for group creation/updating.',
      }),
    ),
    client_id: t.String({ minLength: 1 }),
    client_secret: t.String({ minLength: 1, writeOnly: true }),
    tenant_id: t.String({ minLength: 1 }),
    exclude_users_service_account: t.Optional(t.Boolean()),
    group_filters: t.Optional(
      t.Array(t.String({ format: 'uuid' }), {
        description: 'Group filters used to define sync-scope for groups.',
      }),
    ),
    user_delete_action: t.Optional(OutgoingSyncDeleteActionSchema),
    group_delete_action: t.Optional(OutgoingSyncDeleteActionSchema),
    sync_page_size: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 2147483647,
        description: 'Controls the number of objects synced in a single task',
      }),
    ),
    discovery_enabled: t.Optional(
      t.Boolean({
        description:
          'When enabled, authentik will attempt to discover existing resources in the remote system.',
      }),
    ),
    sync_page_timeout: t.Optional(
      t.String({ minLength: 1, description: 'Timeout for synchronization of a single page' }),
    ),
    dry_run: t.Optional(
      t.Boolean({
        description:
          'When enabled, provider will not modify or create objects in the remote system.',
      }),
    ),
  },
  { description: 'MicrosoftEntraProvider Serializer' },
)

export const MicrosoftEntraProviderUserSchema = t.Object(
  {
    id: t.Readonly(t.String({ format: 'uuid', readOnly: true })),
    microsoft_id: t.String(),
    user: t.Integer({ maximum: 9007199254740991 }),
    user_obj: t.Readonly(PartialUserSchema),
    provider: t.Integer({ maximum: 9007199254740991 }),
    attributes: t.Readonly(t.Record(t.String(), t.Unknown(), { readOnly: true })),
  },
  { description: 'MicrosoftEntraProviderUser Serializer' },
)

export const MicrosoftEntraProviderUserRequestSchema = t.Object(
  {
    microsoft_id: t.String({ minLength: 1 }),
    user: t.Integer({ maximum: 9007199254740991 }),
    provider: t.Integer({ maximum: 9007199254740991 }),
  },
  { description: 'MicrosoftEntraProviderUser Serializer' },
)

export const MicrosoftIntuneConnectorSchema = t.Object(
  {
    connector_uuid: t.Optional(t.String({ format: 'uuid' })),
    name: t.String(),
    enabled: t.Optional(t.Boolean()),
    component: t.Readonly(
      t.String({
        description: 'Get object component so that we know how to edit the object',
        readOnly: true,
      }),
    ),
    verbose_name: t.Readonly(
      t.String({ description: "Return object's verbose_name", readOnly: true }),
    ),
    verbose_name_plural: t.Readonly(
      t.String({ description: "Return object's plural verbose_name", readOnly: true }),
    ),
    meta_model_name: t.Readonly(
      t.String({ description: 'Return internal model name', readOnly: true }),
    ),
    client_id: t.String(),
    tenant_id: t.String(),
    certificate_authorities: t.Optional(
      t.Array(t.String({ format: 'uuid' }), {
        description:
          'Certificate authorities which issue device certificates via Intune (Cloud PKI, SCEP or PKCS profiles), used by the endpoint stage to validate certificates. This option has a higher priority than the `client_certificate` option on `Brand`.',
      }),
    ),
  },
  { description: 'MicrosoftIntuneConnector Serializer' },
)

export const MicrosoftIntuneConnectorRequestSchema = t.Object(
  {
    connector_uuid: t.Optional(t.String({ format: 'uuid' })),
    name: t.String({ minLength: 1 }),
    enabled: t.Optional(t.Boolean()),
    client_id: t.String({ minLength: 1 }),
    client_secret: t.String({ minLength: 1, writeOnly: true }),
    tenant_id: t.String({ minLength: 1 }),
    certificate_authorities: t.Optional(
      t.Array(t.String({ format: 'uuid' }), {
        description:
          'Certificate authorities which issue device certificates via Intune (Cloud PKI, SCEP or PKCS profiles), used by the endpoint stage to validate certificates. This option has a higher priority than the `client_certificate` option on `Brand`.',
      }),
    ),
  },
  { description: 'MicrosoftIntuneConnector Serializer' },
)

export const UserAttributeEnumSchema = t.UnionEnum(['username', 'email'], { default: undefined })

export const MutualTLSStageSchema = t.Object(
  {
    pk: t.Readonly(t.String({ format: 'uuid', title: 'Stage uuid', readOnly: true })),
    name: t.String(),
    component: t.Readonly(
      t.String({
        description: 'Get object type so that we know how to edit the object',
        readOnly: true,
      }),
    ),
    verbose_name: t.Readonly(
      t.String({ description: "Return object's verbose_name", readOnly: true }),
    ),
    verbose_name_plural: t.Readonly(
      t.String({ description: "Return object's plural verbose_name", readOnly: true }),
    ),
    meta_model_name: t.Readonly(
      t.String({ description: 'Return internal model name', readOnly: true }),
    ),
    flow_set: t.Readonly(t.Array(FlowSetSchema, { readOnly: true })),
    mode: StageModeEnumSchema,
    certificate_authorities: t.Optional(
      t.Array(t.String({ format: 'uuid' }), {
        description:
          'Configure certificate authorities to validate the certificate against. This option has a higher priority than the `client_certificate` option on `Brand`.',
      }),
    ),
    cert_attribute: CertAttributeEnumSchema,
    user_attribute: UserAttributeEnumSchema,
  },
  { description: 'MutualTLSStage Serializer' },
)

export const MutualTLSStageRequestSchema = t.Object(
  {
    name: t.String({ minLength: 1 }),
    mode: StageModeEnumSchema,
    certificate_authorities: t.Optional(
      t.Array(t.String({ format: 'uuid' }), {
        description:
          'Configure certificate authorities to validate the certificate against. This option has a higher priority than the `client_certificate` option on `Brand`.',
      }),
    ),
    cert_attribute: CertAttributeEnumSchema,
    user_attribute: UserAttributeEnumSchema,
  },
  { description: 'MutualTLSStage Serializer' },
)

export const NetworkBindingEnumSchema = t.UnionEnum(
  ['no_binding', 'bind_asn', 'bind_asn_network', 'bind_asn_network_ip'],
  { default: undefined },
)

export const SeverityEnumSchema = t.UnionEnum(['notice', 'warning', 'alert'], {
  default: undefined,
})

export const NotificationSchema = t.Object(
  {
    pk: t.Readonly(t.String({ format: 'uuid', title: 'Uuid', readOnly: true })),
    severity: t.Readonly(SeverityEnumSchema),
    body: t.Readonly(t.String({ readOnly: true })),
    hyperlink: t.Optional(t.Union([t.String({ maxLength: 4096 }), t.Null()])),
    hyperlink_label: t.Optional(t.Union([t.String(), t.Null()])),
    created: t.Readonly(t.Date({ readOnly: true })),
    event: t.Optional(EventSchema),
    seen: t.Optional(t.Boolean()),
  },
  { description: 'Notification Serializer' },
)

export const NotificationModeEnumSchema = t.UnionEnum(['all', 'direct', 'random_min_reviewers'], {
  default: undefined,
})

export const NotificationRequestSchema = t.Object(
  {
    hyperlink: t.Optional(t.Union([t.String({ maxLength: 4096 }), t.Null()])),
    hyperlink_label: t.Optional(t.Union([t.String(), t.Null()])),
    event: t.Optional(EventRequestSchema),
    seen: t.Optional(t.Boolean()),
  },
  { description: 'Notification Serializer' },
)

export const NotificationRuleSchema = t.Object(
  {
    pk: t.Readonly(t.String({ format: 'uuid', title: 'Pbm uuid', readOnly: true })),
    name: t.String(),
    transports: t.Optional(
      t.Array(t.String({ format: 'uuid' }), {
        description:
          'Select which transports should be used to notify the user. If none are selected, the notification will only be shown in the authentik UI.',
      }),
    ),
    severity: t.Optional(SeverityEnumSchema),
    destination_group: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description:
            "Define which group of users this notification should be sent and shown to. If left empty, Notification won't ben sent.",
        }),
        t.Null(),
      ]),
    ),
    destination_group_obj: t.Readonly(t.Union([GroupSchema, t.Null()])),
    destination_event_user: t.Optional(
      t.Boolean({
        description:
          'When enabled, notification will be sent to user the user that triggered the event.When destination_group is configured, notification is sent to both.',
      }),
    ),
  },
  { description: 'NotificationRule Serializer' },
)

export const NotificationRuleRequestSchema = t.Object(
  {
    name: t.String({ minLength: 1 }),
    transports: t.Optional(
      t.Array(t.String({ format: 'uuid' }), {
        description:
          'Select which transports should be used to notify the user. If none are selected, the notification will only be shown in the authentik UI.',
      }),
    ),
    severity: t.Optional(SeverityEnumSchema),
    destination_group: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description:
            "Define which group of users this notification should be sent and shown to. If left empty, Notification won't ben sent.",
        }),
        t.Null(),
      ]),
    ),
    destination_event_user: t.Optional(
      t.Boolean({
        description:
          'When enabled, notification will be sent to user the user that triggered the event.When destination_group is configured, notification is sent to both.',
      }),
    ),
  },
  { description: 'NotificationRule Serializer' },
)

export const TransportModeEnumSchema = t.UnionEnum(['local', 'webhook', 'webhook_slack', 'email'], {
  default: undefined,
})

export const NotificationTransportSchema = t.Object(
  {
    pk: t.Readonly(t.String({ format: 'uuid', title: 'Uuid', readOnly: true })),
    name: t.String(),
    mode: t.Optional(TransportModeEnumSchema),
    mode_verbose: t.Readonly(
      t.String({ description: 'Return selected mode with a UI Label', readOnly: true }),
    ),
    webhook_url: t.Optional(t.String({ format: 'uri' })),
    webhook_ca: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description:
            'When set, the selected certificate is used to validate the certificate of the webhook server.',
        }),
        t.Null(),
      ]),
    ),
    webhook_mapping_body: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description:
            'Customize the body of the request. Mapping should return data that is JSON-serializable.',
        }),
        t.Null(),
      ]),
    ),
    webhook_mapping_headers: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description:
            'Configure additional headers to be sent. Mapping should return a dictionary of key-value pairs',
        }),
        t.Null(),
      ]),
    ),
    email_subject_prefix: t.Optional(t.String()),
    email_template: t.Optional(t.String()),
    send_once: t.Optional(
      t.Boolean({
        description:
          'Only send notification once, for example when sending a webhook into a chat channel.',
      }),
    ),
  },
  { description: 'NotificationTransport Serializer' },
)

export const NotificationTransportRequestSchema = t.Object(
  {
    name: t.String({ minLength: 1 }),
    mode: t.Optional(TransportModeEnumSchema),
    webhook_url: t.Optional(t.String({ format: 'uri' })),
    webhook_ca: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description:
            'When set, the selected certificate is used to validate the certificate of the webhook server.',
        }),
        t.Null(),
      ]),
    ),
    webhook_mapping_body: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description:
            'Customize the body of the request. Mapping should return data that is JSON-serializable.',
        }),
        t.Null(),
      ]),
    ),
    webhook_mapping_headers: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description:
            'Configure additional headers to be sent. Mapping should return a dictionary of key-value pairs',
        }),
        t.Null(),
      ]),
    ),
    email_subject_prefix: t.Optional(t.String()),
    email_template: t.Optional(t.String({ minLength: 1 })),
    send_once: t.Optional(
      t.Boolean({
        description:
          'Only send notification once, for example when sending a webhook into a chat channel.',
      }),
    ),
  },
  { description: 'NotificationTransport Serializer' },
)

export const NotificationTransportTestSchema = t.Object(
  { messages: t.Array(t.String()) },
  { description: 'Notification test serializer' },
)

export const NotificationWebhookMappingSchema = t.Object(
  {
    pk: t.Readonly(t.String({ format: 'uuid', title: 'Pm uuid', readOnly: true })),
    name: t.String(),
    expression: t.String(),
  },
  { description: 'NotificationWebhookMapping Serializer' },
)

export const NotificationWebhookMappingRequestSchema = t.Object(
  { name: t.String({ minLength: 1 }), expression: t.String({ minLength: 1 }) },
  { description: 'NotificationWebhookMapping Serializer' },
)

export const OAuth2DynamicClientRegistrationSchema = t.Object(
  {
    pbm_uuid: t.Readonly(t.String({ format: 'uuid', readOnly: true })),
    provider: t.Integer({ maximum: 9007199254740991 }),
    default_application_group: t.Optional(
      t.String({ description: 'Group to assign to automatically created applications.' }),
    ),
    override_authorization_flow: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'Authorization flow applied to dynamically registered clients.',
        }),
        t.Null(),
      ]),
    ),
    override_invalidation_flow: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
    override_property_mappings: t.Optional(
      t.Array(t.String({ format: 'uuid' }), {
        description: 'Scope mappings applied to dynamically registered clients.',
      }),
    ),
    access_token_validity: t.Optional(
      t.String({
        description:
          'Maximum access token validity for registered clients (Format: hours=1;minutes=2;seconds=3).',
      }),
    ),
    refresh_token_validity: t.Optional(
      t.String({
        description:
          'Maximum refresh token validity for registered clients (Format: hours=1;minutes=2;seconds=3).',
      }),
    ),
    allowed_grant_types: t.Optional(
      t.Array(GrantTypeEnumSchema, { description: 'If empty, all grant types are allowed.' }),
    ),
    policy_engine_mode: t.Optional(PolicyEngineModeSchema),
  },
  { description: 'Serializer for OAuth2DynamicClientRegistration' },
)

export const OAuth2DynamicClientRegistrationRequestSchema = t.Object(
  {
    provider: t.Integer({ maximum: 9007199254740991 }),
    default_application_group: t.Optional(
      t.String({ description: 'Group to assign to automatically created applications.' }),
    ),
    override_authorization_flow: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'Authorization flow applied to dynamically registered clients.',
        }),
        t.Null(),
      ]),
    ),
    override_invalidation_flow: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
    override_property_mappings: t.Optional(
      t.Array(t.String({ format: 'uuid' }), {
        description: 'Scope mappings applied to dynamically registered clients.',
      }),
    ),
    access_token_validity: t.Optional(
      t.String({
        minLength: 1,
        description:
          'Maximum access token validity for registered clients (Format: hours=1;minutes=2;seconds=3).',
      }),
    ),
    refresh_token_validity: t.Optional(
      t.String({
        minLength: 1,
        description:
          'Maximum refresh token validity for registered clients (Format: hours=1;minutes=2;seconds=3).',
      }),
    ),
    allowed_grant_types: t.Optional(
      t.Array(GrantTypeEnumSchema, { description: 'If empty, all grant types are allowed.' }),
    ),
    policy_engine_mode: t.Optional(PolicyEngineModeSchema),
  },
  { description: 'Serializer for OAuth2DynamicClientRegistration' },
)

export const RedirectURITypeEnumSchema = t.UnionEnum(['authorization', 'logout'], {
  default: undefined,
})

export const RedirectURISchema = t.Object(
  {
    matching_mode: MatchingModeEnumSchema,
    url: t.String(),
    redirect_uri_type: t.Optional(RedirectURITypeEnumSchema),
  },
  { description: 'A single allowed redirect URI entry' },
)

export const OAuth2ProviderLogoutMethodEnumSchema = t.UnionEnum(['backchannel', 'frontchannel'], {
  default: undefined,
})

export const SubModeEnumSchema = t.UnionEnum(
  ['hashed_user_id', 'user_id', 'user_uuid', 'user_username', 'user_email', 'user_upn'],
  { default: undefined },
)

export const OAuth2ProviderSchema = t.Object(
  {
    pk: t.Readonly(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
    name: t.String(),
    authentication_flow: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description:
            'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
        }),
        t.Null(),
      ]),
    ),
    authorization_flow: t.String({
      format: 'uuid',
      description: 'Flow used when authorizing this provider.',
    }),
    invalidation_flow: t.String({
      format: 'uuid',
      description: 'Flow used ending the session from a provider.',
    }),
    property_mappings: t.Optional(t.Array(t.String({ format: 'uuid' }))),
    component: t.Readonly(
      t.String({
        description: 'Get object component so that we know how to edit the object',
        readOnly: true,
      }),
    ),
    assigned_application_slug: t.Readonly(
      t.Union([
        t.String({ description: 'Internal application name, used in URLs.', readOnly: true }),
        t.Null(),
      ]),
    ),
    assigned_application_name: t.Readonly(
      t.Union([t.String({ description: "Application's display Name.", readOnly: true }), t.Null()]),
    ),
    assigned_backchannel_application_slug: t.Readonly(
      t.Union([
        t.String({ description: 'Internal application name, used in URLs.', readOnly: true }),
        t.Null(),
      ]),
    ),
    assigned_backchannel_application_name: t.Readonly(
      t.Union([t.String({ description: "Application's display Name.", readOnly: true }), t.Null()]),
    ),
    verbose_name: t.Readonly(
      t.String({ description: "Return object's verbose_name", readOnly: true }),
    ),
    verbose_name_plural: t.Readonly(
      t.String({ description: "Return object's plural verbose_name", readOnly: true }),
    ),
    meta_model_name: t.Readonly(
      t.String({ description: 'Return internal model name', readOnly: true }),
    ),
    client_type: t.Optional(ClientTypeEnumSchema),
    grant_types: t.Optional(t.Array(GrantTypeEnumSchema)),
    client_id: t.Optional(t.String({ maxLength: 255 })),
    client_secret: t.Optional(t.String({ maxLength: 255 })),
    access_code_validity: t.Optional(
      t.String({
        description:
          'Access codes not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
      }),
    ),
    access_token_validity: t.Optional(
      t.String({
        description:
          'Tokens not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
      }),
    ),
    refresh_token_validity: t.Optional(
      t.String({
        description:
          'Tokens not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
      }),
    ),
    refresh_token_threshold: t.Optional(
      t.String({
        description:
          'When refreshing a token, if the refresh token is valid for less than this duration, it will be renewed. When set to seconds=0, token will always be renewed. (Format: hours=1;minutes=2;seconds=3).',
      }),
    ),
    include_claims_in_id_token: t.Optional(
      t.Boolean({
        description:
          "Include User claims from scopes in the id_token, for applications that don't access the userinfo endpoint.",
      }),
    ),
    signing_key: t.Optional(
      t.Union([
        t.String({ format: 'uuid', description: 'Key used to sign the tokens.' }),
        t.Null(),
      ]),
    ),
    encryption_key: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description:
            'Key used to encrypt the tokens. When set, tokens will be encrypted and returned as JWEs.',
        }),
        t.Null(),
      ]),
    ),
    redirect_uris: t.Array(RedirectURISchema),
    logout_uri: t.Optional(t.String({ format: 'uri' })),
    logout_method: t.Optional(OAuth2ProviderLogoutMethodEnumSchema),
    sub_mode: t.Optional(SubModeEnumSchema),
    issuer_mode: t.Optional(IssuerModeEnumSchema),
    jwt_federation_sources: t.Optional(
      t.Array(
        t.String({
          format: 'uuid',
          title: 'Any JWT signed by the JWK of the selected source can be used to authenticate.',
        }),
        { title: 'Any JWT signed by the JWK of the selected source can be used to authenticate.' },
      ),
    ),
    jwt_federation_providers: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
  },
  { description: 'OAuth2Provider Serializer' },
)

export const RedirectURIRequestSchema = t.Object(
  {
    matching_mode: MatchingModeEnumSchema,
    url: t.String({ minLength: 1 }),
    redirect_uri_type: t.Optional(RedirectURITypeEnumSchema),
  },
  { description: 'A single allowed redirect URI entry' },
)

export const OAuth2ProviderRequestSchema = t.Object(
  {
    name: t.String({ minLength: 1 }),
    authentication_flow: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description:
            'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
        }),
        t.Null(),
      ]),
    ),
    authorization_flow: t.String({
      format: 'uuid',
      description: 'Flow used when authorizing this provider.',
    }),
    invalidation_flow: t.String({
      format: 'uuid',
      description: 'Flow used ending the session from a provider.',
    }),
    property_mappings: t.Optional(t.Array(t.String({ format: 'uuid' }))),
    client_type: t.Optional(ClientTypeEnumSchema),
    grant_types: t.Optional(t.Array(GrantTypeEnumSchema)),
    client_id: t.Optional(t.String({ minLength: 1, maxLength: 255 })),
    client_secret: t.Optional(t.String({ maxLength: 255 })),
    access_code_validity: t.Optional(
      t.String({
        minLength: 1,
        description:
          'Access codes not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
      }),
    ),
    access_token_validity: t.Optional(
      t.String({
        minLength: 1,
        description:
          'Tokens not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
      }),
    ),
    refresh_token_validity: t.Optional(
      t.String({
        minLength: 1,
        description:
          'Tokens not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
      }),
    ),
    refresh_token_threshold: t.Optional(
      t.String({
        minLength: 1,
        description:
          'When refreshing a token, if the refresh token is valid for less than this duration, it will be renewed. When set to seconds=0, token will always be renewed. (Format: hours=1;minutes=2;seconds=3).',
      }),
    ),
    include_claims_in_id_token: t.Optional(
      t.Boolean({
        description:
          "Include User claims from scopes in the id_token, for applications that don't access the userinfo endpoint.",
      }),
    ),
    signing_key: t.Optional(
      t.Union([
        t.String({ format: 'uuid', description: 'Key used to sign the tokens.' }),
        t.Null(),
      ]),
    ),
    encryption_key: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description:
            'Key used to encrypt the tokens. When set, tokens will be encrypted and returned as JWEs.',
        }),
        t.Null(),
      ]),
    ),
    redirect_uris: t.Array(RedirectURIRequestSchema),
    logout_uri: t.Optional(t.String({ format: 'uri' })),
    logout_method: t.Optional(OAuth2ProviderLogoutMethodEnumSchema),
    sub_mode: t.Optional(SubModeEnumSchema),
    issuer_mode: t.Optional(IssuerModeEnumSchema),
    jwt_federation_sources: t.Optional(
      t.Array(
        t.String({
          format: 'uuid',
          title: 'Any JWT signed by the JWK of the selected source can be used to authenticate.',
        }),
        { title: 'Any JWT signed by the JWK of the selected source can be used to authenticate.' },
      ),
    ),
    jwt_federation_providers: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
  },
  { description: 'OAuth2Provider Serializer' },
)

export const OAuth2ProviderSetupURLsSchema = t.Object(
  {
    issuer: t.Readonly(t.String({ readOnly: true })),
    authorize: t.Readonly(t.String({ readOnly: true })),
    token: t.Readonly(t.String({ readOnly: true })),
    user_info: t.Readonly(t.String({ readOnly: true })),
    provider_info: t.Readonly(t.String({ readOnly: true })),
    logout: t.Readonly(t.String({ readOnly: true })),
    jwks: t.Readonly(t.String({ readOnly: true })),
    dcr_registration: t.Readonly(t.Union([t.String({ readOnly: true }), t.Null()])),
  },
  { description: 'OAuth2 Provider Metadata serializer' },
)

export const ProviderTypeEnumSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const PKCEMethodEnumSchema = t.UnionEnum(['none', 'plain', 'S256'], { default: undefined })

export const SourceTypeSchema = t.Object(
  {
    name: t.String(),
    verbose_name: t.String(),
    urls_customizable: t.Boolean(),
    request_token_url: t.Readonly(t.Union([t.String({ readOnly: true }), t.Null()])),
    authorization_url: t.Readonly(t.Union([t.String({ readOnly: true }), t.Null()])),
    access_token_url: t.Readonly(t.Union([t.String({ readOnly: true }), t.Null()])),
    profile_url: t.Readonly(t.Union([t.String({ readOnly: true }), t.Null()])),
    oidc_well_known_url: t.Readonly(t.Union([t.String({ readOnly: true }), t.Null()])),
    oidc_jwks_url: t.Readonly(t.Union([t.String({ readOnly: true }), t.Null()])),
  },
  { description: 'Serializer for SourceType' },
)

export const OAuthSourceSchema = t.Object(
  {
    pk: t.Readonly(t.String({ format: 'uuid', title: 'Pbm uuid', readOnly: true })),
    name: t.String({ description: "Source's display Name." }),
    slug: t.String({
      pattern: '^[-a-zA-Z0-9_]+$',
      description: 'Internal source name, used in URLs.',
    }),
    enabled: t.Optional(t.Boolean()),
    promoted: t.Optional(
      t.Boolean({
        description:
          'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
      }),
    ),
    authentication_flow: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'Flow to use when authenticating existing users.',
        }),
        t.Null(),
      ]),
    ),
    enrollment_flow: t.Optional(
      t.Union([
        t.String({ format: 'uuid', description: 'Flow to use when enrolling new users.' }),
        t.Null(),
      ]),
    ),
    user_property_mappings: t.Optional(t.Array(t.String({ format: 'uuid' }))),
    group_property_mappings: t.Optional(t.Array(t.String({ format: 'uuid' }))),
    component: t.Readonly(
      t.String({
        description: 'Get object component so that we know how to edit the object',
        readOnly: true,
      }),
    ),
    verbose_name: t.Readonly(
      t.String({ description: "Return object's verbose_name", readOnly: true }),
    ),
    verbose_name_plural: t.Readonly(
      t.String({ description: "Return object's plural verbose_name", readOnly: true }),
    ),
    meta_model_name: t.Readonly(
      t.String({ description: 'Return internal model name', readOnly: true }),
    ),
    policy_engine_mode: t.Optional(PolicyEngineModeSchema),
    user_matching_mode: t.Optional(UserMatchingModeEnumSchema),
    managed: t.Readonly(
      t.Union([
        t.String({
          title: 'Managed by authentik',
          description:
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    user_path_template: t.Optional(t.String()),
    icon: t.Optional(t.String()),
    icon_url: t.Readonly(t.Union([t.String({ readOnly: true }), t.Null()])),
    icon_themed_urls: t.Readonly(t.Union([ThemedUrlsSchema, t.Null()])),
    group_matching_mode: t.Optional(GroupMatchingModeEnumSchema),
    provider_type: ProviderTypeEnumSchema,
    request_token_url: t.Optional(
      t.Union([
        t.String({
          description:
            'URL used to request the initial token. This URL is only required for OAuth 1.',
        }),
        t.Null(),
      ]),
    ),
    authorization_url: t.Optional(
      t.Union([
        t.String({ description: 'URL the user is redirect to to conest the flow.' }),
        t.Null(),
      ]),
    ),
    access_token_url: t.Optional(
      t.Union([t.String({ description: 'URL used by authentik to retrieve tokens.' }), t.Null()]),
    ),
    profile_url: t.Optional(
      t.Union([
        t.String({ description: 'URL used by authentik to get user information.' }),
        t.Null(),
      ]),
    ),
    pkce: t.Optional(PKCEMethodEnumSchema),
    consumer_key: t.String(),
    callback_url: t.Readonly(t.String({ description: 'Get OAuth Callback URL', readOnly: true })),
    additional_scopes: t.Optional(t.String()),
    type: t.Readonly(SourceTypeSchema),
    oidc_well_known_url: t.Optional(t.String()),
    oidc_jwks_url: t.Optional(t.String()),
    oidc_jwks: t.Optional(t.Record(t.String(), t.Unknown())),
    authorization_code_auth_method: t.Optional(AuthorizationCodeAuthMethodEnumSchema),
  },
  { description: 'OAuth Source Serializer' },
)

export const OAuthSourcePropertyMappingSchema = t.Object(
  {
    pk: t.Readonly(t.String({ format: 'uuid', title: 'Pm uuid', readOnly: true })),
    managed: t.Optional(
      t.Union([
        t.String({
          title: 'Managed by authentik',
          description:
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
        }),
        t.Null(),
      ]),
    ),
    name: t.String(),
    expression: t.String(),
    component: t.Readonly(
      t.String({
        description: "Get object's component so that we know how to edit the object",
        readOnly: true,
      }),
    ),
    verbose_name: t.Readonly(
      t.String({ description: "Return object's verbose_name", readOnly: true }),
    ),
    verbose_name_plural: t.Readonly(
      t.String({ description: "Return object's plural verbose_name", readOnly: true }),
    ),
    meta_model_name: t.Readonly(
      t.String({ description: 'Return internal model name', readOnly: true }),
    ),
  },
  { description: 'OAuthSourcePropertyMapping Serializer' },
)

export const OAuthSourcePropertyMappingRequestSchema = t.Object(
  {
    managed: t.Optional(
      t.Union([
        t.String({
          minLength: 1,
          title: 'Managed by authentik',
          description:
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
        }),
        t.Null(),
      ]),
    ),
    name: t.String({ minLength: 1 }),
    expression: t.String({ minLength: 1 }),
  },
  { description: 'OAuthSourcePropertyMapping Serializer' },
)

export const OAuthSourceRequestSchema = t.Object(
  {
    name: t.String({ minLength: 1, description: "Source's display Name." }),
    slug: t.String({
      pattern: '^[-a-zA-Z0-9_]+$',
      minLength: 1,
      description: 'Internal source name, used in URLs.',
    }),
    enabled: t.Optional(t.Boolean()),
    promoted: t.Optional(
      t.Boolean({
        description:
          'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
      }),
    ),
    authentication_flow: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'Flow to use when authenticating existing users.',
        }),
        t.Null(),
      ]),
    ),
    enrollment_flow: t.Optional(
      t.Union([
        t.String({ format: 'uuid', description: 'Flow to use when enrolling new users.' }),
        t.Null(),
      ]),
    ),
    user_property_mappings: t.Optional(t.Array(t.String({ format: 'uuid' }))),
    group_property_mappings: t.Optional(t.Array(t.String({ format: 'uuid' }))),
    policy_engine_mode: t.Optional(PolicyEngineModeSchema),
    user_matching_mode: t.Optional(UserMatchingModeEnumSchema),
    user_path_template: t.Optional(t.String({ minLength: 1 })),
    icon: t.Optional(t.String()),
    group_matching_mode: t.Optional(GroupMatchingModeEnumSchema),
    provider_type: ProviderTypeEnumSchema,
    request_token_url: t.Optional(
      t.Union([
        t.String({
          description:
            'URL used to request the initial token. This URL is only required for OAuth 1.',
        }),
        t.Null(),
      ]),
    ),
    authorization_url: t.Optional(
      t.Union([
        t.String({ description: 'URL the user is redirect to to conest the flow.' }),
        t.Null(),
      ]),
    ),
    access_token_url: t.Optional(
      t.Union([t.String({ description: 'URL used by authentik to retrieve tokens.' }), t.Null()]),
    ),
    profile_url: t.Optional(
      t.Union([
        t.String({ description: 'URL used by authentik to get user information.' }),
        t.Null(),
      ]),
    ),
    pkce: t.Optional(PKCEMethodEnumSchema),
    consumer_key: t.String({ minLength: 1 }),
    consumer_secret: t.Optional(t.String({ writeOnly: true })),
    additional_scopes: t.Optional(t.String()),
    oidc_well_known_url: t.Optional(t.String()),
    oidc_jwks_url: t.Optional(t.String()),
    oidc_jwks: t.Optional(t.Record(t.String(), t.Unknown())),
    authorization_code_auth_method: t.Optional(AuthorizationCodeAuthMethodEnumSchema),
  },
  { description: 'OAuth Source Serializer' },
)

export const ObjectAttributeTypeEnumSchema = t.UnionEnum(['text', 'number', 'boolean'], {
  default: undefined,
})

export const ObjectAttributeSchema = t.Object({
  pk: t.Readonly(t.String({ format: 'uuid', title: 'Attribute id', readOnly: true })),
  object_type: t.String(),
  object_type_obj: t.Readonly(ContentTypeSchema),
  enabled: t.Optional(t.Boolean({ default: true })),
  created: t.Readonly(t.Date({ readOnly: true })),
  key: t.String(),
  label: t.String(),
  last_updated: t.Readonly(t.Date({ readOnly: true })),
  regex: t.Optional(t.String()),
  type: ObjectAttributeTypeEnumSchema,
  group: t.Optional(t.String()),
  managed: t.Optional(
    t.Union([
      t.String({
        title: 'Managed by authentik',
        description:
          'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
      }),
      t.Null(),
    ]),
  ),
  is_unique: t.Optional(t.Boolean()),
  is_required: t.Optional(t.Boolean()),
})

export const ObjectAttributeRequestSchema = t.Object({
  object_type: t.String({ minLength: 1 }),
  enabled: t.Optional(t.Boolean({ default: true })),
  key: t.String({ minLength: 1 }),
  label: t.String({ minLength: 1 }),
  regex: t.Optional(t.String()),
  type: ObjectAttributeTypeEnumSchema,
  group: t.Optional(t.String()),
  managed: t.Optional(
    t.Union([
      t.String({
        minLength: 1,
        title: 'Managed by authentik',
        description:
          'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
      }),
      t.Null(),
    ]),
  ),
  is_unique: t.Optional(t.Boolean()),
  is_required: t.Optional(t.Boolean()),
})

export const OffboardingActionEnumSchema = t.UnionEnum(['deactivate', 'delete'], {
  default: undefined,
})

export const OffboardingStatusEnumSchema = t.UnionEnum(
  ['pending', 'completed', 'failed', 'canceled'],
  { default: undefined },
)

export const OpenIDConnectConfigurationSchema = t.Object(
  {
    issuer: t.String(),
    authorization_endpoint: t.String(),
    token_endpoint: t.String(),
    userinfo_endpoint: t.String(),
    end_session_endpoint: t.String(),
    introspection_endpoint: t.String(),
    jwks_uri: t.String(),
    response_types_supported: t.Array(t.String()),
    id_token_signing_alg_values_supported: t.Array(t.String()),
    subject_types_supported: t.Array(t.String()),
    token_endpoint_auth_methods_supported: t.Array(t.String()),
  },
  { description: 'rest_framework Serializer for OIDC Configuration' },
)

export const OutpostTypeEnumSchema = t.UnionEnum(['proxy', 'ldap', 'radius', 'rac'], {
  default: undefined,
})

export const ServiceConnectionSchema = t.Object(
  {
    pk: t.Readonly(t.String({ format: 'uuid', title: 'Uuid', readOnly: true })),
    name: t.String(),
    local: t.Optional(
      t.Boolean({
        description:
          'If enabled, use the local connection. Required Docker socket/Kubernetes Integration',
      }),
    ),
    component: t.Readonly(
      t.String({ description: 'Return component used to edit this object', readOnly: true }),
    ),
    verbose_name: t.Readonly(
      t.String({ description: "Return object's verbose_name", readOnly: true }),
    ),
    verbose_name_plural: t.Readonly(
      t.String({ description: "Return object's plural verbose_name", readOnly: true }),
    ),
    meta_model_name: t.Readonly(
      t.String({ description: 'Return internal model name', readOnly: true }),
    ),
  },
  { description: 'ServiceConnection Serializer' },
)

export const OutpostSchema = t.Object(
  {
    pk: t.Readonly(t.String({ format: 'uuid', title: 'Uuid', readOnly: true })),
    name: t.String(),
    type: OutpostTypeEnumSchema,
    providers: t.Array(t.Integer({ maximum: 9007199254740991 })),
    providers_obj: t.Readonly(t.Array(ProviderSchema, { readOnly: true })),
    service_connection: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description:
            'Select Service-Connection authentik should use to manage this outpost. Leave empty if authentik should not handle the deployment.',
        }),
        t.Null(),
      ]),
    ),
    service_connection_obj: t.Readonly(t.Union([ServiceConnectionSchema, t.Null()])),
    refresh_interval_s: t.Readonly(t.Integer({ maximum: 9007199254740991, readOnly: true })),
    token_identifier: t.Readonly(t.String({ description: 'Get Token identifier', readOnly: true })),
    config: t.Record(t.String(), t.Unknown()),
    managed: t.Optional(
      t.Union([
        t.String({
          title: 'Managed by authentik',
          description:
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
        }),
        t.Null(),
      ]),
    ),
  },
  { description: 'Outpost Serializer' },
)

export const OutpostDefaultConfigSchema = t.Object(
  { config: t.Readonly(t.Record(t.String(), t.Unknown(), { readOnly: true })) },
  { description: 'Global default outpost config' },
)

export const OutpostHealthSchema = t.Object(
  {
    uid: t.Readonly(t.String({ readOnly: true })),
    last_seen: t.Readonly(t.Date({ readOnly: true })),
    version: t.Readonly(t.String({ readOnly: true })),
    golang_version: t.Readonly(t.String({ readOnly: true })),
    openssl_enabled: t.Readonly(t.Boolean({ readOnly: true })),
    openssl_version: t.Readonly(t.String({ readOnly: true })),
    fips_enabled: t.Readonly(
      t.Union([t.Boolean({ description: 'Get FIPS enabled', readOnly: true }), t.Null()]),
    ),
    version_should: t.Readonly(t.String({ readOnly: true })),
    version_outdated: t.Readonly(t.Boolean({ readOnly: true })),
    build_hash: t.Readonly(t.String({ readOnly: true })),
    build_hash_should: t.Readonly(t.String({ readOnly: true })),
    hostname: t.Readonly(t.String({ readOnly: true })),
  },
  { description: 'Outpost health status' },
)

export const OutpostRequestSchema = t.Object(
  {
    name: t.String({ minLength: 1 }),
    type: OutpostTypeEnumSchema,
    providers: t.Array(t.Integer({ maximum: 9007199254740991 })),
    service_connection: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description:
            'Select Service-Connection authentik should use to manage this outpost. Leave empty if authentik should not handle the deployment.',
        }),
        t.Null(),
      ]),
    ),
    config: t.Record(t.String(), t.Unknown()),
    managed: t.Optional(
      t.Union([
        t.String({
          minLength: 1,
          title: 'Managed by authentik',
          description:
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
        }),
        t.Null(),
      ]),
    ),
  },
  { description: 'Outpost Serializer' },
)

export const PaginationSchema = t.Object({
  next: t.Number(),
  previous: t.Number(),
  count: t.Number(),
  current: t.Number(),
  total_pages: t.Number(),
  start_index: t.Number(),
  end_index: t.Number(),
})

export const PaginatedAccountLockdownStageListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(AccountLockdownStageSchema),
  autocomplete: AutocompleteSchema,
})

export const PaginatedAgentConnectorListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(AgentConnectorSchema),
  autocomplete: AutocompleteSchema,
})

export const PaginatedAgentListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(AgentSchema),
  autocomplete: AutocompleteSchema,
})

export const PaginatedAppleIndependentSecureEnclaveListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(AppleIndependentSecureEnclaveSchema),
  autocomplete: AutocompleteSchema,
})

export const PaginatedApplicationEntitlementListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(ApplicationEntitlementSchema),
  autocomplete: AutocompleteSchema,
})

export const PaginatedApplicationListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(ApplicationSchema),
  autocomplete: AutocompleteSchema,
})

export const PaginatedAuthenticatedSessionListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(AuthenticatedSessionSchema),
  autocomplete: AutocompleteSchema,
})

export const PaginatedAuthenticatorDuoStageListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(AuthenticatorDuoStageSchema),
  autocomplete: AutocompleteSchema,
})

export const PaginatedAuthenticatorEmailStageListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(AuthenticatorEmailStageSchema),
  autocomplete: AutocompleteSchema,
})

export const PaginatedAuthenticatorEndpointGDTCStageListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(AuthenticatorEndpointGDTCStageSchema),
  autocomplete: AutocompleteSchema,
})

export const PaginatedAuthenticatorSMSStageListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(AuthenticatorSMSStageSchema),
  autocomplete: AutocompleteSchema,
})

export const PaginatedAuthenticatorStaticStageListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(AuthenticatorStaticStageSchema),
  autocomplete: AutocompleteSchema,
})

export const PaginatedAuthenticatorTOTPStageListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(AuthenticatorTOTPStageSchema),
  autocomplete: AutocompleteSchema,
})

export const PaginatedAuthenticatorValidateStageListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(AuthenticatorValidateStageSchema),
  autocomplete: AutocompleteSchema,
})

export const PaginatedAuthenticatorWebAuthnStageListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(AuthenticatorWebAuthnStageSchema),
  autocomplete: AutocompleteSchema,
})

export const PaginatedBlueprintInstanceListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(BlueprintInstanceSchema),
  autocomplete: AutocompleteSchema,
})

export const PaginatedBrandListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(BrandSchema),
  autocomplete: AutocompleteSchema,
})

export const PaginatedCaptchaStageListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(CaptchaStageSchema),
  autocomplete: AutocompleteSchema,
})

export const PaginatedCertificateKeyPairListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(CertificateKeyPairSchema),
  autocomplete: AutocompleteSchema,
})

export const PaginatedConnectionTokenListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(ConnectionTokenSchema),
  autocomplete: AutocompleteSchema,
})

export const PaginatedConnectorListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(ConnectorSchema),
  autocomplete: AutocompleteSchema,
})

export const PaginatedConsentStageListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(ConsentStageSchema),
  autocomplete: AutocompleteSchema,
})

export const PaginatedCustomPermissionListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(CustomPermissionSchema),
  autocomplete: AutocompleteSchema,
})

export const PaginatedDataExportListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(DataExportSchema),
  autocomplete: AutocompleteSchema,
})

export const PaginatedDenyStageListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(DenyStageSchema),
  autocomplete: AutocompleteSchema,
})

export const PaginatedDeviceAccessGroupListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(DeviceAccessGroupSchema),
  autocomplete: AutocompleteSchema,
})

export const PaginatedDeviceUserBindingListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(DeviceUserBindingSchema),
  autocomplete: AutocompleteSchema,
})

export const PaginatedDockerServiceConnectionListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(DockerServiceConnectionSchema),
  autocomplete: AutocompleteSchema,
})

export const PaginatedDummyPolicyListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(DummyPolicySchema),
  autocomplete: AutocompleteSchema,
})

export const PaginatedDummyStageListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(DummyStageSchema),
  autocomplete: AutocompleteSchema,
})

export const PaginatedDuoDeviceListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(DuoDeviceSchema),
  autocomplete: AutocompleteSchema,
})

export const PaginatedEmailDeviceListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(EmailDeviceSchema),
  autocomplete: AutocompleteSchema,
})

export const PaginatedEmailStageListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(EmailStageSchema),
  autocomplete: AutocompleteSchema,
})

export const PaginatedEndpointDeviceListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(EndpointDeviceSchema),
  autocomplete: AutocompleteSchema,
})

export const PaginatedEndpointStageListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(EndpointStageSchema),
  autocomplete: AutocompleteSchema,
})

export const PaginatedEnrollmentTokenListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(EnrollmentTokenSchema),
  autocomplete: AutocompleteSchema,
})

export const PaginatedEventListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(EventSchema),
  autocomplete: AutocompleteSchema,
})

export const PaginatedEventMatcherPolicyListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(EventMatcherPolicySchema),
  autocomplete: AutocompleteSchema,
})

export const PaginatedExpiringBaseGrantModelListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(ExpiringBaseGrantModelSchema),
  autocomplete: AutocompleteSchema,
})

export const PaginatedExpressionPolicyListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(ExpressionPolicySchema),
  autocomplete: AutocompleteSchema,
})

export const PaginatedExtraRoleObjectPermissionListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(ExtraRoleObjectPermissionSchema),
  autocomplete: AutocompleteSchema,
})

export const PaginatedFleetConnectorListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(FleetConnectorSchema),
  autocomplete: AutocompleteSchema,
})

export const PaginatedFlowListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(FlowSchema),
  autocomplete: AutocompleteSchema,
})

export const PaginatedFlowStageBindingListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(FlowStageBindingSchema),
  autocomplete: AutocompleteSchema,
})

export const PaginatedGeoIPPolicyListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(GeoIPPolicySchema),
  autocomplete: AutocompleteSchema,
})

export const PaginatedGoogleChromeConnectorListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(GoogleChromeConnectorSchema),
  autocomplete: AutocompleteSchema,
})

export const PaginatedGoogleEndpointDeviceListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(GoogleEndpointDeviceSchema),
  autocomplete: AutocompleteSchema,
})

export const PaginatedGoogleWorkspaceProviderGroupListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(GoogleWorkspaceProviderGroupSchema),
  autocomplete: AutocompleteSchema,
})

export const PaginatedGoogleWorkspaceProviderListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(GoogleWorkspaceProviderSchema),
  autocomplete: AutocompleteSchema,
})

export const PaginatedGoogleWorkspaceProviderMappingListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(GoogleWorkspaceProviderMappingSchema),
  autocomplete: AutocompleteSchema,
})

export const PaginatedGoogleWorkspaceProviderUserListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(GoogleWorkspaceProviderUserSchema),
  autocomplete: AutocompleteSchema,
})

export const PaginatedGrantRequestListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(GrantRequestSchema),
  autocomplete: AutocompleteSchema,
})

export const PaginatedGroupKerberosSourceConnectionListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(GroupKerberosSourceConnectionSchema),
  autocomplete: AutocompleteSchema,
})

export const PaginatedGroupLDAPSourceConnectionListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(GroupLDAPSourceConnectionSchema),
  autocomplete: AutocompleteSchema,
})

export const PaginatedGroupListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(GroupSchema),
  autocomplete: AutocompleteSchema,
})

export const PaginatedGroupOAuthSourceConnectionListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(GroupOAuthSourceConnectionSchema),
  autocomplete: AutocompleteSchema,
})

export const PaginatedGroupPlexSourceConnectionListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(GroupPlexSourceConnectionSchema),
  autocomplete: AutocompleteSchema,
})

export const PaginatedGroupSAMLSourceConnectionListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(GroupSAMLSourceConnectionSchema),
  autocomplete: AutocompleteSchema,
})

export const PaginatedGroupSourceConnectionListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(GroupSourceConnectionSchema),
  autocomplete: AutocompleteSchema,
})

export const PaginatedGroupTelegramSourceConnectionListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(GroupTelegramSourceConnectionSchema),
  autocomplete: AutocompleteSchema,
})

export const PaginatedIdentificationStageListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(IdentificationStageSchema),
  autocomplete: AutocompleteSchema,
})

export const PaginatedInitialPermissionsListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(InitialPermissionsSchema),
  autocomplete: AutocompleteSchema,
})

export const PaginatedInvitationListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(InvitationSchema),
  autocomplete: AutocompleteSchema,
})

export const PaginatedInvitationStageListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(InvitationStageSchema),
  autocomplete: AutocompleteSchema,
})

export const PaginatedKerberosSourceListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(KerberosSourceSchema),
  autocomplete: AutocompleteSchema,
})

export const PaginatedKerberosSourcePropertyMappingListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(KerberosSourcePropertyMappingSchema),
  autocomplete: AutocompleteSchema,
})

export const PaginatedKubernetesServiceConnectionListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(KubernetesServiceConnectionSchema),
  autocomplete: AutocompleteSchema,
})

export const PaginatedLDAPOutpostConfigListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(LDAPOutpostConfigSchema),
  autocomplete: AutocompleteSchema,
})

export const PaginatedLDAPProviderListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(LDAPProviderSchema),
  autocomplete: AutocompleteSchema,
})

export const PaginatedLDAPSourceListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(LDAPSourceSchema),
  autocomplete: AutocompleteSchema,
})

export const PaginatedLDAPSourcePropertyMappingListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(LDAPSourcePropertyMappingSchema),
  autocomplete: AutocompleteSchema,
})

export const PaginatedLicenseListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(LicenseSchema),
  autocomplete: AutocompleteSchema,
})

export const PaginatedLifecycleIterationListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(LifecycleIterationSchema),
  autocomplete: AutocompleteSchema,
})

export const PaginatedLifecycleRuleListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(LifecycleRuleSchema),
  autocomplete: AutocompleteSchema,
})

export const PaginatedMicrosoftEntraProviderGroupListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(MicrosoftEntraProviderGroupSchema),
  autocomplete: AutocompleteSchema,
})

export const PaginatedMicrosoftEntraProviderListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(MicrosoftEntraProviderSchema),
  autocomplete: AutocompleteSchema,
})

export const PaginatedMicrosoftEntraProviderMappingListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(MicrosoftEntraProviderMappingSchema),
  autocomplete: AutocompleteSchema,
})

export const PaginatedMicrosoftEntraProviderUserListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(MicrosoftEntraProviderUserSchema),
  autocomplete: AutocompleteSchema,
})

export const PaginatedMicrosoftIntuneConnectorListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(MicrosoftIntuneConnectorSchema),
  autocomplete: AutocompleteSchema,
})

export const PaginatedMutualTLSStageListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(MutualTLSStageSchema),
  autocomplete: AutocompleteSchema,
})

export const PaginatedNotificationListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(NotificationSchema),
  autocomplete: AutocompleteSchema,
})

export const PaginatedNotificationRuleListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(NotificationRuleSchema),
  autocomplete: AutocompleteSchema,
})

export const PaginatedNotificationTransportListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(NotificationTransportSchema),
  autocomplete: AutocompleteSchema,
})

export const PaginatedNotificationWebhookMappingListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(NotificationWebhookMappingSchema),
  autocomplete: AutocompleteSchema,
})

export const PaginatedOAuth2DynamicClientRegistrationListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(OAuth2DynamicClientRegistrationSchema),
  autocomplete: AutocompleteSchema,
})

export const PaginatedOAuth2ProviderListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(OAuth2ProviderSchema),
  autocomplete: AutocompleteSchema,
})

export const PaginatedOAuthSourceListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(OAuthSourceSchema),
  autocomplete: AutocompleteSchema,
})

export const PaginatedOAuthSourcePropertyMappingListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(OAuthSourcePropertyMappingSchema),
  autocomplete: AutocompleteSchema,
})

export const PaginatedObjectAttributeListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(ObjectAttributeSchema),
  autocomplete: AutocompleteSchema,
})

export const PaginatedOutpostListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(OutpostSchema),
  autocomplete: AutocompleteSchema,
})

export const PasswordExpiryPolicySchema = t.Object(
  {
    pk: t.Readonly(t.String({ format: 'uuid', title: 'Policy uuid', readOnly: true })),
    name: t.String(),
    execution_logging: t.Optional(
      t.Boolean({
        description:
          'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
      }),
    ),
    component: t.Readonly(
      t.String({
        description: 'Get object component so that we know how to edit the object',
        readOnly: true,
      }),
    ),
    verbose_name: t.Readonly(
      t.String({ description: "Return object's verbose_name", readOnly: true }),
    ),
    verbose_name_plural: t.Readonly(
      t.String({ description: "Return object's plural verbose_name", readOnly: true }),
    ),
    meta_model_name: t.Readonly(
      t.String({ description: 'Return internal model name', readOnly: true }),
    ),
    bound_to: t.Readonly(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Return objects policy is bound to',
        readOnly: true,
      }),
    ),
    last_updated: t.Readonly(t.Date({ readOnly: true })),
    created: t.Readonly(t.Date({ readOnly: true })),
    days: t.Integer({ minimum: -2147483648, maximum: 2147483647 }),
    deny_only: t.Optional(t.Boolean()),
  },
  { description: 'Password Expiry Policy Serializer' },
)

export const PaginatedPasswordExpiryPolicyListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(PasswordExpiryPolicySchema),
  autocomplete: AutocompleteSchema,
})

export const PasswordPolicySchema = t.Object(
  {
    pk: t.Readonly(t.String({ format: 'uuid', title: 'Policy uuid', readOnly: true })),
    name: t.String(),
    execution_logging: t.Optional(
      t.Boolean({
        description:
          'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
      }),
    ),
    component: t.Readonly(
      t.String({
        description: 'Get object component so that we know how to edit the object',
        readOnly: true,
      }),
    ),
    verbose_name: t.Readonly(
      t.String({ description: "Return object's verbose_name", readOnly: true }),
    ),
    verbose_name_plural: t.Readonly(
      t.String({ description: "Return object's plural verbose_name", readOnly: true }),
    ),
    meta_model_name: t.Readonly(
      t.String({ description: 'Return internal model name', readOnly: true }),
    ),
    bound_to: t.Readonly(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Return objects policy is bound to',
        readOnly: true,
      }),
    ),
    last_updated: t.Readonly(t.Date({ readOnly: true })),
    created: t.Readonly(t.Date({ readOnly: true })),
    password_field: t.Optional(
      t.String({
        description: 'Field key to check, field keys defined in Prompt stages are available.',
      }),
    ),
    amount_digits: t.Optional(t.Integer({ minimum: 0, maximum: 2147483647 })),
    amount_uppercase: t.Optional(t.Integer({ minimum: 0, maximum: 2147483647 })),
    amount_lowercase: t.Optional(t.Integer({ minimum: 0, maximum: 2147483647 })),
    amount_symbols: t.Optional(t.Integer({ minimum: 0, maximum: 2147483647 })),
    length_min: t.Optional(t.Integer({ minimum: 0, maximum: 2147483647 })),
    symbol_charset: t.Optional(t.String()),
    error_message: t.Optional(t.String()),
    check_static_rules: t.Optional(t.Boolean()),
    check_have_i_been_pwned: t.Optional(t.Boolean()),
    check_zxcvbn: t.Optional(t.Boolean()),
    hibp_allowed_count: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 2147483647,
        description: 'How many times the password hash is allowed to be on haveibeenpwned',
      }),
    ),
    zxcvbn_score_threshold: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 2147483647,
        description: 'If the zxcvbn score is equal or less than this value, the policy will fail.',
      }),
    ),
  },
  { description: 'Password Policy Serializer' },
)

export const PaginatedPasswordPolicyListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(PasswordPolicySchema),
  autocomplete: AutocompleteSchema,
})

export const PasswordStageSchema = t.Object(
  {
    pk: t.Readonly(t.String({ format: 'uuid', title: 'Stage uuid', readOnly: true })),
    name: t.String(),
    component: t.Readonly(
      t.String({
        description: 'Get object type so that we know how to edit the object',
        readOnly: true,
      }),
    ),
    verbose_name: t.Readonly(
      t.String({ description: "Return object's verbose_name", readOnly: true }),
    ),
    verbose_name_plural: t.Readonly(
      t.String({ description: "Return object's plural verbose_name", readOnly: true }),
    ),
    meta_model_name: t.Readonly(
      t.String({ description: 'Return internal model name', readOnly: true }),
    ),
    flow_set: t.Readonly(t.Array(FlowSetSchema, { readOnly: true })),
    backends: t.Array(BackendsEnumSchema, {
      description: 'Selection of backends to test the password against.',
    }),
    configure_flow: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description:
            'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
        }),
        t.Null(),
      ]),
    ),
    failed_attempts_before_cancel: t.Optional(
      t.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "How many attempts a user has before the flow is canceled. This only cancels the flow, it does not lock the user's password.",
      }),
    ),
    failed_attempts_before_lockout: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 2147483647,
        description:
          "How many consecutive failed attempts lock the user's password until an administrator unlocks it. Set to 0 to never lock.",
      }),
    ),
    last_attempt_warning_message: t.Optional(
      t.String({
        description:
          'Warning shown when the user has one password attempt remaining. Leave blank to show no warning.',
      }),
    ),
    lockout_message: t.Optional(
      t.String({
        description:
          "Message shown when the user's password has been locked. Leave blank to show a generic authentication error.",
      }),
    ),
    allow_show_password: t.Optional(
      t.Boolean({
        description:
          "When enabled, provides a 'show password' button with the password input field.",
      }),
    ),
  },
  { description: 'PasswordStage Serializer' },
)

export const PaginatedPasswordStageListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(PasswordStageSchema),
  autocomplete: AutocompleteSchema,
})

export const PermissionCheckSchema = t.Object({
  pk: t.Readonly(t.String({ format: 'uuid', title: 'Check uuid', readOnly: true })),
  name: t.String(),
  expression: t.String(),
  endpoints: t.Array(t.String()),
  unknown_endpoints: t.Readonly(t.Array(t.String(), { readOnly: true })),
  unknown_fields: t.Readonly(t.Record(t.String(), t.Array(t.String()), { readOnly: true })),
})

export const PaginatedPermissionCheckListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(PermissionCheckSchema),
  autocomplete: AutocompleteSchema,
})

export const PaginatedPermissionListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(PermissionSchema),
  autocomplete: AutocompleteSchema,
})

export const PlexSourceSchema = t.Object(
  {
    pk: t.Readonly(t.String({ format: 'uuid', title: 'Pbm uuid', readOnly: true })),
    name: t.String({ description: "Source's display Name." }),
    slug: t.String({
      pattern: '^[-a-zA-Z0-9_]+$',
      description: 'Internal source name, used in URLs.',
    }),
    enabled: t.Optional(t.Boolean()),
    promoted: t.Optional(
      t.Boolean({
        description:
          'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
      }),
    ),
    authentication_flow: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'Flow to use when authenticating existing users.',
        }),
        t.Null(),
      ]),
    ),
    enrollment_flow: t.Optional(
      t.Union([
        t.String({ format: 'uuid', description: 'Flow to use when enrolling new users.' }),
        t.Null(),
      ]),
    ),
    user_property_mappings: t.Optional(t.Array(t.String({ format: 'uuid' }))),
    group_property_mappings: t.Optional(t.Array(t.String({ format: 'uuid' }))),
    component: t.Readonly(
      t.String({
        description: 'Get object component so that we know how to edit the object',
        readOnly: true,
      }),
    ),
    verbose_name: t.Readonly(
      t.String({ description: "Return object's verbose_name", readOnly: true }),
    ),
    verbose_name_plural: t.Readonly(
      t.String({ description: "Return object's plural verbose_name", readOnly: true }),
    ),
    meta_model_name: t.Readonly(
      t.String({ description: 'Return internal model name', readOnly: true }),
    ),
    policy_engine_mode: t.Optional(PolicyEngineModeSchema),
    user_matching_mode: t.Optional(UserMatchingModeEnumSchema),
    managed: t.Readonly(
      t.Union([
        t.String({
          title: 'Managed by authentik',
          description:
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    user_path_template: t.Optional(t.String()),
    icon: t.Optional(t.String()),
    icon_url: t.Readonly(t.String({ readOnly: true })),
    icon_themed_urls: t.Readonly(t.Union([ThemedUrlsSchema, t.Null()])),
    group_matching_mode: t.Optional(GroupMatchingModeEnumSchema),
    client_id: t.Optional(t.String({ description: 'Client identifier used to talk to Plex.' })),
    allowed_servers: t.Optional(
      t.Array(t.String(), {
        description:
          'Which servers a user has to be a member of to be granted access. Empty list allows every server.',
      }),
    ),
    allow_friends: t.Optional(
      t.Boolean({
        description: "Allow friends to authenticate, even if you don't share a server.",
      }),
    ),
    plex_token: t.String({ description: 'Plex token used to check friends' }),
  },
  { description: 'Plex Source Serializer' },
)

export const PaginatedPlexSourceListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(PlexSourceSchema),
  autocomplete: AutocompleteSchema,
})

export const PlexSourcePropertyMappingSchema = t.Object(
  {
    pk: t.Readonly(t.String({ format: 'uuid', title: 'Pm uuid', readOnly: true })),
    managed: t.Optional(
      t.Union([
        t.String({
          title: 'Managed by authentik',
          description:
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
        }),
        t.Null(),
      ]),
    ),
    name: t.String(),
    expression: t.String(),
    component: t.Readonly(
      t.String({
        description: "Get object's component so that we know how to edit the object",
        readOnly: true,
      }),
    ),
    verbose_name: t.Readonly(
      t.String({ description: "Return object's verbose_name", readOnly: true }),
    ),
    verbose_name_plural: t.Readonly(
      t.String({ description: "Return object's plural verbose_name", readOnly: true }),
    ),
    meta_model_name: t.Readonly(
      t.String({ description: 'Return internal model name', readOnly: true }),
    ),
  },
  { description: 'PlexSourcePropertyMapping Serializer' },
)

export const PaginatedPlexSourcePropertyMappingListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(PlexSourcePropertyMappingSchema),
  autocomplete: AutocompleteSchema,
})

export const PolicyBindingSchema = t.Object(
  {
    pk: t.Readonly(t.String({ format: 'uuid', title: 'Policy binding uuid', readOnly: true })),
    policy: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
    group: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
    user: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    policy_obj: t.Readonly(t.Union([PolicySchema, t.Null()])),
    group_obj: t.Readonly(t.Union([PartialGroupSchema, t.Null()])),
    user_obj: t.Readonly(t.Union([PartialUserSchema, t.Null()])),
    target: t.String({ format: 'uuid' }),
    negate: t.Optional(
      t.Boolean({ description: 'Negates the outcome of the policy. Messages are unaffected.' }),
    ),
    enabled: t.Optional(t.Boolean()),
    dry_run: t.Optional(t.Boolean({ description: 'Execute the policy but ignore its result.' })),
    order: t.Integer({ minimum: -2147483648, maximum: 2147483647 }),
    timeout: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 2147483647,
        description: 'Timeout after which Policy execution is terminated.',
      }),
    ),
    failure_result: t.Optional(t.Boolean({ description: 'Result if the Policy execution fails.' })),
    expires: t.Readonly(t.Union([t.Date({ readOnly: true }), t.Null()])),
    expiring: t.Readonly(t.Boolean({ readOnly: true })),
  },
  { description: 'PolicyBinding Serializer' },
)

export const PaginatedPolicyBindingListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(PolicyBindingSchema),
  autocomplete: AutocompleteSchema,
})

export const PaginatedPolicyListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(PolicySchema),
  autocomplete: AutocompleteSchema,
})

export const PromptStageSchema = t.Object(
  {
    pk: t.Readonly(t.String({ format: 'uuid', title: 'Stage uuid', readOnly: true })),
    name: t.String(),
    component: t.Readonly(
      t.String({
        description: 'Get object type so that we know how to edit the object',
        readOnly: true,
      }),
    ),
    verbose_name: t.Readonly(
      t.String({ description: "Return object's verbose_name", readOnly: true }),
    ),
    verbose_name_plural: t.Readonly(
      t.String({ description: "Return object's plural verbose_name", readOnly: true }),
    ),
    meta_model_name: t.Readonly(
      t.String({ description: 'Return internal model name', readOnly: true }),
    ),
    flow_set: t.Readonly(t.Array(FlowSetSchema, { readOnly: true })),
    fields: t.Array(t.String({ format: 'uuid' })),
    validation_policies: t.Optional(t.Array(t.String({ format: 'uuid' }))),
  },
  { description: 'PromptStage Serializer' },
)

export const PromptSchema = t.Object(
  {
    pk: t.Readonly(t.String({ format: 'uuid', title: 'Prompt uuid', readOnly: true })),
    name: t.String(),
    field_key: t.String({ description: 'Name of the form field, also used to store the value' }),
    label: t.String(),
    type: PromptTypeEnumSchema,
    required: t.Optional(t.Boolean()),
    placeholder: t.Optional(
      t.String({
        description:
          'Optionally provide a short hint that describes the expected input value. When creating a fixed choice field, enable interpreting as expression and return a list to return multiple choices.',
      }),
    ),
    initial_value: t.Optional(
      t.String({
        description:
          'Optionally pre-fill the input with an initial value. When creating a fixed choice field, enable interpreting as expression and return a list to return multiple default choices.',
      }),
    ),
    order: t.Optional(t.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    prompt_stages_obj: t.Readonly(t.Array(PromptStageSchema, { readOnly: true })),
    sub_text: t.Optional(t.String()),
    placeholder_expression: t.Optional(t.Boolean()),
    initial_value_expression: t.Optional(t.Boolean()),
  },
  { description: 'Prompt Serializer' },
)

export const PaginatedPromptListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(PromptSchema),
  autocomplete: AutocompleteSchema,
})

export const PaginatedPromptStageListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(PromptStageSchema),
  autocomplete: AutocompleteSchema,
})

export const PropertyMappingSchema = t.Object(
  {
    pk: t.Readonly(t.String({ format: 'uuid', title: 'Pm uuid', readOnly: true })),
    managed: t.Optional(
      t.Union([
        t.String({
          title: 'Managed by authentik',
          description:
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
        }),
        t.Null(),
      ]),
    ),
    name: t.String(),
    expression: t.String(),
    component: t.Readonly(
      t.String({
        description: "Get object's component so that we know how to edit the object",
        readOnly: true,
      }),
    ),
    verbose_name: t.Readonly(
      t.String({ description: "Return object's verbose_name", readOnly: true }),
    ),
    verbose_name_plural: t.Readonly(
      t.String({ description: "Return object's plural verbose_name", readOnly: true }),
    ),
    meta_model_name: t.Readonly(
      t.String({ description: 'Return internal model name', readOnly: true }),
    ),
  },
  { description: 'PropertyMapping Serializer' },
)

export const PaginatedPropertyMappingListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(PropertyMappingSchema),
  autocomplete: AutocompleteSchema,
})

export const PaginatedProviderListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(ProviderSchema),
  autocomplete: AutocompleteSchema,
})

export const ProxyModeSchema = t.UnionEnum(['proxy', 'forward_single', 'forward_domain'], {
  default: undefined,
})

export const ProxyOutpostConfigSchema = t.Object(
  {
    pk: t.Readonly(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
    name: t.String(),
    internal_host: t.Optional(t.String({ format: 'uri' })),
    external_host: t.String({ format: 'uri' }),
    internal_host_ssl_validation: t.Optional(
      t.Boolean({ description: 'Validate SSL Certificates of upstream servers' }),
    ),
    client_id: t.Optional(t.String({ maxLength: 255 })),
    client_secret: t.Optional(t.String({ maxLength: 255 })),
    oidc_configuration: t.Readonly(OpenIDConnectConfigurationSchema),
    cookie_secret: t.Optional(t.String()),
    certificate: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
    skip_path_regex: t.Optional(
      t.String({
        description:
          'Regular expressions for which authentication is not required. Each new line is interpreted as a new Regular Expression.',
      }),
    ),
    basic_auth_enabled: t.Optional(
      t.Boolean({
        title: 'Set HTTP-Basic Authentication',
        description:
          'Set a custom HTTP-Basic Authentication header based on values from authentik.',
      }),
    ),
    basic_auth_password_attribute: t.Optional(
      t.String({
        title: 'HTTP-Basic Password Key',
        description: 'User/Group Attribute used for the password part of the HTTP-Basic Header.',
      }),
    ),
    basic_auth_user_attribute: t.Optional(
      t.String({
        title: 'HTTP-Basic Username Key',
        description:
          "User/Group Attribute used for the user part of the HTTP-Basic Header. If not set, the user's Email address is used.",
      }),
    ),
    mode: t.Optional(ProxyModeSchema),
    cookie_domain: t.Optional(t.String()),
    access_token_validity: t.Readonly(
      t.Union([
        t.Number({
          format: 'double',
          description: 'Get token validity as second count',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    intercept_header_auth: t.Optional(
      t.Boolean({
        description:
          'When enabled, this provider will intercept the authorization header and authenticate requests based on its value.',
      }),
    ),
    scopes_to_request: t.Readonly(
      t.Array(t.String(), {
        description:
          'Get all the scope names the outpost should request,\nincluding custom-defined ones',
        readOnly: true,
      }),
    ),
    assigned_application_slug: t.Readonly(
      t.String({ description: 'Internal application name, used in URLs.', readOnly: true }),
    ),
    assigned_application_name: t.Readonly(
      t.String({ description: "Application's display Name.", readOnly: true }),
    ),
  },
  { description: 'Proxy provider serializer for outposts' },
)

export const PaginatedProxyOutpostConfigListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(ProxyOutpostConfigSchema),
  autocomplete: AutocompleteSchema,
})

export const ProxyProviderSchema = t.Object(
  {
    pk: t.Readonly(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
    name: t.String(),
    authentication_flow: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description:
            'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
        }),
        t.Null(),
      ]),
    ),
    authorization_flow: t.String({
      format: 'uuid',
      description: 'Flow used when authorizing this provider.',
    }),
    invalidation_flow: t.String({
      format: 'uuid',
      description: 'Flow used ending the session from a provider.',
    }),
    property_mappings: t.Optional(t.Array(t.String({ format: 'uuid' }))),
    component: t.Readonly(
      t.String({
        description: 'Get object component so that we know how to edit the object',
        readOnly: true,
      }),
    ),
    assigned_application_slug: t.Readonly(
      t.Union([
        t.String({ description: 'Internal application name, used in URLs.', readOnly: true }),
        t.Null(),
      ]),
    ),
    assigned_application_name: t.Readonly(
      t.Union([t.String({ description: "Application's display Name.", readOnly: true }), t.Null()]),
    ),
    assigned_backchannel_application_slug: t.Readonly(
      t.Union([
        t.String({ description: 'Internal application name, used in URLs.', readOnly: true }),
        t.Null(),
      ]),
    ),
    assigned_backchannel_application_name: t.Readonly(
      t.Union([t.String({ description: "Application's display Name.", readOnly: true }), t.Null()]),
    ),
    verbose_name: t.Readonly(
      t.String({ description: "Return object's verbose_name", readOnly: true }),
    ),
    verbose_name_plural: t.Readonly(
      t.String({ description: "Return object's plural verbose_name", readOnly: true }),
    ),
    meta_model_name: t.Readonly(
      t.String({ description: 'Return internal model name', readOnly: true }),
    ),
    client_id: t.Readonly(t.String({ readOnly: true })),
    internal_host: t.Optional(t.String({ format: 'uri' })),
    external_host: t.String({ format: 'uri' }),
    internal_host_ssl_validation: t.Optional(
      t.Boolean({ description: 'Validate SSL Certificates of upstream servers' }),
    ),
    certificate: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
    skip_path_regex: t.Optional(
      t.String({
        description:
          'Regular expressions for which authentication is not required. Each new line is interpreted as a new Regular Expression.',
      }),
    ),
    basic_auth_enabled: t.Optional(
      t.Boolean({
        title: 'Set HTTP-Basic Authentication',
        description:
          'Set a custom HTTP-Basic Authentication header based on values from authentik.',
      }),
    ),
    basic_auth_password_attribute: t.Optional(
      t.String({
        title: 'HTTP-Basic Password Key',
        description: 'User/Group Attribute used for the password part of the HTTP-Basic Header.',
      }),
    ),
    basic_auth_user_attribute: t.Optional(
      t.String({
        title: 'HTTP-Basic Username Key',
        description:
          "User/Group Attribute used for the user part of the HTTP-Basic Header. If not set, the user's Email address is used.",
      }),
    ),
    mode: t.Optional(ProxyModeSchema),
    intercept_header_auth: t.Optional(
      t.Boolean({
        description:
          'When enabled, this provider will intercept the authorization header and authenticate requests based on its value.',
      }),
    ),
    redirect_uris: t.Readonly(t.Array(RedirectURISchema, { readOnly: true })),
    cookie_domain: t.Optional(t.String()),
    jwt_federation_sources: t.Optional(
      t.Array(
        t.String({
          format: 'uuid',
          title: 'Any JWT signed by the JWK of the selected source can be used to authenticate.',
        }),
        { title: 'Any JWT signed by the JWK of the selected source can be used to authenticate.' },
      ),
    ),
    jwt_federation_providers: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
    access_token_validity: t.Optional(
      t.String({
        description:
          'Tokens not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
      }),
    ),
    refresh_token_validity: t.Optional(
      t.String({
        description:
          'Tokens not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
      }),
    ),
    outpost_set: t.Readonly(t.Array(t.String(), { readOnly: true })),
  },
  { description: 'ProxyProvider Serializer' },
)

export const PaginatedProxyProviderListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(ProxyProviderSchema),
  autocomplete: AutocompleteSchema,
})

export const RACDeviceProtocolSchema = t.Object(
  { protocol: t.String(), launch_url: t.Union([t.String(), t.Null()]) },
  { description: 'A protocol a device can be connected to with' },
)

export const RACDeviceSchema = t.Object(
  {
    device_uuid: t.Optional(t.String({ format: 'uuid' })),
    name: t.String(),
    protocols: t.Readonly(t.Array(RACDeviceProtocolSchema, { readOnly: true })),
    override_pk: t.Readonly(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description: "Primary key of this device's connection override, if it has one",
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
  },
  {
    description:
      'Device as it can be launched through a RAC provider. Deliberately does not\ninclude any connection settings, as this is also used by end-users launching a\nconnection.',
  },
)

export const PaginatedRACDeviceListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(RACDeviceSchema),
  autocomplete: AutocompleteSchema,
})

export const RACPropertyMappingSchema = t.Object(
  {
    pk: t.Readonly(t.String({ format: 'uuid', title: 'Pm uuid', readOnly: true })),
    managed: t.Optional(
      t.Union([
        t.String({
          title: 'Managed by authentik',
          description:
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
        }),
        t.Null(),
      ]),
    ),
    name: t.String(),
    expression: t.Optional(t.String()),
    component: t.Readonly(
      t.String({
        description: "Get object's component so that we know how to edit the object",
        readOnly: true,
      }),
    ),
    verbose_name: t.Readonly(
      t.String({ description: "Return object's verbose_name", readOnly: true }),
    ),
    verbose_name_plural: t.Readonly(
      t.String({ description: "Return object's plural verbose_name", readOnly: true }),
    ),
    meta_model_name: t.Readonly(
      t.String({ description: 'Return internal model name', readOnly: true }),
    ),
    static_settings: t.Record(t.String(), t.Unknown()),
  },
  { description: 'RACPropertyMapping Serializer' },
)

export const PaginatedRACPropertyMappingListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(RACPropertyMappingSchema),
  autocomplete: AutocompleteSchema,
})

export const PaginatedRACProviderListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(RACProviderSchema),
  autocomplete: AutocompleteSchema,
})

export const RadiusOutpostConfigSchema = t.Object(
  {
    pk: t.Readonly(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
    name: t.String(),
    application_slug: t.String(),
    auth_flow_slug: t.String(),
    client_networks: t.Optional(
      t.String({
        description:
          'List of CIDRs (comma-separated) that clients can connect from. A more specific CIDR will match before a looser one. Clients connecting from a non-specified CIDR will be dropped.',
      }),
    ),
    shared_secret: t.Optional(
      t.String({ description: 'Shared secret between clients and server to hash packets.' }),
    ),
    mfa_support: t.Optional(
      t.Boolean({
        description:
          'When enabled, code-based multi-factor authentication can be used by appending a semicolon and the TOTP code to the password. This should only be enabled if all users that will bind to this provider have a TOTP device configured, as otherwise a password may incorrectly be rejected if it contains a semicolon.',
      }),
    ),
    certificate: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
  },
  { description: 'RadiusProvider Serializer' },
)

export const PaginatedRadiusOutpostConfigListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(RadiusOutpostConfigSchema),
  autocomplete: AutocompleteSchema,
})

export const RadiusProviderSchema = t.Object(
  {
    pk: t.Readonly(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
    name: t.String(),
    authentication_flow: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description:
            'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
        }),
        t.Null(),
      ]),
    ),
    authorization_flow: t.String({
      format: 'uuid',
      description: 'Flow used when authorizing this provider.',
    }),
    invalidation_flow: t.String({
      format: 'uuid',
      description: 'Flow used ending the session from a provider.',
    }),
    property_mappings: t.Optional(t.Array(t.String({ format: 'uuid' }))),
    component: t.Readonly(
      t.String({
        description: 'Get object component so that we know how to edit the object',
        readOnly: true,
      }),
    ),
    assigned_application_slug: t.Readonly(
      t.Union([
        t.String({ description: 'Internal application name, used in URLs.', readOnly: true }),
        t.Null(),
      ]),
    ),
    assigned_application_name: t.Readonly(
      t.Union([t.String({ description: "Application's display Name.", readOnly: true }), t.Null()]),
    ),
    assigned_backchannel_application_slug: t.Readonly(
      t.Union([
        t.String({ description: 'Internal application name, used in URLs.', readOnly: true }),
        t.Null(),
      ]),
    ),
    assigned_backchannel_application_name: t.Readonly(
      t.Union([t.String({ description: "Application's display Name.", readOnly: true }), t.Null()]),
    ),
    verbose_name: t.Readonly(
      t.String({ description: "Return object's verbose_name", readOnly: true }),
    ),
    verbose_name_plural: t.Readonly(
      t.String({ description: "Return object's plural verbose_name", readOnly: true }),
    ),
    meta_model_name: t.Readonly(
      t.String({ description: 'Return internal model name', readOnly: true }),
    ),
    client_networks: t.Optional(
      t.String({
        description:
          'List of CIDRs (comma-separated) that clients can connect from. A more specific CIDR will match before a looser one. Clients connecting from a non-specified CIDR will be dropped.',
      }),
    ),
    shared_secret: t.Optional(
      t.String({ description: 'Shared secret between clients and server to hash packets.' }),
    ),
    outpost_set: t.Readonly(t.Array(t.String(), { readOnly: true })),
    mfa_support: t.Optional(
      t.Boolean({
        description:
          'When enabled, code-based multi-factor authentication can be used by appending a semicolon and the TOTP code to the password. This should only be enabled if all users that will bind to this provider have a TOTP device configured, as otherwise a password may incorrectly be rejected if it contains a semicolon.',
      }),
    ),
    certificate: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
  },
  { description: 'RadiusProvider Serializer' },
)

export const PaginatedRadiusProviderListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(RadiusProviderSchema),
  autocomplete: AutocompleteSchema,
})

export const RadiusProviderPropertyMappingSchema = t.Object(
  {
    pk: t.Readonly(t.String({ format: 'uuid', title: 'Pm uuid', readOnly: true })),
    managed: t.Optional(
      t.Union([
        t.String({
          title: 'Managed by authentik',
          description:
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
        }),
        t.Null(),
      ]),
    ),
    name: t.String(),
    expression: t.String(),
    component: t.Readonly(
      t.String({
        description: "Get object's component so that we know how to edit the object",
        readOnly: true,
      }),
    ),
    verbose_name: t.Readonly(
      t.String({ description: "Return object's verbose_name", readOnly: true }),
    ),
    verbose_name_plural: t.Readonly(
      t.String({ description: "Return object's plural verbose_name", readOnly: true }),
    ),
    meta_model_name: t.Readonly(
      t.String({ description: 'Return internal model name', readOnly: true }),
    ),
  },
  { description: 'RadiusProviderPropertyMapping Serializer' },
)

export const PaginatedRadiusProviderPropertyMappingListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(RadiusProviderPropertyMappingSchema),
  autocomplete: AutocompleteSchema,
})

export const RedirectStageModeEnumSchema = t.UnionEnum(['static', 'flow'], { default: undefined })

export const RedirectStageSchema = t.Object(
  {
    pk: t.Readonly(t.String({ format: 'uuid', title: 'Stage uuid', readOnly: true })),
    name: t.String(),
    component: t.Readonly(
      t.String({
        description: 'Get object type so that we know how to edit the object',
        readOnly: true,
      }),
    ),
    verbose_name: t.Readonly(
      t.String({ description: "Return object's verbose_name", readOnly: true }),
    ),
    verbose_name_plural: t.Readonly(
      t.String({ description: "Return object's plural verbose_name", readOnly: true }),
    ),
    meta_model_name: t.Readonly(
      t.String({ description: 'Return internal model name', readOnly: true }),
    ),
    flow_set: t.Readonly(t.Array(FlowSetSchema, { readOnly: true })),
    keep_context: t.Optional(t.Boolean()),
    mode: RedirectStageModeEnumSchema,
    target_static: t.Optional(t.String()),
    target_flow: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
  },
  { description: 'RedirectStage Serializer' },
)

export const PaginatedRedirectStageListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(RedirectStageSchema),
  autocomplete: AutocompleteSchema,
})

export const ReputationSchema = t.Object(
  {
    pk: t.Optional(t.String({ format: 'uuid', title: 'Reputation uuid' })),
    identifier: t.String(),
    ip: t.String(),
    ip_geo_data: t.Optional(t.Record(t.String(), t.Unknown())),
    ip_asn_data: t.Optional(t.Record(t.String(), t.Unknown())),
    score: t.Optional(
      t.Integer({ format: 'int64', minimum: -9223372036854776000, maximum: 9223372036854776000 }),
    ),
    updated: t.Readonly(t.Date({ readOnly: true })),
  },
  { description: 'Reputation Serializer' },
)

export const PaginatedReputationListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(ReputationSchema),
  autocomplete: AutocompleteSchema,
})

export const ReputationPolicySchema = t.Object(
  {
    pk: t.Readonly(t.String({ format: 'uuid', title: 'Policy uuid', readOnly: true })),
    name: t.String(),
    execution_logging: t.Optional(
      t.Boolean({
        description:
          'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
      }),
    ),
    component: t.Readonly(
      t.String({
        description: 'Get object component so that we know how to edit the object',
        readOnly: true,
      }),
    ),
    verbose_name: t.Readonly(
      t.String({ description: "Return object's verbose_name", readOnly: true }),
    ),
    verbose_name_plural: t.Readonly(
      t.String({ description: "Return object's plural verbose_name", readOnly: true }),
    ),
    meta_model_name: t.Readonly(
      t.String({ description: 'Return internal model name', readOnly: true }),
    ),
    bound_to: t.Readonly(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Return objects policy is bound to',
        readOnly: true,
      }),
    ),
    last_updated: t.Readonly(t.Date({ readOnly: true })),
    created: t.Readonly(t.Date({ readOnly: true })),
    check_ip: t.Optional(t.Boolean()),
    check_username: t.Optional(t.Boolean()),
    threshold: t.Optional(t.Integer({ minimum: -2147483648, maximum: 2147483647 })),
  },
  { description: 'Reputation Policy Serializer' },
)

export const PaginatedReputationPolicyListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(ReputationPolicySchema),
  autocomplete: AutocompleteSchema,
})

export const RequestRuleSchema = t.Object(
  {
    uuid: t.Optional(t.String({ format: 'uuid' })),
    pbm_uuid: t.Readonly(t.String({ format: 'uuid', readOnly: true })),
    policy_engine_mode: t.Optional(PolicyEngineModeSchema),
    name: t.String(),
    targets: t.Readonly(t.Array(t.String({ format: 'uuid' }), { readOnly: true })),
    notification_transports: t.Optional(t.Array(t.String({ format: 'uuid' }))),
    notification_mode: t.Optional(NotificationModeEnumSchema),
    min_reviewers: t.Optional(t.Integer({ minimum: 0, maximum: 32767 })),
    min_reviewers_is_per_group: t.Optional(t.Boolean()),
    request_flow: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
  },
  {
    description:
      'Mixin to validate that a valid enterprise license\nexists before allowing to save the object',
  },
)

export const RelatedTargetSchema = t.Object(
  {
    verbose_name: t.Readonly(
      t.String({ description: "Return object's verbose_name", readOnly: true }),
    ),
    verbose_name_plural: t.Readonly(
      t.String({ description: "Return object's plural verbose_name", readOnly: true }),
    ),
    meta_model_name: t.Readonly(
      t.String({ description: 'Return internal model name', readOnly: true }),
    ),
    pbm_uuid: t.Readonly(t.String({ readOnly: true })),
    label: t.Readonly(t.String({ readOnly: true })),
  },
  { description: 'Simplified related target object' },
)

export const RequestRuleBindingSchema = t.Object(
  {
    uuid: t.Optional(t.String({ format: 'uuid' })),
    pbm_uuid: t.Readonly(t.String({ format: 'uuid', readOnly: true })),
    policy_engine_mode: t.Optional(PolicyEngineModeSchema),
    rule: t.String({ format: 'uuid' }),
    rule_obj: t.Readonly(RequestRuleSchema),
    target: t.String({ format: 'uuid' }),
    related: t.Readonly(t.Array(t.String({ format: 'uuid' }), { readOnly: true })),
    related_obj: t.Readonly(t.Array(RelatedTargetSchema, { readOnly: true })),
    expiry_pending: t.Optional(
      t.String({
        description:
          'How long a request against this binding stays pending before it automatically lapses if not approved or denied.',
      }),
    ),
    expiry_granted_max: t.Optional(
      t.String({
        description: 'The maximum duration a grant approved against this binding can last.',
      }),
    ),
  },
  {
    description:
      'Mixin to validate that a valid enterprise license\nexists before allowing to save the object',
  },
)

export const PaginatedRequestRuleBindingListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(RequestRuleBindingSchema),
  autocomplete: AutocompleteSchema,
})

export const RequestRuleChildBindingSchema = t.Object({
  uuid: t.Optional(t.String({ format: 'uuid' })),
  binding: t.String({ format: 'uuid' }),
  target: t.String({ format: 'uuid' }),
})

export const PaginatedRequestRuleChildBindingListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(RequestRuleChildBindingSchema),
  autocomplete: AutocompleteSchema,
})

export const PaginatedRequestRuleListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(RequestRuleSchema),
  autocomplete: AutocompleteSchema,
})

export const PaginatedRequestableTargetListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(RequestableTargetSchema),
  autocomplete: AutocompleteSchema,
})

export const RoleObjectPermissionSchema = t.Object(
  {
    id: t.Readonly(t.Integer({ maximum: 9007199254740991, readOnly: true })),
    codename: t.Readonly(t.String({ readOnly: true })),
    model: t.Readonly(t.String({ title: 'Python model class name', readOnly: true })),
    app_label: t.Readonly(t.String({ readOnly: true })),
    object_pk: t.String(),
    name: t.Readonly(t.String({ readOnly: true })),
  },
  { description: 'Role-bound object level permission' },
)

export const RoleModelPermissionSchema = t.Object(
  {
    id: t.Readonly(t.Integer({ maximum: 9007199254740991, readOnly: true })),
    codename: t.Readonly(t.String({ readOnly: true })),
    model: t.Readonly(t.String({ title: 'Python model class name', readOnly: true })),
    app_label: t.Readonly(t.String({ readOnly: true })),
    name: t.Readonly(t.String({ readOnly: true })),
  },
  { description: 'Role-bound object level permission' },
)

export const RoleAssignedObjectPermissionSchema = t.Object(
  {
    role_pk: t.Readonly(t.String({ readOnly: true })),
    name: t.Readonly(t.String({ readOnly: true })),
    object_permissions: t.Array(RoleObjectPermissionSchema),
    model_permissions: t.Array(RoleModelPermissionSchema),
  },
  { description: 'Roles assigned object permission serializer' },
)

export const PaginatedRoleAssignedObjectPermissionListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(RoleAssignedObjectPermissionSchema),
  autocomplete: AutocompleteSchema,
})

export const PaginatedRoleListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(RoleSchema),
  autocomplete: AutocompleteSchema,
})

export const SAMLPropertyMappingSchema = t.Object(
  {
    pk: t.Readonly(t.String({ format: 'uuid', title: 'Pm uuid', readOnly: true })),
    managed: t.Optional(
      t.Union([
        t.String({
          title: 'Managed by authentik',
          description:
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
        }),
        t.Null(),
      ]),
    ),
    name: t.String(),
    expression: t.String(),
    component: t.Readonly(
      t.String({
        description: "Get object's component so that we know how to edit the object",
        readOnly: true,
      }),
    ),
    verbose_name: t.Readonly(
      t.String({ description: "Return object's verbose_name", readOnly: true }),
    ),
    verbose_name_plural: t.Readonly(
      t.String({ description: "Return object's plural verbose_name", readOnly: true }),
    ),
    meta_model_name: t.Readonly(
      t.String({ description: 'Return internal model name', readOnly: true }),
    ),
    saml_name: t.String(),
    friendly_name: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { description: 'SAMLPropertyMapping Serializer' },
)

export const PaginatedSAMLPropertyMappingListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(SAMLPropertyMappingSchema),
  autocomplete: AutocompleteSchema,
})

export const SignatureAlgorithmEnumSchema = t.UnionEnum(
  [
    'http://www.w3.org/2000/09/xmldsig#rsa-sha1',
    'http://www.w3.org/2001/04/xmldsig-more#rsa-sha256',
    'http://www.w3.org/2001/04/xmldsig-more#rsa-sha384',
    'http://www.w3.org/2001/04/xmldsig-more#rsa-sha512',
    'http://www.w3.org/2001/04/xmldsig-more#ecdsa-sha1',
    'http://www.w3.org/2001/04/xmldsig-more#ecdsa-sha256',
    'http://www.w3.org/2001/04/xmldsig-more#ecdsa-sha384',
    'http://www.w3.org/2001/04/xmldsig-more#ecdsa-sha512',
    'http://www.w3.org/2000/09/xmldsig#dsa-sha1',
  ],
  { default: undefined },
)

export const SAMLLogoutMethodsSchema = t.UnionEnum(
  ['frontchannel_iframe', 'frontchannel_native', 'backchannel'],
  { default: undefined },
)

export const SAMLNameIDPolicyEnumSchema = t.UnionEnum(
  [
    'urn:oasis:names:tc:SAML:1.1:nameid-format:emailAddress',
    'urn:oasis:names:tc:SAML:2.0:nameid-format:persistent',
    'urn:oasis:names:tc:SAML:1.1:nameid-format:X509SubjectName',
    'urn:oasis:names:tc:SAML:2.0:nameid-format:WindowsDomainQualifiedName',
    'urn:oasis:names:tc:SAML:2.0:nameid-format:transient',
    'urn:oasis:names:tc:SAML:1.1:nameid-format:unspecified',
  ],
  { default: undefined },
)

export const SAMLProviderSchema = t.Object(
  {
    pk: t.Readonly(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
    name: t.String(),
    authentication_flow: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description:
            'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
        }),
        t.Null(),
      ]),
    ),
    authorization_flow: t.String({
      format: 'uuid',
      description: 'Flow used when authorizing this provider.',
    }),
    invalidation_flow: t.String({
      format: 'uuid',
      description: 'Flow used ending the session from a provider.',
    }),
    property_mappings: t.Optional(t.Array(t.String({ format: 'uuid' }))),
    component: t.Readonly(
      t.String({
        description: 'Get object component so that we know how to edit the object',
        readOnly: true,
      }),
    ),
    assigned_application_slug: t.Readonly(
      t.Union([
        t.String({ description: 'Internal application name, used in URLs.', readOnly: true }),
        t.Null(),
      ]),
    ),
    assigned_application_name: t.Readonly(
      t.Union([t.String({ description: "Application's display Name.", readOnly: true }), t.Null()]),
    ),
    assigned_backchannel_application_slug: t.Readonly(
      t.Union([
        t.String({ description: 'Internal application name, used in URLs.', readOnly: true }),
        t.Null(),
      ]),
    ),
    assigned_backchannel_application_name: t.Readonly(
      t.Union([t.String({ description: "Application's display Name.", readOnly: true }), t.Null()]),
    ),
    verbose_name: t.Readonly(
      t.String({ description: "Return object's verbose_name", readOnly: true }),
    ),
    verbose_name_plural: t.Readonly(
      t.String({ description: "Return object's plural verbose_name", readOnly: true }),
    ),
    meta_model_name: t.Readonly(
      t.String({ description: 'Return internal model name', readOnly: true }),
    ),
    acs_url: t.String({ format: 'uri' }),
    sls_url: t.Optional(
      t.String({
        format: 'uri',
        description: 'Single Logout Service URL where the logout response should be sent.',
      }),
    ),
    audience: t.Optional(
      t.String({
        description:
          'Value of the audience restriction field of the assertion. When left empty, no audience restriction will be added.',
      }),
    ),
    issuer_override: t.Optional(
      t.String({
        description:
          'Also known as EntityID. Providing a value overrides the default issuer generated by authentik.',
      }),
    ),
    assertion_valid_not_before: t.Optional(
      t.String({
        description:
          'Assertion valid not before current time + this value (Format: hours=-1;minutes=-2;seconds=-3).',
      }),
    ),
    assertion_valid_not_on_or_after: t.Optional(
      t.String({
        description:
          'Assertion not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
      }),
    ),
    session_valid_not_on_or_after: t.Optional(
      t.String({
        description:
          'Session not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
      }),
    ),
    name_id_mapping: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          title: 'NameID Property Mapping',
          description:
            'Configure how the NameID value will be created. When left empty, the NameIDPolicy of the incoming request will be considered',
        }),
        t.Null(),
      ]),
    ),
    authn_context_class_ref_mapping: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          title: 'AuthnContextClassRef Property Mapping',
          description:
            'Configure how the AuthnContextClassRef value will be created. When left empty, the AuthnContextClassRef will be set based on which authentication methods the user used to authenticate.',
        }),
        t.Null(),
      ]),
    ),
    digest_algorithm: t.Optional(DigestAlgorithmEnumSchema),
    signature_algorithm: t.Optional(SignatureAlgorithmEnumSchema),
    signing_kp: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          title: 'Signing Keypair',
          description: 'Keypair used to sign outgoing Responses going to the Service Provider.',
        }),
        t.Null(),
      ]),
    ),
    verification_kp: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          title: 'Verification Certificate',
          description:
            "When selected, incoming assertion's Signatures will be validated against this certificate. To allow unsigned Requests, leave on default.",
        }),
        t.Null(),
      ]),
    ),
    encryption_kp: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          title: 'Encryption Keypair',
          description:
            'When selected, incoming assertions are encrypted by the IdP using the public key of the encryption keypair. The assertion is decrypted by the SP using the the private key.',
        }),
        t.Null(),
      ]),
    ),
    encryption_algorithm: t.Optional(EncryptionAlgorithmEnumSchema),
    sign_assertion: t.Optional(t.Boolean()),
    sign_response: t.Optional(t.Boolean()),
    sign_logout_request: t.Optional(t.Boolean()),
    sign_logout_response: t.Optional(t.Boolean()),
    ignore_force_authn: t.Optional(
      t.Boolean({
        description:
          'When enabled, the ForceAuthn attribute set by the Service Provider on an AuthnRequest is ignored and an existing session is used. When disabled, ForceAuthn requires the user to re-authenticate.',
      }),
    ),
    sp_binding: t.Optional(SAMLBindingsEnumSchema),
    sls_binding: t.Optional(SAMLBindingsEnumSchema),
    logout_method: t.Optional(SAMLLogoutMethodsSchema),
    default_relay_state: t.Optional(
      t.String({ description: 'Default relay_state value for IDP-initiated logins' }),
    ),
    default_name_id_policy: t.Optional(SAMLNameIDPolicyEnumSchema),
    jwt_federation_providers: t.Optional(
      t.Array(t.Integer({ maximum: 9007199254740991 }), {
        description:
          'OAuth2 providers which can exchange their JWTs for a SAML Response of this provider via token exchange.',
      }),
    ),
    url_download_metadata: t.Readonly(
      t.String({ description: 'Get metadata download URL', readOnly: true }),
    ),
    url_issuer: t.Readonly(t.String({ description: 'Get Issuer/EntityID URL', readOnly: true })),
    url_unified: t.Readonly(
      t.String({
        description: 'Get unified SAML endpoint URL (handles SSO and SLO)',
        readOnly: true,
      }),
    ),
    url_unified_init: t.Readonly(
      t.String({ description: 'Get IdP-initiated SAML URL', readOnly: true }),
    ),
    url_sso_post: t.Readonly(t.String({ description: 'Get SSO Post URL', readOnly: true })),
    url_sso_redirect: t.Readonly(t.String({ description: 'Get SSO Redirect URL', readOnly: true })),
    url_sso_init: t.Readonly(
      t.String({ description: 'Get SSO IDP-Initiated URL', readOnly: true }),
    ),
    url_slo_post: t.Readonly(t.String({ description: 'Get SLO POST URL', readOnly: true })),
    url_slo_redirect: t.Readonly(t.String({ description: 'Get SLO redirect URL', readOnly: true })),
  },
  { description: 'SAMLProvider Serializer' },
)

export const PaginatedSAMLProviderListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(SAMLProviderSchema),
  autocomplete: AutocompleteSchema,
})

export const SAMLSourceSchema = t.Object(
  {
    pk: t.Readonly(t.String({ format: 'uuid', title: 'Pbm uuid', readOnly: true })),
    name: t.String({ description: "Source's display Name." }),
    slug: t.String({
      pattern: '^[-a-zA-Z0-9_]+$',
      description: 'Internal source name, used in URLs.',
    }),
    enabled: t.Optional(t.Boolean()),
    promoted: t.Optional(
      t.Boolean({
        description:
          'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
      }),
    ),
    authentication_flow: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'Flow to use when authenticating existing users.',
        }),
        t.Null(),
      ]),
    ),
    enrollment_flow: t.Optional(
      t.Union([
        t.String({ format: 'uuid', description: 'Flow to use when enrolling new users.' }),
        t.Null(),
      ]),
    ),
    user_property_mappings: t.Optional(t.Array(t.String({ format: 'uuid' }))),
    group_property_mappings: t.Optional(t.Array(t.String({ format: 'uuid' }))),
    component: t.Readonly(
      t.String({
        description: 'Get object component so that we know how to edit the object',
        readOnly: true,
      }),
    ),
    verbose_name: t.Readonly(
      t.String({ description: "Return object's verbose_name", readOnly: true }),
    ),
    verbose_name_plural: t.Readonly(
      t.String({ description: "Return object's plural verbose_name", readOnly: true }),
    ),
    meta_model_name: t.Readonly(
      t.String({ description: 'Return internal model name', readOnly: true }),
    ),
    policy_engine_mode: t.Optional(PolicyEngineModeSchema),
    user_matching_mode: t.Optional(UserMatchingModeEnumSchema),
    managed: t.Readonly(
      t.Union([
        t.String({
          title: 'Managed by authentik',
          description:
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    user_path_template: t.Optional(t.String()),
    icon: t.Optional(t.String()),
    icon_url: t.Readonly(t.String({ readOnly: true })),
    icon_themed_urls: t.Readonly(t.Union([ThemedUrlsSchema, t.Null()])),
    group_matching_mode: t.Optional(GroupMatchingModeEnumSchema),
    pre_authentication_flow: t.String({
      format: 'uuid',
      description: 'Flow used before authentication.',
    }),
    issuer_override: t.Optional(
      t.String({ description: 'Also known as Entity ID. Defaults to the Metadata URL.' }),
    ),
    url_issuer: t.Readonly(
      t.String({
        description: 'Get the resolved Issuer, falling back to the metadata URL when unset',
        readOnly: true,
      }),
    ),
    sso_url: t.String({
      format: 'uri',
      description: 'URL that the initial Login request is sent to.',
    }),
    slo_url: t.Optional(
      t.Union([
        t.String({
          format: 'uri',
          description: 'Optional URL if your IDP supports Single-Logout.',
        }),
        t.Null(),
      ]),
    ),
    allow_idp_initiated: t.Optional(
      t.Boolean({
        description:
          'Allows authentication flows initiated by the IdP. This can be a security risk, as no validation of the request ID is done.',
      }),
    ),
    force_authn: t.Optional(
      t.Boolean({
        description:
          'When enabled, the IdP will re-authenticate the user even if a session exists.',
      }),
    ),
    name_id_policy: t.Optional(SAMLNameIDPolicyEnumSchema),
    binding_type: t.Optional(BindingTypeEnumSchema),
    verification_kp: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          title: 'Verification Certificate',
          description:
            "When selected, incoming assertion's Signatures will be validated against this certificate. To allow unsigned Requests, leave on default.",
        }),
        t.Null(),
      ]),
    ),
    signing_kp: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          title: 'Signing Keypair',
          description: 'Keypair used to sign outgoing Responses going to the Identity Provider.',
        }),
        t.Null(),
      ]),
    ),
    digest_algorithm: t.Optional(DigestAlgorithmEnumSchema),
    signature_algorithm: t.Optional(SignatureAlgorithmEnumSchema),
    temporary_user_delete_after: t.Optional(
      t.String({
        title: 'Delete temporary users after',
        description:
          "Time offset when temporary users should be deleted. This only applies if your IDP uses the NameID Format 'transient', and the user doesn't log out manually. (Format: hours=1;minutes=2;seconds=3).",
      }),
    ),
    encryption_kp: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          title: 'Encryption Keypair',
          description:
            'When selected, incoming assertions are encrypted by the IdP using the public key of the encryption keypair. The assertion is decrypted by the SP using the the private key.',
        }),
        t.Null(),
      ]),
    ),
    signed_assertion: t.Optional(t.Boolean()),
    signed_response: t.Optional(t.Boolean()),
  },
  { description: 'SAMLSource Serializer' },
)

export const PaginatedSAMLSourceListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(SAMLSourceSchema),
  autocomplete: AutocompleteSchema,
})

export const SAMLSourcePropertyMappingSchema = t.Object(
  {
    pk: t.Readonly(t.String({ format: 'uuid', title: 'Pm uuid', readOnly: true })),
    managed: t.Optional(
      t.Union([
        t.String({
          title: 'Managed by authentik',
          description:
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
        }),
        t.Null(),
      ]),
    ),
    name: t.String(),
    expression: t.String(),
    component: t.Readonly(
      t.String({
        description: "Get object's component so that we know how to edit the object",
        readOnly: true,
      }),
    ),
    verbose_name: t.Readonly(
      t.String({ description: "Return object's verbose_name", readOnly: true }),
    ),
    verbose_name_plural: t.Readonly(
      t.String({ description: "Return object's plural verbose_name", readOnly: true }),
    ),
    meta_model_name: t.Readonly(
      t.String({ description: 'Return internal model name', readOnly: true }),
    ),
  },
  { description: 'SAMLSourcePropertyMapping Serializer' },
)

export const PaginatedSAMLSourcePropertyMappingListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(SAMLSourcePropertyMappingSchema),
  autocomplete: AutocompleteSchema,
})

export const SCIMMappingSchema = t.Object(
  {
    pk: t.Readonly(t.String({ format: 'uuid', title: 'Pm uuid', readOnly: true })),
    managed: t.Optional(
      t.Union([
        t.String({
          title: 'Managed by authentik',
          description:
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
        }),
        t.Null(),
      ]),
    ),
    name: t.String(),
    expression: t.String(),
    component: t.Readonly(
      t.String({
        description: "Get object's component so that we know how to edit the object",
        readOnly: true,
      }),
    ),
    verbose_name: t.Readonly(
      t.String({ description: "Return object's verbose_name", readOnly: true }),
    ),
    verbose_name_plural: t.Readonly(
      t.String({ description: "Return object's plural verbose_name", readOnly: true }),
    ),
    meta_model_name: t.Readonly(
      t.String({ description: 'Return internal model name', readOnly: true }),
    ),
  },
  { description: 'SCIMMapping Serializer' },
)

export const PaginatedSCIMMappingListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(SCIMMappingSchema),
  autocomplete: AutocompleteSchema,
})

export const SCIMProviderGroupSchema = t.Object(
  {
    id: t.Readonly(t.String({ format: 'uuid', readOnly: true })),
    scim_id: t.String(),
    group: t.String({ format: 'uuid' }),
    group_obj: t.Readonly(PartialGroupSchema),
    provider: t.Integer({ maximum: 9007199254740991 }),
    attributes: t.Readonly(t.Record(t.String(), t.Unknown(), { readOnly: true })),
  },
  { description: 'SCIMProviderGroup Serializer' },
)

export const PaginatedSCIMProviderGroupListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(SCIMProviderGroupSchema),
  autocomplete: AutocompleteSchema,
})

export const SCIMAuthenticationModeEnumSchema = t.UnionEnum(
  ['token', 'basic', 'oauth', 'oauth_interactive'],
  { default: undefined },
)

export const SCIMProviderSchema = t.Object(
  {
    pk: t.Readonly(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
    name: t.String(),
    property_mappings: t.Optional(t.Array(t.String({ format: 'uuid' }))),
    property_mappings_group: t.Optional(
      t.Array(t.String({ format: 'uuid' }), {
        description: 'Property mappings used for group creation/updating.',
      }),
    ),
    component: t.Readonly(
      t.String({
        description: 'Get object component so that we know how to edit the object',
        readOnly: true,
      }),
    ),
    assigned_backchannel_application_slug: t.Readonly(
      t.Union([
        t.String({ description: 'Internal application name, used in URLs.', readOnly: true }),
        t.Null(),
      ]),
    ),
    assigned_backchannel_application_name: t.Readonly(
      t.Union([t.String({ description: "Application's display Name.", readOnly: true }), t.Null()]),
    ),
    verbose_name: t.Readonly(
      t.String({ description: "Return object's verbose_name", readOnly: true }),
    ),
    verbose_name_plural: t.Readonly(
      t.String({ description: "Return object's plural verbose_name", readOnly: true }),
    ),
    meta_model_name: t.Readonly(
      t.String({ description: 'Return internal model name', readOnly: true }),
    ),
    url: t.String({ description: 'Base URL to SCIM requests, usually ends in /v2' }),
    verify_certificates: t.Optional(t.Boolean()),
    auth_mode: t.Optional(SCIMAuthenticationModeEnumSchema),
    auth_basic_user: t.Optional(
      t.String({ description: 'Username used for Basic authentication' }),
    ),
    auth_oauth: t.Optional(
      t.Union([
        t.String({ format: 'uuid', description: 'OAuth Source used for authentication' }),
        t.Null(),
      ]),
    ),
    auth_oauth_params: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description: 'Additional OAuth parameters, such as grant_type',
      }),
    ),
    auth_oauth_token_last_updated: t.Readonly(t.Union([t.Date({ readOnly: true }), t.Null()])),
    auth_oauth_token_expires: t.Readonly(t.Union([t.Date({ readOnly: true }), t.Null()])),
    auth_oauth_url_callback: t.Readonly(t.Union([t.String({ readOnly: true }), t.Null()])),
    auth_oauth_url_start: t.Readonly(t.Union([t.String({ readOnly: true }), t.Null()])),
    compatibility_mode: t.Optional(CompatibilityModeEnumSchema),
    service_provider_config_cache_timeout: t.Optional(
      t.String({
        description:
          'Cache duration for ServiceProviderConfig responses. Set minutes=0 to disable.',
      }),
    ),
    exclude_users_service_account: t.Optional(t.Boolean()),
    sync_page_size: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 2147483647,
        description: 'Controls the number of objects synced in a single task',
      }),
    ),
    sync_page_timeout: t.Optional(
      t.String({ description: 'Timeout for synchronization of a single page' }),
    ),
    discovery_enabled: t.Optional(
      t.Boolean({
        description:
          'When enabled, authentik will attempt to discover existing resources in the remote system.',
      }),
    ),
    group_filters: t.Optional(
      t.Array(t.String({ format: 'uuid' }), {
        description: 'Group filters used to define sync-scope for groups.',
      }),
    ),
    dry_run: t.Optional(
      t.Boolean({
        description:
          'When enabled, provider will not modify or create objects in the remote system.',
      }),
    ),
  },
  { description: 'SCIMProvider Serializer' },
)

export const PaginatedSCIMProviderListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(SCIMProviderSchema),
  autocomplete: AutocompleteSchema,
})

export const SCIMProviderUserSchema = t.Object(
  {
    id: t.Readonly(t.String({ format: 'uuid', readOnly: true })),
    scim_id: t.String(),
    user: t.Integer({ maximum: 9007199254740991 }),
    user_obj: t.Readonly(PartialUserSchema),
    provider: t.Integer({ maximum: 9007199254740991 }),
    attributes: t.Readonly(t.Record(t.String(), t.Unknown(), { readOnly: true })),
  },
  { description: 'SCIMProviderUser Serializer' },
)

export const PaginatedSCIMProviderUserListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(SCIMProviderUserSchema),
  autocomplete: AutocompleteSchema,
})

export const SCIMSourceGroupSchema = t.Object(
  {
    id: t.Optional(t.String()),
    external_id: t.String(),
    group: t.String({ format: 'uuid' }),
    group_obj: t.Readonly(PartialGroupSchema),
    source: t.String({ format: 'uuid' }),
    attributes: t.Optional(t.Record(t.String(), t.Unknown())),
  },
  { description: 'SCIMSourceGroup Serializer' },
)

export const PaginatedSCIMSourceGroupListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(SCIMSourceGroupSchema),
  autocomplete: AutocompleteSchema,
})

export const TokenSchema = t.Object(
  {
    pk: t.Readonly(t.String({ format: 'uuid', title: 'Token uuid', readOnly: true })),
    managed: t.Optional(
      t.Union([
        t.String({
          title: 'Managed by authentik',
          description:
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
        }),
        t.Null(),
      ]),
    ),
    identifier: t.String({ pattern: '^[-a-zA-Z0-9_]+$', maxLength: 255 }),
    intent: t.Optional(IntentEnumSchema),
    user: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    user_obj: t.Readonly(PartialUserSchema),
    description: t.Optional(t.String()),
    expires: t.Optional(t.Union([t.Date(), t.Null()])),
    expiring: t.Optional(t.Boolean()),
  },
  { description: 'Token Serializer' },
)

export const SCIMSourceSchema = t.Object(
  {
    pk: t.Readonly(t.String({ format: 'uuid', title: 'Pbm uuid', readOnly: true })),
    name: t.String({ description: "Source's display Name." }),
    slug: t.String({
      pattern: '^[-a-zA-Z0-9_]+$',
      description: 'Internal source name, used in URLs.',
    }),
    enabled: t.Optional(t.Boolean()),
    user_property_mappings: t.Optional(t.Array(t.String({ format: 'uuid' }))),
    group_property_mappings: t.Optional(t.Array(t.String({ format: 'uuid' }))),
    component: t.Readonly(
      t.String({
        description: 'Get object component so that we know how to edit the object',
        readOnly: true,
      }),
    ),
    verbose_name: t.Readonly(
      t.String({ description: "Return object's verbose_name", readOnly: true }),
    ),
    verbose_name_plural: t.Readonly(
      t.String({ description: "Return object's plural verbose_name", readOnly: true }),
    ),
    meta_model_name: t.Readonly(
      t.String({ description: 'Return internal model name', readOnly: true }),
    ),
    managed: t.Readonly(
      t.Union([
        t.String({
          title: 'Managed by authentik',
          description:
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    user_path_template: t.Optional(t.String()),
    root_url: t.Readonly(t.String({ description: 'Get Root URL', readOnly: true })),
    token_obj: t.Readonly(TokenSchema),
  },
  { description: 'SCIMSource Serializer' },
)

export const PaginatedSCIMSourceListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(SCIMSourceSchema),
  autocomplete: AutocompleteSchema,
})

export const SCIMSourcePropertyMappingSchema = t.Object(
  {
    pk: t.Readonly(t.String({ format: 'uuid', title: 'Pm uuid', readOnly: true })),
    managed: t.Optional(
      t.Union([
        t.String({
          title: 'Managed by authentik',
          description:
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
        }),
        t.Null(),
      ]),
    ),
    name: t.String(),
    expression: t.String(),
    component: t.Readonly(
      t.String({
        description: "Get object's component so that we know how to edit the object",
        readOnly: true,
      }),
    ),
    verbose_name: t.Readonly(
      t.String({ description: "Return object's verbose_name", readOnly: true }),
    ),
    verbose_name_plural: t.Readonly(
      t.String({ description: "Return object's plural verbose_name", readOnly: true }),
    ),
    meta_model_name: t.Readonly(
      t.String({ description: 'Return internal model name', readOnly: true }),
    ),
  },
  { description: 'SCIMSourcePropertyMapping Serializer' },
)

export const PaginatedSCIMSourcePropertyMappingListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(SCIMSourcePropertyMappingSchema),
  autocomplete: AutocompleteSchema,
})

export const SCIMSourceUserSchema = t.Object(
  {
    id: t.Optional(t.String()),
    external_id: t.String(),
    user: t.Integer({ maximum: 9007199254740991 }),
    user_obj: t.Readonly(PartialUserSchema),
    source: t.String({ format: 'uuid' }),
    attributes: t.Optional(t.Record(t.String(), t.Unknown())),
  },
  { description: 'SCIMSourceUser Serializer' },
)

export const PaginatedSCIMSourceUserListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(SCIMSourceUserSchema),
  autocomplete: AutocompleteSchema,
})

export const SMSDeviceSchema = t.Object(
  {
    name: t.String({ maxLength: 64, description: 'The human-readable name of this device.' }),
    pk: t.Readonly(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
    phone_number: t.Readonly(t.String({ readOnly: true })),
    user: t.Readonly(PartialUserSchema),
  },
  { description: 'Serializer for sms authenticator devices' },
)

export const PaginatedSMSDeviceListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(SMSDeviceSchema),
  autocomplete: AutocompleteSchema,
})

export const SSFProviderSchema = t.Object(
  {
    pk: t.Readonly(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
    name: t.String(),
    component: t.Readonly(
      t.String({
        description: 'Get object component so that we know how to edit the object',
        readOnly: true,
      }),
    ),
    verbose_name: t.Readonly(
      t.String({ description: "Return object's verbose_name", readOnly: true }),
    ),
    verbose_name_plural: t.Readonly(
      t.String({ description: "Return object's plural verbose_name", readOnly: true }),
    ),
    meta_model_name: t.Readonly(
      t.String({ description: 'Return internal model name', readOnly: true }),
    ),
    signing_key: t.String({ format: 'uuid', description: 'Key used to sign the SSF Events.' }),
    token_obj: t.Readonly(TokenSchema),
    oidc_auth_providers: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
    oidc_auth_providers_obj: t.Readonly(t.Array(ProviderSchema, { readOnly: true })),
    ssf_url: t.Readonly(t.Union([t.String({ readOnly: true }), t.Null()])),
    event_retention: t.Optional(t.String()),
    push_verify_certificates: t.Optional(t.Boolean()),
  },
  { description: 'SSFProvider Serializer' },
)

export const PaginatedSSFProviderListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(SSFProviderSchema),
  autocomplete: AutocompleteSchema,
})

export const SSFStreamStatusEnumSchema = t.UnionEnum(
  ['enabled', 'paused', 'disabled', 'disabled_deleted'],
  { default: undefined },
)

export const SSFStreamSchema = t.Object(
  {
    pk: t.Readonly(t.String({ format: 'uuid', title: 'Uuid', readOnly: true })),
    status: t.Optional(SSFStreamStatusEnumSchema),
    provider: t.Integer({ maximum: 9007199254740991 }),
    provider_obj: t.Readonly(SSFProviderSchema),
    delivery_method: DeliveryMethodEnumSchema,
    endpoint_url: t.Optional(t.Union([t.String(), t.Null()])),
    events_requested: t.Optional(t.Array(EventsRequestedEnumSchema)),
    format: t.String(),
    aud: t.Optional(t.Array(t.String())),
    iss: t.String(),
  },
  { description: 'SSFStream Serializer' },
)

export const PaginatedSSFStreamListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(SSFStreamSchema),
  autocomplete: AutocompleteSchema,
})

export const ScheduleSchema = t.Object({
  id: t.Readonly(t.String({ format: 'uuid', readOnly: true })),
  identifier: t.Readonly(
    t.Union([t.String({ description: 'Unique schedule identifier', readOnly: true }), t.Null()]),
  ),
  uid: t.Readonly(t.String({ readOnly: true })),
  actor_name: t.Readonly(t.String({ description: 'Dramatiq actor to call', readOnly: true })),
  rel_obj_app_label: t.Readonly(t.String({ readOnly: true })),
  rel_obj_model: t.Readonly(t.String({ title: 'Python model class name', readOnly: true })),
  rel_obj_id: t.Optional(t.Union([t.String(), t.Null()])),
  crontab: t.String({ description: 'When to schedule tasks' }),
  paused: t.Optional(t.Boolean({ description: 'Pause this schedule' })),
  next_run: t.Readonly(t.Date({ readOnly: true })),
  description: t.Readonly(t.Union([t.String({ readOnly: true }), t.Null()])),
  last_task_status: t.Readonly(t.Union([LastTaskStatusEnumSchema, t.Null()])),
})

export const PaginatedScheduleListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(ScheduleSchema),
  autocomplete: AutocompleteSchema,
})

export const ScopeMappingSchema = t.Object(
  {
    pk: t.Readonly(t.String({ format: 'uuid', title: 'Pm uuid', readOnly: true })),
    managed: t.Optional(
      t.Union([
        t.String({
          title: 'Managed by authentik',
          description:
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
        }),
        t.Null(),
      ]),
    ),
    name: t.String(),
    expression: t.String(),
    component: t.Readonly(
      t.String({
        description: "Get object's component so that we know how to edit the object",
        readOnly: true,
      }),
    ),
    verbose_name: t.Readonly(
      t.String({ description: "Return object's verbose_name", readOnly: true }),
    ),
    verbose_name_plural: t.Readonly(
      t.String({ description: "Return object's plural verbose_name", readOnly: true }),
    ),
    meta_model_name: t.Readonly(
      t.String({ description: 'Return internal model name', readOnly: true }),
    ),
    scope_name: t.String({ description: 'Scope name requested by the client' }),
    description: t.Optional(
      t.String({
        description:
          "Description shown to the user when consenting. If left empty, the user won't be informed.",
      }),
    ),
  },
  { description: 'ScopeMapping Serializer' },
)

export const PaginatedScopeMappingListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(ScopeMappingSchema),
  autocomplete: AutocompleteSchema,
})

export const PaginatedServiceConnectionListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(ServiceConnectionSchema),
  autocomplete: AutocompleteSchema,
})

export const PaginatedSourceListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(SourceSchema),
  autocomplete: AutocompleteSchema,
})

export const ResumeOnMatchFailuresEnumSchema = t.Literal('missing_property')

export const SourceStageSchema = t.Object(
  {
    pk: t.Readonly(t.String({ format: 'uuid', title: 'Stage uuid', readOnly: true })),
    name: t.String(),
    component: t.Readonly(
      t.String({
        description: 'Get object type so that we know how to edit the object',
        readOnly: true,
      }),
    ),
    verbose_name: t.Readonly(
      t.String({ description: "Return object's verbose_name", readOnly: true }),
    ),
    verbose_name_plural: t.Readonly(
      t.String({ description: "Return object's plural verbose_name", readOnly: true }),
    ),
    meta_model_name: t.Readonly(
      t.String({ description: 'Return internal model name', readOnly: true }),
    ),
    flow_set: t.Readonly(t.Array(FlowSetSchema, { readOnly: true })),
    source: t.String({ format: 'uuid' }),
    resume_timeout: t.Optional(
      t.String({
        description:
          'Amount of time a user can take to return from the source to continue the flow (Format: hours=-1;minutes=-2;seconds=-3)',
      }),
    ),
    resume_on_match_failures: t.Optional(
      t.Array(ResumeOnMatchFailuresEnumSchema, {
        description: 'Source matching failure reasons for which the flow should resume.',
      }),
    ),
  },
  { description: 'SourceStage Serializer' },
)

export const PaginatedSourceStageListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(SourceStageSchema),
  autocomplete: AutocompleteSchema,
})

export const PaginatedStageListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(StageSchema),
  autocomplete: AutocompleteSchema,
})

export const StaticDeviceTokenSchema = t.Object(
  { token: t.String({ maxLength: 100 }) },
  { description: "Serializer for static device's tokens" },
)

export const StaticDeviceSchema = t.Object(
  {
    name: t.String({ maxLength: 64, description: 'The human-readable name of this device.' }),
    token_set: t.Readonly(t.Array(StaticDeviceTokenSchema, { readOnly: true })),
    pk: t.Readonly(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
    user: t.Readonly(PartialUserSchema),
  },
  { description: 'Serializer for static authenticator devices' },
)

export const PaginatedStaticDeviceListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(StaticDeviceSchema),
  autocomplete: AutocompleteSchema,
})

export const TOTPDeviceSchema = t.Object(
  {
    name: t.String({ maxLength: 64, description: 'The human-readable name of this device.' }),
    pk: t.Readonly(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
    user: t.Readonly(PartialUserSchema),
  },
  { description: 'Serializer for totp authenticator devices' },
)

export const PaginatedTOTPDeviceListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(TOTPDeviceSchema),
  autocomplete: AutocompleteSchema,
})

export const TaskStatusEnumSchema = t.UnionEnum(
  [
    'waiting_for_dependencies',
    'queued',
    'consumed',
    'preprocess',
    'running',
    'postprocess',
    'rejected',
    'done',
  ],
  { default: undefined },
)

export const TaskAggregatedStatusEnumSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const TaskSchema = t.Object({
  message_id: t.Optional(t.String({ format: 'uuid' })),
  queue_name: t.Optional(t.String({ description: 'Queue name' })),
  actor_name: t.String({ description: 'Dramatiq actor name' }),
  state: t.Optional(TaskStatusEnumSchema),
  mtime: t.Optional(t.Date({ description: 'Task last modified time' })),
  retries: t.Optional(
    t.Integer({
      format: 'int64',
      minimum: 0,
      maximum: 9223372036854776000,
      description: 'Number of retries',
    }),
  ),
  eta: t.Optional(t.Union([t.Date({ description: 'Planned execution time' }), t.Null()])),
  rel_obj_app_label: t.Readonly(t.String({ readOnly: true })),
  rel_obj_model: t.Readonly(t.String({ title: 'Python model class name', readOnly: true })),
  rel_obj_id: t.Optional(t.Union([t.String(), t.Null()])),
  uid: t.Readonly(t.String({ readOnly: true })),
  logs: t.Readonly(t.Array(LogEventSchema, { readOnly: true })),
  previous_logs: t.Readonly(t.Array(LogEventSchema, { readOnly: true })),
  aggregated_status: TaskAggregatedStatusEnumSchema,
  description: t.Readonly(t.Union([t.String({ readOnly: true }), t.Null()])),
})

export const PaginatedTaskListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(TaskSchema),
  autocomplete: AutocompleteSchema,
})

export const TelegramSourceSchema = t.Object(
  {
    pk: t.Readonly(t.String({ format: 'uuid', title: 'Pbm uuid', readOnly: true })),
    name: t.String({ description: "Source's display Name." }),
    slug: t.String({
      pattern: '^[-a-zA-Z0-9_]+$',
      description: 'Internal source name, used in URLs.',
    }),
    enabled: t.Optional(t.Boolean()),
    promoted: t.Optional(
      t.Boolean({
        description:
          'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
      }),
    ),
    authentication_flow: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'Flow to use when authenticating existing users.',
        }),
        t.Null(),
      ]),
    ),
    enrollment_flow: t.Optional(
      t.Union([
        t.String({ format: 'uuid', description: 'Flow to use when enrolling new users.' }),
        t.Null(),
      ]),
    ),
    user_property_mappings: t.Optional(t.Array(t.String({ format: 'uuid' }))),
    group_property_mappings: t.Optional(t.Array(t.String({ format: 'uuid' }))),
    component: t.Readonly(
      t.String({
        description: 'Get object component so that we know how to edit the object',
        readOnly: true,
      }),
    ),
    verbose_name: t.Readonly(
      t.String({ description: "Return object's verbose_name", readOnly: true }),
    ),
    verbose_name_plural: t.Readonly(
      t.String({ description: "Return object's plural verbose_name", readOnly: true }),
    ),
    meta_model_name: t.Readonly(
      t.String({ description: 'Return internal model name', readOnly: true }),
    ),
    policy_engine_mode: t.Optional(PolicyEngineModeSchema),
    user_matching_mode: t.Optional(UserMatchingModeEnumSchema),
    managed: t.Readonly(
      t.Union([
        t.String({
          title: 'Managed by authentik',
          description:
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    user_path_template: t.Optional(t.String()),
    icon: t.Optional(t.String()),
    icon_url: t.Readonly(t.Union([t.String({ readOnly: true }), t.Null()])),
    icon_themed_urls: t.Readonly(t.Union([ThemedUrlsSchema, t.Null()])),
    bot_username: t.String({ description: 'Telegram bot username' }),
    request_message_access: t.Optional(
      t.Boolean({ description: 'Request access to send messages from your bot.' }),
    ),
    pre_authentication_flow: t.String({
      format: 'uuid',
      description: 'Flow used before authentication.',
    }),
  },
  { description: 'Source Serializer' },
)

export const PaginatedTelegramSourceListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(TelegramSourceSchema),
  autocomplete: AutocompleteSchema,
})

export const TelegramSourcePropertyMappingSchema = t.Object(
  {
    pk: t.Readonly(t.String({ format: 'uuid', title: 'Pm uuid', readOnly: true })),
    managed: t.Optional(
      t.Union([
        t.String({
          title: 'Managed by authentik',
          description:
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
        }),
        t.Null(),
      ]),
    ),
    name: t.String(),
    expression: t.String(),
    component: t.Readonly(
      t.String({
        description: "Get object's component so that we know how to edit the object",
        readOnly: true,
      }),
    ),
    verbose_name: t.Readonly(
      t.String({ description: "Return object's verbose_name", readOnly: true }),
    ),
    verbose_name_plural: t.Readonly(
      t.String({ description: "Return object's plural verbose_name", readOnly: true }),
    ),
    meta_model_name: t.Readonly(
      t.String({ description: 'Return internal model name', readOnly: true }),
    ),
  },
  { description: 'TelegramSourcePropertyMapping Serializer' },
)

export const PaginatedTelegramSourcePropertyMappingListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(TelegramSourcePropertyMappingSchema),
  autocomplete: AutocompleteSchema,
})

export const PaginatedTokenListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(TokenSchema),
  autocomplete: AutocompleteSchema,
})

export const TokenModelSchema = t.Object(
  {
    pk: t.Readonly(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
    provider: ProviderSchema,
    user: UserSchema,
    is_expired: t.Readonly(
      t.Boolean({ description: 'Check if token is expired yet.', readOnly: true }),
    ),
    expires: t.Optional(t.Union([t.Date(), t.Null()])),
    scope: t.Array(t.String()),
    id_token: t.Readonly(
      t.String({ description: "Get the token's id_token as JSON String", readOnly: true }),
    ),
    revoked: t.Optional(t.Boolean()),
  },
  { description: 'Serializer for BaseGrantModel and RefreshToken' },
)

export const PaginatedTokenModelListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(TokenModelSchema),
  autocomplete: AutocompleteSchema,
})

export const UniquePasswordPolicySchema = t.Object(
  {
    pk: t.Readonly(t.String({ format: 'uuid', title: 'Policy uuid', readOnly: true })),
    name: t.String(),
    execution_logging: t.Optional(
      t.Boolean({
        description:
          'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
      }),
    ),
    component: t.Readonly(
      t.String({
        description: 'Get object component so that we know how to edit the object',
        readOnly: true,
      }),
    ),
    verbose_name: t.Readonly(
      t.String({ description: "Return object's verbose_name", readOnly: true }),
    ),
    verbose_name_plural: t.Readonly(
      t.String({ description: "Return object's plural verbose_name", readOnly: true }),
    ),
    meta_model_name: t.Readonly(
      t.String({ description: 'Return internal model name', readOnly: true }),
    ),
    bound_to: t.Readonly(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Return objects policy is bound to',
        readOnly: true,
      }),
    ),
    last_updated: t.Readonly(t.Date({ readOnly: true })),
    created: t.Readonly(t.Date({ readOnly: true })),
    password_field: t.Optional(
      t.String({
        description: 'Field key to check, field keys defined in Prompt stages are available.',
      }),
    ),
    num_historical_passwords: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 2147483647,
        description: 'Number of passwords to check against.',
      }),
    ),
  },
  { description: 'Password Uniqueness Policy Serializer' },
)

export const PaginatedUniquePasswordPolicyListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(UniquePasswordPolicySchema),
  autocomplete: AutocompleteSchema,
})

export const UserConsentSchema = t.Object(
  {
    pk: t.Readonly(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
    expires: t.Optional(t.Union([t.Date(), t.Null()])),
    expiring: t.Optional(t.Boolean()),
    user: UserSchema,
    application: ApplicationSchema,
    permissions: t.Optional(t.String({ default: '' })),
  },
  { description: 'UserConsent Serializer' },
)

export const PaginatedUserConsentListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(UserConsentSchema),
  autocomplete: AutocompleteSchema,
})

export const UserDeleteStageSchema = t.Object(
  {
    pk: t.Readonly(t.String({ format: 'uuid', title: 'Stage uuid', readOnly: true })),
    name: t.String(),
    component: t.Readonly(
      t.String({
        description: 'Get object type so that we know how to edit the object',
        readOnly: true,
      }),
    ),
    verbose_name: t.Readonly(
      t.String({ description: "Return object's verbose_name", readOnly: true }),
    ),
    verbose_name_plural: t.Readonly(
      t.String({ description: "Return object's plural verbose_name", readOnly: true }),
    ),
    meta_model_name: t.Readonly(
      t.String({ description: 'Return internal model name', readOnly: true }),
    ),
    flow_set: t.Readonly(t.Array(FlowSetSchema, { readOnly: true })),
  },
  { description: 'UserDeleteStage Serializer' },
)

export const PaginatedUserDeleteStageListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(UserDeleteStageSchema),
  autocomplete: AutocompleteSchema,
})

export const UserExpirationRuleGroupSchema = t.Object(
  {
    pk: t.Readonly(t.String({ format: 'uuid', readOnly: true })),
    name: t.Readonly(t.String({ readOnly: true })),
  },
  { description: "Base serializer class which doesn't implement create/update methods" },
)

export const UserExpirationRuleSchema = t.Object(
  {
    pk: t.Optional(t.String({ format: 'uuid', title: 'Id' })),
    pbm_uuid: t.Readonly(t.String({ format: 'uuid', readOnly: true })),
    name: t.String(),
    enabled: t.Optional(t.Boolean()),
    activity_basis: t.Optional(ActivityBasisEnumSchema),
    group: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description:
            'Only expire members of this group (including descendant groups). Leave empty to apply to every user.',
        }),
        t.Null(),
      ]),
    ),
    group_obj: t.Readonly(UserExpirationRuleGroupSchema),
    user_types: t.Optional(
      t.Array(UserTypeEnumSchema, {
        description: 'Only expire users of these types. Service accounts are excluded by default.',
      }),
    ),
    inactivity_duration: t.Optional(
      t.String({ description: 'How long a user may be inactive before they are expired.' }),
    ),
    action: t.Optional(OffboardingActionEnumSchema),
    revoke_sessions: t.Optional(t.Boolean()),
    revoke_tokens: t.Optional(t.Boolean()),
    warn_before: t.Optional(
      t.Union([
        t.String({
          description:
            'Schedule the offboarding and notify the user this long before they expire. Leave empty to expire users without warning.',
        }),
        t.Null(),
      ]),
    ),
    notification_transports: t.Optional(
      t.Array(t.String({ format: 'uuid' }), {
        description:
          'Select which transports should be used to warn the user. If none are selected, the notification will only be shown in the authentik UI.',
      }),
    ),
    exclude_superusers: t.Optional(
      t.Boolean({ description: 'Never expire members of a superuser group.' }),
    ),
    policy_engine_mode: t.Optional(PolicyEngineModeSchema),
  },
  {
    description:
      'Mixin to validate that a valid enterprise license\nexists before allowing to save the object',
  },
)

export const PaginatedUserExpirationRuleListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(UserExpirationRuleSchema),
  autocomplete: AutocompleteSchema,
})

export const UserKerberosSourceConnectionSchema = t.Object(
  {
    pk: t.Readonly(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
    user: t.Readonly(t.Integer({ maximum: 9007199254740991, readOnly: true })),
    source: t.String({ format: 'uuid' }),
    source_obj: t.Readonly(SourceSchema),
    identifier: t.String(),
    created: t.Readonly(t.Date({ readOnly: true })),
    last_updated: t.Readonly(t.Date({ readOnly: true })),
  },
  { description: 'User source connection' },
)

export const PaginatedUserKerberosSourceConnectionListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(UserKerberosSourceConnectionSchema),
  autocomplete: AutocompleteSchema,
})

export const UserLDAPSourceConnectionSchema = t.Object(
  {
    pk: t.Readonly(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
    user: t.Readonly(t.Integer({ maximum: 9007199254740991, readOnly: true })),
    source: t.String({ format: 'uuid' }),
    source_obj: t.Readonly(SourceSchema),
    identifier: t.String(),
    created: t.Readonly(t.Date({ readOnly: true })),
    last_updated: t.Readonly(t.Date({ readOnly: true })),
    user_obj: t.Readonly(PartialUserSchema),
  },
  { description: 'User source connection' },
)

export const PaginatedUserLDAPSourceConnectionListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(UserLDAPSourceConnectionSchema),
  autocomplete: AutocompleteSchema,
})

export const PaginatedUserListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(UserSchema),
  autocomplete: AutocompleteSchema,
})

export const UserLoginStageSchema = t.Object(
  {
    pk: t.Readonly(t.String({ format: 'uuid', title: 'Stage uuid', readOnly: true })),
    name: t.String(),
    component: t.Readonly(
      t.String({
        description: 'Get object type so that we know how to edit the object',
        readOnly: true,
      }),
    ),
    verbose_name: t.Readonly(
      t.String({ description: "Return object's verbose_name", readOnly: true }),
    ),
    verbose_name_plural: t.Readonly(
      t.String({ description: "Return object's plural verbose_name", readOnly: true }),
    ),
    meta_model_name: t.Readonly(
      t.String({ description: 'Return internal model name', readOnly: true }),
    ),
    flow_set: t.Readonly(t.Array(FlowSetSchema, { readOnly: true })),
    session_duration: t.Optional(
      t.String({
        description:
          'Determines how long a session lasts. Default of 0 means that the sessions lasts until the browser is closed. (Format: hours=-1;minutes=-2;seconds=-3)',
      }),
    ),
    terminate_other_sessions: t.Optional(
      t.Boolean({ description: 'Terminate all other sessions of the user logging in.' }),
    ),
    remember_me_offset: t.Optional(
      t.String({
        description:
          'Offset the session will be extended by when the user picks the remember me option. Default of 0 means that the remember me option will not be shown. (Format: hours=-1;minutes=-2;seconds=-3)',
      }),
    ),
    network_binding: t.Optional(NetworkBindingEnumSchema),
    geoip_binding: t.Optional(GeoipBindingEnumSchema),
    remember_device: t.Optional(
      t.String({
        description:
          'When set to a non-zero value, authentik will save a cookie with a longer expiry,to remember the device the user is logging in from. (Format: hours=-1;minutes=-2;seconds=-3)',
      }),
    ),
  },
  { description: 'UserLoginStage Serializer' },
)

export const PaginatedUserLoginStageListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(UserLoginStageSchema),
  autocomplete: AutocompleteSchema,
})

export const UserLogoutStageSchema = t.Object(
  {
    pk: t.Readonly(t.String({ format: 'uuid', title: 'Stage uuid', readOnly: true })),
    name: t.String(),
    component: t.Readonly(
      t.String({
        description: 'Get object type so that we know how to edit the object',
        readOnly: true,
      }),
    ),
    verbose_name: t.Readonly(
      t.String({ description: "Return object's verbose_name", readOnly: true }),
    ),
    verbose_name_plural: t.Readonly(
      t.String({ description: "Return object's plural verbose_name", readOnly: true }),
    ),
    meta_model_name: t.Readonly(
      t.String({ description: 'Return internal model name', readOnly: true }),
    ),
    flow_set: t.Readonly(t.Array(FlowSetSchema, { readOnly: true })),
  },
  { description: 'UserLogoutStage Serializer' },
)

export const PaginatedUserLogoutStageListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(UserLogoutStageSchema),
  autocomplete: AutocompleteSchema,
})

export const UserOAuthSourceConnectionSchema = t.Object(
  {
    pk: t.Readonly(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
    user: t.Readonly(t.Integer({ maximum: 9007199254740991, readOnly: true })),
    source: t.String({ format: 'uuid' }),
    source_obj: t.Readonly(SourceSchema),
    identifier: t.String(),
    created: t.Readonly(t.Date({ readOnly: true })),
    last_updated: t.Readonly(t.Date({ readOnly: true })),
    expires: t.Optional(t.Date()),
  },
  { description: 'User source connection' },
)

export const PaginatedUserOAuthSourceConnectionListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(UserOAuthSourceConnectionSchema),
  autocomplete: AutocompleteSchema,
})

export const PartialUserExpirationRuleSchema = t.Object(
  {
    pk: t.Readonly(t.String({ format: 'uuid', readOnly: true })),
    name: t.Readonly(t.String({ readOnly: true })),
  },
  { description: "Base serializer class which doesn't implement create/update methods" },
)

export const UserOffboardingSchema = t.Object(
  {
    id: t.Readonly(t.String({ format: 'uuid', readOnly: true })),
    user: t.Integer({ maximum: 9007199254740991 }),
    user_obj: t.Readonly(PartialUserSchema),
    scheduled_at: t.Date({
      description: 'Absolute time at which the offboarding action is executed.',
    }),
    action: t.Optional(OffboardingActionEnumSchema),
    revoke_sessions: t.Optional(
      t.Boolean({ description: "Revoke all of the user's sessions when offboarding." }),
    ),
    revoke_tokens: t.Optional(
      t.Boolean({ description: "Revoke all of the user's tokens when offboarding." }),
    ),
    status: t.Readonly(OffboardingStatusEnumSchema),
    created_by_obj: t.Readonly(PartialUserSchema),
    created_at: t.Readonly(t.Date({ readOnly: true })),
    executed_at: t.Readonly(t.Union([t.Date({ readOnly: true }), t.Null()])),
    rule: t.Readonly(t.Union([t.String({ format: 'uuid', readOnly: true }), t.Null()])),
    rule_obj: t.Readonly(PartialUserExpirationRuleSchema),
    generated: t.Readonly(t.Boolean({ readOnly: true })),
  },
  {
    description:
      'Mixin to validate that a valid enterprise license\nexists before allowing to save the object',
  },
)

export const PaginatedUserOffboardingListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(UserOffboardingSchema),
  autocomplete: AutocompleteSchema,
})

export const UserPlexSourceConnectionSchema = t.Object(
  {
    pk: t.Readonly(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
    user: t.Readonly(t.Integer({ maximum: 9007199254740991, readOnly: true })),
    source: t.String({ format: 'uuid' }),
    source_obj: t.Readonly(SourceSchema),
    identifier: t.String(),
    created: t.Readonly(t.Date({ readOnly: true })),
    last_updated: t.Readonly(t.Date({ readOnly: true })),
  },
  { description: 'User source connection' },
)

export const PaginatedUserPlexSourceConnectionListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(UserPlexSourceConnectionSchema),
  autocomplete: AutocompleteSchema,
})

export const UserSAMLSourceConnectionSchema = t.Object(
  {
    pk: t.Readonly(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
    user: t.Readonly(t.Integer({ maximum: 9007199254740991, readOnly: true })),
    source: t.String({ format: 'uuid' }),
    source_obj: t.Readonly(SourceSchema),
    identifier: t.String(),
    created: t.Readonly(t.Date({ readOnly: true })),
    last_updated: t.Readonly(t.Date({ readOnly: true })),
  },
  { description: 'User source connection' },
)

export const PaginatedUserSAMLSourceConnectionListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(UserSAMLSourceConnectionSchema),
  autocomplete: AutocompleteSchema,
})

export const UserSourceConnectionSchema = t.Object(
  {
    pk: t.Readonly(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
    user: t.Readonly(t.Integer({ maximum: 9007199254740991, readOnly: true })),
    source: t.String({ format: 'uuid' }),
    source_obj: t.Readonly(SourceSchema),
    identifier: t.String(),
    created: t.Readonly(t.Date({ readOnly: true })),
    last_updated: t.Readonly(t.Date({ readOnly: true })),
  },
  { description: 'User source connection' },
)

export const PaginatedUserSourceConnectionListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(UserSourceConnectionSchema),
  autocomplete: AutocompleteSchema,
})

export const UserTelegramSourceConnectionSchema = t.Object(
  {
    pk: t.Readonly(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
    user: t.Readonly(t.Integer({ maximum: 9007199254740991, readOnly: true })),
    source: t.String({ format: 'uuid' }),
    source_obj: t.Readonly(SourceSchema),
    identifier: t.String(),
    created: t.Readonly(t.Date({ readOnly: true })),
    last_updated: t.Readonly(t.Date({ readOnly: true })),
  },
  { description: 'User source connection' },
)

export const PaginatedUserTelegramSourceConnectionListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(UserTelegramSourceConnectionSchema),
  autocomplete: AutocompleteSchema,
})

export const UserCreationModeEnumSchema = t.UnionEnum(
  ['never_create', 'create_when_required', 'always_create'],
  { default: undefined },
)

export const UserWriteStageSchema = t.Object(
  {
    pk: t.Readonly(t.String({ format: 'uuid', title: 'Stage uuid', readOnly: true })),
    name: t.String(),
    component: t.Readonly(
      t.String({
        description: 'Get object type so that we know how to edit the object',
        readOnly: true,
      }),
    ),
    verbose_name: t.Readonly(
      t.String({ description: "Return object's verbose_name", readOnly: true }),
    ),
    verbose_name_plural: t.Readonly(
      t.String({ description: "Return object's plural verbose_name", readOnly: true }),
    ),
    meta_model_name: t.Readonly(
      t.String({ description: 'Return internal model name', readOnly: true }),
    ),
    flow_set: t.Readonly(t.Array(FlowSetSchema, { readOnly: true })),
    user_creation_mode: t.Optional(UserCreationModeEnumSchema),
    create_users_as_inactive: t.Optional(
      t.Boolean({ description: 'When set, newly created users are inactive and cannot login.' }),
    ),
    create_users_group: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'Optionally add newly created users to this group.',
        }),
        t.Null(),
      ]),
    ),
    user_type: t.Optional(UserTypeEnumSchema),
    user_path_template: t.Optional(t.String()),
  },
  { description: 'UserWriteStage Serializer' },
)

export const PaginatedUserWriteStageListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(UserWriteStageSchema),
  autocomplete: AutocompleteSchema,
})

export const WSFedSAMLVersionEnumSchema = t.UnionEnum(['1.1', '2.0'], { default: undefined })

export const WSFederationProviderSchema = t.Object(
  {
    pk: t.Readonly(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
    name: t.String(),
    authentication_flow: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description:
            'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
        }),
        t.Null(),
      ]),
    ),
    authorization_flow: t.String({
      format: 'uuid',
      description: 'Flow used when authorizing this provider.',
    }),
    invalidation_flow: t.String({
      format: 'uuid',
      description: 'Flow used ending the session from a provider.',
    }),
    property_mappings: t.Optional(t.Array(t.String({ format: 'uuid' }))),
    component: t.Readonly(
      t.String({
        description: 'Get object component so that we know how to edit the object',
        readOnly: true,
      }),
    ),
    assigned_application_slug: t.Readonly(
      t.Union([
        t.String({ description: 'Internal application name, used in URLs.', readOnly: true }),
        t.Null(),
      ]),
    ),
    assigned_application_name: t.Readonly(
      t.Union([t.String({ description: "Application's display Name.", readOnly: true }), t.Null()]),
    ),
    assigned_backchannel_application_slug: t.Readonly(
      t.Union([
        t.String({ description: 'Internal application name, used in URLs.', readOnly: true }),
        t.Null(),
      ]),
    ),
    assigned_backchannel_application_name: t.Readonly(
      t.Union([t.String({ description: "Application's display Name.", readOnly: true }), t.Null()]),
    ),
    verbose_name: t.Readonly(
      t.String({ description: "Return object's verbose_name", readOnly: true }),
    ),
    verbose_name_plural: t.Readonly(
      t.String({ description: "Return object's plural verbose_name", readOnly: true }),
    ),
    meta_model_name: t.Readonly(
      t.String({ description: 'Return internal model name', readOnly: true }),
    ),
    reply_url: t.String({ format: 'uri' }),
    wtrealm: t.String(),
    assertion_valid_not_before: t.Optional(
      t.String({
        description:
          'Assertion valid not before current time + this value (Format: hours=-1;minutes=-2;seconds=-3).',
      }),
    ),
    assertion_valid_not_on_or_after: t.Optional(
      t.String({
        description:
          'Assertion not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
      }),
    ),
    session_valid_not_on_or_after: t.Optional(
      t.String({
        description:
          'Session not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
      }),
    ),
    name_id_mapping: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          title: 'NameID Property Mapping',
          description:
            'Configure how the NameID value will be created. When left empty, the NameIDPolicy of the incoming request will be considered',
        }),
        t.Null(),
      ]),
    ),
    authn_context_class_ref_mapping: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          title: 'AuthnContextClassRef Property Mapping',
          description:
            'Configure how the AuthnContextClassRef value will be created. When left empty, the AuthnContextClassRef will be set based on which authentication methods the user used to authenticate.',
        }),
        t.Null(),
      ]),
    ),
    saml_version: t.Optional(WSFedSAMLVersionEnumSchema),
    digest_algorithm: t.Optional(DigestAlgorithmEnumSchema),
    signature_algorithm: t.Optional(SignatureAlgorithmEnumSchema),
    signing_kp: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          title: 'Signing Keypair',
          description: 'Keypair used to sign outgoing Responses going to the Service Provider.',
        }),
        t.Null(),
      ]),
    ),
    encryption_kp: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          title: 'Encryption Keypair',
          description:
            'When selected, incoming assertions are encrypted by the IdP using the public key of the encryption keypair. The assertion is decrypted by the SP using the the private key.',
        }),
        t.Null(),
      ]),
    ),
    encryption_algorithm: t.Optional(EncryptionAlgorithmEnumSchema),
    sign_assertion: t.Optional(t.Boolean()),
    sign_logout_request: t.Optional(t.Boolean()),
    default_name_id_policy: t.Optional(SAMLNameIDPolicyEnumSchema),
    url_download_metadata: t.Readonly(
      t.String({ description: 'Get metadata download URL', readOnly: true }),
    ),
    url_wsfed: t.Readonly(t.String({ description: 'Get WS-Fed url', readOnly: true })),
    url_issuer: t.Readonly(t.String({ description: 'Get Issuer/EntityID URL', readOnly: true })),
  },
  { description: 'WSFederationProvider Serializer' },
)

export const PaginatedWSFederationProviderListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(WSFederationProviderSchema),
  autocomplete: AutocompleteSchema,
})

export const WebAuthnDeviceSchema = t.Object(
  {
    pk: t.Readonly(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
    name: t.String({ maxLength: 200 }),
    created_on: t.Readonly(t.Date({ readOnly: true })),
    device_type: t.Readonly(t.Union([WebAuthnDeviceTypeSchema, t.Null()])),
    aaguid: t.Readonly(t.String({ readOnly: true })),
    user: t.Readonly(PartialUserSchema),
  },
  { description: 'Serializer for WebAuthn authenticator devices' },
)

export const PaginatedWebAuthnDeviceListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(WebAuthnDeviceSchema),
  autocomplete: AutocompleteSchema,
})

export const PaginatedWebAuthnDeviceTypeListSchema = t.Object({
  pagination: PaginationSchema,
  results: t.Array(WebAuthnDeviceTypeSchema),
  autocomplete: AutocompleteSchema,
})

export const PasswordExpiryPolicyRequestSchema = t.Object(
  {
    name: t.String({ minLength: 1 }),
    execution_logging: t.Optional(
      t.Boolean({
        description:
          'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
      }),
    ),
    days: t.Integer({ minimum: -2147483648, maximum: 2147483647 }),
    deny_only: t.Optional(t.Boolean()),
  },
  { description: 'Password Expiry Policy Serializer' },
)

export const PasswordPolicyRequestSchema = t.Object(
  {
    name: t.String({ minLength: 1 }),
    execution_logging: t.Optional(
      t.Boolean({
        description:
          'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
      }),
    ),
    password_field: t.Optional(
      t.String({
        minLength: 1,
        description: 'Field key to check, field keys defined in Prompt stages are available.',
      }),
    ),
    amount_digits: t.Optional(t.Integer({ minimum: 0, maximum: 2147483647 })),
    amount_uppercase: t.Optional(t.Integer({ minimum: 0, maximum: 2147483647 })),
    amount_lowercase: t.Optional(t.Integer({ minimum: 0, maximum: 2147483647 })),
    amount_symbols: t.Optional(t.Integer({ minimum: 0, maximum: 2147483647 })),
    length_min: t.Optional(t.Integer({ minimum: 0, maximum: 2147483647 })),
    symbol_charset: t.Optional(t.String({ minLength: 1 })),
    error_message: t.Optional(t.String()),
    check_static_rules: t.Optional(t.Boolean()),
    check_have_i_been_pwned: t.Optional(t.Boolean()),
    check_zxcvbn: t.Optional(t.Boolean()),
    hibp_allowed_count: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 2147483647,
        description: 'How many times the password hash is allowed to be on haveibeenpwned',
      }),
    ),
    zxcvbn_score_threshold: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 2147483647,
        description: 'If the zxcvbn score is equal or less than this value, the policy will fail.',
      }),
    ),
  },
  { description: 'Password Policy Serializer' },
)

export const PasswordStageRequestSchema = t.Object(
  {
    name: t.String({ minLength: 1 }),
    backends: t.Array(BackendsEnumSchema, {
      description: 'Selection of backends to test the password against.',
    }),
    configure_flow: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description:
            'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
        }),
        t.Null(),
      ]),
    ),
    failed_attempts_before_cancel: t.Optional(
      t.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "How many attempts a user has before the flow is canceled. This only cancels the flow, it does not lock the user's password.",
      }),
    ),
    failed_attempts_before_lockout: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 2147483647,
        description:
          "How many consecutive failed attempts lock the user's password until an administrator unlocks it. Set to 0 to never lock.",
      }),
    ),
    last_attempt_warning_message: t.Optional(
      t.String({
        description:
          'Warning shown when the user has one password attempt remaining. Leave blank to show no warning.',
      }),
    ),
    lockout_message: t.Optional(
      t.String({
        description:
          "Message shown when the user's password has been locked. Leave blank to show a generic authentication error.",
      }),
    ),
    allow_show_password: t.Optional(
      t.Boolean({
        description:
          "When enabled, provides a 'show password' button with the password input field.",
      }),
    ),
  },
  { description: 'PasswordStage Serializer' },
)

export const PatchedAccountLockdownStageRequestSchema = t.Object(
  {
    name: t.Optional(t.String({ minLength: 1 })),
    deactivate_user: t.Optional(
      t.Boolean({ description: 'Deactivate the user account (set is_active to False)' }),
    ),
    set_unusable_password: t.Optional(
      t.Boolean({ description: 'Set an unusable password for the user' }),
    ),
    delete_sessions: t.Optional(
      t.Boolean({ description: 'Delete all active sessions for the user' }),
    ),
    revoke_tokens: t.Optional(
      t.Boolean({
        description:
          'Revoke all tokens for the user (API, app password, recovery, verification, OAuth)',
      }),
    ),
    self_service_completion_flow: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description:
            "Flow to redirect users to after self-service lockdown. This flow should not require authentication since the user's session is deleted.",
        }),
        t.Null(),
      ]),
    ),
  },
  { description: 'AccountLockdownStage Serializer' },
)

export const PatchedAgentConnectorRequestSchema = t.Object({
  connector_uuid: t.Optional(t.String({ format: 'uuid' })),
  name: t.Optional(t.String({ minLength: 1 })),
  enabled: t.Optional(t.Boolean()),
  snapshot_expiry: t.Optional(t.String({ minLength: 1 })),
  auth_session_duration: t.Optional(t.String({ minLength: 1 })),
  auth_terminate_session_on_expiry: t.Optional(t.Boolean()),
  refresh_interval: t.Optional(t.String({ minLength: 1 })),
  authorization_flow: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
  nss_uid_offset: t.Optional(t.Integer({ minimum: 0, maximum: 2147483647 })),
  nss_gid_offset: t.Optional(t.Integer({ minimum: 0, maximum: 2147483647 })),
  challenge_key: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
  challenge_idle_timeout: t.Optional(t.String({ minLength: 1 })),
  challenge_trigger_check_in: t.Optional(t.Boolean()),
  jwt_federation_providers: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
})

export const PatchedAgentRequestSchema = t.Object(
  {
    username: t.Optional(
      t.String({
        pattern: '^[\\w.@+-]+$',
        minLength: 1,
        maxLength: 150,
        description: 'Required. 150 characters or fewer. Letters, digits and @/./+/-/_ only.',
      }),
    ),
    name: t.Optional(t.String({ minLength: 1, description: "User's display name." })),
    is_active: t.Optional(
      t.Boolean({
        title: 'Active',
        description:
          'Designates whether this user should be treated as active. Unselect this instead of deleting accounts.',
      }),
    ),
    last_login: t.Optional(t.Union([t.Date(), t.Null()])),
    email: t.Optional(t.String({ format: 'email', maxLength: 254, title: 'Email address' })),
    attributes: t.Optional(t.Record(t.String(), t.Unknown())),
    expiring: t.Optional(t.Boolean()),
    expires: t.Optional(t.Union([t.Date(), t.Null()])),
  },
  {
    description:
      'Mixin to validate that a valid enterprise license\nexists before allowing to save the object',
  },
)

export const PatchedAppleIndependentSecureEnclaveRequestSchema = t.Object({
  uuid: t.Optional(t.String({ format: 'uuid' })),
  user: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'The user that this device belongs to.' }),
  ),
  apple_secure_enclave_key: t.Optional(t.String({ minLength: 1 })),
  apple_enclave_key_id: t.Optional(t.String({ minLength: 1 })),
  device_type: t.Optional(t.String({ minLength: 1 })),
})

export const PatchedApplicationEntitlementRequestSchema = t.Object(
  {
    name: t.Optional(t.String({ minLength: 1 })),
    app: t.Optional(t.String({ format: 'uuid' })),
    attributes: t.Optional(t.Record(t.String(), t.Unknown())),
  },
  { description: 'ApplicationEntitlement Serializer' },
)

export const PatchedApplicationRequestSchema = t.Object(
  {
    name: t.Optional(t.String({ minLength: 1, description: "Application's display Name." })),
    slug: t.Optional(
      t.String({
        pattern: '^[-a-zA-Z0-9_]+$',
        minLength: 1,
        description: 'Internal application name, used in URLs.',
      }),
    ),
    provider: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    backchannel_providers: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
    open_in_new_tab: t.Optional(
      t.Boolean({ description: 'Open launch URL in a new browser tab or window.' }),
    ),
    meta_launch_url: t.Optional(t.String({ format: 'uri' })),
    meta_icon: t.Optional(t.String()),
    meta_description: t.Optional(t.String()),
    meta_publisher: t.Optional(t.String()),
    policy_engine_mode: t.Optional(PolicyEngineModeSchema),
    group: t.Optional(t.String()),
    meta_hide: t.Optional(
      t.Boolean({ description: "Hide this application from the user's My applications page." }),
    ),
  },
  { description: 'Application Serializer' },
)

export const PatchedAuthenticatorDuoStageRequestSchema = t.Object(
  {
    name: t.Optional(t.String({ minLength: 1 })),
    configure_flow: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description:
            'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
        }),
        t.Null(),
      ]),
    ),
    friendly_name: t.Optional(t.String()),
    client_id: t.Optional(t.String({ minLength: 1 })),
    client_secret: t.Optional(t.String({ minLength: 1, writeOnly: true })),
    api_hostname: t.Optional(t.String({ minLength: 1 })),
    admin_integration_key: t.Optional(t.String()),
    admin_secret_key: t.Optional(t.String({ writeOnly: true })),
  },
  { description: 'AuthenticatorDuoStage Serializer' },
)

export const PatchedAuthenticatorEmailStageRequestSchema = t.Object(
  {
    name: t.Optional(t.String({ minLength: 1 })),
    configure_flow: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description:
            'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
        }),
        t.Null(),
      ]),
    ),
    friendly_name: t.Optional(t.String()),
    use_global_settings: t.Optional(
      t.Boolean({
        description:
          'When enabled, global Email connection settings will be used and connection settings below will be ignored.',
      }),
    ),
    host: t.Optional(t.String({ minLength: 1 })),
    port: t.Optional(t.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    username: t.Optional(t.String()),
    password: t.Optional(t.String({ writeOnly: true })),
    use_tls: t.Optional(t.Boolean()),
    use_ssl: t.Optional(t.Boolean()),
    timeout: t.Optional(t.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    from_address: t.Optional(t.String({ format: 'email', minLength: 1, maxLength: 254 })),
    subject: t.Optional(t.String({ minLength: 1 })),
    token_expiry: t.Optional(
      t.String({
        minLength: 1,
        description: 'Time the token sent is valid (Format: hours=3,minutes=17,seconds=300).',
      }),
    ),
    template: t.Optional(t.String({ minLength: 1 })),
  },
  { description: 'AuthenticatorEmailStage Serializer' },
)

export const PatchedAuthenticatorEndpointGDTCStageRequestSchema = t.Object(
  {
    name: t.Optional(t.String({ minLength: 1 })),
    configure_flow: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description:
            'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
        }),
        t.Null(),
      ]),
    ),
    friendly_name: t.Optional(t.String()),
    credentials: t.Optional(t.Record(t.String(), t.Unknown())),
  },
  { description: 'AuthenticatorEndpointGDTCStage Serializer' },
)

export const PatchedAuthenticatorSMSStageRequestSchema = t.Object(
  {
    name: t.Optional(t.String({ minLength: 1 })),
    configure_flow: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description:
            'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
        }),
        t.Null(),
      ]),
    ),
    friendly_name: t.Optional(t.String()),
    provider: t.Optional(ProviderEnumSchema),
    from_number: t.Optional(t.String({ minLength: 1 })),
    account_sid: t.Optional(t.String({ minLength: 1 })),
    auth: t.Optional(t.String({ minLength: 1, writeOnly: true })),
    auth_password: t.Optional(t.String({ writeOnly: true })),
    auth_type: t.Optional(AuthTypeEnumSchema),
    verify_only: t.Optional(
      t.Boolean({
        description:
          'When enabled, the Phone number is only used during enrollment to verify the users authenticity. Only a hash of the phone number is saved to ensure it is not reused in the future.',
      }),
    ),
    mapping: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'Optionally modify the payload being sent to custom providers.',
        }),
        t.Null(),
      ]),
    ),
  },
  { description: 'AuthenticatorSMSStage Serializer' },
)

export const PatchedAuthenticatorStaticStageRequestSchema = t.Object(
  {
    name: t.Optional(t.String({ minLength: 1 })),
    configure_flow: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description:
            'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
        }),
        t.Null(),
      ]),
    ),
    friendly_name: t.Optional(t.String()),
    token_count: t.Optional(t.Integer({ minimum: 0, maximum: 2147483647 })),
    token_length: t.Optional(t.Integer({ minimum: 0, maximum: 100 })),
  },
  { description: 'AuthenticatorStaticStage Serializer' },
)

export const PatchedAuthenticatorTOTPStageRequestSchema = t.Object(
  {
    name: t.Optional(t.String({ minLength: 1 })),
    configure_flow: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description:
            'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
        }),
        t.Null(),
      ]),
    ),
    friendly_name: t.Optional(t.String()),
    digits: t.Optional(DigitsEnumSchema),
  },
  { description: 'AuthenticatorTOTPStage Serializer' },
)

export const PatchedAuthenticatorValidateStageRequestSchema = t.Object(
  {
    name: t.Optional(t.String({ minLength: 1 })),
    not_configured_action: t.Optional(NotConfiguredActionEnumSchema),
    device_classes: t.Optional(
      t.Array(DeviceClassesEnumSchema, {
        description: 'Device classes which can be used to authenticate',
      }),
    ),
    configuration_stages: t.Optional(
      t.Array(t.String({ format: 'uuid' }), {
        description:
          "Stages used to configure Authenticator when user doesn't have any compatible devices. After this configuration Stage passes, the user is not prompted again.",
      }),
    ),
    last_auth_threshold: t.Optional(
      t.String({
        minLength: 1,
        description:
          "If any of the user's device has been used within this threshold, this stage will be skipped",
      }),
    ),
    webauthn_user_verification: t.Optional(UserVerificationEnumSchema),
    webauthn_hints: t.Optional(t.Array(WebAuthnHintEnumSchema)),
    webauthn_additional_accepted_origins: t.Optional(
      t.Array(t.String({ minLength: 1 }), {
        description: 'Additional trusted origins for WebAuthn authentication. Matched exactly.',
      }),
    ),
    webauthn_allowed_device_types: t.Optional(t.Array(t.String({ format: 'uuid' }))),
    email_otp_throttling_factor: t.Optional(t.Number({ format: 'double' })),
    sms_otp_throttling_factor: t.Optional(t.Number({ format: 'double' })),
    totp_otp_throttling_factor: t.Optional(t.Number({ format: 'double' })),
    static_otp_throttling_factor: t.Optional(t.Number({ format: 'double' })),
  },
  { description: 'AuthenticatorValidateStage Serializer' },
)

export const PatchedAuthenticatorWebAuthnStageRequestSchema = t.Object(
  {
    name: t.Optional(t.String({ minLength: 1 })),
    configure_flow: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description:
            'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
        }),
        t.Null(),
      ]),
    ),
    friendly_name: t.Optional(t.String()),
    user_verification: t.Optional(UserVerificationEnumSchema),
    authenticator_attachment: t.Optional(t.Union([AuthenticatorAttachmentEnumSchema, t.Null()])),
    resident_key_requirement: t.Optional(UserVerificationEnumSchema),
    hints: t.Optional(t.Array(WebAuthnHintEnumSchema)),
    additional_accepted_origins: t.Optional(
      t.Array(t.String({ minLength: 1 }), {
        description: 'Additional trusted origins for WebAuthn registration. Matched exactly.',
      }),
    ),
    device_type_restrictions: t.Optional(t.Array(t.String({ format: 'uuid' }))),
    max_attempts: t.Optional(t.Integer({ minimum: 0, maximum: 2147483647 })),
  },
  { description: 'AuthenticatorWebAuthnStage Serializer' },
)

export const PatchedBlueprintInstanceRequestSchema = t.Object(
  {
    name: t.Optional(t.String({ minLength: 1 })),
    path: t.Optional(t.String({ default: '' })),
    context: t.Optional(t.Record(t.String(), t.Unknown())),
    enabled: t.Optional(t.Boolean()),
    content: t.Optional(t.String()),
  },
  { description: 'Info about a single blueprint instance file' },
)

export const PatchedBrandRequestSchema = t.Object(
  {
    domain: t.Optional(
      t.String({
        minLength: 1,
        description:
          'Domain that activates this brand. Can be a superset, i.e. `a.b` for `aa.b` and `ba.b`',
      }),
    ),
    default: t.Optional(t.Boolean()),
    branding_title: t.Optional(t.String({ minLength: 1 })),
    branding_logo: t.Optional(t.String({ minLength: 1 })),
    branding_favicon: t.Optional(t.String({ minLength: 1 })),
    branding_custom_css: t.Optional(t.String()),
    branding_default_flow_background: t.Optional(t.String({ minLength: 1 })),
    branding_map_tiles: t.Optional(
      t.String({
        description:
          'URL template for the vector tile source used by the events map. Supports XYZ templates with {z}, {x} and {y} placeholders, or pmtiles:// archive URLs. When empty, the frontend uses the bundled hexworld basemap. This value is part of the brand information served to unauthenticated clients; do not embed API keys or other credentials in it.',
      }),
    ),
    flow_authentication: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
    flow_user_switch: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
    flow_invalidation: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
    flow_recovery: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
    flow_unenrollment: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
    flow_user_settings: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
    flow_device_code: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
    flow_lockdown: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
    flow_request: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
    default_application: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description:
            'When set, external users will be redirected to this application after authenticating.',
        }),
        t.Null(),
      ]),
    ),
    web_certificate: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'Web Certificate used by the authentik Core webserver.',
        }),
        t.Null(),
      ]),
    ),
    client_certificates: t.Optional(
      t.Array(t.String({ format: 'uuid' }), {
        description: 'Certificates used for client authentication.',
      }),
    ),
    attributes: t.Optional(t.Record(t.String(), t.Unknown())),
  },
  { description: 'Brand Serializer' },
)

export const PatchedCaptchaStageRequestSchema = t.Object(
  {
    name: t.Optional(t.String({ minLength: 1 })),
    public_key: t.Optional(
      t.String({ minLength: 1, description: 'Public key, acquired your captcha Provider.' }),
    ),
    private_key: t.Optional(
      t.String({
        minLength: 1,
        description: 'Private key, acquired your captcha Provider.',
        writeOnly: true,
      }),
    ),
    js_url: t.Optional(t.String({ minLength: 1 })),
    api_url: t.Optional(t.String({ minLength: 1 })),
    request_content_type: t.Optional(RequestContentTypeEnumSchema),
    interactive: t.Optional(t.Boolean()),
    score_min_threshold: t.Optional(t.Number({ format: 'double' })),
    score_max_threshold: t.Optional(t.Number({ format: 'double' })),
    error_on_invalid_score: t.Optional(
      t.Boolean({
        description:
          'When enabled and the received captcha score is outside of the given threshold, the stage will show an error message. When not enabled, the flow will continue, but the data from the captcha will be available in the context for policy decisions',
      }),
    ),
  },
  { description: 'CaptchaStage Serializer' },
)

export const PatchedCertificateKeyPairRequestSchema = t.Object(
  {
    name: t.Optional(t.String({ minLength: 1 })),
    certificate_data: t.Optional(
      t.String({ minLength: 1, description: 'PEM-encoded Certificate data', writeOnly: true }),
    ),
    key_data: t.Optional(
      t.String({
        description:
          'Optional Private Key. If this is set, you can use this keypair for encryption.',
        writeOnly: true,
      }),
    ),
  },
  { description: 'CertificateKeyPair Serializer' },
)

export const PatchedConnectionTokenRequestSchema = t.Object(
  {
    pk: t.Optional(t.String({ format: 'uuid', title: 'Connection token uuid' })),
    provider: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    device: t.Optional(t.String({ format: 'uuid' })),
  },
  { description: 'ConnectionToken Serializer' },
)

export const PatchedConsentStageRequestSchema = t.Object(
  {
    name: t.Optional(t.String({ minLength: 1 })),
    mode: t.Optional(ConsentModeEnumSchema),
    consent_expire_in: t.Optional(
      t.String({
        minLength: 1,
        title: 'Consent expires in',
        description: 'Offset after which consent expires. (Format: hours=1;minutes=2;seconds=3).',
      }),
    ),
  },
  { description: 'ConsentStage Serializer' },
)

export const PatchedCustomPermissionRequestSchema = t.Object({
  codename: t.Optional(t.String({ minLength: 1, maxLength: 100 })),
  name: t.Optional(t.String({ minLength: 1, maxLength: 255 })),
  model: t.Optional(t.String({ minLength: 1 })),
})

export const PatchedDenyStageRequestSchema = t.Object(
  { name: t.Optional(t.String({ minLength: 1 })), deny_message: t.Optional(t.String()) },
  { description: 'DenyStage Serializer' },
)

export const PatchedDeviceAccessGroupRequestSchema = t.Object({
  name: t.Optional(t.String({ minLength: 1 })),
  attributes: t.Optional(t.Record(t.String(), t.Unknown())),
})

export const PatchedDeviceUserBindingRequestSchema = t.Object(
  {
    policy: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
    group: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
    user: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    target: t.Optional(t.String({ format: 'uuid' })),
    negate: t.Optional(
      t.Boolean({ description: 'Negates the outcome of the policy. Messages are unaffected.' }),
    ),
    enabled: t.Optional(t.Boolean()),
    dry_run: t.Optional(t.Boolean({ description: 'Execute the policy but ignore its result.' })),
    order: t.Optional(t.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    timeout: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 2147483647,
        description: 'Timeout after which Policy execution is terminated.',
      }),
    ),
    failure_result: t.Optional(t.Boolean({ description: 'Result if the Policy execution fails.' })),
    is_primary: t.Optional(t.Boolean()),
  },
  { description: 'PolicyBinding Serializer' },
)

export const PatchedDockerServiceConnectionRequestSchema = t.Object(
  {
    name: t.Optional(t.String({ minLength: 1 })),
    local: t.Optional(
      t.Boolean({
        description:
          'If enabled, use the local connection. Required Docker socket/Kubernetes Integration',
      }),
    ),
    url: t.Optional(
      t.String({
        minLength: 1,
        description:
          "Can be in the format of 'unix://<path>' when connecting to a local docker daemon, or 'https://<hostname>:2376' when connecting to a remote system.",
      }),
    ),
    tls_verification: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description:
            "CA which the endpoint's Certificate is verified against. Can be left empty for no validation.",
        }),
        t.Null(),
      ]),
    ),
    tls_authentication: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description:
            'Certificate/Key used for authentication. Can be left empty for no authentication.',
        }),
        t.Null(),
      ]),
    ),
  },
  { description: 'DockerServiceConnection Serializer' },
)

export const PatchedDummyPolicyRequestSchema = t.Object(
  {
    name: t.Optional(t.String({ minLength: 1 })),
    execution_logging: t.Optional(
      t.Boolean({
        description:
          'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
      }),
    ),
    result: t.Optional(t.Boolean()),
    wait_min: t.Optional(t.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    wait_max: t.Optional(t.Integer({ minimum: -2147483648, maximum: 2147483647 })),
  },
  { description: 'Dummy Policy Serializer' },
)

export const PatchedDummyStageRequestSchema = t.Object(
  { name: t.Optional(t.String({ minLength: 1 })), throw_error: t.Optional(t.Boolean()) },
  { description: 'DummyStage Serializer' },
)

export const PatchedDuoDeviceRequestSchema = t.Object(
  {
    name: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 64,
        description: 'The human-readable name of this device.',
      }),
    ),
  },
  { description: 'Serializer for Duo authenticator devices' },
)

export const PatchedEmailDeviceRequestSchema = t.Object(
  {
    name: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 64,
        description: 'The human-readable name of this device.',
      }),
    ),
  },
  { description: 'Serializer for email authenticator devices' },
)

export const PatchedEmailStageRequestSchema = t.Object(
  {
    name: t.Optional(t.String({ minLength: 1 })),
    use_global_settings: t.Optional(
      t.Boolean({
        description:
          'When enabled, global Email connection settings will be used and connection settings below will be ignored.',
      }),
    ),
    host: t.Optional(t.String({ minLength: 1 })),
    port: t.Optional(t.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    username: t.Optional(t.String()),
    password: t.Optional(t.String({ writeOnly: true })),
    use_tls: t.Optional(t.Boolean()),
    use_ssl: t.Optional(t.Boolean()),
    timeout: t.Optional(t.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    from_address: t.Optional(t.String({ format: 'email', minLength: 1, maxLength: 254 })),
    token_expiry: t.Optional(
      t.String({
        minLength: 1,
        description: 'Time the token sent is valid (Format: hours=3,minutes=17,seconds=300).',
      }),
    ),
    subject: t.Optional(t.String({ minLength: 1 })),
    template: t.Optional(t.String({ minLength: 1 })),
    activate_user_on_success: t.Optional(
      t.Boolean({ description: 'Activate users upon completion of stage.' }),
    ),
    recovery_max_attempts: t.Optional(t.Integer({ minimum: 0, maximum: 2147483647 })),
    recovery_cache_timeout: t.Optional(
      t.String({
        minLength: 1,
        description:
          'The time window used to count recent account recovery attempts. If the number of attempts exceed recovery_max_attempts within this period, further attempts will be rate-limited. (Format: hours=1;minutes=2;seconds=3).',
      }),
    ),
  },
  { description: 'EmailStage Serializer' },
)

export const PatchedEndpointDeviceRequestSchema = t.Object({
  device_uuid: t.Optional(t.String({ format: 'uuid' })),
  name: t.Optional(t.String({ minLength: 1 })),
  access_group: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
  access_group_obj: t.Optional(DeviceAccessGroupRequestSchema),
  expiring: t.Optional(t.Boolean()),
  expires: t.Optional(t.Union([t.Date(), t.Null()])),
  attributes: t.Optional(t.Record(t.String(), t.Unknown())),
  rac: t.Optional(t.Union([RACConnectionOverrideRequestSchema, t.Null()])),
})

export const PatchedEndpointStageRequestSchema = t.Object(
  {
    name: t.Optional(t.String({ minLength: 1 })),
    connector: t.Optional(t.String({ format: 'uuid' })),
    mode: t.Optional(StageModeEnumSchema),
  },
  { description: 'EndpointStage Serializer' },
)

export const PatchedEnrollmentTokenRequestSchema = t.Object({
  device_group: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
  connector: t.Optional(t.String({ format: 'uuid' })),
  name: t.Optional(t.String({ minLength: 1 })),
  expiring: t.Optional(t.Boolean()),
  expires: t.Optional(t.Union([t.Date(), t.Null()])),
})

export const PatchedEventMatcherPolicyRequestSchema = t.Object(
  {
    name: t.Optional(t.String({ minLength: 1 })),
    execution_logging: t.Optional(
      t.Boolean({
        description:
          'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
      }),
    ),
    action: t.Optional(t.Union([EventActionsSchema, t.Null()])),
    client_ip: t.Optional(
      t.Union([
        t.String({
          minLength: 1,
          description:
            "Matches Event's Client IP (strict matching, for network matching use an Expression Policy)",
        }),
        t.Null(),
      ]),
    ),
    app: t.Optional(t.Union([AppEnumSchema, t.Null()])),
    model: t.Optional(t.Union([ModelEnumSchema, t.Null()])),
    query: t.Optional(t.Union([t.String({ minLength: 1 }), t.Null()])),
  },
  { description: 'Event Matcher Policy Serializer' },
)

export const PatchedEventRequestSchema = t.Object(
  {
    user: t.Optional(t.Record(t.String(), t.Unknown())),
    action: t.Optional(EventActionsSchema),
    app: t.Optional(t.String({ minLength: 1 })),
    context: t.Optional(t.Record(t.String(), t.Unknown())),
    client_ip: t.Optional(t.Union([t.String({ minLength: 1 }), t.Null()])),
    expires: t.Optional(t.Date()),
    brand: t.Optional(t.Record(t.String(), t.Unknown())),
  },
  { description: 'Event Serializer' },
)

export const PatchedExpressionPolicyRequestSchema = t.Object(
  {
    name: t.Optional(t.String({ minLength: 1 })),
    execution_logging: t.Optional(
      t.Boolean({
        description:
          'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
      }),
    ),
    expression: t.Optional(t.String({ minLength: 1 })),
  },
  { description: 'Group Membership Policy Serializer' },
)

export const PatchedFleetConnectorRequestSchema = t.Object(
  {
    connector_uuid: t.Optional(t.String({ format: 'uuid' })),
    name: t.Optional(t.String({ minLength: 1 })),
    enabled: t.Optional(t.Boolean()),
    url: t.Optional(t.String({ format: 'uri', minLength: 1, maxLength: 200 })),
    token: t.Optional(t.String({ minLength: 1, writeOnly: true })),
    headers_mapping: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description:
            'Configure additional headers to be sent. Mapping should return a dictionary of key-value pairs',
        }),
        t.Null(),
      ]),
    ),
    map_users: t.Optional(t.Boolean()),
    map_teams_access_group: t.Optional(t.Boolean()),
  },
  { description: 'FleetConnector Serializer' },
)

export const PatchedFlowRequestSchema = t.Object(
  {
    name: t.Optional(t.String({ minLength: 1 })),
    slug: t.Optional(
      t.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, description: 'Visible in the URL.' }),
    ),
    title: t.Optional(t.String({ minLength: 1, description: 'Shown as the Title in Flow pages.' })),
    designation: t.Optional(FlowDesignationEnumSchema),
    background: t.Optional(t.String({ description: 'Background shown during execution' })),
    policy_engine_mode: t.Optional(PolicyEngineModeSchema),
    compatibility_mode: t.Optional(
      t.Boolean({
        description:
          'Enable compatibility mode, increases compatibility with password managers on mobile devices.',
      }),
    ),
    layout: t.Optional(FlowLayoutEnumSchema),
    denied_action: t.Optional(DeniedActionEnumSchema),
    authentication: t.Optional(AuthenticationEnumSchema),
  },
  { description: 'Flow Serializer' },
)

export const PatchedFlowStageBindingRequestSchema = t.Object(
  {
    target: t.Optional(t.String({ format: 'uuid' })),
    stage: t.Optional(t.String({ format: 'uuid' })),
    evaluate_on_plan: t.Optional(
      t.Boolean({ description: 'Evaluate policies during the Flow planning process.' }),
    ),
    re_evaluate_policies: t.Optional(
      t.Boolean({ description: 'Evaluate policies when the Stage is presented to the user.' }),
    ),
    order: t.Optional(t.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    policy_engine_mode: t.Optional(PolicyEngineModeSchema),
    invalid_response_action: t.Optional(InvalidResponseActionEnumSchema),
  },
  { description: 'FlowStageBinding Serializer' },
)

export const PatchedGeoIPPolicyRequestSchema = t.Object(
  {
    name: t.Optional(t.String({ minLength: 1 })),
    execution_logging: t.Optional(
      t.Boolean({
        description:
          'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
      }),
    ),
    asns: t.Optional(t.Array(t.Integer({ minimum: -2147483648, maximum: 2147483647 }))),
    countries: t.Optional(t.Array(CountryCodeEnumSchema, { maxItems: 249 })),
    check_history_distance: t.Optional(t.Boolean()),
    history_max_distance_km: t.Optional(
      t.Integer({ format: 'int64', minimum: 0, maximum: 9223372036854776000 }),
    ),
    distance_tolerance_km: t.Optional(t.Integer({ minimum: 0, maximum: 2147483647 })),
    history_login_count: t.Optional(t.Integer({ minimum: 0, maximum: 2147483647 })),
    check_impossible_travel: t.Optional(t.Boolean()),
    impossible_tolerance_km: t.Optional(t.Integer({ minimum: 0, maximum: 2147483647 })),
  },
  { description: 'GeoIP Policy Serializer' },
)

export const PatchedGoogleChromeConnectorRequestSchema = t.Object(
  {
    connector_uuid: t.Optional(t.String({ format: 'uuid' })),
    name: t.Optional(t.String({ minLength: 1 })),
    enabled: t.Optional(t.Boolean()),
    credentials: t.Optional(t.Record(t.String(), t.Unknown())),
  },
  { description: 'GoogleChromeConnector Serializer' },
)

export const PatchedGoogleEndpointDeviceRequestSchema = t.Object(
  {
    pk: t.Optional(t.String({ format: 'uuid', title: 'Uuid' })),
    name: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 64,
        description: 'The human-readable name of this device.',
      }),
    ),
  },
  { description: 'Serializer for Endpoint authenticator devices' },
)

export const PatchedGoogleWorkspaceProviderMappingRequestSchema = t.Object(
  {
    managed: t.Optional(
      t.Union([
        t.String({
          minLength: 1,
          title: 'Managed by authentik',
          description:
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
        }),
        t.Null(),
      ]),
    ),
    name: t.Optional(t.String({ minLength: 1 })),
    expression: t.Optional(t.String({ minLength: 1 })),
  },
  { description: 'GoogleWorkspaceProviderMapping Serializer' },
)

export const PatchedGoogleWorkspaceProviderRequestSchema = t.Object(
  {
    name: t.Optional(t.String({ minLength: 1 })),
    property_mappings: t.Optional(t.Array(t.String({ format: 'uuid' }))),
    property_mappings_group: t.Optional(
      t.Array(t.String({ format: 'uuid' }), {
        description: 'Property mappings used for group creation/updating.',
      }),
    ),
    delegated_subject: t.Optional(t.String({ format: 'email', minLength: 1, maxLength: 254 })),
    credentials: t.Optional(t.Record(t.String(), t.Unknown())),
    scopes: t.Optional(t.String({ minLength: 1 })),
    exclude_users_service_account: t.Optional(t.Boolean()),
    group_filters: t.Optional(
      t.Array(t.String({ format: 'uuid' }), {
        description: 'Group filters used to define sync-scope for groups.',
      }),
    ),
    user_delete_action: t.Optional(OutgoingSyncDeleteActionSchema),
    group_delete_action: t.Optional(OutgoingSyncDeleteActionSchema),
    default_group_email_domain: t.Optional(t.String({ minLength: 1 })),
    sync_page_size: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 2147483647,
        description: 'Controls the number of objects synced in a single task',
      }),
    ),
    sync_page_timeout: t.Optional(
      t.String({ minLength: 1, description: 'Timeout for synchronization of a single page' }),
    ),
    dry_run: t.Optional(
      t.Boolean({
        description:
          'When enabled, provider will not modify or create objects in the remote system.',
      }),
    ),
    discovery_enabled: t.Optional(
      t.Boolean({
        description:
          'When enabled, authentik will attempt to discover existing resources in the remote system.',
      }),
    ),
  },
  { description: 'GoogleWorkspaceProvider Serializer' },
)

export const PatchedGrantRequestFulfillRequestSchema = t.Object(
  { data: t.Optional(t.Record(t.String(), t.Unknown())), status: t.Optional(RequestStatusSchema) },
  { description: "Base serializer class which doesn't implement create/update methods" },
)

export const PatchedGroupKerberosSourceConnectionRequestSchema = t.Object(
  {
    source: t.Optional(t.String({ format: 'uuid' })),
    identifier: t.Optional(t.String({ minLength: 1 })),
  },
  { description: 'Group Source Connection' },
)

export const PatchedGroupLDAPSourceConnectionRequestSchema = t.Object(
  {
    source: t.Optional(t.String({ format: 'uuid' })),
    identifier: t.Optional(t.String({ minLength: 1 })),
  },
  { description: 'Group Source Connection' },
)

export const PatchedGroupOAuthSourceConnectionRequestSchema = t.Object(
  {
    source: t.Optional(t.String({ format: 'uuid' })),
    identifier: t.Optional(t.String({ minLength: 1 })),
  },
  { description: 'Group Source Connection' },
)

export const PatchedGroupPlexSourceConnectionRequestSchema = t.Object(
  {
    source: t.Optional(t.String({ format: 'uuid' })),
    identifier: t.Optional(t.String({ minLength: 1 })),
  },
  { description: 'Group Source Connection' },
)

export const PatchedGroupRequestSchema = t.Object(
  {
    name: t.Optional(t.String({ minLength: 1 })),
    is_superuser: t.Optional(
      t.Boolean({ description: 'Users added to this group will be superusers.' }),
    ),
    parents: t.Optional(t.Array(t.String({ format: 'uuid' }))),
    users: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
    attributes: t.Optional(t.Record(t.String(), t.Unknown())),
    roles: t.Optional(t.Array(t.String({ format: 'uuid' }))),
  },
  { description: 'Group Serializer' },
)

export const PatchedGroupSAMLSourceConnectionRequestSchema = t.Object(
  {
    source: t.Optional(t.String({ format: 'uuid' })),
    identifier: t.Optional(t.String({ minLength: 1 })),
  },
  { description: 'Group Source Connection' },
)

export const PatchedGroupSourceConnectionRequestSchema = t.Object(
  {
    source: t.Optional(t.String({ format: 'uuid' })),
    identifier: t.Optional(t.String({ minLength: 1 })),
  },
  { description: 'Group Source Connection' },
)

export const PatchedGroupTelegramSourceConnectionRequestSchema = t.Object(
  {
    source: t.Optional(t.String({ format: 'uuid' })),
    identifier: t.Optional(t.String({ minLength: 1 })),
  },
  { description: 'Group Source Connection' },
)

export const PatchedIdentificationStageRequestSchema = t.Object(
  {
    name: t.Optional(t.String({ minLength: 1 })),
    user_fields: t.Optional(
      t.Array(UserFieldsEnumSchema, {
        description:
          'Fields of the user object to match against. (Hold shift to select multiple options)',
      }),
    ),
    password_stage: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description:
            'When set, shows a password field, instead of showing the password field as separate step.',
        }),
        t.Null(),
      ]),
    ),
    captcha_stage: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description:
            'When set, adds functionality exactly like a Captcha stage, but baked into the Identification stage.',
        }),
        t.Null(),
      ]),
    ),
    case_insensitive_matching: t.Optional(
      t.Boolean({
        description: 'When enabled, user fields are matched regardless of their casing.',
      }),
    ),
    show_matched_user: t.Optional(
      t.Boolean({
        description:
          "When a valid username/email has been entered, and this option is enabled, the user's username and avatar will be shown. Otherwise, the text that the user entered will be shown",
      }),
    ),
    enrollment_flow: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'Optional enrollment flow, which is linked at the bottom of the page.',
        }),
        t.Null(),
      ]),
    ),
    recovery_flow: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'Optional recovery flow, which is linked at the bottom of the page.',
        }),
        t.Null(),
      ]),
    ),
    passwordless_flow: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'Optional passwordless flow, which is linked at the bottom of the page.',
        }),
        t.Null(),
      ]),
    ),
    sources: t.Optional(
      t.Array(t.String({ format: 'uuid' }), {
        description: 'Specify which sources should be shown.',
      }),
    ),
    show_source_labels: t.Optional(t.Boolean()),
    pretend_user_exists: t.Optional(
      t.Boolean({
        description:
          'When enabled, the stage will succeed and continue even when incorrect user info is entered.',
      }),
    ),
    enable_remember_me: t.Optional(
      t.Boolean({
        description:
          "Show the user the 'Remember me on this device' toggle, allowing repeat users to skip straight to entering their password.",
      }),
    ),
    webauthn_stage: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description:
            'When set, and conditional WebAuthn is available, allow the user to use their passkey as a first factor.',
        }),
        t.Null(),
      ]),
    ),
  },
  { description: 'IdentificationStage Serializer' },
)

export const PatchedInitialPermissionsRequestSchema = t.Object(
  {
    name: t.Optional(t.String({ minLength: 1, maxLength: 150 })),
    role: t.Optional(t.String({ format: 'uuid' })),
    permissions: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
  },
  { description: 'InitialPermissions serializer' },
)

export const PatchedInvitationRequestSchema = t.Object(
  {
    name: t.Optional(t.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1 })),
    expires: t.Optional(t.Union([t.Date(), t.Null()])),
    fixed_data: t.Optional(t.Record(t.String(), t.Unknown())),
    single_use: t.Optional(
      t.Boolean({ description: 'When enabled, the invitation will be deleted after usage.' }),
    ),
    flow: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'When set, only the configured flow can use this invitation.',
        }),
        t.Null(),
      ]),
    ),
  },
  { description: 'Invitation Serializer' },
)

export const PatchedInvitationStageRequestSchema = t.Object(
  {
    name: t.Optional(t.String({ minLength: 1 })),
    continue_flow_without_invitation: t.Optional(
      t.Boolean({
        description:
          'If this flag is set, this Stage will jump to the next Stage when no Invitation is given. By default this Stage will cancel the Flow when no invitation is given.',
      }),
    ),
  },
  { description: 'InvitationStage Serializer' },
)

export const PatchedKerberosSourcePropertyMappingRequestSchema = t.Object(
  {
    managed: t.Optional(
      t.Union([
        t.String({
          minLength: 1,
          title: 'Managed by authentik',
          description:
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
        }),
        t.Null(),
      ]),
    ),
    name: t.Optional(t.String({ minLength: 1 })),
    expression: t.Optional(t.String({ minLength: 1 })),
  },
  { description: 'Kerberos PropertyMapping Serializer' },
)

export const PatchedKerberosSourceRequestSchema = t.Object(
  {
    name: t.Optional(t.String({ minLength: 1, description: "Source's display Name." })),
    slug: t.Optional(
      t.String({
        pattern: '^[-a-zA-Z0-9_]+$',
        minLength: 1,
        description: 'Internal source name, used in URLs.',
      }),
    ),
    enabled: t.Optional(t.Boolean()),
    promoted: t.Optional(
      t.Boolean({
        description:
          'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
      }),
    ),
    authentication_flow: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'Flow to use when authenticating existing users.',
        }),
        t.Null(),
      ]),
    ),
    enrollment_flow: t.Optional(
      t.Union([
        t.String({ format: 'uuid', description: 'Flow to use when enrolling new users.' }),
        t.Null(),
      ]),
    ),
    user_property_mappings: t.Optional(t.Array(t.String({ format: 'uuid' }))),
    group_property_mappings: t.Optional(t.Array(t.String({ format: 'uuid' }))),
    policy_engine_mode: t.Optional(PolicyEngineModeSchema),
    user_matching_mode: t.Optional(UserMatchingModeEnumSchema),
    user_path_template: t.Optional(t.String({ minLength: 1 })),
    icon: t.Optional(t.String()),
    group_matching_mode: t.Optional(GroupMatchingModeEnumSchema),
    realm: t.Optional(t.String({ minLength: 1, description: 'Kerberos realm' })),
    krb5_conf: t.Optional(
      t.String({ description: 'Custom krb5.conf to use. Uses the system one by default' }),
    ),
    kadmin_type: t.Optional(KadminTypeEnumSchema),
    sync_users: t.Optional(t.Boolean({ description: 'Sync users from Kerberos into authentik' })),
    sync_users_password: t.Optional(
      t.Boolean({ description: 'When a user changes their password, sync it back to Kerberos' }),
    ),
    sync_principal: t.Optional(
      t.String({ description: 'Principal to authenticate to kadmin for sync.' }),
    ),
    sync_password: t.Optional(
      t.String({ description: 'Password to authenticate to kadmin for sync', writeOnly: true }),
    ),
    sync_keytab: t.Optional(
      t.String({
        description:
          'Keytab to authenticate to kadmin for sync. Must be base64-encoded or in the form TYPE:residual',
        writeOnly: true,
      }),
    ),
    sync_ccache: t.Optional(
      t.String({
        description:
          'Credentials cache to authenticate to kadmin for sync. Must be in the form TYPE:residual',
        writeOnly: true,
      }),
    ),
    spnego_server_name: t.Optional(
      t.String({
        description:
          'Force the use of a specific server name for SPNEGO. Must be in the form HTTP@hostname',
      }),
    ),
    spnego_keytab: t.Optional(
      t.String({
        description: 'SPNEGO keytab base64-encoded or path to keytab in the form FILE:path',
        writeOnly: true,
      }),
    ),
    spnego_ccache: t.Optional(
      t.String({
        description: 'Credential cache to use for SPNEGO in form type:residual',
        writeOnly: true,
      }),
    ),
    password_login_update_internal_password: t.Optional(
      t.Boolean({
        description:
          'If enabled, the authentik-stored password will be updated upon login with the Kerberos password backend',
      }),
    ),
    sync_outgoing_trigger_mode: t.Optional(SyncOutgoingTriggerModeEnumSchema),
  },
  { description: 'Kerberos Source Serializer' },
)

export const PatchedKubernetesServiceConnectionRequestSchema = t.Object(
  {
    name: t.Optional(t.String({ minLength: 1 })),
    local: t.Optional(
      t.Boolean({
        description:
          'If enabled, use the local connection. Required Docker socket/Kubernetes Integration',
      }),
    ),
    kubeconfig: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'Paste your kubeconfig here. authentik will automatically use the currently selected context.',
      }),
    ),
    verify_ssl: t.Optional(
      t.Boolean({ description: 'Verify SSL Certificates of the Kubernetes API endpoint' }),
    ),
  },
  { description: 'KubernetesServiceConnection Serializer' },
)

export const PatchedLDAPProviderRequestSchema = t.Object(
  {
    name: t.Optional(t.String({ minLength: 1 })),
    authentication_flow: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description:
            'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
        }),
        t.Null(),
      ]),
    ),
    authorization_flow: t.Optional(
      t.String({ format: 'uuid', description: 'Flow used when authorizing this provider.' }),
    ),
    invalidation_flow: t.Optional(
      t.String({ format: 'uuid', description: 'Flow used ending the session from a provider.' }),
    ),
    property_mappings: t.Optional(t.Array(t.String({ format: 'uuid' }))),
    base_dn: t.Optional(
      t.String({ minLength: 1, description: 'DN under which objects are accessible.' }),
    ),
    certificate: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
    tls_server_name: t.Optional(t.String()),
    uid_start_number: t.Optional(
      t.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "The start for uidNumbers, this number is added to the user.pk to make sure that the numbers aren't too low for POSIX users. Default is 2000 to ensure that we don't collide with local users uidNumber",
      }),
    ),
    gid_start_number: t.Optional(
      t.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "The start for gidNumbers, this number is added to a number generated from the group.pk to make sure that the numbers aren't too low for POSIX groups. Default is 4000 to ensure that we don't collide with local groups or users primary groups gidNumber",
      }),
    ),
    search_mode: t.Optional(LDAPAPIAccessModeSchema),
    bind_mode: t.Optional(LDAPAPIAccessModeSchema),
    mfa_support: t.Optional(
      t.Boolean({
        description:
          'When enabled, code-based multi-factor authentication can be used by appending a semicolon and the TOTP code to the password. This should only be enabled if all users that will bind to this provider have a TOTP device configured, as otherwise a password may incorrectly be rejected if it contains a semicolon.',
      }),
    ),
  },
  { description: 'LDAPProvider Serializer' },
)

export const PatchedLDAPSourcePropertyMappingRequestSchema = t.Object(
  {
    managed: t.Optional(
      t.Union([
        t.String({
          minLength: 1,
          title: 'Managed by authentik',
          description:
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
        }),
        t.Null(),
      ]),
    ),
    name: t.Optional(t.String({ minLength: 1 })),
    expression: t.Optional(t.String({ minLength: 1 })),
  },
  { description: 'LDAP PropertyMapping Serializer' },
)

export const PatchedLDAPSourceRequestSchema = t.Object(
  {
    name: t.Optional(t.String({ minLength: 1, description: "Source's display Name." })),
    slug: t.Optional(
      t.String({
        pattern: '^[-a-zA-Z0-9_]+$',
        minLength: 1,
        description: 'Internal source name, used in URLs.',
      }),
    ),
    enabled: t.Optional(t.Boolean()),
    promoted: t.Optional(
      t.Boolean({
        description:
          'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
      }),
    ),
    authentication_flow: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'Flow to use when authenticating existing users.',
        }),
        t.Null(),
      ]),
    ),
    enrollment_flow: t.Optional(
      t.Union([
        t.String({ format: 'uuid', description: 'Flow to use when enrolling new users.' }),
        t.Null(),
      ]),
    ),
    user_property_mappings: t.Optional(t.Array(t.String({ format: 'uuid' }))),
    group_property_mappings: t.Optional(t.Array(t.String({ format: 'uuid' }))),
    policy_engine_mode: t.Optional(PolicyEngineModeSchema),
    user_matching_mode: t.Optional(UserMatchingModeEnumSchema),
    user_path_template: t.Optional(t.String({ minLength: 1 })),
    icon: t.Optional(t.String()),
    server_uri: t.Optional(t.String({ format: 'uri', minLength: 1 })),
    peer_certificate: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description:
            "Optionally verify the LDAP Server's Certificate against the CA Chain in this keypair.",
        }),
        t.Null(),
      ]),
    ),
    client_certificate: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description: "Client certificate to authenticate against the LDAP Server's Certificate.",
        }),
        t.Null(),
      ]),
    ),
    bind_cn: t.Optional(t.String()),
    bind_password: t.Optional(t.String({ writeOnly: true })),
    service_bind_method: t.Optional(ServiceBindMethodEnumSchema),
    start_tls: t.Optional(t.Boolean({ title: 'Enable Start TLS' })),
    sni: t.Optional(t.Boolean({ title: 'Use Server URI for SNI verification' })),
    base_dn: t.Optional(t.String({ minLength: 1 })),
    additional_user_dn: t.Optional(
      t.String({
        title: 'Addition User DN',
        description: 'Prepended to Base DN for User-queries.',
      }),
    ),
    additional_group_dn: t.Optional(
      t.String({
        title: 'Addition Group DN',
        description: 'Prepended to Base DN for Group-queries.',
      }),
    ),
    user_object_filter: t.Optional(
      t.String({ minLength: 1, description: 'Consider Objects matching this filter to be Users.' }),
    ),
    group_object_filter: t.Optional(
      t.String({
        minLength: 1,
        description: 'Consider Objects matching this filter to be Groups.',
      }),
    ),
    group_membership_field: t.Optional(
      t.String({ minLength: 1, description: 'Field which contains members of a group.' }),
    ),
    user_membership_attribute: t.Optional(
      t.String({
        minLength: 1,
        description: 'Attribute which matches the value of `group_membership_field`.',
      }),
    ),
    object_uniqueness_field: t.Optional(
      t.String({ minLength: 1, description: 'Field which contains a unique Identifier.' }),
    ),
    password_login_update_internal_password: t.Optional(
      t.Boolean({
        description: 'Update internal authentik password when login succeeds with LDAP',
      }),
    ),
    sync_users: t.Optional(t.Boolean()),
    sync_users_password: t.Optional(
      t.Boolean({
        description:
          'When a user changes their password, sync it back to LDAP. This can only be enabled on a single LDAP source.',
      }),
    ),
    sync_groups: t.Optional(t.Boolean()),
    sync_parent_group: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
    lookup_groups_from_user: t.Optional(
      t.Boolean({
        description:
          'Lookup group membership based on a user attribute instead of a group attribute. This allows nested group resolution on systems like FreeIPA and Active Directory',
      }),
    ),
    delete_not_found_objects: t.Optional(
      t.Boolean({
        description:
          'Delete authentik users and groups which were previously supplied by this source, but are now missing from it.',
      }),
    ),
    sync_outgoing_trigger_mode: t.Optional(SyncOutgoingTriggerModeEnumSchema),
    sync_group_hierarchy: t.Optional(
      t.Boolean({ description: 'Sync group parentage/hierarchy from LDAP directories.' }),
    ),
  },
  { description: 'LDAP Source Serializer' },
)

export const PatchedLicenseRequestSchema = t.Object(
  { key: t.Optional(t.String({ minLength: 1 })) },
  { description: 'License Serializer' },
)

export const PatchedLifecycleRuleRequestSchema = t.Object(
  {
    name: t.Optional(t.String({ minLength: 1 })),
    content_type: t.Optional(ContentTypeEnumSchema),
    object_id: t.Optional(t.Union([t.String({ minLength: 1 }), t.Null()])),
    interval: t.Optional(t.String({ minLength: 1 })),
    grace_period: t.Optional(t.String({ minLength: 1 })),
    reviewer_groups: t.Optional(t.Array(t.String({ format: 'uuid' }))),
    min_reviewers: t.Optional(t.Integer({ minimum: 0, maximum: 32767 })),
    min_reviewers_is_per_group: t.Optional(t.Boolean()),
    reviewers: t.Optional(t.Array(t.String({ format: 'uuid' }))),
    notification_transports: t.Optional(
      t.Array(t.String({ format: 'uuid' }), {
        description:
          'Select which transports should be used to notify the reviewers. If none are selected, the notification will only be shown in the authentik UI.',
      }),
    ),
  },
  {
    description:
      'Mixin to validate that a valid enterprise license\nexists before allowing to save the object',
  },
)

export const PatchedMicrosoftEntraProviderMappingRequestSchema = t.Object(
  {
    managed: t.Optional(
      t.Union([
        t.String({
          minLength: 1,
          title: 'Managed by authentik',
          description:
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
        }),
        t.Null(),
      ]),
    ),
    name: t.Optional(t.String({ minLength: 1 })),
    expression: t.Optional(t.String({ minLength: 1 })),
  },
  { description: 'MicrosoftEntraProviderMapping Serializer' },
)

export const PatchedMicrosoftEntraProviderRequestSchema = t.Object(
  {
    name: t.Optional(t.String({ minLength: 1 })),
    property_mappings: t.Optional(t.Array(t.String({ format: 'uuid' }))),
    property_mappings_group: t.Optional(
      t.Array(t.String({ format: 'uuid' }), {
        description: 'Property mappings used for group creation/updating.',
      }),
    ),
    client_id: t.Optional(t.String({ minLength: 1 })),
    client_secret: t.Optional(t.String({ minLength: 1, writeOnly: true })),
    tenant_id: t.Optional(t.String({ minLength: 1 })),
    exclude_users_service_account: t.Optional(t.Boolean()),
    group_filters: t.Optional(
      t.Array(t.String({ format: 'uuid' }), {
        description: 'Group filters used to define sync-scope for groups.',
      }),
    ),
    user_delete_action: t.Optional(OutgoingSyncDeleteActionSchema),
    group_delete_action: t.Optional(OutgoingSyncDeleteActionSchema),
    sync_page_size: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 2147483647,
        description: 'Controls the number of objects synced in a single task',
      }),
    ),
    discovery_enabled: t.Optional(
      t.Boolean({
        description:
          'When enabled, authentik will attempt to discover existing resources in the remote system.',
      }),
    ),
    sync_page_timeout: t.Optional(
      t.String({ minLength: 1, description: 'Timeout for synchronization of a single page' }),
    ),
    dry_run: t.Optional(
      t.Boolean({
        description:
          'When enabled, provider will not modify or create objects in the remote system.',
      }),
    ),
  },
  { description: 'MicrosoftEntraProvider Serializer' },
)

export const PatchedMicrosoftIntuneConnectorRequestSchema = t.Object(
  {
    connector_uuid: t.Optional(t.String({ format: 'uuid' })),
    name: t.Optional(t.String({ minLength: 1 })),
    enabled: t.Optional(t.Boolean()),
    client_id: t.Optional(t.String({ minLength: 1 })),
    client_secret: t.Optional(t.String({ minLength: 1, writeOnly: true })),
    tenant_id: t.Optional(t.String({ minLength: 1 })),
    certificate_authorities: t.Optional(
      t.Array(t.String({ format: 'uuid' }), {
        description:
          'Certificate authorities which issue device certificates via Intune (Cloud PKI, SCEP or PKCS profiles), used by the endpoint stage to validate certificates. This option has a higher priority than the `client_certificate` option on `Brand`.',
      }),
    ),
  },
  { description: 'MicrosoftIntuneConnector Serializer' },
)

export const PatchedMutualTLSStageRequestSchema = t.Object(
  {
    name: t.Optional(t.String({ minLength: 1 })),
    mode: t.Optional(StageModeEnumSchema),
    certificate_authorities: t.Optional(
      t.Array(t.String({ format: 'uuid' }), {
        description:
          'Configure certificate authorities to validate the certificate against. This option has a higher priority than the `client_certificate` option on `Brand`.',
      }),
    ),
    cert_attribute: t.Optional(CertAttributeEnumSchema),
    user_attribute: t.Optional(UserAttributeEnumSchema),
  },
  { description: 'MutualTLSStage Serializer' },
)

export const PatchedNotificationRequestSchema = t.Object(
  {
    hyperlink: t.Optional(t.Union([t.String({ maxLength: 4096 }), t.Null()])),
    hyperlink_label: t.Optional(t.Union([t.String(), t.Null()])),
    event: t.Optional(EventRequestSchema),
    seen: t.Optional(t.Boolean()),
  },
  { description: 'Notification Serializer' },
)

export const PatchedNotificationRuleRequestSchema = t.Object(
  {
    name: t.Optional(t.String({ minLength: 1 })),
    transports: t.Optional(
      t.Array(t.String({ format: 'uuid' }), {
        description:
          'Select which transports should be used to notify the user. If none are selected, the notification will only be shown in the authentik UI.',
      }),
    ),
    severity: t.Optional(SeverityEnumSchema),
    destination_group: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description:
            "Define which group of users this notification should be sent and shown to. If left empty, Notification won't ben sent.",
        }),
        t.Null(),
      ]),
    ),
    destination_event_user: t.Optional(
      t.Boolean({
        description:
          'When enabled, notification will be sent to user the user that triggered the event.When destination_group is configured, notification is sent to both.',
      }),
    ),
  },
  { description: 'NotificationRule Serializer' },
)

export const PatchedNotificationTransportRequestSchema = t.Object(
  {
    name: t.Optional(t.String({ minLength: 1 })),
    mode: t.Optional(TransportModeEnumSchema),
    webhook_url: t.Optional(t.String({ format: 'uri' })),
    webhook_ca: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description:
            'When set, the selected certificate is used to validate the certificate of the webhook server.',
        }),
        t.Null(),
      ]),
    ),
    webhook_mapping_body: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description:
            'Customize the body of the request. Mapping should return data that is JSON-serializable.',
        }),
        t.Null(),
      ]),
    ),
    webhook_mapping_headers: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description:
            'Configure additional headers to be sent. Mapping should return a dictionary of key-value pairs',
        }),
        t.Null(),
      ]),
    ),
    email_subject_prefix: t.Optional(t.String()),
    email_template: t.Optional(t.String({ minLength: 1 })),
    send_once: t.Optional(
      t.Boolean({
        description:
          'Only send notification once, for example when sending a webhook into a chat channel.',
      }),
    ),
  },
  { description: 'NotificationTransport Serializer' },
)

export const PatchedNotificationWebhookMappingRequestSchema = t.Object(
  {
    name: t.Optional(t.String({ minLength: 1 })),
    expression: t.Optional(t.String({ minLength: 1 })),
  },
  { description: 'NotificationWebhookMapping Serializer' },
)

export const PatchedOAuth2DynamicClientRegistrationRequestSchema = t.Object(
  {
    provider: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    default_application_group: t.Optional(
      t.String({ description: 'Group to assign to automatically created applications.' }),
    ),
    override_authorization_flow: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'Authorization flow applied to dynamically registered clients.',
        }),
        t.Null(),
      ]),
    ),
    override_invalidation_flow: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
    override_property_mappings: t.Optional(
      t.Array(t.String({ format: 'uuid' }), {
        description: 'Scope mappings applied to dynamically registered clients.',
      }),
    ),
    access_token_validity: t.Optional(
      t.String({
        minLength: 1,
        description:
          'Maximum access token validity for registered clients (Format: hours=1;minutes=2;seconds=3).',
      }),
    ),
    refresh_token_validity: t.Optional(
      t.String({
        minLength: 1,
        description:
          'Maximum refresh token validity for registered clients (Format: hours=1;minutes=2;seconds=3).',
      }),
    ),
    allowed_grant_types: t.Optional(
      t.Array(GrantTypeEnumSchema, { description: 'If empty, all grant types are allowed.' }),
    ),
    policy_engine_mode: t.Optional(PolicyEngineModeSchema),
  },
  { description: 'Serializer for OAuth2DynamicClientRegistration' },
)

export const PatchedOAuth2ProviderRequestSchema = t.Object(
  {
    name: t.Optional(t.String({ minLength: 1 })),
    authentication_flow: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description:
            'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
        }),
        t.Null(),
      ]),
    ),
    authorization_flow: t.Optional(
      t.String({ format: 'uuid', description: 'Flow used when authorizing this provider.' }),
    ),
    invalidation_flow: t.Optional(
      t.String({ format: 'uuid', description: 'Flow used ending the session from a provider.' }),
    ),
    property_mappings: t.Optional(t.Array(t.String({ format: 'uuid' }))),
    client_type: t.Optional(ClientTypeEnumSchema),
    grant_types: t.Optional(t.Array(GrantTypeEnumSchema)),
    client_id: t.Optional(t.String({ minLength: 1, maxLength: 255 })),
    client_secret: t.Optional(t.String({ maxLength: 255 })),
    access_code_validity: t.Optional(
      t.String({
        minLength: 1,
        description:
          'Access codes not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
      }),
    ),
    access_token_validity: t.Optional(
      t.String({
        minLength: 1,
        description:
          'Tokens not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
      }),
    ),
    refresh_token_validity: t.Optional(
      t.String({
        minLength: 1,
        description:
          'Tokens not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
      }),
    ),
    refresh_token_threshold: t.Optional(
      t.String({
        minLength: 1,
        description:
          'When refreshing a token, if the refresh token is valid for less than this duration, it will be renewed. When set to seconds=0, token will always be renewed. (Format: hours=1;minutes=2;seconds=3).',
      }),
    ),
    include_claims_in_id_token: t.Optional(
      t.Boolean({
        description:
          "Include User claims from scopes in the id_token, for applications that don't access the userinfo endpoint.",
      }),
    ),
    signing_key: t.Optional(
      t.Union([
        t.String({ format: 'uuid', description: 'Key used to sign the tokens.' }),
        t.Null(),
      ]),
    ),
    encryption_key: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description:
            'Key used to encrypt the tokens. When set, tokens will be encrypted and returned as JWEs.',
        }),
        t.Null(),
      ]),
    ),
    redirect_uris: t.Optional(t.Array(RedirectURIRequestSchema)),
    logout_uri: t.Optional(t.String({ format: 'uri' })),
    logout_method: t.Optional(OAuth2ProviderLogoutMethodEnumSchema),
    sub_mode: t.Optional(SubModeEnumSchema),
    issuer_mode: t.Optional(IssuerModeEnumSchema),
    jwt_federation_sources: t.Optional(
      t.Array(
        t.String({
          format: 'uuid',
          title: 'Any JWT signed by the JWK of the selected source can be used to authenticate.',
        }),
        { title: 'Any JWT signed by the JWK of the selected source can be used to authenticate.' },
      ),
    ),
    jwt_federation_providers: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
  },
  { description: 'OAuth2Provider Serializer' },
)

export const PatchedOAuthSourcePropertyMappingRequestSchema = t.Object(
  {
    managed: t.Optional(
      t.Union([
        t.String({
          minLength: 1,
          title: 'Managed by authentik',
          description:
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
        }),
        t.Null(),
      ]),
    ),
    name: t.Optional(t.String({ minLength: 1 })),
    expression: t.Optional(t.String({ minLength: 1 })),
  },
  { description: 'OAuthSourcePropertyMapping Serializer' },
)

export const PatchedOAuthSourceRequestSchema = t.Object(
  {
    name: t.Optional(t.String({ minLength: 1, description: "Source's display Name." })),
    slug: t.Optional(
      t.String({
        pattern: '^[-a-zA-Z0-9_]+$',
        minLength: 1,
        description: 'Internal source name, used in URLs.',
      }),
    ),
    enabled: t.Optional(t.Boolean()),
    promoted: t.Optional(
      t.Boolean({
        description:
          'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
      }),
    ),
    authentication_flow: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'Flow to use when authenticating existing users.',
        }),
        t.Null(),
      ]),
    ),
    enrollment_flow: t.Optional(
      t.Union([
        t.String({ format: 'uuid', description: 'Flow to use when enrolling new users.' }),
        t.Null(),
      ]),
    ),
    user_property_mappings: t.Optional(t.Array(t.String({ format: 'uuid' }))),
    group_property_mappings: t.Optional(t.Array(t.String({ format: 'uuid' }))),
    policy_engine_mode: t.Optional(PolicyEngineModeSchema),
    user_matching_mode: t.Optional(UserMatchingModeEnumSchema),
    user_path_template: t.Optional(t.String({ minLength: 1 })),
    icon: t.Optional(t.String()),
    group_matching_mode: t.Optional(GroupMatchingModeEnumSchema),
    provider_type: t.Optional(ProviderTypeEnumSchema),
    request_token_url: t.Optional(
      t.Union([
        t.String({
          description:
            'URL used to request the initial token. This URL is only required for OAuth 1.',
        }),
        t.Null(),
      ]),
    ),
    authorization_url: t.Optional(
      t.Union([
        t.String({ description: 'URL the user is redirect to to conest the flow.' }),
        t.Null(),
      ]),
    ),
    access_token_url: t.Optional(
      t.Union([t.String({ description: 'URL used by authentik to retrieve tokens.' }), t.Null()]),
    ),
    profile_url: t.Optional(
      t.Union([
        t.String({ description: 'URL used by authentik to get user information.' }),
        t.Null(),
      ]),
    ),
    pkce: t.Optional(PKCEMethodEnumSchema),
    consumer_key: t.Optional(t.String({ minLength: 1 })),
    consumer_secret: t.Optional(t.String({ writeOnly: true })),
    additional_scopes: t.Optional(t.String()),
    oidc_well_known_url: t.Optional(t.String()),
    oidc_jwks_url: t.Optional(t.String()),
    oidc_jwks: t.Optional(t.Record(t.String(), t.Unknown())),
    authorization_code_auth_method: t.Optional(AuthorizationCodeAuthMethodEnumSchema),
  },
  { description: 'OAuth Source Serializer' },
)

export const PatchedObjectAttributeRequestSchema = t.Object({
  object_type: t.Optional(t.String({ minLength: 1 })),
  enabled: t.Optional(t.Boolean({ default: true })),
  key: t.Optional(t.String({ minLength: 1 })),
  label: t.Optional(t.String({ minLength: 1 })),
  regex: t.Optional(t.String()),
  type: t.Optional(ObjectAttributeTypeEnumSchema),
  group: t.Optional(t.String()),
  managed: t.Optional(
    t.Union([
      t.String({
        minLength: 1,
        title: 'Managed by authentik',
        description:
          'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
      }),
      t.Null(),
    ]),
  ),
  is_unique: t.Optional(t.Boolean()),
  is_required: t.Optional(t.Boolean()),
})

export const PatchedOutpostRequestSchema = t.Object(
  {
    name: t.Optional(t.String({ minLength: 1 })),
    type: t.Optional(OutpostTypeEnumSchema),
    providers: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
    service_connection: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description:
            'Select Service-Connection authentik should use to manage this outpost. Leave empty if authentik should not handle the deployment.',
        }),
        t.Null(),
      ]),
    ),
    config: t.Optional(t.Record(t.String(), t.Unknown())),
    managed: t.Optional(
      t.Union([
        t.String({
          minLength: 1,
          title: 'Managed by authentik',
          description:
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
        }),
        t.Null(),
      ]),
    ),
  },
  { description: 'Outpost Serializer' },
)

export const PatchedPasswordExpiryPolicyRequestSchema = t.Object(
  {
    name: t.Optional(t.String({ minLength: 1 })),
    execution_logging: t.Optional(
      t.Boolean({
        description:
          'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
      }),
    ),
    days: t.Optional(t.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    deny_only: t.Optional(t.Boolean()),
  },
  { description: 'Password Expiry Policy Serializer' },
)

export const PatchedPasswordPolicyRequestSchema = t.Object(
  {
    name: t.Optional(t.String({ minLength: 1 })),
    execution_logging: t.Optional(
      t.Boolean({
        description:
          'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
      }),
    ),
    password_field: t.Optional(
      t.String({
        minLength: 1,
        description: 'Field key to check, field keys defined in Prompt stages are available.',
      }),
    ),
    amount_digits: t.Optional(t.Integer({ minimum: 0, maximum: 2147483647 })),
    amount_uppercase: t.Optional(t.Integer({ minimum: 0, maximum: 2147483647 })),
    amount_lowercase: t.Optional(t.Integer({ minimum: 0, maximum: 2147483647 })),
    amount_symbols: t.Optional(t.Integer({ minimum: 0, maximum: 2147483647 })),
    length_min: t.Optional(t.Integer({ minimum: 0, maximum: 2147483647 })),
    symbol_charset: t.Optional(t.String({ minLength: 1 })),
    error_message: t.Optional(t.String()),
    check_static_rules: t.Optional(t.Boolean()),
    check_have_i_been_pwned: t.Optional(t.Boolean()),
    check_zxcvbn: t.Optional(t.Boolean()),
    hibp_allowed_count: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 2147483647,
        description: 'How many times the password hash is allowed to be on haveibeenpwned',
      }),
    ),
    zxcvbn_score_threshold: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 2147483647,
        description: 'If the zxcvbn score is equal or less than this value, the policy will fail.',
      }),
    ),
  },
  { description: 'Password Policy Serializer' },
)

export const PatchedPasswordStageRequestSchema = t.Object(
  {
    name: t.Optional(t.String({ minLength: 1 })),
    backends: t.Optional(
      t.Array(BackendsEnumSchema, {
        description: 'Selection of backends to test the password against.',
      }),
    ),
    configure_flow: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description:
            'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
        }),
        t.Null(),
      ]),
    ),
    failed_attempts_before_cancel: t.Optional(
      t.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "How many attempts a user has before the flow is canceled. This only cancels the flow, it does not lock the user's password.",
      }),
    ),
    failed_attempts_before_lockout: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 2147483647,
        description:
          "How many consecutive failed attempts lock the user's password until an administrator unlocks it. Set to 0 to never lock.",
      }),
    ),
    last_attempt_warning_message: t.Optional(
      t.String({
        description:
          'Warning shown when the user has one password attempt remaining. Leave blank to show no warning.',
      }),
    ),
    lockout_message: t.Optional(
      t.String({
        description:
          "Message shown when the user's password has been locked. Leave blank to show a generic authentication error.",
      }),
    ),
    allow_show_password: t.Optional(
      t.Boolean({
        description:
          "When enabled, provides a 'show password' button with the password input field.",
      }),
    ),
  },
  { description: 'PasswordStage Serializer' },
)

export const PatchedPermissionAssignRequestSchema = t.Object(
  {
    permissions: t.Optional(t.Array(t.String({ minLength: 1 }))),
    model: t.Optional(ModelEnumSchema),
    object_pk: t.Optional(t.String({ minLength: 1 })),
  },
  { description: 'Request to assign a new permission' },
)

export const PatchedPermissionCheckRequestSchema = t.Object({
  name: t.Optional(t.String({ minLength: 1 })),
  expression: t.Optional(t.String({ minLength: 1 })),
  endpoints: t.Optional(t.Array(t.String({ minLength: 1 }))),
})

export const PatchedPlexSourcePropertyMappingRequestSchema = t.Object(
  {
    managed: t.Optional(
      t.Union([
        t.String({
          minLength: 1,
          title: 'Managed by authentik',
          description:
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
        }),
        t.Null(),
      ]),
    ),
    name: t.Optional(t.String({ minLength: 1 })),
    expression: t.Optional(t.String({ minLength: 1 })),
  },
  { description: 'PlexSourcePropertyMapping Serializer' },
)

export const PatchedPlexSourceRequestSchema = t.Object(
  {
    name: t.Optional(t.String({ minLength: 1, description: "Source's display Name." })),
    slug: t.Optional(
      t.String({
        pattern: '^[-a-zA-Z0-9_]+$',
        minLength: 1,
        description: 'Internal source name, used in URLs.',
      }),
    ),
    enabled: t.Optional(t.Boolean()),
    promoted: t.Optional(
      t.Boolean({
        description:
          'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
      }),
    ),
    authentication_flow: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'Flow to use when authenticating existing users.',
        }),
        t.Null(),
      ]),
    ),
    enrollment_flow: t.Optional(
      t.Union([
        t.String({ format: 'uuid', description: 'Flow to use when enrolling new users.' }),
        t.Null(),
      ]),
    ),
    user_property_mappings: t.Optional(t.Array(t.String({ format: 'uuid' }))),
    group_property_mappings: t.Optional(t.Array(t.String({ format: 'uuid' }))),
    policy_engine_mode: t.Optional(PolicyEngineModeSchema),
    user_matching_mode: t.Optional(UserMatchingModeEnumSchema),
    user_path_template: t.Optional(t.String({ minLength: 1 })),
    icon: t.Optional(t.String()),
    group_matching_mode: t.Optional(GroupMatchingModeEnumSchema),
    client_id: t.Optional(
      t.String({ minLength: 1, description: 'Client identifier used to talk to Plex.' }),
    ),
    allowed_servers: t.Optional(
      t.Array(t.String({ minLength: 1 }), {
        description:
          'Which servers a user has to be a member of to be granted access. Empty list allows every server.',
      }),
    ),
    allow_friends: t.Optional(
      t.Boolean({
        description: "Allow friends to authenticate, even if you don't share a server.",
      }),
    ),
    plex_token: t.Optional(
      t.String({ minLength: 1, description: 'Plex token used to check friends' }),
    ),
  },
  { description: 'Plex Source Serializer' },
)

export const PatchedPolicyBindingRequestSchema = t.Object(
  {
    policy: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
    group: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
    user: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    target: t.Optional(t.String({ format: 'uuid' })),
    negate: t.Optional(
      t.Boolean({ description: 'Negates the outcome of the policy. Messages are unaffected.' }),
    ),
    enabled: t.Optional(t.Boolean()),
    dry_run: t.Optional(t.Boolean({ description: 'Execute the policy but ignore its result.' })),
    order: t.Optional(t.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    timeout: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 2147483647,
        description: 'Timeout after which Policy execution is terminated.',
      }),
    ),
    failure_result: t.Optional(t.Boolean({ description: 'Result if the Policy execution fails.' })),
  },
  { description: 'PolicyBinding Serializer' },
)

export const PatchedPromptRequestSchema = t.Object(
  {
    name: t.Optional(t.String({ minLength: 1 })),
    field_key: t.Optional(
      t.String({
        minLength: 1,
        description: 'Name of the form field, also used to store the value',
      }),
    ),
    label: t.Optional(t.String({ minLength: 1 })),
    type: t.Optional(PromptTypeEnumSchema),
    required: t.Optional(t.Boolean()),
    placeholder: t.Optional(
      t.String({
        description:
          'Optionally provide a short hint that describes the expected input value. When creating a fixed choice field, enable interpreting as expression and return a list to return multiple choices.',
      }),
    ),
    initial_value: t.Optional(
      t.String({
        description:
          'Optionally pre-fill the input with an initial value. When creating a fixed choice field, enable interpreting as expression and return a list to return multiple default choices.',
      }),
    ),
    order: t.Optional(t.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    sub_text: t.Optional(t.String()),
    placeholder_expression: t.Optional(t.Boolean()),
    initial_value_expression: t.Optional(t.Boolean()),
  },
  { description: 'Prompt Serializer' },
)

export const PatchedPromptStageRequestSchema = t.Object(
  {
    name: t.Optional(t.String({ minLength: 1 })),
    fields: t.Optional(t.Array(t.String({ format: 'uuid' }))),
    validation_policies: t.Optional(t.Array(t.String({ format: 'uuid' }))),
  },
  { description: 'PromptStage Serializer' },
)

export const PatchedProxyProviderRequestSchema = t.Object(
  {
    name: t.Optional(t.String({ minLength: 1 })),
    authentication_flow: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description:
            'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
        }),
        t.Null(),
      ]),
    ),
    authorization_flow: t.Optional(
      t.String({ format: 'uuid', description: 'Flow used when authorizing this provider.' }),
    ),
    invalidation_flow: t.Optional(
      t.String({ format: 'uuid', description: 'Flow used ending the session from a provider.' }),
    ),
    property_mappings: t.Optional(t.Array(t.String({ format: 'uuid' }))),
    internal_host: t.Optional(t.String({ format: 'uri' })),
    external_host: t.Optional(t.String({ format: 'uri', minLength: 1 })),
    internal_host_ssl_validation: t.Optional(
      t.Boolean({ description: 'Validate SSL Certificates of upstream servers' }),
    ),
    certificate: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
    skip_path_regex: t.Optional(
      t.String({
        description:
          'Regular expressions for which authentication is not required. Each new line is interpreted as a new Regular Expression.',
      }),
    ),
    basic_auth_enabled: t.Optional(
      t.Boolean({
        title: 'Set HTTP-Basic Authentication',
        description:
          'Set a custom HTTP-Basic Authentication header based on values from authentik.',
      }),
    ),
    basic_auth_password_attribute: t.Optional(
      t.String({
        title: 'HTTP-Basic Password Key',
        description: 'User/Group Attribute used for the password part of the HTTP-Basic Header.',
      }),
    ),
    basic_auth_user_attribute: t.Optional(
      t.String({
        title: 'HTTP-Basic Username Key',
        description:
          "User/Group Attribute used for the user part of the HTTP-Basic Header. If not set, the user's Email address is used.",
      }),
    ),
    mode: t.Optional(ProxyModeSchema),
    intercept_header_auth: t.Optional(
      t.Boolean({
        description:
          'When enabled, this provider will intercept the authorization header and authenticate requests based on its value.',
      }),
    ),
    cookie_domain: t.Optional(t.String()),
    jwt_federation_sources: t.Optional(
      t.Array(
        t.String({
          format: 'uuid',
          title: 'Any JWT signed by the JWK of the selected source can be used to authenticate.',
        }),
        { title: 'Any JWT signed by the JWK of the selected source can be used to authenticate.' },
      ),
    ),
    jwt_federation_providers: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
    access_token_validity: t.Optional(
      t.String({
        minLength: 1,
        description:
          'Tokens not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
      }),
    ),
    refresh_token_validity: t.Optional(
      t.String({
        minLength: 1,
        description:
          'Tokens not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
      }),
    ),
  },
  { description: 'ProxyProvider Serializer' },
)

export const PatchedRACPropertyMappingRequestSchema = t.Object(
  {
    managed: t.Optional(
      t.Union([
        t.String({
          minLength: 1,
          title: 'Managed by authentik',
          description:
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
        }),
        t.Null(),
      ]),
    ),
    name: t.Optional(t.String({ minLength: 1 })),
    expression: t.Optional(t.String()),
    static_settings: t.Optional(t.Record(t.String(), t.Unknown())),
  },
  { description: 'RACPropertyMapping Serializer' },
)

export const PatchedRACProviderRequestSchema = t.Object(
  {
    name: t.Optional(t.String({ minLength: 1 })),
    authentication_flow: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description:
            'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
        }),
        t.Null(),
      ]),
    ),
    authorization_flow: t.Optional(
      t.String({ format: 'uuid', description: 'Flow used when authorizing this provider.' }),
    ),
    property_mappings: t.Optional(t.Array(t.String({ format: 'uuid' }))),
    settings: t.Optional(t.Record(t.String(), t.Unknown())),
    access_group: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description:
            'Only devices in this access group can be accessed through this provider. When left empty, every device the user has access to can be accessed.',
        }),
        t.Null(),
      ]),
    ),
    maximum_connections: t.Optional(
      t.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Maximum concurrent connections to a single device. Can be set to -1 to disable the limit.',
      }),
    ),
    auth_mode: t.Optional(RACProviderAuthModeEnumSchema),
    connection_expiry: t.Optional(
      t.String({
        minLength: 1,
        description:
          'Determines how long a session lasts. Default of 0 means that the sessions lasts until the browser is closed. (Format: hours=-1;minutes=-2;seconds=-3)',
      }),
    ),
    delete_token_on_disconnect: t.Optional(
      t.Boolean({
        description: 'When set to true, connection tokens will be deleted upon disconnect.',
      }),
    ),
  },
  { description: 'RACProvider Serializer' },
)

export const PatchedRadiusProviderPropertyMappingRequestSchema = t.Object(
  {
    managed: t.Optional(
      t.Union([
        t.String({
          minLength: 1,
          title: 'Managed by authentik',
          description:
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
        }),
        t.Null(),
      ]),
    ),
    name: t.Optional(t.String({ minLength: 1 })),
    expression: t.Optional(t.String({ minLength: 1 })),
  },
  { description: 'RadiusProviderPropertyMapping Serializer' },
)

export const PatchedRadiusProviderRequestSchema = t.Object(
  {
    name: t.Optional(t.String({ minLength: 1 })),
    authentication_flow: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description:
            'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
        }),
        t.Null(),
      ]),
    ),
    authorization_flow: t.Optional(
      t.String({ format: 'uuid', description: 'Flow used when authorizing this provider.' }),
    ),
    invalidation_flow: t.Optional(
      t.String({ format: 'uuid', description: 'Flow used ending the session from a provider.' }),
    ),
    property_mappings: t.Optional(t.Array(t.String({ format: 'uuid' }))),
    client_networks: t.Optional(
      t.String({
        minLength: 1,
        description:
          'List of CIDRs (comma-separated) that clients can connect from. A more specific CIDR will match before a looser one. Clients connecting from a non-specified CIDR will be dropped.',
      }),
    ),
    shared_secret: t.Optional(
      t.String({
        minLength: 1,
        description: 'Shared secret between clients and server to hash packets.',
      }),
    ),
    mfa_support: t.Optional(
      t.Boolean({
        description:
          'When enabled, code-based multi-factor authentication can be used by appending a semicolon and the TOTP code to the password. This should only be enabled if all users that will bind to this provider have a TOTP device configured, as otherwise a password may incorrectly be rejected if it contains a semicolon.',
      }),
    ),
    certificate: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
  },
  { description: 'RadiusProvider Serializer' },
)

export const PatchedRedirectStageRequestSchema = t.Object(
  {
    name: t.Optional(t.String({ minLength: 1 })),
    keep_context: t.Optional(t.Boolean()),
    mode: t.Optional(RedirectStageModeEnumSchema),
    target_static: t.Optional(t.String()),
    target_flow: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
  },
  { description: 'RedirectStage Serializer' },
)

export const PatchedReputationPolicyRequestSchema = t.Object(
  {
    name: t.Optional(t.String({ minLength: 1 })),
    execution_logging: t.Optional(
      t.Boolean({
        description:
          'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
      }),
    ),
    check_ip: t.Optional(t.Boolean()),
    check_username: t.Optional(t.Boolean()),
    threshold: t.Optional(t.Integer({ minimum: -2147483648, maximum: 2147483647 })),
  },
  { description: 'Reputation Policy Serializer' },
)

export const PatchedRequestRuleBindingRequestSchema = t.Object(
  {
    uuid: t.Optional(t.String({ format: 'uuid' })),
    policy_engine_mode: t.Optional(PolicyEngineModeSchema),
    rule: t.Optional(t.String({ format: 'uuid' })),
    target: t.Optional(t.String({ format: 'uuid' })),
    expiry_pending: t.Optional(
      t.String({
        minLength: 1,
        description:
          'How long a request against this binding stays pending before it automatically lapses if not approved or denied.',
      }),
    ),
    expiry_granted_max: t.Optional(
      t.String({
        minLength: 1,
        description: 'The maximum duration a grant approved against this binding can last.',
      }),
    ),
  },
  {
    description:
      'Mixin to validate that a valid enterprise license\nexists before allowing to save the object',
  },
)

export const PatchedRequestRuleChildBindingRequestSchema = t.Object({
  uuid: t.Optional(t.String({ format: 'uuid' })),
  binding: t.Optional(t.String({ format: 'uuid' })),
  target: t.Optional(t.String({ format: 'uuid' })),
})

export const PatchedRequestRuleRequestSchema = t.Object(
  {
    uuid: t.Optional(t.String({ format: 'uuid' })),
    policy_engine_mode: t.Optional(PolicyEngineModeSchema),
    name: t.Optional(t.String({ minLength: 1 })),
    notification_transports: t.Optional(t.Array(t.String({ format: 'uuid' }))),
    notification_mode: t.Optional(NotificationModeEnumSchema),
    min_reviewers: t.Optional(t.Integer({ minimum: 0, maximum: 32767 })),
    min_reviewers_is_per_group: t.Optional(t.Boolean()),
    request_flow: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
  },
  {
    description:
      'Mixin to validate that a valid enterprise license\nexists before allowing to save the object',
  },
)

export const PatchedRoleRequestSchema = t.Object(
  { name: t.Optional(t.String({ minLength: 1 })) },
  { description: 'Role serializer' },
)

export const PatchedSAMLPropertyMappingRequestSchema = t.Object(
  {
    managed: t.Optional(
      t.Union([
        t.String({
          minLength: 1,
          title: 'Managed by authentik',
          description:
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
        }),
        t.Null(),
      ]),
    ),
    name: t.Optional(t.String({ minLength: 1 })),
    expression: t.Optional(t.String({ minLength: 1 })),
    saml_name: t.Optional(t.String({ minLength: 1 })),
    friendly_name: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { description: 'SAMLPropertyMapping Serializer' },
)

export const PatchedSAMLProviderRequestSchema = t.Object(
  {
    name: t.Optional(t.String({ minLength: 1 })),
    authentication_flow: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description:
            'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
        }),
        t.Null(),
      ]),
    ),
    authorization_flow: t.Optional(
      t.String({ format: 'uuid', description: 'Flow used when authorizing this provider.' }),
    ),
    invalidation_flow: t.Optional(
      t.String({ format: 'uuid', description: 'Flow used ending the session from a provider.' }),
    ),
    property_mappings: t.Optional(t.Array(t.String({ format: 'uuid' }))),
    acs_url: t.Optional(t.String({ format: 'uri', minLength: 1 })),
    sls_url: t.Optional(
      t.String({
        format: 'uri',
        description: 'Single Logout Service URL where the logout response should be sent.',
      }),
    ),
    audience: t.Optional(
      t.String({
        description:
          'Value of the audience restriction field of the assertion. When left empty, no audience restriction will be added.',
      }),
    ),
    issuer_override: t.Optional(
      t.String({
        description:
          'Also known as EntityID. Providing a value overrides the default issuer generated by authentik.',
      }),
    ),
    assertion_valid_not_before: t.Optional(
      t.String({
        minLength: 1,
        description:
          'Assertion valid not before current time + this value (Format: hours=-1;minutes=-2;seconds=-3).',
      }),
    ),
    assertion_valid_not_on_or_after: t.Optional(
      t.String({
        minLength: 1,
        description:
          'Assertion not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
      }),
    ),
    session_valid_not_on_or_after: t.Optional(
      t.String({
        minLength: 1,
        description:
          'Session not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
      }),
    ),
    name_id_mapping: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          title: 'NameID Property Mapping',
          description:
            'Configure how the NameID value will be created. When left empty, the NameIDPolicy of the incoming request will be considered',
        }),
        t.Null(),
      ]),
    ),
    authn_context_class_ref_mapping: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          title: 'AuthnContextClassRef Property Mapping',
          description:
            'Configure how the AuthnContextClassRef value will be created. When left empty, the AuthnContextClassRef will be set based on which authentication methods the user used to authenticate.',
        }),
        t.Null(),
      ]),
    ),
    digest_algorithm: t.Optional(DigestAlgorithmEnumSchema),
    signature_algorithm: t.Optional(SignatureAlgorithmEnumSchema),
    signing_kp: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          title: 'Signing Keypair',
          description: 'Keypair used to sign outgoing Responses going to the Service Provider.',
        }),
        t.Null(),
      ]),
    ),
    verification_kp: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          title: 'Verification Certificate',
          description:
            "When selected, incoming assertion's Signatures will be validated against this certificate. To allow unsigned Requests, leave on default.",
        }),
        t.Null(),
      ]),
    ),
    encryption_kp: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          title: 'Encryption Keypair',
          description:
            'When selected, incoming assertions are encrypted by the IdP using the public key of the encryption keypair. The assertion is decrypted by the SP using the the private key.',
        }),
        t.Null(),
      ]),
    ),
    encryption_algorithm: t.Optional(EncryptionAlgorithmEnumSchema),
    sign_assertion: t.Optional(t.Boolean()),
    sign_response: t.Optional(t.Boolean()),
    sign_logout_request: t.Optional(t.Boolean()),
    sign_logout_response: t.Optional(t.Boolean()),
    ignore_force_authn: t.Optional(
      t.Boolean({
        description:
          'When enabled, the ForceAuthn attribute set by the Service Provider on an AuthnRequest is ignored and an existing session is used. When disabled, ForceAuthn requires the user to re-authenticate.',
      }),
    ),
    sp_binding: t.Optional(SAMLBindingsEnumSchema),
    sls_binding: t.Optional(SAMLBindingsEnumSchema),
    logout_method: t.Optional(SAMLLogoutMethodsSchema),
    default_relay_state: t.Optional(
      t.String({ description: 'Default relay_state value for IDP-initiated logins' }),
    ),
    default_name_id_policy: t.Optional(SAMLNameIDPolicyEnumSchema),
    jwt_federation_providers: t.Optional(
      t.Array(t.Integer({ maximum: 9007199254740991 }), {
        description:
          'OAuth2 providers which can exchange their JWTs for a SAML Response of this provider via token exchange.',
      }),
    ),
  },
  { description: 'SAMLProvider Serializer' },
)

export const PatchedSAMLSourcePropertyMappingRequestSchema = t.Object(
  {
    managed: t.Optional(
      t.Union([
        t.String({
          minLength: 1,
          title: 'Managed by authentik',
          description:
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
        }),
        t.Null(),
      ]),
    ),
    name: t.Optional(t.String({ minLength: 1 })),
    expression: t.Optional(t.String({ minLength: 1 })),
  },
  { description: 'SAMLSourcePropertyMapping Serializer' },
)

export const PatchedSAMLSourceRequestSchema = t.Object(
  {
    name: t.Optional(t.String({ minLength: 1, description: "Source's display Name." })),
    slug: t.Optional(
      t.String({
        pattern: '^[-a-zA-Z0-9_]+$',
        minLength: 1,
        description: 'Internal source name, used in URLs.',
      }),
    ),
    enabled: t.Optional(t.Boolean()),
    promoted: t.Optional(
      t.Boolean({
        description:
          'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
      }),
    ),
    authentication_flow: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'Flow to use when authenticating existing users.',
        }),
        t.Null(),
      ]),
    ),
    enrollment_flow: t.Optional(
      t.Union([
        t.String({ format: 'uuid', description: 'Flow to use when enrolling new users.' }),
        t.Null(),
      ]),
    ),
    user_property_mappings: t.Optional(t.Array(t.String({ format: 'uuid' }))),
    group_property_mappings: t.Optional(t.Array(t.String({ format: 'uuid' }))),
    policy_engine_mode: t.Optional(PolicyEngineModeSchema),
    user_matching_mode: t.Optional(UserMatchingModeEnumSchema),
    user_path_template: t.Optional(t.String({ minLength: 1 })),
    icon: t.Optional(t.String()),
    group_matching_mode: t.Optional(GroupMatchingModeEnumSchema),
    pre_authentication_flow: t.Optional(
      t.String({ format: 'uuid', description: 'Flow used before authentication.' }),
    ),
    issuer_override: t.Optional(
      t.String({ description: 'Also known as Entity ID. Defaults to the Metadata URL.' }),
    ),
    sso_url: t.Optional(
      t.String({
        format: 'uri',
        minLength: 1,
        description: 'URL that the initial Login request is sent to.',
      }),
    ),
    slo_url: t.Optional(
      t.Union([
        t.String({
          format: 'uri',
          description: 'Optional URL if your IDP supports Single-Logout.',
        }),
        t.Null(),
      ]),
    ),
    allow_idp_initiated: t.Optional(
      t.Boolean({
        description:
          'Allows authentication flows initiated by the IdP. This can be a security risk, as no validation of the request ID is done.',
      }),
    ),
    force_authn: t.Optional(
      t.Boolean({
        description:
          'When enabled, the IdP will re-authenticate the user even if a session exists.',
      }),
    ),
    name_id_policy: t.Optional(SAMLNameIDPolicyEnumSchema),
    binding_type: t.Optional(BindingTypeEnumSchema),
    verification_kp: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          title: 'Verification Certificate',
          description:
            "When selected, incoming assertion's Signatures will be validated against this certificate. To allow unsigned Requests, leave on default.",
        }),
        t.Null(),
      ]),
    ),
    signing_kp: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          title: 'Signing Keypair',
          description: 'Keypair used to sign outgoing Responses going to the Identity Provider.',
        }),
        t.Null(),
      ]),
    ),
    digest_algorithm: t.Optional(DigestAlgorithmEnumSchema),
    signature_algorithm: t.Optional(SignatureAlgorithmEnumSchema),
    temporary_user_delete_after: t.Optional(
      t.String({
        minLength: 1,
        title: 'Delete temporary users after',
        description:
          "Time offset when temporary users should be deleted. This only applies if your IDP uses the NameID Format 'transient', and the user doesn't log out manually. (Format: hours=1;minutes=2;seconds=3).",
      }),
    ),
    encryption_kp: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          title: 'Encryption Keypair',
          description:
            'When selected, incoming assertions are encrypted by the IdP using the public key of the encryption keypair. The assertion is decrypted by the SP using the the private key.',
        }),
        t.Null(),
      ]),
    ),
    signed_assertion: t.Optional(t.Boolean()),
    signed_response: t.Optional(t.Boolean()),
  },
  { description: 'SAMLSource Serializer' },
)

export const PatchedSCIMMappingRequestSchema = t.Object(
  {
    managed: t.Optional(
      t.Union([
        t.String({
          minLength: 1,
          title: 'Managed by authentik',
          description:
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
        }),
        t.Null(),
      ]),
    ),
    name: t.Optional(t.String({ minLength: 1 })),
    expression: t.Optional(t.String({ minLength: 1 })),
  },
  { description: 'SCIMMapping Serializer' },
)

export const PatchedSCIMProviderRequestSchema = t.Object(
  {
    name: t.Optional(t.String({ minLength: 1 })),
    property_mappings: t.Optional(t.Array(t.String({ format: 'uuid' }))),
    property_mappings_group: t.Optional(
      t.Array(t.String({ format: 'uuid' }), {
        description: 'Property mappings used for group creation/updating.',
      }),
    ),
    url: t.Optional(
      t.String({ minLength: 1, description: 'Base URL to SCIM requests, usually ends in /v2' }),
    ),
    verify_certificates: t.Optional(t.Boolean()),
    token: t.Optional(t.String({ description: 'Authentication token', writeOnly: true })),
    auth_mode: t.Optional(SCIMAuthenticationModeEnumSchema),
    auth_basic_user: t.Optional(
      t.String({ description: 'Username used for Basic authentication' }),
    ),
    auth_basic_password: t.Optional(
      t.String({ description: 'Password used for Basic authentication', writeOnly: true }),
    ),
    auth_oauth: t.Optional(
      t.Union([
        t.String({ format: 'uuid', description: 'OAuth Source used for authentication' }),
        t.Null(),
      ]),
    ),
    auth_oauth_params: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description: 'Additional OAuth parameters, such as grant_type',
      }),
    ),
    compatibility_mode: t.Optional(CompatibilityModeEnumSchema),
    service_provider_config_cache_timeout: t.Optional(
      t.String({
        minLength: 1,
        description:
          'Cache duration for ServiceProviderConfig responses. Set minutes=0 to disable.',
      }),
    ),
    exclude_users_service_account: t.Optional(t.Boolean()),
    sync_page_size: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 2147483647,
        description: 'Controls the number of objects synced in a single task',
      }),
    ),
    sync_page_timeout: t.Optional(
      t.String({ minLength: 1, description: 'Timeout for synchronization of a single page' }),
    ),
    discovery_enabled: t.Optional(
      t.Boolean({
        description:
          'When enabled, authentik will attempt to discover existing resources in the remote system.',
      }),
    ),
    group_filters: t.Optional(
      t.Array(t.String({ format: 'uuid' }), {
        description: 'Group filters used to define sync-scope for groups.',
      }),
    ),
    dry_run: t.Optional(
      t.Boolean({
        description:
          'When enabled, provider will not modify or create objects in the remote system.',
      }),
    ),
  },
  { description: 'SCIMProvider Serializer' },
)

export const PatchedSCIMSourceGroupRequestSchema = t.Object(
  {
    id: t.Optional(t.String({ minLength: 1 })),
    external_id: t.Optional(t.String({ minLength: 1 })),
    group: t.Optional(t.String({ format: 'uuid' })),
    source: t.Optional(t.String({ format: 'uuid' })),
    attributes: t.Optional(t.Record(t.String(), t.Unknown())),
  },
  { description: 'SCIMSourceGroup Serializer' },
)

export const PatchedSCIMSourcePropertyMappingRequestSchema = t.Object(
  {
    managed: t.Optional(
      t.Union([
        t.String({
          minLength: 1,
          title: 'Managed by authentik',
          description:
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
        }),
        t.Null(),
      ]),
    ),
    name: t.Optional(t.String({ minLength: 1 })),
    expression: t.Optional(t.String({ minLength: 1 })),
  },
  { description: 'SCIMSourcePropertyMapping Serializer' },
)

export const PatchedSCIMSourceRequestSchema = t.Object(
  {
    name: t.Optional(t.String({ minLength: 1, description: "Source's display Name." })),
    slug: t.Optional(
      t.String({
        pattern: '^[-a-zA-Z0-9_]+$',
        minLength: 1,
        description: 'Internal source name, used in URLs.',
      }),
    ),
    enabled: t.Optional(t.Boolean()),
    user_property_mappings: t.Optional(t.Array(t.String({ format: 'uuid' }))),
    group_property_mappings: t.Optional(t.Array(t.String({ format: 'uuid' }))),
    user_path_template: t.Optional(t.String({ minLength: 1 })),
  },
  { description: 'SCIMSource Serializer' },
)

export const PatchedSCIMSourceUserRequestSchema = t.Object(
  {
    id: t.Optional(t.String({ minLength: 1 })),
    external_id: t.Optional(t.String({ minLength: 1 })),
    user: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    source: t.Optional(t.String({ format: 'uuid' })),
    attributes: t.Optional(t.Record(t.String(), t.Unknown())),
  },
  { description: 'SCIMSourceUser Serializer' },
)

export const PatchedSMSDeviceRequestSchema = t.Object(
  {
    name: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 64,
        description: 'The human-readable name of this device.',
      }),
    ),
  },
  { description: 'Serializer for sms authenticator devices' },
)

export const PatchedSSFProviderRequestSchema = t.Object(
  {
    name: t.Optional(t.String({ minLength: 1 })),
    signing_key: t.Optional(
      t.String({ format: 'uuid', description: 'Key used to sign the SSF Events.' }),
    ),
    oidc_auth_providers: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
    event_retention: t.Optional(t.String({ minLength: 1 })),
    push_verify_certificates: t.Optional(t.Boolean()),
  },
  { description: 'SSFProvider Serializer' },
)

export const PatchedScheduleRequestSchema = t.Object({
  rel_obj_id: t.Optional(t.Union([t.String({ minLength: 1 }), t.Null()])),
  crontab: t.Optional(t.String({ minLength: 1, description: 'When to schedule tasks' })),
  paused: t.Optional(t.Boolean({ description: 'Pause this schedule' })),
})

export const PatchedScopeMappingRequestSchema = t.Object(
  {
    managed: t.Optional(
      t.Union([
        t.String({
          minLength: 1,
          title: 'Managed by authentik',
          description:
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
        }),
        t.Null(),
      ]),
    ),
    name: t.Optional(t.String({ minLength: 1 })),
    expression: t.Optional(t.String({ minLength: 1 })),
    scope_name: t.Optional(
      t.String({ minLength: 1, description: 'Scope name requested by the client' }),
    ),
    description: t.Optional(
      t.String({
        description:
          "Description shown to the user when consenting. If left empty, the user won't be informed.",
      }),
    ),
  },
  { description: 'ScopeMapping Serializer' },
)

export const PatchedSettingsRequestSchema = t.Object(
  {
    avatars: t.Optional(
      t.String({
        minLength: 1,
        description: 'Configure how authentik should show avatars for users.',
      }),
    ),
    base_url: t.Optional(
      t.String({
        format: 'uri',
        minLength: 1,
        description:
          'Configure the base URL under which this authentik instance is reachable, e.g. https://authentik.company',
      }),
    ),
    default_user_change_name: t.Optional(
      t.Boolean({ description: 'Enable the ability for users to change their name.' }),
    ),
    default_user_change_email: t.Optional(
      t.Boolean({ description: 'Enable the ability for users to change their email address.' }),
    ),
    default_user_change_username: t.Optional(
      t.Boolean({ description: 'Enable the ability for users to change their username.' }),
    ),
    event_retention: t.Optional(
      t.String({
        minLength: 1,
        description:
          'Events will be deleted after this duration.(Format: weeks=3;days=2;hours=3,seconds=2).',
      }),
    ),
    reputation_lower_limit: t.Optional(
      t.Integer({
        minimum: -2147483648,
        maximum: 0,
        description: 'Reputation cannot decrease lower than this value. Zero or negative.',
      }),
    ),
    reputation_upper_limit: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 2147483647,
        description: 'Reputation cannot increase higher than this value. Zero or positive.',
      }),
    ),
    footer_links: t.Optional(t.Unknown()),
    gdpr_compliance: t.Optional(
      t.Boolean({
        description:
          "When enabled, all the events caused by a user will be deleted upon the user's deletion.",
      }),
    ),
    impersonation: t.Optional(t.Boolean({ description: 'Globally enable/disable impersonation.' })),
    impersonation_require_reason: t.Optional(
      t.Boolean({
        description: 'Require administrators to provide a reason for impersonating a user.',
      }),
    ),
    default_token_duration: t.Optional(
      t.String({ minLength: 1, description: 'Default token duration' }),
    ),
    default_token_length: t.Optional(
      t.Integer({ minimum: 1, maximum: 2147483647, description: 'Default token length' }),
    ),
    pagination_default_page_size: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 2147483647,
        description: 'Default page size for API responses, if no size was requested.',
      }),
    ),
    pagination_max_page_size: t.Optional(
      t.Integer({ minimum: 0, maximum: 2147483647, description: 'Maximum page size' }),
    ),
    flags: t.Optional(
      t.Object({
        core_default_app_access: t.Boolean({
          description: 'Applications with no policies bound can be accessed by any user.',
        }),
        enterprise_audit_include_expanded_diff: t.Boolean({
          description:
            'Include additional information in audit logs, may incur a performance penalty.',
        }),
        flows_continuous_login: t.Boolean({
          description:
            'Upon successful authentication, re-start authentication in other open tabs.',
        }),
        rbac_custom_permissions: t.Boolean({
          description:
            'Let permission checks decide API access. While enabled, every API request costs an additional database query.',
        }),
      }),
    ),
  },
  { description: 'Settings Serializer' },
)

export const PatchedSourceStageRequestSchema = t.Object(
  {
    name: t.Optional(t.String({ minLength: 1 })),
    source: t.Optional(t.String({ format: 'uuid' })),
    resume_timeout: t.Optional(
      t.String({
        minLength: 1,
        description:
          'Amount of time a user can take to return from the source to continue the flow (Format: hours=-1;minutes=-2;seconds=-3)',
      }),
    ),
    resume_on_match_failures: t.Optional(
      t.Array(ResumeOnMatchFailuresEnumSchema, {
        description: 'Source matching failure reasons for which the flow should resume.',
      }),
    ),
  },
  { description: 'SourceStage Serializer' },
)

export const PatchedStaticDeviceRequestSchema = t.Object(
  {
    name: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 64,
        description: 'The human-readable name of this device.',
      }),
    ),
  },
  { description: 'Serializer for static authenticator devices' },
)

export const PatchedTOTPDeviceRequestSchema = t.Object(
  {
    name: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 64,
        description: 'The human-readable name of this device.',
      }),
    ),
  },
  { description: 'Serializer for totp authenticator devices' },
)

export const PatchedTelegramSourcePropertyMappingRequestSchema = t.Object(
  {
    managed: t.Optional(
      t.Union([
        t.String({
          minLength: 1,
          title: 'Managed by authentik',
          description:
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
        }),
        t.Null(),
      ]),
    ),
    name: t.Optional(t.String({ minLength: 1 })),
    expression: t.Optional(t.String({ minLength: 1 })),
  },
  { description: 'TelegramSourcePropertyMapping Serializer' },
)

export const PatchedTelegramSourceRequestSchema = t.Object(
  {
    name: t.Optional(t.String({ minLength: 1, description: "Source's display Name." })),
    slug: t.Optional(
      t.String({
        pattern: '^[-a-zA-Z0-9_]+$',
        minLength: 1,
        description: 'Internal source name, used in URLs.',
      }),
    ),
    enabled: t.Optional(t.Boolean()),
    promoted: t.Optional(
      t.Boolean({
        description:
          'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
      }),
    ),
    authentication_flow: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'Flow to use when authenticating existing users.',
        }),
        t.Null(),
      ]),
    ),
    enrollment_flow: t.Optional(
      t.Union([
        t.String({ format: 'uuid', description: 'Flow to use when enrolling new users.' }),
        t.Null(),
      ]),
    ),
    user_property_mappings: t.Optional(t.Array(t.String({ format: 'uuid' }))),
    group_property_mappings: t.Optional(t.Array(t.String({ format: 'uuid' }))),
    policy_engine_mode: t.Optional(PolicyEngineModeSchema),
    user_matching_mode: t.Optional(UserMatchingModeEnumSchema),
    user_path_template: t.Optional(t.String({ minLength: 1 })),
    icon: t.Optional(t.String()),
    bot_username: t.Optional(t.String({ minLength: 1, description: 'Telegram bot username' })),
    bot_token: t.Optional(
      t.String({ minLength: 1, description: 'Telegram bot token', writeOnly: true }),
    ),
    request_message_access: t.Optional(
      t.Boolean({ description: 'Request access to send messages from your bot.' }),
    ),
    pre_authentication_flow: t.Optional(
      t.String({ format: 'uuid', description: 'Flow used before authentication.' }),
    ),
  },
  { description: 'Source Serializer' },
)

export const PatchedTokenRequestSchema = t.Object(
  {
    managed: t.Optional(
      t.Union([
        t.String({
          minLength: 1,
          title: 'Managed by authentik',
          description:
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
        }),
        t.Null(),
      ]),
    ),
    identifier: t.Optional(t.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 255 })),
    intent: t.Optional(IntentEnumSchema),
    user: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    description: t.Optional(t.String()),
    expires: t.Optional(t.Union([t.Date(), t.Null()])),
    expiring: t.Optional(t.Boolean()),
  },
  { description: 'Token Serializer' },
)

export const PatchedUniquePasswordPolicyRequestSchema = t.Object(
  {
    name: t.Optional(t.String({ minLength: 1 })),
    execution_logging: t.Optional(
      t.Boolean({
        description:
          'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
      }),
    ),
    password_field: t.Optional(
      t.String({
        minLength: 1,
        description: 'Field key to check, field keys defined in Prompt stages are available.',
      }),
    ),
    num_historical_passwords: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 2147483647,
        description: 'Number of passwords to check against.',
      }),
    ),
  },
  { description: 'Password Uniqueness Policy Serializer' },
)

export const PatchedUserDeleteStageRequestSchema = t.Object(
  { name: t.Optional(t.String({ minLength: 1 })) },
  { description: 'UserDeleteStage Serializer' },
)

export const PatchedUserExpirationRuleRequestSchema = t.Object(
  {
    pk: t.Optional(t.String({ format: 'uuid', title: 'Id' })),
    name: t.Optional(t.String({ minLength: 1 })),
    enabled: t.Optional(t.Boolean()),
    activity_basis: t.Optional(ActivityBasisEnumSchema),
    group: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description:
            'Only expire members of this group (including descendant groups). Leave empty to apply to every user.',
        }),
        t.Null(),
      ]),
    ),
    user_types: t.Optional(
      t.Array(UserTypeEnumSchema, {
        description: 'Only expire users of these types. Service accounts are excluded by default.',
      }),
    ),
    inactivity_duration: t.Optional(
      t.String({
        minLength: 1,
        description: 'How long a user may be inactive before they are expired.',
      }),
    ),
    action: t.Optional(OffboardingActionEnumSchema),
    revoke_sessions: t.Optional(t.Boolean()),
    revoke_tokens: t.Optional(t.Boolean()),
    warn_before: t.Optional(
      t.Union([
        t.String({
          description:
            'Schedule the offboarding and notify the user this long before they expire. Leave empty to expire users without warning.',
        }),
        t.Null(),
      ]),
    ),
    notification_transports: t.Optional(
      t.Array(t.String({ format: 'uuid' }), {
        description:
          'Select which transports should be used to warn the user. If none are selected, the notification will only be shown in the authentik UI.',
      }),
    ),
    exclude_superusers: t.Optional(
      t.Boolean({ description: 'Never expire members of a superuser group.' }),
    ),
    policy_engine_mode: t.Optional(PolicyEngineModeSchema),
  },
  {
    description:
      'Mixin to validate that a valid enterprise license\nexists before allowing to save the object',
  },
)

export const PatchedUserKerberosSourceConnectionRequestSchema = t.Object(
  {
    source: t.Optional(t.String({ format: 'uuid' })),
    identifier: t.Optional(t.String({ minLength: 1 })),
  },
  { description: 'User source connection' },
)

export const PatchedUserLDAPSourceConnectionRequestSchema = t.Object(
  {
    source: t.Optional(t.String({ format: 'uuid' })),
    identifier: t.Optional(t.String({ minLength: 1 })),
  },
  { description: 'User source connection' },
)

export const PatchedUserLoginStageRequestSchema = t.Object(
  {
    name: t.Optional(t.String({ minLength: 1 })),
    session_duration: t.Optional(
      t.String({
        minLength: 1,
        description:
          'Determines how long a session lasts. Default of 0 means that the sessions lasts until the browser is closed. (Format: hours=-1;minutes=-2;seconds=-3)',
      }),
    ),
    terminate_other_sessions: t.Optional(
      t.Boolean({ description: 'Terminate all other sessions of the user logging in.' }),
    ),
    remember_me_offset: t.Optional(
      t.String({
        minLength: 1,
        description:
          'Offset the session will be extended by when the user picks the remember me option. Default of 0 means that the remember me option will not be shown. (Format: hours=-1;minutes=-2;seconds=-3)',
      }),
    ),
    network_binding: t.Optional(NetworkBindingEnumSchema),
    geoip_binding: t.Optional(GeoipBindingEnumSchema),
    remember_device: t.Optional(
      t.String({
        minLength: 1,
        description:
          'When set to a non-zero value, authentik will save a cookie with a longer expiry,to remember the device the user is logging in from. (Format: hours=-1;minutes=-2;seconds=-3)',
      }),
    ),
  },
  { description: 'UserLoginStage Serializer' },
)

export const PatchedUserLogoutStageRequestSchema = t.Object(
  { name: t.Optional(t.String({ minLength: 1 })) },
  { description: 'UserLogoutStage Serializer' },
)

export const PatchedUserOAuthSourceConnectionRequestSchema = t.Object(
  {
    source: t.Optional(t.String({ format: 'uuid' })),
    identifier: t.Optional(t.String({ minLength: 1 })),
    access_token: t.Optional(t.Union([t.String({ writeOnly: true }), t.Null()])),
    expires: t.Optional(t.Date()),
  },
  { description: 'User source connection' },
)

export const PatchedUserPlexSourceConnectionRequestSchema = t.Object(
  {
    source: t.Optional(t.String({ format: 'uuid' })),
    identifier: t.Optional(t.String({ minLength: 1 })),
    plex_token: t.Optional(t.String({ minLength: 1, writeOnly: true })),
  },
  { description: 'User source connection' },
)

export const PatchedUserRequestSchema = t.Object(
  {
    username: t.Optional(t.String({ minLength: 1, maxLength: 150 })),
    name: t.Optional(t.String({ description: "User's display name." })),
    is_active: t.Optional(
      t.Boolean({
        title: 'Active',
        description:
          'Designates whether this user should be treated as active. Unselect this instead of deleting accounts.',
      }),
    ),
    last_login: t.Optional(t.Union([t.Date(), t.Null()])),
    groups: t.Optional(t.Array(t.String({ format: 'uuid' }))),
    roles: t.Optional(t.Array(t.String({ format: 'uuid' }))),
    email: t.Optional(t.String({ format: 'email', maxLength: 254, title: 'Email address' })),
    attributes: t.Optional(t.Record(t.String(), t.Unknown())),
    path: t.Optional(t.String({ minLength: 1 })),
    type: t.Optional(UserTypeEnumSchema),
  },
  { description: 'User Serializer' },
)

export const PatchedUserSAMLSourceConnectionRequestSchema = t.Object(
  {
    source: t.Optional(t.String({ format: 'uuid' })),
    identifier: t.Optional(t.String({ minLength: 1 })),
  },
  { description: 'User source connection' },
)

export const PatchedUserSourceConnectionRequestSchema = t.Object(
  {
    source: t.Optional(t.String({ format: 'uuid' })),
    identifier: t.Optional(t.String({ minLength: 1 })),
  },
  { description: 'User source connection' },
)

export const PatchedUserTelegramSourceConnectionRequestSchema = t.Object(
  {
    source: t.Optional(t.String({ format: 'uuid' })),
    identifier: t.Optional(t.String({ minLength: 1 })),
  },
  { description: 'User source connection' },
)

export const PatchedUserWriteStageRequestSchema = t.Object(
  {
    name: t.Optional(t.String({ minLength: 1 })),
    user_creation_mode: t.Optional(UserCreationModeEnumSchema),
    create_users_as_inactive: t.Optional(
      t.Boolean({ description: 'When set, newly created users are inactive and cannot login.' }),
    ),
    create_users_group: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'Optionally add newly created users to this group.',
        }),
        t.Null(),
      ]),
    ),
    user_type: t.Optional(UserTypeEnumSchema),
    user_path_template: t.Optional(t.String()),
  },
  { description: 'UserWriteStage Serializer' },
)

export const PatchedWSFederationProviderRequestSchema = t.Object(
  {
    name: t.Optional(t.String({ minLength: 1 })),
    authentication_flow: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description:
            'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
        }),
        t.Null(),
      ]),
    ),
    authorization_flow: t.Optional(
      t.String({ format: 'uuid', description: 'Flow used when authorizing this provider.' }),
    ),
    invalidation_flow: t.Optional(
      t.String({ format: 'uuid', description: 'Flow used ending the session from a provider.' }),
    ),
    property_mappings: t.Optional(t.Array(t.String({ format: 'uuid' }))),
    reply_url: t.Optional(t.String({ format: 'uri', minLength: 1 })),
    wtrealm: t.Optional(t.String({ minLength: 1 })),
    assertion_valid_not_before: t.Optional(
      t.String({
        minLength: 1,
        description:
          'Assertion valid not before current time + this value (Format: hours=-1;minutes=-2;seconds=-3).',
      }),
    ),
    assertion_valid_not_on_or_after: t.Optional(
      t.String({
        minLength: 1,
        description:
          'Assertion not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
      }),
    ),
    session_valid_not_on_or_after: t.Optional(
      t.String({
        minLength: 1,
        description:
          'Session not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
      }),
    ),
    name_id_mapping: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          title: 'NameID Property Mapping',
          description:
            'Configure how the NameID value will be created. When left empty, the NameIDPolicy of the incoming request will be considered',
        }),
        t.Null(),
      ]),
    ),
    authn_context_class_ref_mapping: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          title: 'AuthnContextClassRef Property Mapping',
          description:
            'Configure how the AuthnContextClassRef value will be created. When left empty, the AuthnContextClassRef will be set based on which authentication methods the user used to authenticate.',
        }),
        t.Null(),
      ]),
    ),
    saml_version: t.Optional(WSFedSAMLVersionEnumSchema),
    digest_algorithm: t.Optional(DigestAlgorithmEnumSchema),
    signature_algorithm: t.Optional(SignatureAlgorithmEnumSchema),
    signing_kp: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          title: 'Signing Keypair',
          description: 'Keypair used to sign outgoing Responses going to the Service Provider.',
        }),
        t.Null(),
      ]),
    ),
    encryption_kp: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          title: 'Encryption Keypair',
          description:
            'When selected, incoming assertions are encrypted by the IdP using the public key of the encryption keypair. The assertion is decrypted by the SP using the the private key.',
        }),
        t.Null(),
      ]),
    ),
    encryption_algorithm: t.Optional(EncryptionAlgorithmEnumSchema),
    sign_assertion: t.Optional(t.Boolean()),
    sign_logout_request: t.Optional(t.Boolean()),
    default_name_id_policy: t.Optional(SAMLNameIDPolicyEnumSchema),
  },
  { description: 'WSFederationProvider Serializer' },
)

export const PatchedWebAuthnDeviceRequestSchema = t.Object(
  { name: t.Optional(t.String({ minLength: 1, maxLength: 200 })) },
  { description: 'Serializer for WebAuthn authenticator devices' },
)

export const PermissionAssignRequestSchema = t.Object(
  {
    permissions: t.Array(t.String({ minLength: 1 })),
    model: t.Optional(ModelEnumSchema),
    object_pk: t.Optional(t.String({ minLength: 1 })),
  },
  { description: 'Request to assign a new permission' },
)

export const PermissionAssignResultSchema = t.Object(
  { id: t.String() },
  { description: 'Result from assigning permissions to a user/role' },
)

export const PermissionCheckRequestSchema = t.Object({
  name: t.String({ minLength: 1 }),
  expression: t.String({ minLength: 1 }),
  endpoints: t.Array(t.String({ minLength: 1 })),
})

export const PlexSourcePropertyMappingRequestSchema = t.Object(
  {
    managed: t.Optional(
      t.Union([
        t.String({
          minLength: 1,
          title: 'Managed by authentik',
          description:
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
        }),
        t.Null(),
      ]),
    ),
    name: t.String({ minLength: 1 }),
    expression: t.String({ minLength: 1 }),
  },
  { description: 'PlexSourcePropertyMapping Serializer' },
)

export const PlexSourceRequestSchema = t.Object(
  {
    name: t.String({ minLength: 1, description: "Source's display Name." }),
    slug: t.String({
      pattern: '^[-a-zA-Z0-9_]+$',
      minLength: 1,
      description: 'Internal source name, used in URLs.',
    }),
    enabled: t.Optional(t.Boolean()),
    promoted: t.Optional(
      t.Boolean({
        description:
          'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
      }),
    ),
    authentication_flow: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'Flow to use when authenticating existing users.',
        }),
        t.Null(),
      ]),
    ),
    enrollment_flow: t.Optional(
      t.Union([
        t.String({ format: 'uuid', description: 'Flow to use when enrolling new users.' }),
        t.Null(),
      ]),
    ),
    user_property_mappings: t.Optional(t.Array(t.String({ format: 'uuid' }))),
    group_property_mappings: t.Optional(t.Array(t.String({ format: 'uuid' }))),
    policy_engine_mode: t.Optional(PolicyEngineModeSchema),
    user_matching_mode: t.Optional(UserMatchingModeEnumSchema),
    user_path_template: t.Optional(t.String({ minLength: 1 })),
    icon: t.Optional(t.String()),
    group_matching_mode: t.Optional(GroupMatchingModeEnumSchema),
    client_id: t.Optional(
      t.String({ minLength: 1, description: 'Client identifier used to talk to Plex.' }),
    ),
    allowed_servers: t.Optional(
      t.Array(t.String({ minLength: 1 }), {
        description:
          'Which servers a user has to be a member of to be granted access. Empty list allows every server.',
      }),
    ),
    allow_friends: t.Optional(
      t.Boolean({
        description: "Allow friends to authenticate, even if you don't share a server.",
      }),
    ),
    plex_token: t.String({ minLength: 1, description: 'Plex token used to check friends' }),
  },
  { description: 'Plex Source Serializer' },
)

export const PlexTokenRedeemRequestSchema = t.Object(
  { plex_token: t.String({ minLength: 1 }) },
  { description: 'Serializer to redeem a plex token' },
)

export const PolicyBindingRequestSchema = t.Object(
  {
    policy: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
    group: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
    user: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    target: t.String({ format: 'uuid' }),
    negate: t.Optional(
      t.Boolean({ description: 'Negates the outcome of the policy. Messages are unaffected.' }),
    ),
    enabled: t.Optional(t.Boolean()),
    dry_run: t.Optional(t.Boolean({ description: 'Execute the policy but ignore its result.' })),
    order: t.Integer({ minimum: -2147483648, maximum: 2147483647 }),
    timeout: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 2147483647,
        description: 'Timeout after which Policy execution is terminated.',
      }),
    ),
    failure_result: t.Optional(t.Boolean({ description: 'Result if the Policy execution fails.' })),
  },
  { description: 'PolicyBinding Serializer' },
)

export const PolicyTestRequestSchema = t.Object(
  {
    user: t.Integer({ maximum: 9007199254740991 }),
    context: t.Optional(t.Record(t.String(), t.Unknown())),
  },
  { description: 'Test policy execution for a user with context' },
)

export const PromptRequestSchema = t.Object(
  {
    name: t.String({ minLength: 1 }),
    field_key: t.String({
      minLength: 1,
      description: 'Name of the form field, also used to store the value',
    }),
    label: t.String({ minLength: 1 }),
    type: PromptTypeEnumSchema,
    required: t.Optional(t.Boolean()),
    placeholder: t.Optional(
      t.String({
        description:
          'Optionally provide a short hint that describes the expected input value. When creating a fixed choice field, enable interpreting as expression and return a list to return multiple choices.',
      }),
    ),
    initial_value: t.Optional(
      t.String({
        description:
          'Optionally pre-fill the input with an initial value. When creating a fixed choice field, enable interpreting as expression and return a list to return multiple default choices.',
      }),
    ),
    order: t.Optional(t.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    sub_text: t.Optional(t.String()),
    placeholder_expression: t.Optional(t.Boolean()),
    initial_value_expression: t.Optional(t.Boolean()),
  },
  { description: 'Prompt Serializer' },
)

export const PromptStageRequestSchema = t.Object(
  {
    name: t.String({ minLength: 1 }),
    fields: t.Array(t.String({ format: 'uuid' })),
    validation_policies: t.Optional(t.Array(t.String({ format: 'uuid' }))),
  },
  { description: 'PromptStage Serializer' },
)

export const PropertyMappingPreviewSchema = t.Object(
  { preview: t.Readonly(t.Record(t.String(), t.Unknown(), { readOnly: true })) },
  {
    description:
      'Preview how the current user is mapped via the property mappings selected in a provider',
  },
)

export const PropertyMappingTestRequestSchema = t.Object(
  {
    user: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    context: t.Optional(t.Record(t.String(), t.Unknown())),
    group: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
  },
  { description: 'Test property mapping execution for a user/group with context' },
)

export const PropertyMappingTestResultSchema = t.Object(
  {
    result: t.Readonly(t.String({ readOnly: true })),
    successful: t.Readonly(t.Boolean({ readOnly: true })),
  },
  { description: 'Result of a Property-mapping test' },
)

export const ProviderModelEnumSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const ProxyProviderRequestSchema = t.Object(
  {
    name: t.String({ minLength: 1 }),
    authentication_flow: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description:
            'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
        }),
        t.Null(),
      ]),
    ),
    authorization_flow: t.String({
      format: 'uuid',
      description: 'Flow used when authorizing this provider.',
    }),
    invalidation_flow: t.String({
      format: 'uuid',
      description: 'Flow used ending the session from a provider.',
    }),
    property_mappings: t.Optional(t.Array(t.String({ format: 'uuid' }))),
    internal_host: t.Optional(t.String({ format: 'uri' })),
    external_host: t.String({ format: 'uri', minLength: 1 }),
    internal_host_ssl_validation: t.Optional(
      t.Boolean({ description: 'Validate SSL Certificates of upstream servers' }),
    ),
    certificate: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
    skip_path_regex: t.Optional(
      t.String({
        description:
          'Regular expressions for which authentication is not required. Each new line is interpreted as a new Regular Expression.',
      }),
    ),
    basic_auth_enabled: t.Optional(
      t.Boolean({
        title: 'Set HTTP-Basic Authentication',
        description:
          'Set a custom HTTP-Basic Authentication header based on values from authentik.',
      }),
    ),
    basic_auth_password_attribute: t.Optional(
      t.String({
        title: 'HTTP-Basic Password Key',
        description: 'User/Group Attribute used for the password part of the HTTP-Basic Header.',
      }),
    ),
    basic_auth_user_attribute: t.Optional(
      t.String({
        title: 'HTTP-Basic Username Key',
        description:
          "User/Group Attribute used for the user part of the HTTP-Basic Header. If not set, the user's Email address is used.",
      }),
    ),
    mode: t.Optional(ProxyModeSchema),
    intercept_header_auth: t.Optional(
      t.Boolean({
        description:
          'When enabled, this provider will intercept the authorization header and authenticate requests based on its value.',
      }),
    ),
    cookie_domain: t.Optional(t.String()),
    jwt_federation_sources: t.Optional(
      t.Array(
        t.String({
          format: 'uuid',
          title: 'Any JWT signed by the JWK of the selected source can be used to authenticate.',
        }),
        { title: 'Any JWT signed by the JWK of the selected source can be used to authenticate.' },
      ),
    ),
    jwt_federation_providers: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
    access_token_validity: t.Optional(
      t.String({
        minLength: 1,
        description:
          'Tokens not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
      }),
    ),
    refresh_token_validity: t.Optional(
      t.String({
        minLength: 1,
        description:
          'Tokens not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
      }),
    ),
  },
  { description: 'ProxyProvider Serializer' },
)

export const RACPropertyMappingRequestSchema = t.Object(
  {
    managed: t.Optional(
      t.Union([
        t.String({
          minLength: 1,
          title: 'Managed by authentik',
          description:
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
        }),
        t.Null(),
      ]),
    ),
    name: t.String({ minLength: 1 }),
    expression: t.Optional(t.String()),
    static_settings: t.Record(t.String(), t.Unknown()),
  },
  { description: 'RACPropertyMapping Serializer' },
)

export const RACProviderRequestSchema = t.Object(
  {
    name: t.String({ minLength: 1 }),
    authentication_flow: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description:
            'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
        }),
        t.Null(),
      ]),
    ),
    authorization_flow: t.String({
      format: 'uuid',
      description: 'Flow used when authorizing this provider.',
    }),
    property_mappings: t.Optional(t.Array(t.String({ format: 'uuid' }))),
    settings: t.Optional(t.Record(t.String(), t.Unknown())),
    access_group: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description:
            'Only devices in this access group can be accessed through this provider. When left empty, every device the user has access to can be accessed.',
        }),
        t.Null(),
      ]),
    ),
    maximum_connections: t.Optional(
      t.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Maximum concurrent connections to a single device. Can be set to -1 to disable the limit.',
      }),
    ),
    auth_mode: t.Optional(RACProviderAuthModeEnumSchema),
    connection_expiry: t.Optional(
      t.String({
        minLength: 1,
        description:
          'Determines how long a session lasts. Default of 0 means that the sessions lasts until the browser is closed. (Format: hours=-1;minutes=-2;seconds=-3)',
      }),
    ),
    delete_token_on_disconnect: t.Optional(
      t.Boolean({
        description: 'When set to true, connection tokens will be deleted upon disconnect.',
      }),
    ),
  },
  { description: 'RACProvider Serializer' },
)

export const RadiusCheckAccessSchema = t.Object(
  { attributes: t.Optional(t.String()), access: PolicyTestResultSchema },
  { description: "Base serializer class which doesn't implement create/update methods" },
)

export const RadiusProviderPropertyMappingRequestSchema = t.Object(
  {
    managed: t.Optional(
      t.Union([
        t.String({
          minLength: 1,
          title: 'Managed by authentik',
          description:
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
        }),
        t.Null(),
      ]),
    ),
    name: t.String({ minLength: 1 }),
    expression: t.String({ minLength: 1 }),
  },
  { description: 'RadiusProviderPropertyMapping Serializer' },
)

export const RadiusProviderRequestSchema = t.Object(
  {
    name: t.String({ minLength: 1 }),
    authentication_flow: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description:
            'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
        }),
        t.Null(),
      ]),
    ),
    authorization_flow: t.String({
      format: 'uuid',
      description: 'Flow used when authorizing this provider.',
    }),
    invalidation_flow: t.String({
      format: 'uuid',
      description: 'Flow used ending the session from a provider.',
    }),
    property_mappings: t.Optional(t.Array(t.String({ format: 'uuid' }))),
    client_networks: t.Optional(
      t.String({
        minLength: 1,
        description:
          'List of CIDRs (comma-separated) that clients can connect from. A more specific CIDR will match before a looser one. Clients connecting from a non-specified CIDR will be dropped.',
      }),
    ),
    shared_secret: t.Optional(
      t.String({
        minLength: 1,
        description: 'Shared secret between clients and server to hash packets.',
      }),
    ),
    mfa_support: t.Optional(
      t.Boolean({
        description:
          'When enabled, code-based multi-factor authentication can be used by appending a semicolon and the TOTP code to the password. This should only be enabled if all users that will bind to this provider have a TOTP device configured, as otherwise a password may incorrectly be rejected if it contains a semicolon.',
      }),
    ),
    certificate: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
  },
  { description: 'RadiusProvider Serializer' },
)

export const RedirectStageRequestSchema = t.Object(
  {
    name: t.String({ minLength: 1 }),
    keep_context: t.Optional(t.Boolean()),
    mode: RedirectStageModeEnumSchema,
    target_static: t.Optional(t.String()),
    target_flow: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
  },
  { description: 'RedirectStage Serializer' },
)

export const ReputationPolicyRequestSchema = t.Object(
  {
    name: t.String({ minLength: 1 }),
    execution_logging: t.Optional(
      t.Boolean({
        description:
          'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
      }),
    ),
    check_ip: t.Optional(t.Boolean()),
    check_username: t.Optional(t.Boolean()),
    threshold: t.Optional(t.Integer({ minimum: -2147483648, maximum: 2147483647 })),
  },
  { description: 'Reputation Policy Serializer' },
)

export const RequestRuleBindingRequestSchema = t.Object(
  {
    uuid: t.Optional(t.String({ format: 'uuid' })),
    policy_engine_mode: t.Optional(PolicyEngineModeSchema),
    rule: t.String({ format: 'uuid' }),
    target: t.String({ format: 'uuid' }),
    expiry_pending: t.Optional(
      t.String({
        minLength: 1,
        description:
          'How long a request against this binding stays pending before it automatically lapses if not approved or denied.',
      }),
    ),
    expiry_granted_max: t.Optional(
      t.String({
        minLength: 1,
        description: 'The maximum duration a grant approved against this binding can last.',
      }),
    ),
  },
  {
    description:
      'Mixin to validate that a valid enterprise license\nexists before allowing to save the object',
  },
)

export const RequestRuleChildBindingRequestSchema = t.Object({
  uuid: t.Optional(t.String({ format: 'uuid' })),
  binding: t.String({ format: 'uuid' }),
  target: t.String({ format: 'uuid' }),
})

export const RequestRuleRequestSchema = t.Object(
  {
    uuid: t.Optional(t.String({ format: 'uuid' })),
    policy_engine_mode: t.Optional(PolicyEngineModeSchema),
    name: t.String({ minLength: 1 }),
    notification_transports: t.Optional(t.Array(t.String({ format: 'uuid' }))),
    notification_mode: t.Optional(NotificationModeEnumSchema),
    min_reviewers: t.Optional(t.Integer({ minimum: 0, maximum: 32767 })),
    min_reviewers_is_per_group: t.Optional(t.Boolean()),
    request_flow: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
  },
  {
    description:
      'Mixin to validate that a valid enterprise license\nexists before allowing to save the object',
  },
)

export const ReviewRequestSchema = t.Object(
  {
    iteration: t.String({ format: 'uuid' }),
    note: t.Optional(t.Union([t.String({ minLength: 1 }), t.Null()])),
  },
  {
    description:
      'Mixin to validate that a valid enterprise license\nexists before allowing to save the object',
  },
)

export const RoleRequestSchema = t.Object(
  { name: t.String({ minLength: 1 }) },
  { description: 'Role serializer' },
)

export const SAMLMetadataSchema = t.Object(
  { metadata: t.String(), download_url: t.Optional(t.Union([t.String(), t.Null()])) },
  { description: 'SAML Provider Metadata serializer' },
)

export const SAMLPropertyMappingRequestSchema = t.Object(
  {
    managed: t.Optional(
      t.Union([
        t.String({
          minLength: 1,
          title: 'Managed by authentik',
          description:
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
        }),
        t.Null(),
      ]),
    ),
    name: t.String({ minLength: 1 }),
    expression: t.String({ minLength: 1 }),
    saml_name: t.String({ minLength: 1 }),
    friendly_name: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { description: 'SAMLPropertyMapping Serializer' },
)

export const SAMLProviderImportRequestSchema = t.Object(
  {
    name: t.String({ minLength: 1 }),
    authorization_flow: t.String({ format: 'uuid' }),
    invalidation_flow: t.String({ format: 'uuid' }),
    file: t.File(),
  },
  { description: 'Import saml provider from XML Metadata' },
)

export const SAMLProviderRequestSchema = t.Object(
  {
    name: t.String({ minLength: 1 }),
    authentication_flow: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description:
            'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
        }),
        t.Null(),
      ]),
    ),
    authorization_flow: t.String({
      format: 'uuid',
      description: 'Flow used when authorizing this provider.',
    }),
    invalidation_flow: t.String({
      format: 'uuid',
      description: 'Flow used ending the session from a provider.',
    }),
    property_mappings: t.Optional(t.Array(t.String({ format: 'uuid' }))),
    acs_url: t.String({ format: 'uri', minLength: 1 }),
    sls_url: t.Optional(
      t.String({
        format: 'uri',
        description: 'Single Logout Service URL where the logout response should be sent.',
      }),
    ),
    audience: t.Optional(
      t.String({
        description:
          'Value of the audience restriction field of the assertion. When left empty, no audience restriction will be added.',
      }),
    ),
    issuer_override: t.Optional(
      t.String({
        description:
          'Also known as EntityID. Providing a value overrides the default issuer generated by authentik.',
      }),
    ),
    assertion_valid_not_before: t.Optional(
      t.String({
        minLength: 1,
        description:
          'Assertion valid not before current time + this value (Format: hours=-1;minutes=-2;seconds=-3).',
      }),
    ),
    assertion_valid_not_on_or_after: t.Optional(
      t.String({
        minLength: 1,
        description:
          'Assertion not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
      }),
    ),
    session_valid_not_on_or_after: t.Optional(
      t.String({
        minLength: 1,
        description:
          'Session not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
      }),
    ),
    name_id_mapping: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          title: 'NameID Property Mapping',
          description:
            'Configure how the NameID value will be created. When left empty, the NameIDPolicy of the incoming request will be considered',
        }),
        t.Null(),
      ]),
    ),
    authn_context_class_ref_mapping: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          title: 'AuthnContextClassRef Property Mapping',
          description:
            'Configure how the AuthnContextClassRef value will be created. When left empty, the AuthnContextClassRef will be set based on which authentication methods the user used to authenticate.',
        }),
        t.Null(),
      ]),
    ),
    digest_algorithm: t.Optional(DigestAlgorithmEnumSchema),
    signature_algorithm: t.Optional(SignatureAlgorithmEnumSchema),
    signing_kp: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          title: 'Signing Keypair',
          description: 'Keypair used to sign outgoing Responses going to the Service Provider.',
        }),
        t.Null(),
      ]),
    ),
    verification_kp: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          title: 'Verification Certificate',
          description:
            "When selected, incoming assertion's Signatures will be validated against this certificate. To allow unsigned Requests, leave on default.",
        }),
        t.Null(),
      ]),
    ),
    encryption_kp: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          title: 'Encryption Keypair',
          description:
            'When selected, incoming assertions are encrypted by the IdP using the public key of the encryption keypair. The assertion is decrypted by the SP using the the private key.',
        }),
        t.Null(),
      ]),
    ),
    encryption_algorithm: t.Optional(EncryptionAlgorithmEnumSchema),
    sign_assertion: t.Optional(t.Boolean()),
    sign_response: t.Optional(t.Boolean()),
    sign_logout_request: t.Optional(t.Boolean()),
    sign_logout_response: t.Optional(t.Boolean()),
    ignore_force_authn: t.Optional(
      t.Boolean({
        description:
          'When enabled, the ForceAuthn attribute set by the Service Provider on an AuthnRequest is ignored and an existing session is used. When disabled, ForceAuthn requires the user to re-authenticate.',
      }),
    ),
    sp_binding: t.Optional(SAMLBindingsEnumSchema),
    sls_binding: t.Optional(SAMLBindingsEnumSchema),
    logout_method: t.Optional(SAMLLogoutMethodsSchema),
    default_relay_state: t.Optional(
      t.String({ description: 'Default relay_state value for IDP-initiated logins' }),
    ),
    default_name_id_policy: t.Optional(SAMLNameIDPolicyEnumSchema),
    jwt_federation_providers: t.Optional(
      t.Array(t.Integer({ maximum: 9007199254740991 }), {
        description:
          'OAuth2 providers which can exchange their JWTs for a SAML Response of this provider via token exchange.',
      }),
    ),
  },
  { description: 'SAMLProvider Serializer' },
)

export const SAMLSourcePropertyMappingRequestSchema = t.Object(
  {
    managed: t.Optional(
      t.Union([
        t.String({
          minLength: 1,
          title: 'Managed by authentik',
          description:
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
        }),
        t.Null(),
      ]),
    ),
    name: t.String({ minLength: 1 }),
    expression: t.String({ minLength: 1 }),
  },
  { description: 'SAMLSourcePropertyMapping Serializer' },
)

export const SAMLSourceRequestSchema = t.Object(
  {
    name: t.String({ minLength: 1, description: "Source's display Name." }),
    slug: t.String({
      pattern: '^[-a-zA-Z0-9_]+$',
      minLength: 1,
      description: 'Internal source name, used in URLs.',
    }),
    enabled: t.Optional(t.Boolean()),
    promoted: t.Optional(
      t.Boolean({
        description:
          'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
      }),
    ),
    authentication_flow: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'Flow to use when authenticating existing users.',
        }),
        t.Null(),
      ]),
    ),
    enrollment_flow: t.Optional(
      t.Union([
        t.String({ format: 'uuid', description: 'Flow to use when enrolling new users.' }),
        t.Null(),
      ]),
    ),
    user_property_mappings: t.Optional(t.Array(t.String({ format: 'uuid' }))),
    group_property_mappings: t.Optional(t.Array(t.String({ format: 'uuid' }))),
    policy_engine_mode: t.Optional(PolicyEngineModeSchema),
    user_matching_mode: t.Optional(UserMatchingModeEnumSchema),
    user_path_template: t.Optional(t.String({ minLength: 1 })),
    icon: t.Optional(t.String()),
    group_matching_mode: t.Optional(GroupMatchingModeEnumSchema),
    pre_authentication_flow: t.String({
      format: 'uuid',
      description: 'Flow used before authentication.',
    }),
    issuer_override: t.Optional(
      t.String({ description: 'Also known as Entity ID. Defaults to the Metadata URL.' }),
    ),
    sso_url: t.String({
      format: 'uri',
      minLength: 1,
      description: 'URL that the initial Login request is sent to.',
    }),
    slo_url: t.Optional(
      t.Union([
        t.String({
          format: 'uri',
          description: 'Optional URL if your IDP supports Single-Logout.',
        }),
        t.Null(),
      ]),
    ),
    allow_idp_initiated: t.Optional(
      t.Boolean({
        description:
          'Allows authentication flows initiated by the IdP. This can be a security risk, as no validation of the request ID is done.',
      }),
    ),
    force_authn: t.Optional(
      t.Boolean({
        description:
          'When enabled, the IdP will re-authenticate the user even if a session exists.',
      }),
    ),
    name_id_policy: t.Optional(SAMLNameIDPolicyEnumSchema),
    binding_type: t.Optional(BindingTypeEnumSchema),
    verification_kp: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          title: 'Verification Certificate',
          description:
            "When selected, incoming assertion's Signatures will be validated against this certificate. To allow unsigned Requests, leave on default.",
        }),
        t.Null(),
      ]),
    ),
    signing_kp: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          title: 'Signing Keypair',
          description: 'Keypair used to sign outgoing Responses going to the Identity Provider.',
        }),
        t.Null(),
      ]),
    ),
    digest_algorithm: t.Optional(DigestAlgorithmEnumSchema),
    signature_algorithm: t.Optional(SignatureAlgorithmEnumSchema),
    temporary_user_delete_after: t.Optional(
      t.String({
        minLength: 1,
        title: 'Delete temporary users after',
        description:
          "Time offset when temporary users should be deleted. This only applies if your IDP uses the NameID Format 'transient', and the user doesn't log out manually. (Format: hours=1;minutes=2;seconds=3).",
      }),
    ),
    encryption_kp: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          title: 'Encryption Keypair',
          description:
            'When selected, incoming assertions are encrypted by the IdP using the public key of the encryption keypair. The assertion is decrypted by the SP using the the private key.',
        }),
        t.Null(),
      ]),
    ),
    signed_assertion: t.Optional(t.Boolean()),
    signed_response: t.Optional(t.Boolean()),
  },
  { description: 'SAMLSource Serializer' },
)

export const SCIMMappingRequestSchema = t.Object(
  {
    managed: t.Optional(
      t.Union([
        t.String({
          minLength: 1,
          title: 'Managed by authentik',
          description:
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
        }),
        t.Null(),
      ]),
    ),
    name: t.String({ minLength: 1 }),
    expression: t.String({ minLength: 1 }),
  },
  { description: 'SCIMMapping Serializer' },
)

export const SCIMProviderGroupRequestSchema = t.Object(
  {
    scim_id: t.String({ minLength: 1 }),
    group: t.String({ format: 'uuid' }),
    provider: t.Integer({ maximum: 9007199254740991 }),
  },
  { description: 'SCIMProviderGroup Serializer' },
)

export const SCIMProviderRequestSchema = t.Object(
  {
    name: t.String({ minLength: 1 }),
    property_mappings: t.Optional(t.Array(t.String({ format: 'uuid' }))),
    property_mappings_group: t.Optional(
      t.Array(t.String({ format: 'uuid' }), {
        description: 'Property mappings used for group creation/updating.',
      }),
    ),
    url: t.String({ minLength: 1, description: 'Base URL to SCIM requests, usually ends in /v2' }),
    verify_certificates: t.Optional(t.Boolean()),
    token: t.Optional(t.String({ description: 'Authentication token', writeOnly: true })),
    auth_mode: t.Optional(SCIMAuthenticationModeEnumSchema),
    auth_basic_user: t.Optional(
      t.String({ description: 'Username used for Basic authentication' }),
    ),
    auth_basic_password: t.Optional(
      t.String({ description: 'Password used for Basic authentication', writeOnly: true }),
    ),
    auth_oauth: t.Optional(
      t.Union([
        t.String({ format: 'uuid', description: 'OAuth Source used for authentication' }),
        t.Null(),
      ]),
    ),
    auth_oauth_params: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description: 'Additional OAuth parameters, such as grant_type',
      }),
    ),
    compatibility_mode: t.Optional(CompatibilityModeEnumSchema),
    service_provider_config_cache_timeout: t.Optional(
      t.String({
        minLength: 1,
        description:
          'Cache duration for ServiceProviderConfig responses. Set minutes=0 to disable.',
      }),
    ),
    exclude_users_service_account: t.Optional(t.Boolean()),
    sync_page_size: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 2147483647,
        description: 'Controls the number of objects synced in a single task',
      }),
    ),
    sync_page_timeout: t.Optional(
      t.String({ minLength: 1, description: 'Timeout for synchronization of a single page' }),
    ),
    discovery_enabled: t.Optional(
      t.Boolean({
        description:
          'When enabled, authentik will attempt to discover existing resources in the remote system.',
      }),
    ),
    group_filters: t.Optional(
      t.Array(t.String({ format: 'uuid' }), {
        description: 'Group filters used to define sync-scope for groups.',
      }),
    ),
    dry_run: t.Optional(
      t.Boolean({
        description:
          'When enabled, provider will not modify or create objects in the remote system.',
      }),
    ),
  },
  { description: 'SCIMProvider Serializer' },
)

export const SCIMProviderUserRequestSchema = t.Object(
  {
    scim_id: t.String({ minLength: 1 }),
    user: t.Integer({ maximum: 9007199254740991 }),
    provider: t.Integer({ maximum: 9007199254740991 }),
  },
  { description: 'SCIMProviderUser Serializer' },
)

export const SCIMSourceGroupRequestSchema = t.Object(
  {
    id: t.Optional(t.String({ minLength: 1 })),
    external_id: t.String({ minLength: 1 }),
    group: t.String({ format: 'uuid' }),
    source: t.String({ format: 'uuid' }),
    attributes: t.Optional(t.Record(t.String(), t.Unknown())),
  },
  { description: 'SCIMSourceGroup Serializer' },
)

export const SCIMSourcePropertyMappingRequestSchema = t.Object(
  {
    managed: t.Optional(
      t.Union([
        t.String({
          minLength: 1,
          title: 'Managed by authentik',
          description:
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
        }),
        t.Null(),
      ]),
    ),
    name: t.String({ minLength: 1 }),
    expression: t.String({ minLength: 1 }),
  },
  { description: 'SCIMSourcePropertyMapping Serializer' },
)

export const SCIMSourceRequestSchema = t.Object(
  {
    name: t.String({ minLength: 1, description: "Source's display Name." }),
    slug: t.String({
      pattern: '^[-a-zA-Z0-9_]+$',
      minLength: 1,
      description: 'Internal source name, used in URLs.',
    }),
    enabled: t.Optional(t.Boolean()),
    user_property_mappings: t.Optional(t.Array(t.String({ format: 'uuid' }))),
    group_property_mappings: t.Optional(t.Array(t.String({ format: 'uuid' }))),
    user_path_template: t.Optional(t.String({ minLength: 1 })),
  },
  { description: 'SCIMSource Serializer' },
)

export const SCIMSourceUserRequestSchema = t.Object(
  {
    id: t.Optional(t.String({ minLength: 1 })),
    external_id: t.String({ minLength: 1 }),
    user: t.Integer({ maximum: 9007199254740991 }),
    source: t.String({ format: 'uuid' }),
    attributes: t.Optional(t.Record(t.String(), t.Unknown())),
  },
  { description: 'SCIMSourceUser Serializer' },
)

export const SMSDeviceRequestSchema = t.Object(
  {
    name: t.String({
      minLength: 1,
      maxLength: 64,
      description: 'The human-readable name of this device.',
    }),
  },
  { description: 'Serializer for sms authenticator devices' },
)

export const SSFProviderRequestSchema = t.Object(
  {
    name: t.String({ minLength: 1 }),
    signing_key: t.String({ format: 'uuid', description: 'Key used to sign the SSF Events.' }),
    oidc_auth_providers: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
    event_retention: t.Optional(t.String({ minLength: 1 })),
    push_verify_certificates: t.Optional(t.Boolean()),
  },
  { description: 'SSFProvider Serializer' },
)

export const ScheduleRequestSchema = t.Object({
  rel_obj_id: t.Optional(t.Union([t.String({ minLength: 1 }), t.Null()])),
  crontab: t.String({ minLength: 1, description: 'When to schedule tasks' }),
  paused: t.Optional(t.Boolean({ description: 'Pause this schedule' })),
})

export const ScopeMappingRequestSchema = t.Object(
  {
    managed: t.Optional(
      t.Union([
        t.String({
          minLength: 1,
          title: 'Managed by authentik',
          description:
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
        }),
        t.Null(),
      ]),
    ),
    name: t.String({ minLength: 1 }),
    expression: t.String({ minLength: 1 }),
    scope_name: t.String({ minLength: 1, description: 'Scope name requested by the client' }),
    description: t.Optional(
      t.String({
        description:
          "Description shown to the user when consenting. If left empty, the user won't be informed.",
      }),
    ),
  },
  { description: 'ScopeMapping Serializer' },
)

export const ServerLogRequestSchema = t.Object(
  { message: t.String({ minLength: 1 }) },
  { description: "Base serializer class which doesn't implement create/update methods" },
)

export const ServiceConnectionStateSchema = t.Object(
  {
    healthy: t.Readonly(t.Boolean({ readOnly: true })),
    version: t.Readonly(t.String({ readOnly: true })),
  },
  { description: 'Serializer for Service connection state' },
)

export const UserSelfGroupsSchema = t.Object({
  name: t.Readonly(t.String({ readOnly: true })),
  pk: t.Readonly(t.String({ readOnly: true })),
})

export const UserSelfRolesSchema = t.Object({
  name: t.Readonly(t.String({ readOnly: true })),
  pk: t.Readonly(t.String({ readOnly: true })),
})

export const UserSelfSchema = t.Object(
  {
    pk: t.Readonly(t.Integer({ maximum: 9007199254740991, title: 'ID', readOnly: true })),
    username: t.String({
      pattern: '^[\\w.@+-]+$',
      maxLength: 150,
      description: 'Required. 150 characters or fewer. Letters, digits and @/./+/-/_ only.',
    }),
    name: t.String({ description: "User's display name." }),
    is_active: t.Readonly(
      t.Boolean({
        title: 'Active',
        description:
          'Designates whether this user should be treated as active. Unselect this instead of deleting accounts.',
        readOnly: true,
      }),
    ),
    is_superuser: t.Readonly(t.Boolean({ readOnly: true })),
    is_current: t.Readonly(
      t.Boolean({
        description: 'Return whether this user owns the current browser session.',
        readOnly: true,
      }),
    ),
    groups: t.Readonly(t.Array(UserSelfGroupsSchema, { readOnly: true })),
    roles: t.Readonly(t.Array(UserSelfRolesSchema, { readOnly: true })),
    email: t.Optional(t.String({ format: 'email', maxLength: 254, title: 'Email address' })),
    avatar: t.Readonly(
      t.String({
        description: "User's avatar, either a http/https URL or a data URI",
        readOnly: true,
      }),
    ),
    uid: t.Readonly(t.String({ readOnly: true })),
    settings: t.Readonly(
      t.Record(t.String(), t.Unknown(), {
        description: 'Get user settings with brand and group settings applied',
        readOnly: true,
      }),
    ),
    type: t.Optional(UserTypeEnumSchema),
    system_permissions: t.Readonly(
      t.Array(t.String(), {
        description: 'Get all system permissions assigned to the user',
        readOnly: true,
      }),
    ),
  },
  { description: 'User Serializer for information a user can retrieve about themselves' },
)

export const SessionUserSchema = t.Object(
  { user: UserSelfSchema, original: t.Optional(UserSelfSchema), users: t.Array(UserSelfSchema) },
  {
    description:
      'Response for the /user/me endpoint, returns the currently active user (as `user` property)\nand, if this user is being impersonated, the original user in the `original` property.',
  },
)

export const SettingsSchema = t.Object(
  {
    avatars: t.Optional(
      t.String({ description: 'Configure how authentik should show avatars for users.' }),
    ),
    base_url: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Configure the base URL under which this authentik instance is reachable, e.g. https://authentik.company',
      }),
    ),
    default_user_change_name: t.Optional(
      t.Boolean({ description: 'Enable the ability for users to change their name.' }),
    ),
    default_user_change_email: t.Optional(
      t.Boolean({ description: 'Enable the ability for users to change their email address.' }),
    ),
    default_user_change_username: t.Optional(
      t.Boolean({ description: 'Enable the ability for users to change their username.' }),
    ),
    event_retention: t.Optional(
      t.String({
        description:
          'Events will be deleted after this duration.(Format: weeks=3;days=2;hours=3,seconds=2).',
      }),
    ),
    reputation_lower_limit: t.Optional(
      t.Integer({
        minimum: -2147483648,
        maximum: 0,
        description: 'Reputation cannot decrease lower than this value. Zero or negative.',
      }),
    ),
    reputation_upper_limit: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 2147483647,
        description: 'Reputation cannot increase higher than this value. Zero or positive.',
      }),
    ),
    footer_links: t.Optional(t.Unknown()),
    gdpr_compliance: t.Optional(
      t.Boolean({
        description:
          "When enabled, all the events caused by a user will be deleted upon the user's deletion.",
      }),
    ),
    impersonation: t.Optional(t.Boolean({ description: 'Globally enable/disable impersonation.' })),
    impersonation_require_reason: t.Optional(
      t.Boolean({
        description: 'Require administrators to provide a reason for impersonating a user.',
      }),
    ),
    default_token_duration: t.Optional(t.String({ description: 'Default token duration' })),
    default_token_length: t.Optional(
      t.Integer({ minimum: 1, maximum: 2147483647, description: 'Default token length' }),
    ),
    pagination_default_page_size: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 2147483647,
        description: 'Default page size for API responses, if no size was requested.',
      }),
    ),
    pagination_max_page_size: t.Optional(
      t.Integer({ minimum: 0, maximum: 2147483647, description: 'Maximum page size' }),
    ),
    flags: t.Object({
      core_default_app_access: t.Boolean({
        description: 'Applications with no policies bound can be accessed by any user.',
      }),
      enterprise_audit_include_expanded_diff: t.Boolean({
        description:
          'Include additional information in audit logs, may incur a performance penalty.',
      }),
      flows_continuous_login: t.Boolean({
        description: 'Upon successful authentication, re-start authentication in other open tabs.',
      }),
      rbac_custom_permissions: t.Boolean({
        description:
          'Let permission checks decide API access. While enabled, every API request costs an additional database query.',
      }),
    }),
  },
  { description: 'Settings Serializer' },
)

export const SettingsRequestSchema = t.Object(
  {
    avatars: t.Optional(
      t.String({
        minLength: 1,
        description: 'Configure how authentik should show avatars for users.',
      }),
    ),
    base_url: t.Optional(
      t.String({
        format: 'uri',
        minLength: 1,
        description:
          'Configure the base URL under which this authentik instance is reachable, e.g. https://authentik.company',
      }),
    ),
    default_user_change_name: t.Optional(
      t.Boolean({ description: 'Enable the ability for users to change their name.' }),
    ),
    default_user_change_email: t.Optional(
      t.Boolean({ description: 'Enable the ability for users to change their email address.' }),
    ),
    default_user_change_username: t.Optional(
      t.Boolean({ description: 'Enable the ability for users to change their username.' }),
    ),
    event_retention: t.Optional(
      t.String({
        minLength: 1,
        description:
          'Events will be deleted after this duration.(Format: weeks=3;days=2;hours=3,seconds=2).',
      }),
    ),
    reputation_lower_limit: t.Optional(
      t.Integer({
        minimum: -2147483648,
        maximum: 0,
        description: 'Reputation cannot decrease lower than this value. Zero or negative.',
      }),
    ),
    reputation_upper_limit: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 2147483647,
        description: 'Reputation cannot increase higher than this value. Zero or positive.',
      }),
    ),
    footer_links: t.Optional(t.Unknown()),
    gdpr_compliance: t.Optional(
      t.Boolean({
        description:
          "When enabled, all the events caused by a user will be deleted upon the user's deletion.",
      }),
    ),
    impersonation: t.Optional(t.Boolean({ description: 'Globally enable/disable impersonation.' })),
    impersonation_require_reason: t.Optional(
      t.Boolean({
        description: 'Require administrators to provide a reason for impersonating a user.',
      }),
    ),
    default_token_duration: t.Optional(
      t.String({ minLength: 1, description: 'Default token duration' }),
    ),
    default_token_length: t.Optional(
      t.Integer({ minimum: 1, maximum: 2147483647, description: 'Default token length' }),
    ),
    pagination_default_page_size: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 2147483647,
        description: 'Default page size for API responses, if no size was requested.',
      }),
    ),
    pagination_max_page_size: t.Optional(
      t.Integer({ minimum: 0, maximum: 2147483647, description: 'Maximum page size' }),
    ),
    flags: t.Object({
      core_default_app_access: t.Boolean({
        description: 'Applications with no policies bound can be accessed by any user.',
      }),
      enterprise_audit_include_expanded_diff: t.Boolean({
        description:
          'Include additional information in audit logs, may incur a performance penalty.',
      }),
      flows_continuous_login: t.Boolean({
        description: 'Upon successful authentication, re-start authentication in other open tabs.',
      }),
      rbac_custom_permissions: t.Boolean({
        description:
          'Let permission checks decide API access. While enabled, every API request costs an additional database query.',
      }),
    }),
  },
  { description: 'Settings Serializer' },
)

export const SourceStageRequestSchema = t.Object(
  {
    name: t.String({ minLength: 1 }),
    source: t.String({ format: 'uuid' }),
    resume_timeout: t.Optional(
      t.String({
        minLength: 1,
        description:
          'Amount of time a user can take to return from the source to continue the flow (Format: hours=-1;minutes=-2;seconds=-3)',
      }),
    ),
    resume_on_match_failures: t.Optional(
      t.Array(ResumeOnMatchFailuresEnumSchema, {
        description: 'Source matching failure reasons for which the flow should resume.',
      }),
    ),
  },
  { description: 'SourceStage Serializer' },
)

export const StaticDeviceRequestSchema = t.Object(
  {
    name: t.String({
      minLength: 1,
      maxLength: 64,
      description: 'The human-readable name of this device.',
    }),
  },
  { description: 'Serializer for static authenticator devices' },
)

export const SyncObjectModelEnumSchema = t.UnionEnum(
  ['authentik.core.models.User', 'authentik.core.models.Group'],
  { default: undefined },
)

export const SyncObjectRequestSchema = t.Object(
  {
    sync_object_model: SyncObjectModelEnumSchema,
    sync_object_id: t.String({ minLength: 1 }),
    override_dry_run: t.Optional(t.Boolean({ default: false })),
  },
  { description: 'Sync object serializer' },
)

export const SyncObjectResultSchema = t.Object(
  { messages: t.Readonly(t.Array(LogEventSchema, { readOnly: true })) },
  { description: 'Result of a single object sync' },
)

export const SyncStatusSchema = t.Object(
  {
    is_running: t.Boolean(),
    last_successful_sync: t.Optional(t.Date()),
    last_sync_status: t.Optional(TaskAggregatedStatusEnumSchema),
  },
  { description: 'Provider/source sync status' },
)

export const SystemInfoSchema = t.Object(
  {
    http_headers: t.Readonly(
      t.Record(t.String(), t.String(), { description: 'Get HTTP Request headers', readOnly: true }),
    ),
    http_host: t.Readonly(t.String({ description: 'Get HTTP host', readOnly: true })),
    http_is_secure: t.Readonly(t.Boolean({ description: 'Get HTTP Secure flag', readOnly: true })),
    runtime: t.Readonly(
      t.Object(
        {
          python_version: t.String(),
          environment: t.String(),
          architecture: t.String(),
          platform: t.String(),
          uname: t.String(),
          openssl_version: t.String(),
          openssl_fips_enabled: t.Union([t.Boolean(), t.Null()]),
          authentik_version: t.String(),
        },
        { description: 'Get versions', readOnly: true },
      ),
    ),
    brand: t.Readonly(t.String({ description: 'Currently active brand', readOnly: true })),
    server_time: t.Readonly(t.Date({ description: 'Current server time', readOnly: true })),
    embedded_outpost_disabled: t.Readonly(
      t.Boolean({ description: 'Whether the embedded outpost is disabled', readOnly: true }),
    ),
    embedded_outpost_host: t.Readonly(
      t.String({ description: 'Get the FQDN configured on the embedded outpost', readOnly: true }),
    ),
    base_url: t.Readonly(
      t.String({ description: 'Configured external base URL. Can be empty', readOnly: true }),
    ),
    postgresql: t.Readonly(
      t.Union([
        t.Object(
          {
            version: t.String(),
            jit: t.String(),
            jit_source: t.String(),
            ssl: t.Boolean(),
            ssl_version: t.Union([t.String(), t.Null()]),
            ssl_cipher: t.Union([t.String(), t.Null()]),
          },
          {
            description: "PostgreSQL information for this request's database connection",
            readOnly: true,
          },
        ),
        t.Null(),
      ]),
    ),
  },
  { description: 'Get system information.' },
)

export const TOTPDeviceRequestSchema = t.Object(
  {
    name: t.String({
      minLength: 1,
      maxLength: 64,
      description: 'The human-readable name of this device.',
    }),
  },
  { description: 'Serializer for totp authenticator devices' },
)

export const TelegramAuthRequestSchema = t.Object({
  id: t.Integer({ maximum: 9007199254740991 }),
  first_name: t.Optional(t.String({ minLength: 1, maxLength: 255 })),
  last_name: t.Optional(t.String({ minLength: 1, maxLength: 255 })),
  username: t.Optional(t.String({ minLength: 1, maxLength: 255 })),
  photo_url: t.Optional(t.String({ format: 'uri', minLength: 1 })),
  auth_date: t.Integer({ maximum: 9007199254740991 }),
  hash: t.String({ minLength: 1, maxLength: 64 }),
})

export const TelegramSourcePropertyMappingRequestSchema = t.Object(
  {
    managed: t.Optional(
      t.Union([
        t.String({
          minLength: 1,
          title: 'Managed by authentik',
          description:
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
        }),
        t.Null(),
      ]),
    ),
    name: t.String({ minLength: 1 }),
    expression: t.String({ minLength: 1 }),
  },
  { description: 'TelegramSourcePropertyMapping Serializer' },
)

export const TelegramSourceRequestSchema = t.Object(
  {
    name: t.String({ minLength: 1, description: "Source's display Name." }),
    slug: t.String({
      pattern: '^[-a-zA-Z0-9_]+$',
      minLength: 1,
      description: 'Internal source name, used in URLs.',
    }),
    enabled: t.Optional(t.Boolean()),
    promoted: t.Optional(
      t.Boolean({
        description:
          'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
      }),
    ),
    authentication_flow: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'Flow to use when authenticating existing users.',
        }),
        t.Null(),
      ]),
    ),
    enrollment_flow: t.Optional(
      t.Union([
        t.String({ format: 'uuid', description: 'Flow to use when enrolling new users.' }),
        t.Null(),
      ]),
    ),
    user_property_mappings: t.Optional(t.Array(t.String({ format: 'uuid' }))),
    group_property_mappings: t.Optional(t.Array(t.String({ format: 'uuid' }))),
    policy_engine_mode: t.Optional(PolicyEngineModeSchema),
    user_matching_mode: t.Optional(UserMatchingModeEnumSchema),
    user_path_template: t.Optional(t.String({ minLength: 1 })),
    icon: t.Optional(t.String()),
    bot_username: t.String({ minLength: 1, description: 'Telegram bot username' }),
    bot_token: t.String({ minLength: 1, description: 'Telegram bot token', writeOnly: true }),
    request_message_access: t.Optional(
      t.Boolean({ description: 'Request access to send messages from your bot.' }),
    ),
    pre_authentication_flow: t.String({
      format: 'uuid',
      description: 'Flow used before authentication.',
    }),
  },
  { description: 'Source Serializer' },
)

export const TokenRequestSchema = t.Object(
  {
    managed: t.Optional(
      t.Union([
        t.String({
          minLength: 1,
          title: 'Managed by authentik',
          description:
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
        }),
        t.Null(),
      ]),
    ),
    identifier: t.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 255 }),
    intent: t.Optional(IntentEnumSchema),
    user: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    description: t.Optional(t.String()),
    expires: t.Optional(t.Union([t.Date(), t.Null()])),
    expiring: t.Optional(t.Boolean()),
  },
  { description: 'Token Serializer' },
)

export const TokenSetKeyRequestSchema = t.Object(
  { key: t.String({ minLength: 1 }) },
  { description: "Set token's key" },
)

export const TokenViewSchema = t.Object(
  { key: t.Readonly(t.String({ readOnly: true })) },
  { description: "Show token's current key" },
)

export const WSFederationProviderRequestSchema = t.Object(
  {
    name: t.String({ minLength: 1 }),
    authentication_flow: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description:
            'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
        }),
        t.Null(),
      ]),
    ),
    authorization_flow: t.String({
      format: 'uuid',
      description: 'Flow used when authorizing this provider.',
    }),
    invalidation_flow: t.String({
      format: 'uuid',
      description: 'Flow used ending the session from a provider.',
    }),
    property_mappings: t.Optional(t.Array(t.String({ format: 'uuid' }))),
    reply_url: t.String({ format: 'uri', minLength: 1 }),
    wtrealm: t.String({ minLength: 1 }),
    assertion_valid_not_before: t.Optional(
      t.String({
        minLength: 1,
        description:
          'Assertion valid not before current time + this value (Format: hours=-1;minutes=-2;seconds=-3).',
      }),
    ),
    assertion_valid_not_on_or_after: t.Optional(
      t.String({
        minLength: 1,
        description:
          'Assertion not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
      }),
    ),
    session_valid_not_on_or_after: t.Optional(
      t.String({
        minLength: 1,
        description:
          'Session not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
      }),
    ),
    name_id_mapping: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          title: 'NameID Property Mapping',
          description:
            'Configure how the NameID value will be created. When left empty, the NameIDPolicy of the incoming request will be considered',
        }),
        t.Null(),
      ]),
    ),
    authn_context_class_ref_mapping: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          title: 'AuthnContextClassRef Property Mapping',
          description:
            'Configure how the AuthnContextClassRef value will be created. When left empty, the AuthnContextClassRef will be set based on which authentication methods the user used to authenticate.',
        }),
        t.Null(),
      ]),
    ),
    saml_version: t.Optional(WSFedSAMLVersionEnumSchema),
    digest_algorithm: t.Optional(DigestAlgorithmEnumSchema),
    signature_algorithm: t.Optional(SignatureAlgorithmEnumSchema),
    signing_kp: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          title: 'Signing Keypair',
          description: 'Keypair used to sign outgoing Responses going to the Service Provider.',
        }),
        t.Null(),
      ]),
    ),
    encryption_kp: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          title: 'Encryption Keypair',
          description:
            'When selected, incoming assertions are encrypted by the IdP using the public key of the encryption keypair. The assertion is decrypted by the SP using the the private key.',
        }),
        t.Null(),
      ]),
    ),
    encryption_algorithm: t.Optional(EncryptionAlgorithmEnumSchema),
    sign_assertion: t.Optional(t.Boolean()),
    sign_logout_request: t.Optional(t.Boolean()),
    default_name_id_policy: t.Optional(SAMLNameIDPolicyEnumSchema),
  },
  { description: 'WSFederationProvider Serializer' },
)

export const ModelRequestSchema = t.Union([
  GoogleWorkspaceProviderRequestSchema,
  LDAPProviderRequestSchema,
  MicrosoftEntraProviderRequestSchema,
  OAuth2ProviderRequestSchema,
  ProxyProviderRequestSchema,
  RACProviderRequestSchema,
  RadiusProviderRequestSchema,
  SAMLProviderRequestSchema,
  SCIMProviderRequestSchema,
  SSFProviderRequestSchema,
  WSFederationProviderRequestSchema,
])

export const TransactionPolicyBindingRequestSchema = t.Object(
  {
    policy: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
    group: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
    user: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    negate: t.Optional(
      t.Boolean({ description: 'Negates the outcome of the policy. Messages are unaffected.' }),
    ),
    enabled: t.Optional(t.Boolean()),
    dry_run: t.Optional(t.Boolean({ description: 'Execute the policy but ignore its result.' })),
    order: t.Integer({ minimum: -2147483648, maximum: 2147483647 }),
    timeout: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 2147483647,
        description: 'Timeout after which Policy execution is terminated.',
      }),
    ),
    failure_result: t.Optional(t.Boolean({ description: 'Result if the Policy execution fails.' })),
  },
  {
    description:
      'PolicyBindingSerializer which does not require target as target is set implicitly',
  },
)

export const TransactionApplicationRequestSchema = t.Object(
  {
    app: ApplicationRequestSchema,
    provider_model: ProviderModelEnumSchema,
    provider: ModelRequestSchema,
    policy_bindings: t.Optional(t.Array(TransactionPolicyBindingRequestSchema)),
  },
  { description: 'Serializer for creating a provider and an application in one transaction' },
)

export const TransactionApplicationResponseSchema = t.Object(
  { applied: t.Boolean(), logs: t.Array(t.String()) },
  { description: 'Transactional creation response' },
)

export const TypeCreateSchema = t.Object(
  {
    name: t.String(),
    description: t.String(),
    component: t.String(),
    model_name: t.String(),
    icon_url: t.Optional(t.String()),
    icon_themed_urls: t.Optional(t.Union([ThemedUrlsSchema, t.Null()])),
    requires_enterprise: t.Optional(t.Boolean({ default: false })),
    deprecated: t.Optional(t.Boolean({ default: false })),
  },
  { description: 'Types of an object that can be created' },
)

export const UniquePasswordPolicyRequestSchema = t.Object(
  {
    name: t.String({ minLength: 1 }),
    execution_logging: t.Optional(
      t.Boolean({
        description:
          'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
      }),
    ),
    password_field: t.Optional(
      t.String({
        minLength: 1,
        description: 'Field key to check, field keys defined in Prompt stages are available.',
      }),
    ),
    num_historical_passwords: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 2147483647,
        description: 'Number of passwords to check against.',
      }),
    ),
  },
  { description: 'Password Uniqueness Policy Serializer' },
)

export const UpdateVersionReasonSchema = t.UnionEnum(['bugfix', 'feature', 'security', 'other'], {
  title: 'UpdateVersionReason',
  description: 'Reason why an authentik update was released',
  default: undefined,
})

export const UpdateVersionInfoSchema = t.Object(
  {
    version: t.String({ title: 'Version' }),
    changelog: t.String({ title: 'Changelog' }),
    changelog_url: t.String({
      format: 'uri',
      minLength: 1,
      maxLength: 2083,
      title: 'Changelog Url',
    }),
    reason: UpdateVersionReasonSchema,
    valid: t.Optional(t.Boolean({ title: 'Valid', default: true })),
  },
  { title: 'UpdateVersionInfo' },
)

export const UsageEnumSchema = t.Literal('media')

export const UsedByActionEnumSchema = t.UnionEnum(
  ['cascade', 'cascade_many', 'set_null', 'set_default', 'left_dangling'],
  { default: undefined },
)

export const UsedBySchema = t.Object(
  {
    app: t.String(),
    model_name: t.String(),
    pk: t.String(),
    name: t.String(),
    action: UsedByActionEnumSchema,
  },
  { description: 'A list of all objects referencing the queried object' },
)

export const UserAccountLockdownRequestSchema = t.Object(
  {
    user: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description: 'User to lock. If omitted, locks the current user (self-service).',
        }),
        t.Null(),
      ]),
    ),
  },
  { description: 'Choose the target account before starting the lockdown flow.' },
)

export const UserAccountRequestSchema = t.Object(
  { pk: t.Integer({ maximum: 9007199254740991 }) },
  { description: 'Account adding/removing operations' },
)

export const UserAccountSerializerForRoleRequestSchema = t.Object(
  { pk: t.Integer({ maximum: 9007199254740991 }) },
  { description: 'Account adding/removing operations' },
)

export const UserDeleteStageRequestSchema = t.Object(
  { name: t.String({ minLength: 1 }) },
  { description: 'UserDeleteStage Serializer' },
)

export const UserExpirationRuleUserSchema = t.Object(
  {
    pk: t.Readonly(t.Integer({ maximum: 9007199254740991, readOnly: true })),
    username: t.Readonly(t.String({ readOnly: true })),
    name: t.Readonly(t.String({ readOnly: true })),
  },
  { description: "Base serializer class which doesn't implement create/update methods" },
)

export const UserExpirationRulePendingPreviewSchema = t.Object(
  {
    id: t.Readonly(t.String({ format: 'uuid', readOnly: true })),
    user: t.Readonly(UserExpirationRuleUserSchema),
    previous_action: t.Readonly(OffboardingActionEnumSchema),
    action: t.Readonly(t.Union([OffboardingActionEnumSchema, t.Null()])),
    previous_scheduled_at: t.Readonly(t.Date({ readOnly: true })),
    scheduled_at: t.Readonly(t.Union([t.Date({ readOnly: true }), t.Null()])),
    previous_revoke_sessions: t.Readonly(t.Boolean({ readOnly: true })),
    revoke_sessions: t.Readonly(t.Union([t.Boolean({ readOnly: true }), t.Null()])),
    previous_revoke_tokens: t.Readonly(t.Boolean({ readOnly: true })),
    revoke_tokens: t.Readonly(t.Union([t.Boolean({ readOnly: true }), t.Null()])),
  },
  { description: "Base serializer class which doesn't implement create/update methods" },
)

export const UserExpirationRulePendingPreviewGroupSchema = t.Object(
  {
    count: t.Readonly(t.Integer({ maximum: 9007199254740991, readOnly: true })),
    offboardings: t.Readonly(t.Array(UserExpirationRulePendingPreviewSchema, { readOnly: true })),
  },
  { description: "Base serializer class which doesn't implement create/update methods" },
)

export const UserExpirationRulePreviewSchema = t.Object(
  {
    count: t.Readonly(t.Integer({ maximum: 9007199254740991, readOnly: true })),
    users: t.Readonly(t.Array(UserExpirationRuleUserSchema, { readOnly: true })),
    updated: t.Readonly(UserExpirationRulePendingPreviewGroupSchema),
    taken_over: t.Readonly(UserExpirationRulePendingPreviewGroupSchema),
    removed: t.Readonly(UserExpirationRulePendingPreviewGroupSchema),
  },
  { description: "Base serializer class which doesn't implement create/update methods" },
)

export const UserExpirationRuleRequestSchema = t.Object(
  {
    pk: t.Optional(t.String({ format: 'uuid', title: 'Id' })),
    name: t.String({ minLength: 1 }),
    enabled: t.Optional(t.Boolean()),
    activity_basis: t.Optional(ActivityBasisEnumSchema),
    group: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description:
            'Only expire members of this group (including descendant groups). Leave empty to apply to every user.',
        }),
        t.Null(),
      ]),
    ),
    user_types: t.Optional(
      t.Array(UserTypeEnumSchema, {
        description: 'Only expire users of these types. Service accounts are excluded by default.',
      }),
    ),
    inactivity_duration: t.Optional(
      t.String({
        minLength: 1,
        description: 'How long a user may be inactive before they are expired.',
      }),
    ),
    action: t.Optional(OffboardingActionEnumSchema),
    revoke_sessions: t.Optional(t.Boolean()),
    revoke_tokens: t.Optional(t.Boolean()),
    warn_before: t.Optional(
      t.Union([
        t.String({
          description:
            'Schedule the offboarding and notify the user this long before they expire. Leave empty to expire users without warning.',
        }),
        t.Null(),
      ]),
    ),
    notification_transports: t.Optional(
      t.Array(t.String({ format: 'uuid' }), {
        description:
          'Select which transports should be used to warn the user. If none are selected, the notification will only be shown in the authentik UI.',
      }),
    ),
    exclude_superusers: t.Optional(
      t.Boolean({ description: 'Never expire members of a superuser group.' }),
    ),
    policy_engine_mode: t.Optional(PolicyEngineModeSchema),
  },
  {
    description:
      'Mixin to validate that a valid enterprise license\nexists before allowing to save the object',
  },
)

export const UserKerberosSourceConnectionRequestSchema = t.Object(
  { source: t.String({ format: 'uuid' }), identifier: t.String({ minLength: 1 }) },
  { description: 'User source connection' },
)

export const UserLDAPSourceConnectionRequestSchema = t.Object(
  { source: t.String({ format: 'uuid' }), identifier: t.String({ minLength: 1 }) },
  { description: 'User source connection' },
)

export const UserLoginStageRequestSchema = t.Object(
  {
    name: t.String({ minLength: 1 }),
    session_duration: t.Optional(
      t.String({
        minLength: 1,
        description:
          'Determines how long a session lasts. Default of 0 means that the sessions lasts until the browser is closed. (Format: hours=-1;minutes=-2;seconds=-3)',
      }),
    ),
    terminate_other_sessions: t.Optional(
      t.Boolean({ description: 'Terminate all other sessions of the user logging in.' }),
    ),
    remember_me_offset: t.Optional(
      t.String({
        minLength: 1,
        description:
          'Offset the session will be extended by when the user picks the remember me option. Default of 0 means that the remember me option will not be shown. (Format: hours=-1;minutes=-2;seconds=-3)',
      }),
    ),
    network_binding: t.Optional(NetworkBindingEnumSchema),
    geoip_binding: t.Optional(GeoipBindingEnumSchema),
    remember_device: t.Optional(
      t.String({
        minLength: 1,
        description:
          'When set to a non-zero value, authentik will save a cookie with a longer expiry,to remember the device the user is logging in from. (Format: hours=-1;minutes=-2;seconds=-3)',
      }),
    ),
  },
  { description: 'UserLoginStage Serializer' },
)

export const UserLogoutStageRequestSchema = t.Object(
  { name: t.String({ minLength: 1 }) },
  { description: 'UserLogoutStage Serializer' },
)

export const UserOAuthSourceConnectionRequestSchema = t.Object(
  {
    source: t.String({ format: 'uuid' }),
    identifier: t.String({ minLength: 1 }),
    access_token: t.Optional(t.Union([t.String({ writeOnly: true }), t.Null()])),
    expires: t.Optional(t.Date()),
  },
  { description: 'User source connection' },
)

export const UserOffboardingRequestSchema = t.Object(
  {
    user: t.Integer({ maximum: 9007199254740991 }),
    scheduled_at: t.Date({
      description: 'Absolute time at which the offboarding action is executed.',
    }),
    action: t.Optional(OffboardingActionEnumSchema),
    revoke_sessions: t.Optional(
      t.Boolean({ description: "Revoke all of the user's sessions when offboarding." }),
    ),
    revoke_tokens: t.Optional(
      t.Boolean({ description: "Revoke all of the user's tokens when offboarding." }),
    ),
  },
  {
    description:
      'Mixin to validate that a valid enterprise license\nexists before allowing to save the object',
  },
)

export const UserPasswordHashSetRequestSchema = t.Object(
  {
    password: t.String({ minLength: 1 }),
    override: t.Optional(
      t.Boolean({
        description:
          "Import a valid password hash even when its parameters do not match authentik's current password hashing settings.",
        default: false,
      }),
    ),
  },
  { description: "Payload to set a users' password hash directly" },
)

export const UserPasswordSetRequestSchema = t.Object(
  { password: t.String({ minLength: 1 }) },
  { description: "Payload to set a users' password directly" },
)

export const UserPathSchema = t.Object({
  paths: t.Readonly(t.Array(t.String(), { readOnly: true })),
})

export const UserPlexSourceConnectionRequestSchema = t.Object(
  {
    source: t.String({ format: 'uuid' }),
    identifier: t.String({ minLength: 1 }),
    plex_token: t.String({ minLength: 1, writeOnly: true }),
  },
  { description: 'User source connection' },
)

export const UserRecoveryEmailRequestSchema = t.Object(
  {
    token_duration: t.Optional(t.String({ minLength: 1 })),
    email_stage: t.String({ format: 'uuid' }),
  },
  { description: 'Payload to create and email a recovery link' },
)

export const UserRecoveryLinkRequestSchema = t.Object(
  { token_duration: t.Optional(t.String({ minLength: 1 })) },
  { description: 'Payload to create a recovery link' },
)

export const UserRequestSchema = t.Object(
  {
    username: t.String({ minLength: 1, maxLength: 150 }),
    name: t.String({ description: "User's display name." }),
    is_active: t.Optional(
      t.Boolean({
        title: 'Active',
        description:
          'Designates whether this user should be treated as active. Unselect this instead of deleting accounts.',
      }),
    ),
    last_login: t.Optional(t.Union([t.Date(), t.Null()])),
    groups: t.Optional(t.Array(t.String({ format: 'uuid' }))),
    roles: t.Optional(t.Array(t.String({ format: 'uuid' }))),
    email: t.Optional(t.String({ format: 'email', maxLength: 254, title: 'Email address' })),
    attributes: t.Optional(t.Record(t.String(), t.Unknown())),
    path: t.Optional(t.String({ minLength: 1 })),
    type: t.Optional(UserTypeEnumSchema),
  },
  { description: 'User Serializer' },
)

export const UserSAMLSourceConnectionRequestSchema = t.Object(
  { source: t.String({ format: 'uuid' }), identifier: t.String({ minLength: 1 }) },
  { description: 'User source connection' },
)

export const UserServiceAccountRequestSchema = t.Object(
  {
    name: t.String({ minLength: 1 }),
    create_group: t.Optional(t.Boolean({ default: false })),
    expiring: t.Optional(t.Boolean({ default: true })),
    expires: t.Optional(t.Date({ description: 'If not provided, valid for 360 days' })),
  },
  { description: 'Payload to create a service account' },
)

export const UserServiceAccountResponseSchema = t.Object({
  username: t.String(),
  token: t.String(),
  user_uid: t.String(),
  user_pk: t.Integer({ maximum: 9007199254740991 }),
  group_pk: t.Optional(t.String()),
})

export const UserSettingSchema = t.Object(
  {
    object_uid: t.String(),
    component: t.String(),
    title: t.String(),
    configure_url: t.Optional(t.String()),
    icon_url: t.Optional(t.String()),
    icon_themed_urls: t.Optional(t.Union([ThemedUrlsSchema, t.Null()])),
  },
  { description: 'Serializer for User settings for stages and sources' },
)

export const UserSourceConnectionRequestSchema = t.Object(
  { source: t.String({ format: 'uuid' }), identifier: t.String({ minLength: 1 }) },
  { description: 'User source connection' },
)

export const UserSwitchActionEnumSchema = t.UnionEnum(['add', 'switch'], { default: undefined })

export const UserSwitchRequestSchema = t.Object(
  {
    action: t.Optional(UserSwitchActionEnumSchema),
    user_pk: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  },
  { description: 'Request to add or switch users in the current browser.' },
)

export const UserSwitchResponseSchema = t.Object(
  { redirect: t.Readonly(t.String({ readOnly: true })) },
  { description: 'Redirect returned after planning a user switch.' },
)

export const UserTelegramSourceConnectionRequestSchema = t.Object(
  { source: t.String({ format: 'uuid' }), identifier: t.String({ minLength: 1 }) },
  { description: 'User source connection' },
)

export const UserWriteStageRequestSchema = t.Object(
  {
    name: t.String({ minLength: 1 }),
    user_creation_mode: t.Optional(UserCreationModeEnumSchema),
    create_users_as_inactive: t.Optional(
      t.Boolean({ description: 'When set, newly created users are inactive and cannot login.' }),
    ),
    create_users_group: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'Optionally add newly created users to this group.',
        }),
        t.Null(),
      ]),
    ),
    user_type: t.Optional(UserTypeEnumSchema),
    user_path_template: t.Optional(t.String()),
  },
  { description: 'UserWriteStage Serializer' },
)

export const ValidationErrorSchema = t.Object(
  { non_field_errors: t.Optional(t.Array(t.String())), code: t.Optional(t.String()) },
  { additionalProperties: t.Unknown(), description: 'Validation Error' },
)

export const VersionSchema = t.Object(
  {
    version_current: t.Readonly(t.String({ description: 'Get current version', readOnly: true })),
    version_latest: t.Readonly(UpdateVersionInfoSchema),
    build_hash: t.Readonly(
      t.String({
        description: 'Get build hash, if version is not latest or released',
        readOnly: true,
      }),
    ),
    outdated: t.Readonly(
      t.Boolean({ description: "Check if we're running the latest version", readOnly: true }),
    ),
    outpost_outdated: t.Readonly(
      t.Boolean({
        description: 'Check if any outpost is outdated/has a version mismatch',
        readOnly: true,
      }),
    ),
  },
  { description: 'Get running and latest version.' },
)

export const VersionHistorySchema = t.Object(
  {
    id: t.Readonly(t.Integer({ maximum: 9007199254740991, readOnly: true })),
    timestamp: t.Date(),
    version: t.String(),
    build: t.String(),
  },
  { description: 'VersionHistory Serializer' },
)

export const WebAuthnDeviceRequestSchema = t.Object(
  { name: t.String({ minLength: 1, maxLength: 200 }) },
  { description: 'Serializer for WebAuthn authenticator devices' },
)

export const WorkerSchema = t.Object({
  worker_id: t.String(),
  version: t.String(),
  version_matching: t.Boolean(),
})
