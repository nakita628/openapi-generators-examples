import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const ThemedUrlsSchema = Type.Object(
  {
    light: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    dark: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  {
    ref: 'ThemedUrls',
    description: 'Themed URLs - maps theme names to URLs for light and dark themes',
  },
)

export type ThemedUrls = Static<typeof ThemedUrlsSchema>

export const ContextualFlowInfoLayoutEnumSchema = Type.Union(
  [
    Type.Literal('stacked'),
    Type.Literal('content_left'),
    Type.Literal('content_right'),
    Type.Literal('sidebar_left'),
    Type.Literal('sidebar_right'),
    Type.Literal('sidebar_left_frame_background'),
    Type.Literal('sidebar_right_frame_background'),
  ],
  { ref: 'ContextualFlowInfoLayoutEnum' },
)

export type ContextualFlowInfoLayoutEnum = Static<typeof ContextualFlowInfoLayoutEnumSchema>

export const FlowMessageLevelEnumSchema = Type.Union(
  [
    Type.Literal('debug'),
    Type.Literal('info'),
    Type.Literal('success'),
    Type.Literal('warning'),
    Type.Literal('error'),
  ],
  { ref: 'FlowMessageLevelEnum' },
)

export type FlowMessageLevelEnum = Static<typeof FlowMessageLevelEnumSchema>

export const FlowMessageSchema = Type.Object(
  { level: FlowMessageLevelEnumSchema, message: Type.String() },
  { ref: 'FlowMessage', description: 'Serializer for a django.contrib.messages message' },
)

export type FlowMessage = Static<typeof FlowMessageSchema>

export const ContextualFlowInfoSchema = Type.Object(
  {
    title: Type.Optional(Type.String()),
    background: Type.Optional(Type.String()),
    background_themed_urls: Type.Optional(Type.Union([ThemedUrlsSchema, Type.Null()])),
    cancel_url: Type.String(),
    layout: ContextualFlowInfoLayoutEnumSchema,
    messages: Type.Optional(Type.Array(FlowMessageSchema)),
    continuous_login_hold: Type.Optional(Type.Boolean()),
  },
  { ref: 'ContextualFlowInfo', description: 'Contextual flow information for a challenge' },
)

export type ContextualFlowInfo = Static<typeof ContextualFlowInfoSchema>

export const ErrorDetailSchema = Type.Object(
  { string: Type.String(), code: Type.String() },
  { ref: 'ErrorDetail', description: "Serializer for rest_framework's error messages" },
)

export type ErrorDetail = Static<typeof ErrorDetailSchema>

export const AccessDeniedChallengeSchema = Type.Object(
  {
    flow_info: Type.Optional(ContextualFlowInfoSchema),
    component: Type.Optional(Type.String({ default: 'ak-stage-access-denied' })),
    response_errors: Type.Optional(Type.Record(Type.String(), Type.Array(ErrorDetailSchema))),
    pending_user: Type.String(),
    pending_user_avatar: Type.String(),
    error_message: Type.Optional(Type.String()),
  },
  {
    ref: 'AccessDeniedChallenge',
    description: "Challenge when a flow's active stage calls `stage_invalid()`.",
  },
)

export type AccessDeniedChallenge = Static<typeof AccessDeniedChallengeSchema>

export const FlowDesignationEnumSchema = Type.Union(
  [
    Type.Literal('authentication'),
    Type.Literal('authorization'),
    Type.Literal('invalidation'),
    Type.Literal('enrollment'),
    Type.Literal('unenrollment'),
    Type.Literal('recovery'),
    Type.Literal('stage_configuration'),
  ],
  { ref: 'FlowDesignationEnum' },
)

export type FlowDesignationEnum = Static<typeof FlowDesignationEnumSchema>

export const PolicyEngineModeSchema = Type.Union([Type.Literal('all'), Type.Literal('any')], {
  ref: 'PolicyEngineMode',
})

export type PolicyEngineMode = Static<typeof PolicyEngineModeSchema>

export const FlowLayoutEnumSchema = Type.Union(
  [
    Type.Literal('stacked'),
    Type.Literal('content_left'),
    Type.Literal('content_right'),
    Type.Literal('sidebar_left'),
    Type.Literal('sidebar_right'),
    Type.Literal('sidebar_left_frame_background'),
    Type.Literal('sidebar_right_frame_background'),
  ],
  { ref: 'FlowLayoutEnum' },
)

export type FlowLayoutEnum = Static<typeof FlowLayoutEnumSchema>

export const DeniedActionEnumSchema = Type.Union(
  [Type.Literal('message_continue'), Type.Literal('message'), Type.Literal('continue')],
  { ref: 'DeniedActionEnum' },
)

export type DeniedActionEnum = Static<typeof DeniedActionEnumSchema>

export const FlowSetSchema = Type.Object(
  {
    pk: Type.String({ format: 'uuid', readOnly: true }),
    policybindingmodel_ptr_id: Type.String({ format: 'uuid', readOnly: true }),
    name: Type.String(),
    slug: Type.String({ pattern: '^[-a-zA-Z0-9_]+$', description: 'Visible in the URL.' }),
    title: Type.String({ description: 'Shown as the Title in Flow pages.' }),
    designation: FlowDesignationEnumSchema,
    background_url: Type.String({
      description: 'Get the URL to the background image',
      readOnly: true,
    }),
    policy_engine_mode: Type.Optional(PolicyEngineModeSchema),
    compatibility_mode: Type.Optional(
      Type.Boolean({
        description:
          'Enable compatibility mode, increases compatibility with password managers on mobile devices.',
      }),
    ),
    export_url: Type.String({ description: 'Get export URL for flow', readOnly: true }),
    layout: Type.Optional(FlowLayoutEnumSchema),
    denied_action: Type.Optional(DeniedActionEnumSchema),
  },
  { ref: 'FlowSet', description: 'Stripped down flow serializer' },
)

export type FlowSet = Static<typeof FlowSetSchema>

export const AccountLockdownStageSchema = Type.Object(
  {
    pk: Type.String({ format: 'uuid', readOnly: true }),
    name: Type.String(),
    component: Type.String({
      description: 'Get object type so that we know how to edit the object',
      readOnly: true,
    }),
    verbose_name: Type.String({ description: "Return object's verbose_name", readOnly: true }),
    verbose_name_plural: Type.String({
      description: "Return object's plural verbose_name",
      readOnly: true,
    }),
    meta_model_name: Type.String({ description: 'Return internal model name', readOnly: true }),
    flow_set: Type.Array(FlowSetSchema, { readOnly: true }),
    deactivate_user: Type.Optional(
      Type.Boolean({ description: 'Deactivate the user account (set is_active to False)' }),
    ),
    set_unusable_password: Type.Optional(
      Type.Boolean({ description: 'Set an unusable password for the user' }),
    ),
    delete_sessions: Type.Optional(
      Type.Boolean({ description: 'Delete all active sessions for the user' }),
    ),
    revoke_tokens: Type.Optional(
      Type.Boolean({
        description:
          'Revoke all tokens for the user (API, app password, recovery, verification, OAuth)',
      }),
    ),
    self_service_completion_flow: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description:
            "Flow to redirect users to after self-service lockdown. This flow should not require authentication since the user's session is deleted.",
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'AccountLockdownStage', description: 'AccountLockdownStage Serializer' },
)

export type AccountLockdownStage = Static<typeof AccountLockdownStageSchema>

export const AccountLockdownStageRequestSchema = Type.Object(
  {
    name: Type.String({ minLength: 1 }),
    deactivate_user: Type.Optional(
      Type.Boolean({ description: 'Deactivate the user account (set is_active to False)' }),
    ),
    set_unusable_password: Type.Optional(
      Type.Boolean({ description: 'Set an unusable password for the user' }),
    ),
    delete_sessions: Type.Optional(
      Type.Boolean({ description: 'Delete all active sessions for the user' }),
    ),
    revoke_tokens: Type.Optional(
      Type.Boolean({
        description:
          'Revoke all tokens for the user (API, app password, recovery, verification, OAuth)',
      }),
    ),
    self_service_completion_flow: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description:
            "Flow to redirect users to after self-service lockdown. This flow should not require authentication since the user's session is deleted.",
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'AccountLockdownStageRequest', description: 'AccountLockdownStage Serializer' },
)

export type AccountLockdownStageRequest = Static<typeof AccountLockdownStageRequestSchema>

export const ActivityBasisEnumSchema = Type.Union(
  [Type.Literal('last_login'), Type.Literal('successful_events')],
  { ref: 'ActivityBasisEnum' },
)

export type ActivityBasisEnum = Static<typeof ActivityBasisEnumSchema>

export const PartialUserSchema = Type.Object(
  {
    pk: Type.Integer({ readOnly: true }),
    username: Type.String({
      pattern: '^[\\w.@+-]+$',
      maxLength: 150,
      description: 'Required. 150 characters or fewer. Letters, digits and @/./+/-/_ only.',
    }),
    name: Type.String({ description: "User's display name." }),
    is_active: Type.Optional(
      Type.Boolean({
        description:
          'Designates whether this user should be treated as active. Unselect this instead of deleting accounts.',
      }),
    ),
    last_login: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    email: Type.Optional(Type.String({ format: 'email', maxLength: 254 })),
    attributes: Type.Optional(Type.Record(Type.String(), Type.Any())),
    uid: Type.String({ readOnly: true }),
  },
  { ref: 'PartialUser', description: 'Partial User Serializer, does not include child relations.' },
)

export type PartialUser = Static<typeof PartialUserSchema>

export const PolicyBehaviorEnumSchema = Type.Union(
  [Type.Literal('mirror'), Type.Literal('copy'), Type.Literal('none')],
  { ref: 'PolicyBehaviorEnum' },
)

export type PolicyBehaviorEnum = Static<typeof PolicyBehaviorEnumSchema>

export const AgentSchema = Type.Object(
  {
    pk: Type.Integer({ readOnly: true }),
    username: Type.String({
      pattern: '^[\\w.@+-]+$',
      maxLength: 150,
      description: 'Required. 150 characters or fewer. Letters, digits and @/./+/-/_ only.',
    }),
    name: Type.String({ description: "User's display name." }),
    is_active: Type.Optional(
      Type.Boolean({
        description:
          'Designates whether this user should be treated as active. Unselect this instead of deleting accounts.',
      }),
    ),
    last_login: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    email: Type.Optional(Type.String({ format: 'email', maxLength: 254 })),
    attributes: Type.Optional(Type.Record(Type.String(), Type.Any())),
    uid: Type.String({ readOnly: true }),
    uuid: Type.String({ format: 'uuid', readOnly: true }),
    expiring: Type.Optional(Type.Boolean()),
    expires: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    parent: PartialUserSchema,
    policy_behavior: PolicyBehaviorEnumSchema,
    token_identifier: Type.Union([
      Type.String({
        description:
          "Identifier of the agent's API token, so its key can be retrieved/copied later.",
        readOnly: true,
      }),
      Type.Null(),
    ]),
  },
  {
    ref: 'Agent',
    description:
      'Mixin to validate that a valid enterprise license\nexists before allowing to save the object',
  },
)

export type Agent = Static<typeof AgentSchema>

export const AgentAuthenticationResponseSchema = Type.Object(
  { url: Type.String() },
  {
    ref: 'AgentAuthenticationResponse',
    description: "Base serializer class which doesn't implement create/update methods",
  },
)

export type AgentAuthenticationResponse = Static<typeof AgentAuthenticationResponseSchema>

export const ErrorReportingConfigSchema = Type.Object(
  {
    enabled: Type.Boolean({ readOnly: true }),
    sentry_dsn: Type.String({ readOnly: true }),
    environment: Type.String({ readOnly: true }),
    send_pii: Type.Boolean({ readOnly: true }),
    traces_sample_rate: Type.Number({ readOnly: true }),
  },
  { ref: 'ErrorReportingConfig', description: 'Config for error reporting' },
)

export type ErrorReportingConfig = Static<typeof ErrorReportingConfigSchema>

export const CapabilitiesEnumSchema = Type.Union(
  [
    Type.Literal('can_save_media'),
    Type.Literal('can_save_reports'),
    Type.Literal('can_geo_ip'),
    Type.Literal('can_asn'),
    Type.Literal('can_impersonate'),
    Type.Literal('can_debug'),
    Type.Literal('is_enterprise'),
    Type.Literal('can_request'),
    Type.Literal('can_agent_self_service'),
  ],
  { ref: 'CapabilitiesEnum' },
)

export type CapabilitiesEnum = Static<typeof CapabilitiesEnumSchema>

export const ConfigSchema = Type.Object(
  {
    error_reporting: ErrorReportingConfigSchema,
    capabilities: Type.Array(CapabilitiesEnumSchema),
    cache_timeout: Type.Integer(),
    cache_timeout_flows: Type.Integer(),
    cache_timeout_policies: Type.Integer(),
    cache_timeout_brands: Type.Integer(),
    cache_timeout_system_settings: Type.Integer(),
  },
  { ref: 'Config', description: 'Serialize authentik Config into DRF Object' },
)

export type Config = Static<typeof ConfigSchema>

export const LicenseStatusEnumSchema = Type.Union(
  [
    Type.Literal('unlicensed'),
    Type.Literal('valid'),
    Type.Literal('expired'),
    Type.Literal('expiry_soon'),
    Type.Literal('limit_exceeded_admin'),
    Type.Literal('limit_exceeded_user'),
    Type.Literal('read_only'),
  ],
  { ref: 'LicenseStatusEnum' },
)

export type LicenseStatusEnum = Static<typeof LicenseStatusEnumSchema>

export const AgentConfigSchema = Type.Object(
  {
    device_id: Type.String({ readOnly: true }),
    refresh_interval: Type.Integer({ readOnly: true }),
    authorization_flow: Type.Union([Type.String({ readOnly: true }), Type.Null()]),
    jwks_auth: Type.Record(Type.String(), Type.Any(), { readOnly: true }),
    jwks_challenge: Type.Union([
      Type.Record(Type.String(), Type.Any(), { readOnly: true }),
      Type.Null(),
    ]),
    nss_uid_offset: Type.Integer(),
    nss_gid_offset: Type.Integer(),
    auth_terminate_session_on_expiry: Type.Boolean(),
    system_config: ConfigSchema,
    license_status: Type.Union([LicenseStatusEnumSchema, Type.Null()]),
  },
  {
    ref: 'AgentConfig',
    description: "Base serializer class which doesn't implement create/update methods",
  },
)

export type AgentConfig = Static<typeof AgentConfigSchema>

export const AgentConnectorSchema = Type.Object(
  {
    connector_uuid: Type.Optional(Type.String({ format: 'uuid' })),
    name: Type.String(),
    enabled: Type.Optional(Type.Boolean()),
    component: Type.String({
      description: 'Get object component so that we know how to edit the object',
      readOnly: true,
    }),
    verbose_name: Type.String({ description: "Return object's verbose_name", readOnly: true }),
    verbose_name_plural: Type.String({
      description: "Return object's plural verbose_name",
      readOnly: true,
    }),
    meta_model_name: Type.String({ description: 'Return internal model name', readOnly: true }),
    snapshot_expiry: Type.Optional(Type.String()),
    auth_session_duration: Type.Optional(Type.String()),
    auth_terminate_session_on_expiry: Type.Optional(Type.Boolean()),
    refresh_interval: Type.Optional(Type.String()),
    authorization_flow: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
    nss_uid_offset: Type.Optional(Type.Integer({ minimum: 0, maximum: 2147483647 })),
    nss_gid_offset: Type.Optional(Type.Integer({ minimum: 0, maximum: 2147483647 })),
    challenge_key: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
    challenge_idle_timeout: Type.Optional(Type.String()),
    challenge_trigger_check_in: Type.Optional(Type.Boolean()),
    jwt_federation_providers: Type.Optional(Type.Array(Type.Integer())),
  },
  { ref: 'AgentConnector' },
)

export type AgentConnector = Static<typeof AgentConnectorSchema>

export const AgentConnectorRequestSchema = Type.Object(
  {
    connector_uuid: Type.Optional(Type.String({ format: 'uuid' })),
    name: Type.String({ minLength: 1 }),
    enabled: Type.Optional(Type.Boolean()),
    snapshot_expiry: Type.Optional(Type.String({ minLength: 1 })),
    auth_session_duration: Type.Optional(Type.String({ minLength: 1 })),
    auth_terminate_session_on_expiry: Type.Optional(Type.Boolean()),
    refresh_interval: Type.Optional(Type.String({ minLength: 1 })),
    authorization_flow: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
    nss_uid_offset: Type.Optional(Type.Integer({ minimum: 0, maximum: 2147483647 })),
    nss_gid_offset: Type.Optional(Type.Integer({ minimum: 0, maximum: 2147483647 })),
    challenge_key: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
    challenge_idle_timeout: Type.Optional(Type.String({ minLength: 1 })),
    challenge_trigger_check_in: Type.Optional(Type.Boolean()),
    jwt_federation_providers: Type.Optional(Type.Array(Type.Integer())),
  },
  { ref: 'AgentConnectorRequest' },
)

export type AgentConnectorRequest = Static<typeof AgentConnectorRequestSchema>

export const AgentCreateRequestSchema = Type.Object(
  {
    parent: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    label: Type.Optional(Type.String()),
    expiring: Type.Optional(Type.Boolean({ default: false })),
    expires: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    policy_behavior: Type.Optional(
      Type.Intersect([PolicyBehaviorEnumSchema], { default: 'mirror' }),
    ),
  },
  {
    ref: 'AgentCreateRequest',
    description: "Base serializer class which doesn't implement create/update methods",
  },
)

export type AgentCreateRequest = Static<typeof AgentCreateRequestSchema>

export const AgentCreatedSchema = Type.Object(
  { agent: AgentSchema, token: Type.String({ readOnly: true }) },
  {
    ref: 'AgentCreated',
    description:
      'Response returned once when an agent is created, carrying the one-time API token.',
  },
)

export type AgentCreated = Static<typeof AgentCreatedSchema>

export const AgentGrantRequestCreateRequestSchema = Type.Object(
  { pbms: Type.Array(Type.String({ format: 'uuid' })) },
  {
    ref: 'AgentGrantRequestCreateRequest',
    description:
      "Body for an agent requesting access for itself. Deliberately narrower than\n`GrantRequestCreateSerializer`: an agent may not pick its own expiry, which is\nderived from the granting rules and capped by the agent's own lifetime.",
  },
)

export type AgentGrantRequestCreateRequest = Static<typeof AgentGrantRequestCreateRequestSchema>

export const RequestStatusSchema = Type.Union(
  [
    Type.Literal('created'),
    Type.Literal('approved'),
    Type.Literal('denied'),
    Type.Literal('revoked'),
  ],
  { ref: 'RequestStatus' },
)

export type RequestStatus = Static<typeof RequestStatusSchema>

export const ProviderSchema = Type.Object(
  {
    pk: Type.Integer({ readOnly: true }),
    name: Type.String(),
    authentication_flow: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description:
            'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
        }),
        Type.Null(),
      ]),
    ),
    authorization_flow: Type.Optional(
      Type.Union([
        Type.String({ format: 'uuid', description: 'Flow used when authorizing this provider.' }),
        Type.Null(),
      ]),
    ),
    invalidation_flow: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'Flow used ending the session from a provider.',
        }),
        Type.Null(),
      ]),
    ),
    property_mappings: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
    component: Type.String({
      description: 'Get object component so that we know how to edit the object',
      readOnly: true,
    }),
    assigned_application_slug: Type.Union([
      Type.String({ description: 'Internal application name, used in URLs.', readOnly: true }),
      Type.Null(),
    ]),
    assigned_application_name: Type.Union([
      Type.String({ description: "Application's display Name.", readOnly: true }),
      Type.Null(),
    ]),
    assigned_backchannel_application_slug: Type.Union([
      Type.String({ description: 'Internal application name, used in URLs.', readOnly: true }),
      Type.Null(),
    ]),
    assigned_backchannel_application_name: Type.Union([
      Type.String({ description: "Application's display Name.", readOnly: true }),
      Type.Null(),
    ]),
    verbose_name: Type.String({ description: "Return object's verbose_name", readOnly: true }),
    verbose_name_plural: Type.String({
      description: "Return object's plural verbose_name",
      readOnly: true,
    }),
    meta_model_name: Type.String({ description: 'Return internal model name', readOnly: true }),
  },
  { ref: 'Provider', description: 'Provider Serializer' },
)

export type Provider = Static<typeof ProviderSchema>

export const ApplicationSchema = Type.Object(
  {
    pk: Type.String({ format: 'uuid', readOnly: true }),
    pbm_uuid: Type.String({ format: 'uuid', readOnly: true }),
    name: Type.String({ description: "Application's display Name." }),
    slug: Type.String({
      pattern: '^[-a-zA-Z0-9_]+$',
      description: 'Internal application name, used in URLs.',
    }),
    provider: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    provider_obj: Type.Union([ProviderSchema, Type.Null()]),
    backchannel_providers: Type.Optional(Type.Array(Type.Integer())),
    backchannel_providers_obj: Type.Array(ProviderSchema, { readOnly: true }),
    launch_url: Type.Union([
      Type.String({
        description:
          'Format the launch URL for the user given as `for_user` in the context, or else the\nrequesting user',
        readOnly: true,
      }),
      Type.Null(),
    ]),
    open_in_new_tab: Type.Optional(
      Type.Boolean({ description: 'Open launch URL in a new browser tab or window.' }),
    ),
    meta_launch_url: Type.Optional(Type.String({ format: 'uri' })),
    meta_icon: Type.Optional(Type.String()),
    meta_icon_url: Type.Union([
      Type.String({ description: 'Get the URL to the App Icon image', readOnly: true }),
      Type.Null(),
    ]),
    meta_icon_themed_urls: Type.Union([ThemedUrlsSchema, Type.Null()]),
    meta_description: Type.Optional(Type.String()),
    meta_publisher: Type.Optional(Type.String()),
    policy_engine_mode: Type.Optional(PolicyEngineModeSchema),
    group: Type.Optional(Type.String()),
    meta_hide: Type.Optional(
      Type.Boolean({ description: "Hide this application from the user's My applications page." }),
    ),
  },
  { ref: 'Application', description: 'Application Serializer' },
)

export type Application = Static<typeof ApplicationSchema>

export const RequestableTargetSchema = Type.Object(
  {
    verbose_name: Type.String({ description: "Return object's verbose_name", readOnly: true }),
    verbose_name_plural: Type.String({
      description: "Return object's plural verbose_name",
      readOnly: true,
    }),
    meta_model_name: Type.String({ description: 'Return internal model name', readOnly: true }),
    pbm_uuid: Type.String({ readOnly: true }),
    label: Type.String({ readOnly: true }),
    parent: Type.Union([ApplicationSchema, Type.Null()]),
  },
  {
    ref: 'RequestableTarget',
    description:
      'Generic representation of a single request target: whatever was actually\nrequested (an Application, an Application Entitlement, ...), always paired with the\nparent it belongs to, so the UI/audit trail has that context even when the\nrequest itself was scoped narrower than the whole app.',
  },
)

export type RequestableTarget = Static<typeof RequestableTargetSchema>

export const GrantRequestSchema = Type.Object(
  {
    created: Type.String({ format: 'date-time', readOnly: true }),
    created_by: PartialUserSchema,
    requester_data: Type.Optional(Type.Record(Type.String(), Type.Any())),
    fulfiller_data: Type.Optional(Type.Record(Type.String(), Type.Any())),
    revoked_by: Type.Union([PartialUserSchema, Type.Null()]),
    agent_owner: Type.Union([PartialUserSchema, Type.Null()]),
    is_active: Type.Boolean({ readOnly: true }),
    expires: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    status: RequestStatusSchema,
    targets: Type.Array(Type.String({ format: 'uuid' }), { readOnly: true }),
    target_objs: Type.Array(RequestableTargetSchema, { readOnly: true }),
    uuid: Type.Optional(Type.String({ format: 'uuid' })),
  },
  {
    ref: 'GrantRequest',
    description:
      'Mixin to validate that a valid enterprise license\nexists before allowing to save the object',
  },
)

export type GrantRequest = Static<typeof GrantRequestSchema>

export const AgentGrantRequestCreatedSchema = Type.Object(
  { grant_request: GrantRequestSchema, fulfill_url: Type.String({ readOnly: true }) },
  {
    ref: 'AgentGrantRequestCreated',
    description:
      "Response to an agent's access request: the request it created, plus the URL to hand to\nthe human it acts for. An agent has no browser, so it cannot run the approval itself --\n`fulfill_url` is what its owner opens to approve or deny.",
  },
)

export type AgentGrantRequestCreated = Static<typeof AgentGrantRequestCreatedSchema>

export const AgentPSSODeviceRegistrationRequestSchema = Type.Object(
  {
    device_signing_key: Type.String({ minLength: 1 }),
    device_encryption_key: Type.String({ minLength: 1 }),
    sign_key_id: Type.String({ minLength: 1 }),
    enc_key_id: Type.String({ minLength: 1 }),
  },
  {
    ref: 'AgentPSSODeviceRegistrationRequest',
    description: 'Register Apple device via Platform SSO',
  },
)

export type AgentPSSODeviceRegistrationRequest = Static<
  typeof AgentPSSODeviceRegistrationRequestSchema
>

export const AgentPSSODeviceRegistrationResponseSchema = Type.Object(
  {
    client_id: Type.String(),
    issuer: Type.String(),
    token_endpoint: Type.String(),
    jwks_endpoint: Type.String(),
    audience: Type.String(),
    nonce_endpoint: Type.String(),
    authorization_endpoint: Type.String(),
  },
  {
    ref: 'AgentPSSODeviceRegistrationResponse',
    description: 'authentik settings for Platform SSO tokens',
  },
)

export type AgentPSSODeviceRegistrationResponse = Static<
  typeof AgentPSSODeviceRegistrationResponseSchema
>

export const AgentPSSODeviceStateUserSchema = Type.Object(
  { username: Type.String(), enclave_key_id: Type.String() },
  {
    ref: 'AgentPSSODeviceStateUser',
    description: 'A user currently registered for Platform SSO on this device',
  },
)

export type AgentPSSODeviceStateUser = Static<typeof AgentPSSODeviceStateUserSchema>

export const AgentPSSODeviceStateSchema = Type.Object(
  {
    device_registered: Type.Boolean(),
    sign_key_id: Type.String(),
    enc_key_id: Type.String(),
    users: Type.Array(AgentPSSODeviceStateUserSchema),
  },
  {
    ref: 'AgentPSSODeviceState',
    description:
      "What authentik currently has stored for this device's Platform SSO\nregistration, so the client can detect drift and repair it",
  },
)

export type AgentPSSODeviceState = Static<typeof AgentPSSODeviceStateSchema>

export const AgentPSSOUserRegistrationRequestSchema = Type.Object(
  {
    user_auth: Type.String({ minLength: 1 }),
    user_secure_enclave_key: Type.String({ minLength: 1 }),
    enclave_key_id: Type.String({ minLength: 1 }),
  },
  {
    ref: 'AgentPSSOUserRegistrationRequest',
    description: 'Register Apple device user via Platform SSO',
  },
)

export type AgentPSSOUserRegistrationRequest = Static<typeof AgentPSSOUserRegistrationRequestSchema>

export const AgentRequestSchema = Type.Object(
  {
    username: Type.String({
      pattern: '^[\\w.@+-]+$',
      minLength: 1,
      maxLength: 150,
      description: 'Required. 150 characters or fewer. Letters, digits and @/./+/-/_ only.',
    }),
    name: Type.String({ minLength: 1, description: "User's display name." }),
    is_active: Type.Optional(
      Type.Boolean({
        description:
          'Designates whether this user should be treated as active. Unselect this instead of deleting accounts.',
      }),
    ),
    last_login: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    email: Type.Optional(Type.String({ format: 'email', maxLength: 254 })),
    attributes: Type.Optional(Type.Record(Type.String(), Type.Any())),
    expiring: Type.Optional(Type.Boolean()),
    expires: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
  },
  {
    ref: 'AgentRequest',
    description:
      'Mixin to validate that a valid enterprise license\nexists before allowing to save the object',
  },
)

export type AgentRequest = Static<typeof AgentRequestSchema>

export const AgentTokenResponseSchema = Type.Object(
  { token: Type.String(), expires_in: Type.Optional(Type.Integer()) },
  {
    ref: 'AgentTokenResponse',
    description: "Base serializer class which doesn't implement create/update methods",
  },
)

export type AgentTokenResponse = Static<typeof AgentTokenResponseSchema>

export const AlgEnumSchema = Type.Union(
  [
    Type.Literal('rsa'),
    Type.Literal('ecdsa'),
    Type.Literal('ed25519'),
    Type.Literal('ed448'),
    Type.Literal('mldsa44'),
    Type.Literal('mldsa65'),
    Type.Literal('mldsa87'),
  ],
  { ref: 'AlgEnum' },
)

export type AlgEnum = Static<typeof AlgEnumSchema>

export const AppSchema = Type.Object(
  { name: Type.String(), label: Type.String() },
  { ref: 'App', description: 'Serialize Application info' },
)

export type App = Static<typeof AppSchema>

export const AppEnumSchema = Type.Union(
  [
    Type.Literal('authentik.commands'),
    Type.Literal('authentik.tasks'),
    Type.Literal('authentik.admin'),
    Type.Literal('authentik.api'),
    Type.Literal('authentik.core'),
    Type.Literal('authentik.crypto'),
    Type.Literal('authentik.endpoints'),
    Type.Literal('authentik.endpoints.connectors.agent'),
    Type.Literal('authentik.enterprise'),
    Type.Literal('authentik.events'),
    Type.Literal('authentik.admin.files'),
    Type.Literal('authentik.flows'),
    Type.Literal('authentik.outposts'),
    Type.Literal('authentik.policies.dummy'),
    Type.Literal('authentik.policies.event_matcher'),
    Type.Literal('authentik.policies.expiry'),
    Type.Literal('authentik.policies.expression'),
    Type.Literal('authentik.policies.geoip'),
    Type.Literal('authentik.policies.password'),
    Type.Literal('authentik.policies.reputation'),
    Type.Literal('authentik.policies'),
    Type.Literal('authentik.providers.ldap'),
    Type.Literal('authentik.providers.oauth2'),
    Type.Literal('authentik.providers.proxy'),
    Type.Literal('authentik.providers.rac'),
    Type.Literal('authentik.providers.radius'),
    Type.Literal('authentik.providers.saml'),
    Type.Literal('authentik.providers.scim'),
    Type.Literal('authentik.rbac'),
    Type.Literal('authentik.recovery'),
    Type.Literal('authentik.sources.kerberos'),
    Type.Literal('authentik.sources.ldap'),
    Type.Literal('authentik.sources.oauth'),
    Type.Literal('authentik.sources.plex'),
    Type.Literal('authentik.sources.saml'),
    Type.Literal('authentik.sources.scim'),
    Type.Literal('authentik.sources.telegram'),
    Type.Literal('authentik.stages.authenticator'),
    Type.Literal('authentik.stages.authenticator_duo'),
    Type.Literal('authentik.stages.authenticator_email'),
    Type.Literal('authentik.stages.authenticator_sms'),
    Type.Literal('authentik.stages.authenticator_static'),
    Type.Literal('authentik.stages.authenticator_totp'),
    Type.Literal('authentik.stages.authenticator_validate'),
    Type.Literal('authentik.stages.authenticator_webauthn'),
    Type.Literal('authentik.stages.captcha'),
    Type.Literal('authentik.stages.consent'),
    Type.Literal('authentik.stages.deny'),
    Type.Literal('authentik.stages.dummy'),
    Type.Literal('authentik.stages.email'),
    Type.Literal('authentik.stages.identification'),
    Type.Literal('authentik.stages.invitation'),
    Type.Literal('authentik.stages.password'),
    Type.Literal('authentik.stages.prompt'),
    Type.Literal('authentik.stages.redirect'),
    Type.Literal('authentik.stages.user_delete'),
    Type.Literal('authentik.stages.user_login'),
    Type.Literal('authentik.stages.user_logout'),
    Type.Literal('authentik.stages.user_write'),
    Type.Literal('authentik.tasks.schedules'),
    Type.Literal('authentik.tenants'),
    Type.Literal('authentik.brands'),
    Type.Literal('authentik.blueprints'),
    Type.Literal('authentik.enterprise.agents'),
    Type.Literal('authentik.enterprise.audit'),
    Type.Literal('authentik.enterprise.endpoints.connectors.agent'),
    Type.Literal('authentik.enterprise.endpoints.connectors.fleet'),
    Type.Literal('authentik.enterprise.endpoints.connectors.google_chrome'),
    Type.Literal('authentik.enterprise.endpoints.connectors.microsoft_intune'),
    Type.Literal('authentik.enterprise.lifecycle'),
    Type.Literal('authentik.enterprise.policies.unique_password'),
    Type.Literal('authentik.enterprise.providers.google_workspace'),
    Type.Literal('authentik.enterprise.providers.microsoft_entra'),
    Type.Literal('authentik.enterprise.providers.radius'),
    Type.Literal('authentik.enterprise.providers.scim'),
    Type.Literal('authentik.enterprise.providers.ssf'),
    Type.Literal('authentik.enterprise.providers.ws_federation'),
    Type.Literal('authentik.enterprise.reports'),
    Type.Literal('authentik.enterprise.requests'),
    Type.Literal('authentik.enterprise.stages.account_lockdown'),
    Type.Literal('authentik.enterprise.stages.authenticator_endpoint_gdtc'),
    Type.Literal('authentik.enterprise.stages.mtls'),
    Type.Literal('authentik.enterprise.stages.source'),
  ],
  { ref: 'AppEnum' },
)

export type AppEnum = Static<typeof AppEnumSchema>

export const AppleChallengeResponseRequestSchema = Type.Object(
  { component: Type.Optional(Type.String({ minLength: 1, default: 'ak-source-oauth-apple' })) },
  { ref: 'AppleChallengeResponseRequest', description: 'Pseudo class for apple response' },
)

export type AppleChallengeResponseRequest = Static<typeof AppleChallengeResponseRequestSchema>

export const AppleIndependentSecureEnclaveSchema = Type.Object(
  {
    uuid: Type.Optional(Type.String({ format: 'uuid' })),
    user: Type.Integer({ description: 'The user that this device belongs to.' }),
    apple_secure_enclave_key: Type.String(),
    apple_enclave_key_id: Type.String(),
    device_type: Type.String(),
  },
  { ref: 'AppleIndependentSecureEnclave' },
)

export type AppleIndependentSecureEnclave = Static<typeof AppleIndependentSecureEnclaveSchema>

export const AppleIndependentSecureEnclaveRequestSchema = Type.Object(
  {
    uuid: Type.Optional(Type.String({ format: 'uuid' })),
    user: Type.Integer({ description: 'The user that this device belongs to.' }),
    apple_secure_enclave_key: Type.String({ minLength: 1 }),
    apple_enclave_key_id: Type.String({ minLength: 1 }),
    device_type: Type.String({ minLength: 1 }),
  },
  { ref: 'AppleIndependentSecureEnclaveRequest' },
)

export type AppleIndependentSecureEnclaveRequest = Static<
  typeof AppleIndependentSecureEnclaveRequestSchema
>

export const AppleLoginChallengeSchema = Type.Object(
  {
    flow_info: Type.Optional(ContextualFlowInfoSchema),
    component: Type.Optional(Type.String({ default: 'ak-source-oauth-apple' })),
    response_errors: Type.Optional(Type.Record(Type.String(), Type.Array(ErrorDetailSchema))),
    client_id: Type.String(),
    scope: Type.String(),
    redirect_uri: Type.String(),
    state: Type.String(),
  },
  {
    ref: 'AppleLoginChallenge',
    description:
      'Special challenge for apple-native authentication flow, which happens on the client.',
  },
)

export type AppleLoginChallenge = Static<typeof AppleLoginChallengeSchema>

export const ApplicationEntitlementSchema = Type.Object(
  {
    pbm_uuid: Type.String({ format: 'uuid', readOnly: true }),
    name: Type.String(),
    app: Type.String({ format: 'uuid' }),
    app_name: Type.String({ description: "Application's display Name.", readOnly: true }),
    app_slug: Type.String({
      description: 'Internal application name, used in URLs.',
      readOnly: true,
    }),
    attributes: Type.Optional(Type.Record(Type.String(), Type.Any())),
  },
  { ref: 'ApplicationEntitlement', description: 'ApplicationEntitlement Serializer' },
)

export type ApplicationEntitlement = Static<typeof ApplicationEntitlementSchema>

export const ApplicationEntitlementRequestSchema = Type.Object(
  {
    name: Type.String({ minLength: 1 }),
    app: Type.String({ format: 'uuid' }),
    attributes: Type.Optional(Type.Record(Type.String(), Type.Any())),
  },
  { ref: 'ApplicationEntitlementRequest', description: 'ApplicationEntitlement Serializer' },
)

export type ApplicationEntitlementRequest = Static<typeof ApplicationEntitlementRequestSchema>

export const ApplicationRequestSchema = Type.Object(
  {
    name: Type.String({ minLength: 1, description: "Application's display Name." }),
    slug: Type.String({
      pattern: '^[-a-zA-Z0-9_]+$',
      minLength: 1,
      description: 'Internal application name, used in URLs.',
    }),
    provider: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    backchannel_providers: Type.Optional(Type.Array(Type.Integer())),
    open_in_new_tab: Type.Optional(
      Type.Boolean({ description: 'Open launch URL in a new browser tab or window.' }),
    ),
    meta_launch_url: Type.Optional(Type.String({ format: 'uri' })),
    meta_icon: Type.Optional(Type.String()),
    meta_description: Type.Optional(Type.String()),
    meta_publisher: Type.Optional(Type.String()),
    policy_engine_mode: Type.Optional(PolicyEngineModeSchema),
    group: Type.Optional(Type.String()),
    meta_hide: Type.Optional(
      Type.Boolean({ description: "Hide this application from the user's My applications page." }),
    ),
  },
  { ref: 'ApplicationRequest', description: 'Application Serializer' },
)

export type ApplicationRequest = Static<typeof ApplicationRequestSchema>

export const AuthTypeEnumSchema = Type.Union([Type.Literal('basic'), Type.Literal('bearer')], {
  ref: 'AuthTypeEnum',
})

export type AuthTypeEnum = Static<typeof AuthTypeEnumSchema>

export const AuthenticatedSessionSchema = Type.Object(
  {
    uuid: Type.Optional(Type.String({ format: 'uuid' })),
    current: Type.Boolean({
      description: 'Check if session is currently active session',
      readOnly: true,
    }),
    user_agent: Type.Object(
      {
        device: Type.Object(
          {
            brand: Type.Union([Type.String(), Type.Null()]),
            family: Type.String(),
            model: Type.Union([Type.String(), Type.Null()]),
          },
          { description: 'User agent device' },
        ),
        os: Type.Object(
          {
            family: Type.String(),
            major: Type.Union([Type.String(), Type.Null()]),
            minor: Type.Union([Type.String(), Type.Null()]),
            patch: Type.Union([Type.String(), Type.Null()]),
            patch_minor: Type.Union([Type.String(), Type.Null()]),
          },
          { description: 'User agent os' },
        ),
        user_agent: Type.Object(
          {
            family: Type.String(),
            major: Type.String(),
            minor: Type.String(),
            patch: Type.String(),
          },
          { description: 'User agent browser' },
        ),
        string: Type.String(),
      },
      { description: 'Get parsed user agent', readOnly: true },
    ),
    geo_ip: Type.Union([
      Type.Object(
        {
          continent: Type.Union([Type.String(), Type.Null()]),
          country: Type.Union([Type.String(), Type.Null()]),
          lat: Type.Union([Type.Number(), Type.Null()]),
          long: Type.Union([Type.Number(), Type.Null()]),
          city: Type.String(),
        },
        { description: 'Get GeoIP Data', readOnly: true },
      ),
      Type.Null(),
    ]),
    asn: Type.Union([
      Type.Object(
        {
          asn: Type.Union([Type.Integer(), Type.Null()]),
          as_org: Type.Union([Type.String(), Type.Null()]),
          network: Type.Union([Type.String(), Type.Null()]),
        },
        { description: 'Get ASN Data', readOnly: true },
      ),
      Type.Null(),
    ]),
    user: Type.Integer(),
    last_ip: Type.String({ readOnly: true }),
    last_user_agent: Type.String({ readOnly: true }),
    last_used: Type.String({ format: 'date-time', readOnly: true }),
    expires: Type.String({ format: 'date-time', readOnly: true }),
  },
  { ref: 'AuthenticatedSession', description: 'AuthenticatedSession Serializer' },
)

export type AuthenticatedSession = Static<typeof AuthenticatedSessionSchema>

export const AuthenticationEnumSchema = Type.Union(
  [
    Type.Literal('none'),
    Type.Literal('require_authenticated'),
    Type.Literal('require_unauthenticated'),
    Type.Literal('require_superuser'),
    Type.Literal('require_redirect'),
    Type.Literal('require_outpost'),
    Type.Literal('require_token'),
  ],
  { ref: 'AuthenticationEnum' },
)

export type AuthenticationEnum = Static<typeof AuthenticationEnumSchema>

export const AuthenticatorAttachmentEnumSchema = Type.Union(
  [Type.Literal('platform'), Type.Literal('cross-platform')],
  { ref: 'AuthenticatorAttachmentEnum' },
)

export type AuthenticatorAttachmentEnum = Static<typeof AuthenticatorAttachmentEnumSchema>

export const AuthenticatorDuoChallengeSchema = Type.Object(
  {
    flow_info: Type.Optional(ContextualFlowInfoSchema),
    component: Type.Optional(Type.String({ default: 'ak-stage-authenticator-duo' })),
    response_errors: Type.Optional(Type.Record(Type.String(), Type.Array(ErrorDetailSchema))),
    pending_user: Type.String(),
    pending_user_avatar: Type.String(),
    activation_barcode: Type.String(),
    activation_code: Type.String(),
    stage_uuid: Type.String(),
  },
  { ref: 'AuthenticatorDuoChallenge', description: 'Duo Challenge' },
)

export type AuthenticatorDuoChallenge = Static<typeof AuthenticatorDuoChallengeSchema>

export const AuthenticatorDuoChallengeResponseRequestSchema = Type.Object(
  {
    component: Type.Optional(Type.String({ minLength: 1, default: 'ak-stage-authenticator-duo' })),
  },
  { ref: 'AuthenticatorDuoChallengeResponseRequest', description: 'Pseudo class for duo response' },
)

export type AuthenticatorDuoChallengeResponseRequest = Static<
  typeof AuthenticatorDuoChallengeResponseRequestSchema
>

export const AuthenticatorDuoStageSchema = Type.Object(
  {
    pk: Type.String({ format: 'uuid', readOnly: true }),
    name: Type.String(),
    component: Type.String({
      description: 'Get object type so that we know how to edit the object',
      readOnly: true,
    }),
    verbose_name: Type.String({ description: "Return object's verbose_name", readOnly: true }),
    verbose_name_plural: Type.String({
      description: "Return object's plural verbose_name",
      readOnly: true,
    }),
    meta_model_name: Type.String({ description: 'Return internal model name', readOnly: true }),
    flow_set: Type.Array(FlowSetSchema, { readOnly: true }),
    configure_flow: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description:
            'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
        }),
        Type.Null(),
      ]),
    ),
    friendly_name: Type.Optional(Type.String()),
    client_id: Type.String(),
    api_hostname: Type.String(),
    admin_integration_key: Type.Optional(Type.String()),
  },
  { ref: 'AuthenticatorDuoStage', description: 'AuthenticatorDuoStage Serializer' },
)

export type AuthenticatorDuoStage = Static<typeof AuthenticatorDuoStageSchema>

export const AuthenticatorDuoStageDeviceImportResponseSchema = Type.Object(
  { count: Type.Integer({ readOnly: true }), error: Type.String({ readOnly: true }) },
  { ref: 'AuthenticatorDuoStageDeviceImportResponse' },
)

export type AuthenticatorDuoStageDeviceImportResponse = Static<
  typeof AuthenticatorDuoStageDeviceImportResponseSchema
>

export const AuthenticatorDuoStageManualDeviceImportRequestSchema = Type.Object(
  { duo_user_id: Type.String({ minLength: 1 }), username: Type.String({ minLength: 1 }) },
  { ref: 'AuthenticatorDuoStageManualDeviceImportRequest' },
)

export type AuthenticatorDuoStageManualDeviceImportRequest = Static<
  typeof AuthenticatorDuoStageManualDeviceImportRequestSchema
>

export const AuthenticatorDuoStageRequestSchema = Type.Object(
  {
    name: Type.String({ minLength: 1 }),
    configure_flow: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description:
            'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
        }),
        Type.Null(),
      ]),
    ),
    friendly_name: Type.Optional(Type.String()),
    client_id: Type.String({ minLength: 1 }),
    client_secret: Type.String({ minLength: 1, writeOnly: true }),
    api_hostname: Type.String({ minLength: 1 }),
    admin_integration_key: Type.Optional(Type.String()),
    admin_secret_key: Type.Optional(Type.String({ writeOnly: true })),
  },
  { ref: 'AuthenticatorDuoStageRequest', description: 'AuthenticatorDuoStage Serializer' },
)

export type AuthenticatorDuoStageRequest = Static<typeof AuthenticatorDuoStageRequestSchema>

export const AuthenticatorEmailChallengeSchema = Type.Object(
  {
    flow_info: Type.Optional(ContextualFlowInfoSchema),
    component: Type.Optional(Type.String({ default: 'ak-stage-authenticator-email' })),
    response_errors: Type.Optional(Type.Record(Type.String(), Type.Array(ErrorDetailSchema))),
    pending_user: Type.String(),
    pending_user_avatar: Type.String(),
    email: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    email_required: Type.Optional(Type.Boolean({ default: true })),
  },
  { ref: 'AuthenticatorEmailChallenge', description: 'Authenticator Email Setup challenge' },
)

export type AuthenticatorEmailChallenge = Static<typeof AuthenticatorEmailChallengeSchema>

export const AuthenticatorEmailChallengeResponseRequestSchema = Type.Object(
  {
    component: Type.Optional(
      Type.String({ minLength: 1, default: 'ak-stage-authenticator-email' }),
    ),
    code: Type.Optional(Type.String({ minLength: 1 })),
    email: Type.Optional(Type.String({ minLength: 1 })),
  },
  {
    ref: 'AuthenticatorEmailChallengeResponseRequest',
    description: 'Authenticator Email Challenge response, device is set by get_response_instance',
  },
)

export type AuthenticatorEmailChallengeResponseRequest = Static<
  typeof AuthenticatorEmailChallengeResponseRequestSchema
>

export const AuthenticatorEmailStageSchema = Type.Object(
  {
    pk: Type.String({ format: 'uuid', readOnly: true }),
    name: Type.String(),
    component: Type.String({
      description: 'Get object type so that we know how to edit the object',
      readOnly: true,
    }),
    verbose_name: Type.String({ description: "Return object's verbose_name", readOnly: true }),
    verbose_name_plural: Type.String({
      description: "Return object's plural verbose_name",
      readOnly: true,
    }),
    meta_model_name: Type.String({ description: 'Return internal model name', readOnly: true }),
    flow_set: Type.Array(FlowSetSchema, { readOnly: true }),
    configure_flow: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description:
            'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
        }),
        Type.Null(),
      ]),
    ),
    friendly_name: Type.Optional(Type.String()),
    use_global_settings: Type.Optional(
      Type.Boolean({
        description:
          'When enabled, global Email connection settings will be used and connection settings below will be ignored.',
      }),
    ),
    host: Type.Optional(Type.String()),
    port: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    username: Type.Optional(Type.String()),
    use_tls: Type.Optional(Type.Boolean()),
    use_ssl: Type.Optional(Type.Boolean()),
    timeout: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    from_address: Type.Optional(Type.String({ format: 'email', maxLength: 254 })),
    subject: Type.Optional(Type.String()),
    token_expiry: Type.Optional(
      Type.String({
        description: 'Time the token sent is valid (Format: hours=3,minutes=17,seconds=300).',
      }),
    ),
    template: Type.Optional(Type.String()),
  },
  { ref: 'AuthenticatorEmailStage', description: 'AuthenticatorEmailStage Serializer' },
)

export type AuthenticatorEmailStage = Static<typeof AuthenticatorEmailStageSchema>

export const AuthenticatorEmailStageRequestSchema = Type.Object(
  {
    name: Type.String({ minLength: 1 }),
    configure_flow: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description:
            'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
        }),
        Type.Null(),
      ]),
    ),
    friendly_name: Type.Optional(Type.String()),
    use_global_settings: Type.Optional(
      Type.Boolean({
        description:
          'When enabled, global Email connection settings will be used and connection settings below will be ignored.',
      }),
    ),
    host: Type.Optional(Type.String({ minLength: 1 })),
    port: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    username: Type.Optional(Type.String()),
    password: Type.Optional(Type.String({ writeOnly: true })),
    use_tls: Type.Optional(Type.Boolean()),
    use_ssl: Type.Optional(Type.Boolean()),
    timeout: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    from_address: Type.Optional(Type.String({ format: 'email', minLength: 1, maxLength: 254 })),
    subject: Type.Optional(Type.String({ minLength: 1 })),
    token_expiry: Type.Optional(
      Type.String({
        minLength: 1,
        description: 'Time the token sent is valid (Format: hours=3,minutes=17,seconds=300).',
      }),
    ),
    template: Type.Optional(Type.String({ minLength: 1 })),
  },
  { ref: 'AuthenticatorEmailStageRequest', description: 'AuthenticatorEmailStage Serializer' },
)

export type AuthenticatorEmailStageRequest = Static<typeof AuthenticatorEmailStageRequestSchema>

export const AuthenticatorEndpointGDTCStageSchema = Type.Object(
  {
    pk: Type.String({ format: 'uuid', readOnly: true }),
    name: Type.String(),
    component: Type.String({
      description: 'Get object type so that we know how to edit the object',
      readOnly: true,
    }),
    verbose_name: Type.String({ description: "Return object's verbose_name", readOnly: true }),
    verbose_name_plural: Type.String({
      description: "Return object's plural verbose_name",
      readOnly: true,
    }),
    meta_model_name: Type.String({ description: 'Return internal model name', readOnly: true }),
    flow_set: Type.Array(FlowSetSchema, { readOnly: true }),
    configure_flow: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description:
            'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
        }),
        Type.Null(),
      ]),
    ),
    friendly_name: Type.Optional(Type.String()),
    credentials: Type.Record(Type.String(), Type.Any()),
  },
  {
    ref: 'AuthenticatorEndpointGDTCStage',
    description: 'AuthenticatorEndpointGDTCStage Serializer',
  },
)

export type AuthenticatorEndpointGDTCStage = Static<typeof AuthenticatorEndpointGDTCStageSchema>

export const AuthenticatorEndpointGDTCStageRequestSchema = Type.Object(
  {
    name: Type.String({ minLength: 1 }),
    configure_flow: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description:
            'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
        }),
        Type.Null(),
      ]),
    ),
    friendly_name: Type.Optional(Type.String()),
    credentials: Type.Record(Type.String(), Type.Any()),
  },
  {
    ref: 'AuthenticatorEndpointGDTCStageRequest',
    description: 'AuthenticatorEndpointGDTCStage Serializer',
  },
)

export type AuthenticatorEndpointGDTCStageRequest = Static<
  typeof AuthenticatorEndpointGDTCStageRequestSchema
>

export const AuthenticatorSMSChallengeSchema = Type.Object(
  {
    flow_info: Type.Optional(ContextualFlowInfoSchema),
    component: Type.Optional(Type.String({ default: 'ak-stage-authenticator-sms' })),
    response_errors: Type.Optional(Type.Record(Type.String(), Type.Array(ErrorDetailSchema))),
    pending_user: Type.String(),
    pending_user_avatar: Type.String(),
    phone_number_required: Type.Optional(Type.Boolean({ default: true })),
  },
  { ref: 'AuthenticatorSMSChallenge', description: 'SMS Setup challenge' },
)

export type AuthenticatorSMSChallenge = Static<typeof AuthenticatorSMSChallengeSchema>

export const AuthenticatorSMSChallengeResponseRequestSchema = Type.Object(
  {
    component: Type.Optional(Type.String({ minLength: 1, default: 'ak-stage-authenticator-sms' })),
    code: Type.Optional(Type.String({ minLength: 1 })),
    phone_number: Type.Optional(Type.String({ minLength: 1 })),
  },
  {
    ref: 'AuthenticatorSMSChallengeResponseRequest',
    description: 'SMS Challenge response, device is set by get_response_instance',
  },
)

export type AuthenticatorSMSChallengeResponseRequest = Static<
  typeof AuthenticatorSMSChallengeResponseRequestSchema
>

export const ProviderEnumSchema = Type.Union([Type.Literal('twilio'), Type.Literal('generic')], {
  ref: 'ProviderEnum',
})

export type ProviderEnum = Static<typeof ProviderEnumSchema>

export const AuthenticatorSMSStageSchema = Type.Object(
  {
    pk: Type.String({ format: 'uuid', readOnly: true }),
    name: Type.String(),
    component: Type.String({
      description: 'Get object type so that we know how to edit the object',
      readOnly: true,
    }),
    verbose_name: Type.String({ description: "Return object's verbose_name", readOnly: true }),
    verbose_name_plural: Type.String({
      description: "Return object's plural verbose_name",
      readOnly: true,
    }),
    meta_model_name: Type.String({ description: 'Return internal model name', readOnly: true }),
    flow_set: Type.Array(FlowSetSchema, { readOnly: true }),
    configure_flow: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description:
            'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
        }),
        Type.Null(),
      ]),
    ),
    friendly_name: Type.Optional(Type.String()),
    provider: ProviderEnumSchema,
    from_number: Type.String(),
    account_sid: Type.String(),
    auth_type: Type.Optional(AuthTypeEnumSchema),
    verify_only: Type.Optional(
      Type.Boolean({
        description:
          'When enabled, the Phone number is only used during enrollment to verify the users authenticity. Only a hash of the phone number is saved to ensure it is not reused in the future.',
      }),
    ),
    mapping: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'Optionally modify the payload being sent to custom providers.',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'AuthenticatorSMSStage', description: 'AuthenticatorSMSStage Serializer' },
)

export type AuthenticatorSMSStage = Static<typeof AuthenticatorSMSStageSchema>

export const AuthenticatorSMSStageRequestSchema = Type.Object(
  {
    name: Type.String({ minLength: 1 }),
    configure_flow: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description:
            'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
        }),
        Type.Null(),
      ]),
    ),
    friendly_name: Type.Optional(Type.String()),
    provider: ProviderEnumSchema,
    from_number: Type.String({ minLength: 1 }),
    account_sid: Type.String({ minLength: 1 }),
    auth: Type.String({ minLength: 1, writeOnly: true }),
    auth_password: Type.Optional(Type.String({ writeOnly: true })),
    auth_type: Type.Optional(AuthTypeEnumSchema),
    verify_only: Type.Optional(
      Type.Boolean({
        description:
          'When enabled, the Phone number is only used during enrollment to verify the users authenticity. Only a hash of the phone number is saved to ensure it is not reused in the future.',
      }),
    ),
    mapping: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'Optionally modify the payload being sent to custom providers.',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'AuthenticatorSMSStageRequest', description: 'AuthenticatorSMSStage Serializer' },
)

export type AuthenticatorSMSStageRequest = Static<typeof AuthenticatorSMSStageRequestSchema>

export const AuthenticatorStaticChallengeSchema = Type.Object(
  {
    flow_info: Type.Optional(ContextualFlowInfoSchema),
    component: Type.Optional(Type.String({ default: 'ak-stage-authenticator-static' })),
    response_errors: Type.Optional(Type.Record(Type.String(), Type.Array(ErrorDetailSchema))),
    pending_user: Type.String(),
    pending_user_avatar: Type.String(),
    codes: Type.Array(Type.String()),
  },
  { ref: 'AuthenticatorStaticChallenge', description: 'Static authenticator challenge' },
)

export type AuthenticatorStaticChallenge = Static<typeof AuthenticatorStaticChallengeSchema>

export const AuthenticatorStaticChallengeResponseRequestSchema = Type.Object(
  {
    component: Type.Optional(
      Type.String({ minLength: 1, default: 'ak-stage-authenticator-static' }),
    ),
  },
  {
    ref: 'AuthenticatorStaticChallengeResponseRequest',
    description: 'Pseudo class for static response',
  },
)

export type AuthenticatorStaticChallengeResponseRequest = Static<
  typeof AuthenticatorStaticChallengeResponseRequestSchema
>

export const AuthenticatorStaticStageSchema = Type.Object(
  {
    pk: Type.String({ format: 'uuid', readOnly: true }),
    name: Type.String(),
    component: Type.String({
      description: 'Get object type so that we know how to edit the object',
      readOnly: true,
    }),
    verbose_name: Type.String({ description: "Return object's verbose_name", readOnly: true }),
    verbose_name_plural: Type.String({
      description: "Return object's plural verbose_name",
      readOnly: true,
    }),
    meta_model_name: Type.String({ description: 'Return internal model name', readOnly: true }),
    flow_set: Type.Array(FlowSetSchema, { readOnly: true }),
    configure_flow: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description:
            'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
        }),
        Type.Null(),
      ]),
    ),
    friendly_name: Type.Optional(Type.String()),
    token_count: Type.Optional(Type.Integer({ minimum: 0, maximum: 2147483647 })),
    token_length: Type.Optional(Type.Integer({ minimum: 0, maximum: 100 })),
  },
  { ref: 'AuthenticatorStaticStage', description: 'AuthenticatorStaticStage Serializer' },
)

export type AuthenticatorStaticStage = Static<typeof AuthenticatorStaticStageSchema>

export const AuthenticatorStaticStageRequestSchema = Type.Object(
  {
    name: Type.String({ minLength: 1 }),
    configure_flow: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description:
            'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
        }),
        Type.Null(),
      ]),
    ),
    friendly_name: Type.Optional(Type.String()),
    token_count: Type.Optional(Type.Integer({ minimum: 0, maximum: 2147483647 })),
    token_length: Type.Optional(Type.Integer({ minimum: 0, maximum: 100 })),
  },
  { ref: 'AuthenticatorStaticStageRequest', description: 'AuthenticatorStaticStage Serializer' },
)

export type AuthenticatorStaticStageRequest = Static<typeof AuthenticatorStaticStageRequestSchema>

export const AuthenticatorTOTPChallengeSchema = Type.Object(
  {
    flow_info: Type.Optional(ContextualFlowInfoSchema),
    component: Type.Optional(Type.String({ default: 'ak-stage-authenticator-totp' })),
    response_errors: Type.Optional(Type.Record(Type.String(), Type.Array(ErrorDetailSchema))),
    pending_user: Type.String(),
    pending_user_avatar: Type.String(),
    config_url: Type.String(),
  },
  { ref: 'AuthenticatorTOTPChallenge', description: 'TOTP Setup challenge' },
)

export type AuthenticatorTOTPChallenge = Static<typeof AuthenticatorTOTPChallengeSchema>

export const AuthenticatorTOTPChallengeResponseRequestSchema = Type.Object(
  {
    component: Type.Optional(Type.String({ minLength: 1, default: 'ak-stage-authenticator-totp' })),
    code: Type.String({ minLength: 1 }),
  },
  {
    ref: 'AuthenticatorTOTPChallengeResponseRequest',
    description: 'TOTP Challenge response, device is set by get_response_instance',
  },
)

export type AuthenticatorTOTPChallengeResponseRequest = Static<
  typeof AuthenticatorTOTPChallengeResponseRequestSchema
>

export const DigitsEnumSchema = Type.Union([Type.Literal('6'), Type.Literal('8')], {
  ref: 'DigitsEnum',
})

export type DigitsEnum = Static<typeof DigitsEnumSchema>

export const AuthenticatorTOTPStageSchema = Type.Object(
  {
    pk: Type.String({ format: 'uuid', readOnly: true }),
    name: Type.String(),
    component: Type.String({
      description: 'Get object type so that we know how to edit the object',
      readOnly: true,
    }),
    verbose_name: Type.String({ description: "Return object's verbose_name", readOnly: true }),
    verbose_name_plural: Type.String({
      description: "Return object's plural verbose_name",
      readOnly: true,
    }),
    meta_model_name: Type.String({ description: 'Return internal model name', readOnly: true }),
    flow_set: Type.Array(FlowSetSchema, { readOnly: true }),
    configure_flow: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description:
            'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
        }),
        Type.Null(),
      ]),
    ),
    friendly_name: Type.Optional(Type.String()),
    digits: DigitsEnumSchema,
  },
  { ref: 'AuthenticatorTOTPStage', description: 'AuthenticatorTOTPStage Serializer' },
)

export type AuthenticatorTOTPStage = Static<typeof AuthenticatorTOTPStageSchema>

export const AuthenticatorTOTPStageRequestSchema = Type.Object(
  {
    name: Type.String({ minLength: 1 }),
    configure_flow: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description:
            'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
        }),
        Type.Null(),
      ]),
    ),
    friendly_name: Type.Optional(Type.String()),
    digits: DigitsEnumSchema,
  },
  { ref: 'AuthenticatorTOTPStageRequest', description: 'AuthenticatorTOTPStage Serializer' },
)

export type AuthenticatorTOTPStageRequest = Static<typeof AuthenticatorTOTPStageRequestSchema>

export const NotConfiguredActionEnumSchema = Type.Union(
  [Type.Literal('skip'), Type.Literal('deny'), Type.Literal('configure')],
  { ref: 'NotConfiguredActionEnum' },
)

export type NotConfiguredActionEnum = Static<typeof NotConfiguredActionEnumSchema>

export const DeviceClassesEnumSchema = Type.Union(
  [
    Type.Literal('static'),
    Type.Literal('totp'),
    Type.Literal('webauthn'),
    Type.Literal('duo'),
    Type.Literal('sms'),
    Type.Literal('email'),
  ],
  { ref: 'DeviceClassesEnum' },
)

export type DeviceClassesEnum = Static<typeof DeviceClassesEnumSchema>

export const UserVerificationEnumSchema = Type.Union(
  [Type.Literal('required'), Type.Literal('preferred'), Type.Literal('discouraged')],
  { ref: 'UserVerificationEnum' },
)

export type UserVerificationEnum = Static<typeof UserVerificationEnumSchema>

export const WebAuthnHintEnumSchema = Type.Union(
  [Type.Literal('security-key'), Type.Literal('client-device'), Type.Literal('hybrid')],
  { ref: 'WebAuthnHintEnum' },
)

export type WebAuthnHintEnum = Static<typeof WebAuthnHintEnumSchema>

export const WebAuthnDeviceTypeSchema = Type.Object(
  { aaguid: Type.String({ format: 'uuid' }), description: Type.String() },
  { ref: 'WebAuthnDeviceType', description: 'WebAuthnDeviceType Serializer' },
)

export type WebAuthnDeviceType = Static<typeof WebAuthnDeviceTypeSchema>

export const AuthenticatorValidateStageSchema = Type.Object(
  {
    pk: Type.String({ format: 'uuid', readOnly: true }),
    name: Type.String(),
    component: Type.String({
      description: 'Get object type so that we know how to edit the object',
      readOnly: true,
    }),
    verbose_name: Type.String({ description: "Return object's verbose_name", readOnly: true }),
    verbose_name_plural: Type.String({
      description: "Return object's plural verbose_name",
      readOnly: true,
    }),
    meta_model_name: Type.String({ description: 'Return internal model name', readOnly: true }),
    flow_set: Type.Array(FlowSetSchema, { readOnly: true }),
    not_configured_action: Type.Optional(NotConfiguredActionEnumSchema),
    device_classes: Type.Optional(
      Type.Array(DeviceClassesEnumSchema, {
        description: 'Device classes which can be used to authenticate',
      }),
    ),
    configuration_stages: Type.Optional(
      Type.Array(Type.String({ format: 'uuid' }), {
        description:
          "Stages used to configure Authenticator when user doesn't have any compatible devices. After this configuration Stage passes, the user is not prompted again.",
      }),
    ),
    last_auth_threshold: Type.Optional(
      Type.String({
        description:
          "If any of the user's device has been used within this threshold, this stage will be skipped",
      }),
    ),
    webauthn_user_verification: Type.Optional(UserVerificationEnumSchema),
    webauthn_hints: Type.Optional(Type.Array(WebAuthnHintEnumSchema)),
    webauthn_additional_accepted_origins: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Additional trusted origins for WebAuthn authentication. Matched exactly.',
      }),
    ),
    webauthn_allowed_device_types: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
    webauthn_allowed_device_types_obj: Type.Array(WebAuthnDeviceTypeSchema, { readOnly: true }),
    email_otp_throttling_factor: Type.Optional(Type.Number()),
    sms_otp_throttling_factor: Type.Optional(Type.Number()),
    totp_otp_throttling_factor: Type.Optional(Type.Number()),
    static_otp_throttling_factor: Type.Optional(Type.Number()),
  },
  { ref: 'AuthenticatorValidateStage', description: 'AuthenticatorValidateStage Serializer' },
)

export type AuthenticatorValidateStage = Static<typeof AuthenticatorValidateStageSchema>

export const AuthenticatorValidateStageRequestSchema = Type.Object(
  {
    name: Type.String({ minLength: 1 }),
    not_configured_action: Type.Optional(NotConfiguredActionEnumSchema),
    device_classes: Type.Optional(
      Type.Array(DeviceClassesEnumSchema, {
        description: 'Device classes which can be used to authenticate',
      }),
    ),
    configuration_stages: Type.Optional(
      Type.Array(Type.String({ format: 'uuid' }), {
        description:
          "Stages used to configure Authenticator when user doesn't have any compatible devices. After this configuration Stage passes, the user is not prompted again.",
      }),
    ),
    last_auth_threshold: Type.Optional(
      Type.String({
        minLength: 1,
        description:
          "If any of the user's device has been used within this threshold, this stage will be skipped",
      }),
    ),
    webauthn_user_verification: Type.Optional(UserVerificationEnumSchema),
    webauthn_hints: Type.Optional(Type.Array(WebAuthnHintEnumSchema)),
    webauthn_additional_accepted_origins: Type.Optional(
      Type.Array(Type.String({ minLength: 1 }), {
        description: 'Additional trusted origins for WebAuthn authentication. Matched exactly.',
      }),
    ),
    webauthn_allowed_device_types: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
    email_otp_throttling_factor: Type.Optional(Type.Number()),
    sms_otp_throttling_factor: Type.Optional(Type.Number()),
    totp_otp_throttling_factor: Type.Optional(Type.Number()),
    static_otp_throttling_factor: Type.Optional(Type.Number()),
  },
  {
    ref: 'AuthenticatorValidateStageRequest',
    description: 'AuthenticatorValidateStage Serializer',
  },
)

export type AuthenticatorValidateStageRequest = Static<
  typeof AuthenticatorValidateStageRequestSchema
>

export const DeviceChallengeSchema = Type.Object(
  {
    device_class: DeviceClassesEnumSchema,
    device_uid: Type.String(),
    challenge: Type.Record(Type.String(), Type.Any()),
    last_used: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
  },
  { ref: 'DeviceChallenge', description: 'Single device challenge' },
)

export type DeviceChallenge = Static<typeof DeviceChallengeSchema>

export const SelectableStageSchema = Type.Object(
  {
    pk: Type.String({ format: 'uuid' }),
    name: Type.String(),
    verbose_name: Type.String(),
    meta_model_name: Type.String(),
  },
  { ref: 'SelectableStage', description: 'Serializer for stages which can be selected by users' },
)

export type SelectableStage = Static<typeof SelectableStageSchema>

export const AuthenticatorValidationChallengeSchema = Type.Object(
  {
    flow_info: Type.Optional(ContextualFlowInfoSchema),
    component: Type.Optional(Type.String({ default: 'ak-stage-authenticator-validate' })),
    response_errors: Type.Optional(Type.Record(Type.String(), Type.Array(ErrorDetailSchema))),
    pending_user: Type.String(),
    pending_user_avatar: Type.String(),
    device_challenges: Type.Array(DeviceChallengeSchema),
    configuration_stages: Type.Array(SelectableStageSchema),
  },
  { ref: 'AuthenticatorValidationChallenge', description: 'Authenticator challenge' },
)

export type AuthenticatorValidationChallenge = Static<typeof AuthenticatorValidationChallengeSchema>

export const DeviceChallengeRequestSchema = Type.Object(
  {
    device_class: DeviceClassesEnumSchema,
    device_uid: Type.String({ minLength: 1 }),
    challenge: Type.Record(Type.String(), Type.Any()),
    last_used: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
  },
  { ref: 'DeviceChallengeRequest', description: 'Single device challenge' },
)

export type DeviceChallengeRequest = Static<typeof DeviceChallengeRequestSchema>

export const AuthenticatorValidationChallengeResponseRequestSchema = Type.Object(
  {
    component: Type.Optional(
      Type.String({ minLength: 1, default: 'ak-stage-authenticator-validate' }),
    ),
    selected_challenge: Type.Optional(DeviceChallengeRequestSchema),
    selected_stage: Type.Optional(Type.String({ minLength: 1 })),
    code: Type.Optional(Type.String({ minLength: 1 })),
    webauthn: Type.Optional(Type.Record(Type.String(), Type.Any())),
    duo: Type.Optional(Type.Integer()),
  },
  {
    ref: 'AuthenticatorValidationChallengeResponseRequest',
    description: 'Challenge used for Code-based and WebAuthn authenticators',
  },
)

export type AuthenticatorValidationChallengeResponseRequest = Static<
  typeof AuthenticatorValidationChallengeResponseRequestSchema
>

export const AuthenticatorWebAuthnChallengeSchema = Type.Object(
  {
    flow_info: Type.Optional(ContextualFlowInfoSchema),
    component: Type.Optional(Type.String({ default: 'ak-stage-authenticator-webauthn' })),
    response_errors: Type.Optional(Type.Record(Type.String(), Type.Array(ErrorDetailSchema))),
    pending_user: Type.String(),
    pending_user_avatar: Type.String(),
    registration: Type.Record(Type.String(), Type.Any()),
  },
  { ref: 'AuthenticatorWebAuthnChallenge', description: 'WebAuthn Challenge' },
)

export type AuthenticatorWebAuthnChallenge = Static<typeof AuthenticatorWebAuthnChallengeSchema>

export const AuthenticatorWebAuthnChallengeResponseRequestSchema = Type.Object(
  {
    component: Type.Optional(
      Type.String({ minLength: 1, default: 'ak-stage-authenticator-webauthn' }),
    ),
    response: Type.Record(Type.String(), Type.Any()),
  },
  {
    ref: 'AuthenticatorWebAuthnChallengeResponseRequest',
    description: 'WebAuthn Challenge response',
  },
)

export type AuthenticatorWebAuthnChallengeResponseRequest = Static<
  typeof AuthenticatorWebAuthnChallengeResponseRequestSchema
>

export const AuthenticatorWebAuthnStageSchema = Type.Object(
  {
    pk: Type.String({ format: 'uuid', readOnly: true }),
    name: Type.String(),
    component: Type.String({
      description: 'Get object type so that we know how to edit the object',
      readOnly: true,
    }),
    verbose_name: Type.String({ description: "Return object's verbose_name", readOnly: true }),
    verbose_name_plural: Type.String({
      description: "Return object's plural verbose_name",
      readOnly: true,
    }),
    meta_model_name: Type.String({ description: 'Return internal model name', readOnly: true }),
    flow_set: Type.Array(FlowSetSchema, { readOnly: true }),
    configure_flow: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description:
            'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
        }),
        Type.Null(),
      ]),
    ),
    friendly_name: Type.Optional(Type.String()),
    user_verification: Type.Optional(UserVerificationEnumSchema),
    authenticator_attachment: Type.Optional(
      Type.Union([AuthenticatorAttachmentEnumSchema, Type.Null()]),
    ),
    resident_key_requirement: Type.Optional(UserVerificationEnumSchema),
    hints: Type.Optional(Type.Array(WebAuthnHintEnumSchema)),
    additional_accepted_origins: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Additional trusted origins for WebAuthn registration. Matched exactly.',
      }),
    ),
    device_type_restrictions: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
    device_type_restrictions_obj: Type.Array(WebAuthnDeviceTypeSchema, { readOnly: true }),
    max_attempts: Type.Optional(Type.Integer({ minimum: 0, maximum: 2147483647 })),
  },
  { ref: 'AuthenticatorWebAuthnStage', description: 'AuthenticatorWebAuthnStage Serializer' },
)

export type AuthenticatorWebAuthnStage = Static<typeof AuthenticatorWebAuthnStageSchema>

export const AuthenticatorWebAuthnStageRequestSchema = Type.Object(
  {
    name: Type.String({ minLength: 1 }),
    configure_flow: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description:
            'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
        }),
        Type.Null(),
      ]),
    ),
    friendly_name: Type.Optional(Type.String()),
    user_verification: Type.Optional(UserVerificationEnumSchema),
    authenticator_attachment: Type.Optional(
      Type.Union([AuthenticatorAttachmentEnumSchema, Type.Null()]),
    ),
    resident_key_requirement: Type.Optional(UserVerificationEnumSchema),
    hints: Type.Optional(Type.Array(WebAuthnHintEnumSchema)),
    additional_accepted_origins: Type.Optional(
      Type.Array(Type.String({ minLength: 1 }), {
        description: 'Additional trusted origins for WebAuthn registration. Matched exactly.',
      }),
    ),
    device_type_restrictions: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
    max_attempts: Type.Optional(Type.Integer({ minimum: 0, maximum: 2147483647 })),
  },
  {
    ref: 'AuthenticatorWebAuthnStageRequest',
    description: 'AuthenticatorWebAuthnStage Serializer',
  },
)

export type AuthenticatorWebAuthnStageRequest = Static<
  typeof AuthenticatorWebAuthnStageRequestSchema
>

export const AuthorizationCodeAuthMethodEnumSchema = Type.Union(
  [Type.Literal('basic_auth'), Type.Literal('post_body')],
  { ref: 'AuthorizationCodeAuthMethodEnum' },
)

export type AuthorizationCodeAuthMethodEnum = Static<typeof AuthorizationCodeAuthMethodEnumSchema>

export const AutoSubmitChallengeResponseRequestSchema = Type.Object(
  { component: Type.Optional(Type.String({ minLength: 1, default: 'ak-stage-autosubmit' })) },
  {
    ref: 'AutoSubmitChallengeResponseRequest',
    description: 'Pseudo class for autosubmit response',
  },
)

export type AutoSubmitChallengeResponseRequest = Static<
  typeof AutoSubmitChallengeResponseRequestSchema
>

export const AutocompleteSchema = Type.Record(Type.String(), Type.Any(), { ref: 'Autocomplete' })

export type Autocomplete = Static<typeof AutocompleteSchema>

export const AutosubmitChallengeSchema = Type.Object(
  {
    flow_info: Type.Optional(ContextualFlowInfoSchema),
    component: Type.Optional(Type.String({ default: 'ak-stage-autosubmit' })),
    response_errors: Type.Optional(Type.Record(Type.String(), Type.Array(ErrorDetailSchema))),
    url: Type.String(),
    attrs: Type.Record(Type.String(), Type.String()),
    title: Type.Optional(Type.String()),
  },
  {
    ref: 'AutosubmitChallenge',
    description: 'Autosubmit challenge used to send and navigate a POST request',
  },
)

export type AutosubmitChallenge = Static<typeof AutosubmitChallengeSchema>

export const BackendsEnumSchema = Type.Union(
  [
    Type.Literal('authentik.core.auth.InbuiltBackend'),
    Type.Literal('authentik.core.auth.TokenBackend'),
    Type.Literal('authentik.sources.ldap.auth.LDAPBackend'),
    Type.Literal('authentik.sources.kerberos.auth.KerberosBackend'),
  ],
  { ref: 'BackendsEnum' },
)

export type BackendsEnum = Static<typeof BackendsEnumSchema>

export const BindingTypeEnumSchema = Type.Union(
  [Type.Literal('REDIRECT'), Type.Literal('POST'), Type.Literal('POST_AUTO')],
  { ref: 'BindingTypeEnum' },
)

export type BindingTypeEnum = Static<typeof BindingTypeEnumSchema>

export const MetadataSchema = Type.Object(
  { name: Type.String(), labels: Type.Record(Type.String(), Type.Any()) },
  { ref: 'Metadata', description: 'Serializer for blueprint metadata' },
)

export type Metadata = Static<typeof MetadataSchema>

export const BlueprintFileSchema = Type.Object(
  {
    path: Type.String(),
    last_m: Type.String({ format: 'date-time' }),
    hash: Type.String(),
    meta: MetadataSchema,
  },
  { ref: 'BlueprintFile' },
)

export type BlueprintFile = Static<typeof BlueprintFileSchema>

export const LogLevelEnumSchema = Type.Union(
  [
    Type.Literal('critical'),
    Type.Literal('exception'),
    Type.Literal('error'),
    Type.Literal('warn'),
    Type.Literal('warning'),
    Type.Literal('info'),
    Type.Literal('debug'),
    Type.Literal('notset'),
  ],
  { ref: 'LogLevelEnum' },
)

export type LogLevelEnum = Static<typeof LogLevelEnumSchema>

export const LogEventSchema = Type.Object(
  {
    timestamp: Type.String({ format: 'date-time' }),
    log_level: LogLevelEnumSchema,
    logger: Type.String(),
    event: Type.String(),
    attributes: Type.Record(Type.String(), Type.Any()),
  },
  { ref: 'LogEvent', description: 'Single log message with all context logged.' },
)

export type LogEvent = Static<typeof LogEventSchema>

export const BlueprintImportResultSchema = Type.Object(
  {
    logs: Type.Array(LogEventSchema, { readOnly: true }),
    success: Type.Boolean({ readOnly: true }),
    imported: Type.Boolean({ readOnly: true }),
  },
  { ref: 'BlueprintImportResult', description: 'Logs of an attempted blueprint import' },
)

export type BlueprintImportResult = Static<typeof BlueprintImportResultSchema>

export const BlueprintInstanceStatusEnumSchema = Type.Union(
  [
    Type.Literal('successful'),
    Type.Literal('warning'),
    Type.Literal('error'),
    Type.Literal('orphaned'),
    Type.Literal('unknown'),
  ],
  { ref: 'BlueprintInstanceStatusEnum' },
)

export type BlueprintInstanceStatusEnum = Static<typeof BlueprintInstanceStatusEnumSchema>

export const BlueprintInstanceSchema = Type.Object(
  {
    pk: Type.String({ format: 'uuid', readOnly: true }),
    name: Type.String(),
    path: Type.Optional(Type.String({ default: '' })),
    context: Type.Optional(Type.Record(Type.String(), Type.Any())),
    last_applied: Type.String({ format: 'date-time', readOnly: true }),
    last_applied_hash: Type.String({ readOnly: true }),
    status: BlueprintInstanceStatusEnumSchema,
    enabled: Type.Optional(Type.Boolean()),
    managed_models: Type.Array(Type.String(), { readOnly: true }),
    metadata: Type.Record(Type.String(), Type.Any(), { readOnly: true }),
    content: Type.Optional(Type.String()),
  },
  { ref: 'BlueprintInstance', description: 'Info about a single blueprint instance file' },
)

export type BlueprintInstance = Static<typeof BlueprintInstanceSchema>

export const BlueprintInstanceRequestSchema = Type.Object(
  {
    name: Type.String({ minLength: 1 }),
    path: Type.Optional(Type.String({ default: '' })),
    context: Type.Optional(Type.Record(Type.String(), Type.Any())),
    enabled: Type.Optional(Type.Boolean()),
    content: Type.Optional(Type.String()),
  },
  { ref: 'BlueprintInstanceRequest', description: 'Info about a single blueprint instance file' },
)

export type BlueprintInstanceRequest = Static<typeof BlueprintInstanceRequestSchema>

export const BlueprintUploadRequestSchema = Type.Object(
  {
    file: Type.Optional(Type.String()),
    path: Type.Optional(Type.String({ minLength: 1 })),
    context: Type.Optional(Type.String()),
  },
  { ref: 'BlueprintUploadRequest', description: 'Serializer to upload file' },
)

export type BlueprintUploadRequest = Static<typeof BlueprintUploadRequestSchema>

export const BrandSchema = Type.Object(
  {
    brand_uuid: Type.String({ format: 'uuid', readOnly: true }),
    domain: Type.String({
      description:
        'Domain that activates this brand. Can be a superset, i.e. `a.b` for `aa.b` and `ba.b`',
    }),
    default: Type.Optional(Type.Boolean()),
    branding_title: Type.Optional(Type.String()),
    branding_logo: Type.Optional(Type.String()),
    branding_favicon: Type.Optional(Type.String()),
    branding_custom_css: Type.Optional(Type.String()),
    branding_default_flow_background: Type.Optional(Type.String()),
    branding_map_tiles: Type.Optional(
      Type.String({
        description:
          'URL template for the vector tile source used by the events map. Supports XYZ templates with {z}, {x} and {y} placeholders, or pmtiles:// archive URLs. When empty, the frontend uses the bundled hexworld basemap. This value is part of the brand information served to unauthenticated clients; do not embed API keys or other credentials in it.',
      }),
    ),
    flow_authentication: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
    flow_user_switch: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
    flow_invalidation: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
    flow_recovery: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
    flow_unenrollment: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
    flow_user_settings: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
    flow_device_code: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
    flow_lockdown: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
    flow_request: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
    default_application: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description:
            'When set, external users will be redirected to this application after authenticating.',
        }),
        Type.Null(),
      ]),
    ),
    web_certificate: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'Web Certificate used by the authentik Core webserver.',
        }),
        Type.Null(),
      ]),
    ),
    client_certificates: Type.Optional(
      Type.Array(Type.String({ format: 'uuid' }), {
        description: 'Certificates used for client authentication.',
      }),
    ),
    attributes: Type.Optional(Type.Record(Type.String(), Type.Any())),
  },
  { ref: 'Brand', description: 'Brand Serializer' },
)

export type Brand = Static<typeof BrandSchema>

export const BrandRequestSchema = Type.Object(
  {
    domain: Type.String({
      minLength: 1,
      description:
        'Domain that activates this brand. Can be a superset, i.e. `a.b` for `aa.b` and `ba.b`',
    }),
    default: Type.Optional(Type.Boolean()),
    branding_title: Type.Optional(Type.String({ minLength: 1 })),
    branding_logo: Type.Optional(Type.String({ minLength: 1 })),
    branding_favicon: Type.Optional(Type.String({ minLength: 1 })),
    branding_custom_css: Type.Optional(Type.String()),
    branding_default_flow_background: Type.Optional(Type.String({ minLength: 1 })),
    branding_map_tiles: Type.Optional(
      Type.String({
        description:
          'URL template for the vector tile source used by the events map. Supports XYZ templates with {z}, {x} and {y} placeholders, or pmtiles:// archive URLs. When empty, the frontend uses the bundled hexworld basemap. This value is part of the brand information served to unauthenticated clients; do not embed API keys or other credentials in it.',
      }),
    ),
    flow_authentication: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
    flow_user_switch: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
    flow_invalidation: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
    flow_recovery: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
    flow_unenrollment: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
    flow_user_settings: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
    flow_device_code: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
    flow_lockdown: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
    flow_request: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
    default_application: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description:
            'When set, external users will be redirected to this application after authenticating.',
        }),
        Type.Null(),
      ]),
    ),
    web_certificate: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'Web Certificate used by the authentik Core webserver.',
        }),
        Type.Null(),
      ]),
    ),
    client_certificates: Type.Optional(
      Type.Array(Type.String({ format: 'uuid' }), {
        description: 'Certificates used for client authentication.',
      }),
    ),
    attributes: Type.Optional(Type.Record(Type.String(), Type.Any())),
  },
  { ref: 'BrandRequest', description: 'Brand Serializer' },
)

export type BrandRequest = Static<typeof BrandRequestSchema>

export const BulkDeleteSessionResponseSchema = Type.Object(
  { deleted: Type.Integer() },
  { ref: 'BulkDeleteSessionResponse' },
)

export type BulkDeleteSessionResponse = Static<typeof BulkDeleteSessionResponseSchema>

export const CacheSchema = Type.Object(
  { count: Type.Integer({ readOnly: true }) },
  { ref: 'Cache', description: 'Generic cache stats for an object' },
)

export type Cache = Static<typeof CacheSchema>

export const CaptchaChallengeSchema = Type.Object(
  {
    flow_info: Type.Optional(ContextualFlowInfoSchema),
    component: Type.Optional(Type.String({ default: 'ak-stage-captcha' })),
    response_errors: Type.Optional(Type.Record(Type.String(), Type.Array(ErrorDetailSchema))),
    pending_user: Type.String(),
    pending_user_avatar: Type.String(),
    site_key: Type.String(),
    js_url: Type.String(),
    interactive: Type.Boolean(),
  },
  { ref: 'CaptchaChallenge', description: 'Site public key' },
)

export type CaptchaChallenge = Static<typeof CaptchaChallengeSchema>

export const CaptchaChallengeResponseRequestSchema = Type.Object(
  {
    component: Type.Optional(Type.String({ minLength: 1, default: 'ak-stage-captcha' })),
    token: Type.String({ minLength: 1 }),
  },
  { ref: 'CaptchaChallengeResponseRequest', description: 'Validate captcha token' },
)

export type CaptchaChallengeResponseRequest = Static<typeof CaptchaChallengeResponseRequestSchema>

export const RequestContentTypeEnumSchema = Type.Union(
  [Type.Literal('application/x-www-form-urlencoded'), Type.Literal('application/json')],
  { ref: 'RequestContentTypeEnum' },
)

export type RequestContentTypeEnum = Static<typeof RequestContentTypeEnumSchema>

export const CaptchaStageSchema = Type.Object(
  {
    pk: Type.String({ format: 'uuid', readOnly: true }),
    name: Type.String(),
    component: Type.String({
      description: 'Get object type so that we know how to edit the object',
      readOnly: true,
    }),
    verbose_name: Type.String({ description: "Return object's verbose_name", readOnly: true }),
    verbose_name_plural: Type.String({
      description: "Return object's plural verbose_name",
      readOnly: true,
    }),
    meta_model_name: Type.String({ description: 'Return internal model name', readOnly: true }),
    flow_set: Type.Array(FlowSetSchema, { readOnly: true }),
    public_key: Type.String({ description: 'Public key, acquired your captcha Provider.' }),
    js_url: Type.Optional(Type.String()),
    api_url: Type.Optional(Type.String()),
    request_content_type: Type.Optional(RequestContentTypeEnumSchema),
    interactive: Type.Optional(Type.Boolean()),
    score_min_threshold: Type.Optional(Type.Number()),
    score_max_threshold: Type.Optional(Type.Number()),
    error_on_invalid_score: Type.Optional(
      Type.Boolean({
        description:
          'When enabled and the received captcha score is outside of the given threshold, the stage will show an error message. When not enabled, the flow will continue, but the data from the captcha will be available in the context for policy decisions',
      }),
    ),
  },
  { ref: 'CaptchaStage', description: 'CaptchaStage Serializer' },
)

export type CaptchaStage = Static<typeof CaptchaStageSchema>

export const CaptchaStageRequestSchema = Type.Object(
  {
    name: Type.String({ minLength: 1 }),
    public_key: Type.String({
      minLength: 1,
      description: 'Public key, acquired your captcha Provider.',
    }),
    private_key: Type.String({
      minLength: 1,
      description: 'Private key, acquired your captcha Provider.',
      writeOnly: true,
    }),
    js_url: Type.Optional(Type.String({ minLength: 1 })),
    api_url: Type.Optional(Type.String({ minLength: 1 })),
    request_content_type: Type.Optional(RequestContentTypeEnumSchema),
    interactive: Type.Optional(Type.Boolean()),
    score_min_threshold: Type.Optional(Type.Number()),
    score_max_threshold: Type.Optional(Type.Number()),
    error_on_invalid_score: Type.Optional(
      Type.Boolean({
        description:
          'When enabled and the received captcha score is outside of the given threshold, the stage will show an error message. When not enabled, the flow will continue, but the data from the captcha will be available in the context for policy decisions',
      }),
    ),
  },
  { ref: 'CaptchaStageRequest', description: 'CaptchaStage Serializer' },
)

export type CaptchaStageRequest = Static<typeof CaptchaStageRequestSchema>

export const CertAttributeEnumSchema = Type.Union(
  [Type.Literal('subject'), Type.Literal('common_name'), Type.Literal('email')],
  { ref: 'CertAttributeEnum' },
)

export type CertAttributeEnum = Static<typeof CertAttributeEnumSchema>

export const CertificateDataSchema = Type.Object(
  { data: Type.String({ readOnly: true }) },
  { ref: 'CertificateData', description: "Get CertificateKeyPair's data" },
)

export type CertificateData = Static<typeof CertificateDataSchema>

export const CertificateGenerationRequestSchema = Type.Object(
  {
    common_name: Type.String({ minLength: 1 }),
    subject_alt_name: Type.Optional(Type.String()),
    validity_days: Type.Integer(),
    alg: Type.Optional(Type.Intersect([AlgEnumSchema], { default: 'rsa' })),
  },
  { ref: 'CertificateGenerationRequest', description: 'Certificate generation parameters' },
)

export type CertificateGenerationRequest = Static<typeof CertificateGenerationRequestSchema>

export const CertificateKeyPairKeyTypeEnumSchema = Type.Union(
  [
    Type.Literal('rsa'),
    Type.Literal('ec'),
    Type.Literal('dsa'),
    Type.Literal('ed25519'),
    Type.Literal('ed448'),
    Type.Literal('mldsa44'),
    Type.Literal('mldsa65'),
    Type.Literal('mldsa87'),
  ],
  { ref: 'CertificateKeyPairKeyTypeEnum' },
)

export type CertificateKeyPairKeyTypeEnum = Static<typeof CertificateKeyPairKeyTypeEnumSchema>

export const CertificateKeyPairSchema = Type.Object(
  {
    pk: Type.String({ format: 'uuid', readOnly: true }),
    name: Type.String(),
    fingerprint_sha256: Type.Union([
      Type.String({ description: 'SHA256 fingerprint of the certificate', readOnly: true }),
      Type.Null(),
    ]),
    fingerprint_sha1: Type.Union([
      Type.String({ description: 'SHA1 fingerprint of the certificate', readOnly: true }),
      Type.Null(),
    ]),
    cert_expiry: Type.Union([
      Type.String({ format: 'date-time', description: 'Certificate expiry date', readOnly: true }),
      Type.Null(),
    ]),
    cert_subject: Type.Union([
      Type.String({ description: 'Certificate subject as RFC4514 string', readOnly: true }),
      Type.Null(),
    ]),
    private_key_available: Type.Boolean({
      description: 'Show if this keypair has a private key configured or not',
      readOnly: true,
    }),
    key_type: Type.Union([CertificateKeyPairKeyTypeEnumSchema, Type.Null()]),
    certificate_download_url: Type.String({
      description: 'Get URL to download certificate',
      readOnly: true,
    }),
    private_key_download_url: Type.String({
      description: 'Get URL to download private key',
      readOnly: true,
    }),
    managed: Type.Union([
      Type.String({
        description:
          'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
        readOnly: true,
      }),
      Type.Null(),
    ]),
  },
  { ref: 'CertificateKeyPair', description: 'CertificateKeyPair Serializer' },
)

export type CertificateKeyPair = Static<typeof CertificateKeyPairSchema>

export const CertificateKeyPairRequestSchema = Type.Object(
  {
    name: Type.String({ minLength: 1 }),
    certificate_data: Type.String({
      minLength: 1,
      description: 'PEM-encoded Certificate data',
      writeOnly: true,
    }),
    key_data: Type.Optional(
      Type.String({
        description:
          'Optional Private Key. If this is set, you can use this keypair for encryption.',
        writeOnly: true,
      }),
    ),
  },
  { ref: 'CertificateKeyPairRequest', description: 'CertificateKeyPair Serializer' },
)

export type CertificateKeyPairRequest = Static<typeof CertificateKeyPairRequestSchema>

export const ConsentPermissionSchema = Type.Object(
  { name: Type.String(), id: Type.String() },
  { ref: 'ConsentPermission', description: 'Permission used for consent' },
)

export type ConsentPermission = Static<typeof ConsentPermissionSchema>

export const ConsentChallengeSchema = Type.Object(
  {
    flow_info: Type.Optional(ContextualFlowInfoSchema),
    component: Type.Optional(Type.String({ default: 'ak-stage-consent' })),
    response_errors: Type.Optional(Type.Record(Type.String(), Type.Array(ErrorDetailSchema))),
    pending_user: Type.String(),
    pending_user_avatar: Type.String(),
    header_text: Type.Optional(Type.String()),
    permissions: Type.Array(ConsentPermissionSchema),
    additional_permissions: Type.Array(ConsentPermissionSchema),
    token: Type.String(),
  },
  { ref: 'ConsentChallenge', description: 'Challenge info for consent screens' },
)

export type ConsentChallenge = Static<typeof ConsentChallengeSchema>

export const DummyChallengeSchema = Type.Object(
  {
    flow_info: Type.Optional(ContextualFlowInfoSchema),
    component: Type.Optional(Type.String({ default: 'ak-stage-dummy' })),
    response_errors: Type.Optional(Type.Record(Type.String(), Type.Array(ErrorDetailSchema))),
    name: Type.String(),
  },
  { ref: 'DummyChallenge', description: 'Dummy challenge' },
)

export type DummyChallenge = Static<typeof DummyChallengeSchema>

export const EmailChallengeSchema = Type.Object(
  {
    flow_info: Type.Optional(ContextualFlowInfoSchema),
    component: Type.Optional(Type.String({ default: 'ak-stage-email' })),
    response_errors: Type.Optional(Type.Record(Type.String(), Type.Array(ErrorDetailSchema))),
  },
  { ref: 'EmailChallenge', description: 'Email challenge' },
)

export type EmailChallenge = Static<typeof EmailChallengeSchema>

export const EndpointAgentChallengeSchema = Type.Object(
  {
    flow_info: Type.Optional(ContextualFlowInfoSchema),
    component: Type.Optional(Type.String({ default: 'ak-stage-endpoint-agent' })),
    response_errors: Type.Optional(Type.Record(Type.String(), Type.Array(ErrorDetailSchema))),
    challenge: Type.String(),
    challenge_idle_timeout: Type.Integer(),
  },
  {
    ref: 'EndpointAgentChallenge',
    description: 'Signed challenge for authentik agent to respond to',
  },
)

export type EndpointAgentChallenge = Static<typeof EndpointAgentChallengeSchema>

export const FlowErrorChallengeSchema = Type.Object(
  {
    flow_info: Type.Optional(ContextualFlowInfoSchema),
    component: Type.Optional(Type.String({ default: 'ak-stage-flow-error' })),
    response_errors: Type.Optional(Type.Record(Type.String(), Type.Array(ErrorDetailSchema))),
    request_id: Type.String(),
    error: Type.Optional(Type.String()),
    traceback: Type.Optional(Type.String()),
  },
  {
    ref: 'FlowErrorChallenge',
    description:
      'Challenge class when an unhandled error occurs during a stage. Normal users\nare shown an error message, superusers are shown a full stacktrace.',
  },
)

export type FlowErrorChallenge = Static<typeof FlowErrorChallengeSchema>

export const FrameChallengeSchema = Type.Object(
  {
    flow_info: Type.Optional(ContextualFlowInfoSchema),
    component: Type.Optional(Type.String({ default: 'xak-flow-frame' })),
    response_errors: Type.Optional(Type.Record(Type.String(), Type.Array(ErrorDetailSchema))),
    url: Type.String(),
    loading_overlay: Type.Optional(Type.Boolean({ default: false })),
    loading_text: Type.String(),
  },
  { ref: 'FrameChallenge', description: 'Challenge type to render a frame' },
)

export type FrameChallenge = Static<typeof FrameChallengeSchema>

export const RedirectChallengeSchema = Type.Object(
  {
    flow_info: Type.Optional(ContextualFlowInfoSchema),
    component: Type.Optional(Type.String({ default: 'xak-flow-redirect' })),
    response_errors: Type.Optional(Type.Record(Type.String(), Type.Array(ErrorDetailSchema))),
    to: Type.String(),
    final_redirect: Type.Optional(Type.Boolean({ default: false })),
    continuous_login_hold: Type.Optional(Type.Boolean()),
  },
  { ref: 'RedirectChallenge', description: 'Challenge type to redirect the client' },
)

export type RedirectChallenge = Static<typeof RedirectChallengeSchema>

export const PlexAuthenticationChallengeSchema = Type.Object(
  {
    flow_info: Type.Optional(ContextualFlowInfoSchema),
    component: Type.Optional(Type.String({ default: 'ak-source-plex' })),
    response_errors: Type.Optional(Type.Record(Type.String(), Type.Array(ErrorDetailSchema))),
    client_id: Type.String(),
    slug: Type.String(),
  },
  {
    ref: 'PlexAuthenticationChallenge',
    description: 'Challenge shown to the user in identification stage',
  },
)

export type PlexAuthenticationChallenge = Static<typeof PlexAuthenticationChallengeSchema>

export const TelegramLoginChallengeSchema = Type.Object(
  {
    flow_info: Type.Optional(ContextualFlowInfoSchema),
    component: Type.Optional(Type.String({ default: 'ak-source-telegram' })),
    response_errors: Type.Optional(Type.Record(Type.String(), Type.Array(ErrorDetailSchema))),
    bot_username: Type.String({ description: 'Telegram bot username' }),
    request_message_access: Type.Boolean(),
  },
  { ref: 'TelegramLoginChallenge', description: 'Base login challenge for Identification stage' },
)

export type TelegramLoginChallenge = Static<typeof TelegramLoginChallengeSchema>

export const LoginChallengeTypesSchema = Type.Union(
  [
    Type.Intersect([
      RedirectChallengeSchema,
      Type.Object({ component: Type.Literal('xak-flow-redirect') }),
    ]),
    Type.Intersect([
      AppleLoginChallengeSchema,
      Type.Object({ component: Type.Literal('ak-source-oauth-apple') }),
    ]),
    Type.Intersect([
      PlexAuthenticationChallengeSchema,
      Type.Object({ component: Type.Literal('ak-source-plex') }),
    ]),
    Type.Intersect([
      TelegramLoginChallengeSchema,
      Type.Object({ component: Type.Literal('ak-source-telegram') }),
    ]),
  ],
  { ref: 'LoginChallengeTypes' },
)

export type LoginChallengeTypes = Static<typeof LoginChallengeTypesSchema>

export const LoginSourceSchema = Type.Object(
  {
    name: Type.String(),
    icon_url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    icon_themed_urls: Type.Optional(Type.Union([ThemedUrlsSchema, Type.Null()])),
    promoted: Type.Optional(Type.Boolean({ default: false })),
    challenge: LoginChallengeTypesSchema,
  },
  { ref: 'LoginSource', description: 'Serializer for Login buttons of sources' },
)

export type LoginSource = Static<typeof LoginSourceSchema>

export const IdentificationChallengeSchema = Type.Object(
  {
    flow_info: Type.Optional(ContextualFlowInfoSchema),
    component: Type.Optional(Type.String({ default: 'ak-stage-identification' })),
    response_errors: Type.Optional(Type.Record(Type.String(), Type.Array(ErrorDetailSchema))),
    user_fields: Type.Union([Type.Array(Type.String()), Type.Null()]),
    pending_user_identifier: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    password_fields: Type.Boolean(),
    allow_show_password: Type.Optional(Type.Boolean({ default: false })),
    application_pre: Type.Optional(Type.String()),
    application_pre_launch: Type.Optional(Type.String()),
    flow_designation: FlowDesignationEnumSchema,
    captcha_stage: Type.Optional(Type.Union([CaptchaChallengeSchema, Type.Null()])),
    enroll_url: Type.Optional(Type.String()),
    recovery_url: Type.Optional(Type.String()),
    passwordless_url: Type.Optional(Type.String()),
    primary_action: Type.String(),
    sources: Type.Optional(Type.Array(LoginSourceSchema)),
    show_source_labels: Type.Boolean(),
    enable_remember_me: Type.Optional(Type.Boolean({ default: true })),
    passkey_challenge: Type.Optional(
      Type.Union([Type.Record(Type.String(), Type.Any()), Type.Null()]),
    ),
  },
  { ref: 'IdentificationChallenge', description: 'Identification challenges with all UI elements' },
)

export type IdentificationChallenge = Static<typeof IdentificationChallengeSchema>

export const LogoutURLSchema = Type.Object(
  {
    url: Type.String(),
    provider_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    binding: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    saml_request: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    saml_response: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    saml_relay_state: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'LogoutURL', description: 'Data for a single logout URL' },
)

export type LogoutURL = Static<typeof LogoutURLSchema>

export const IframeLogoutChallengeSchema = Type.Object(
  {
    flow_info: Type.Optional(ContextualFlowInfoSchema),
    component: Type.Optional(Type.String({ default: 'ak-provider-iframe-logout' })),
    response_errors: Type.Optional(Type.Record(Type.String(), Type.Array(ErrorDetailSchema))),
    logout_urls: Type.Optional(Type.Array(LogoutURLSchema)),
  },
  { ref: 'IframeLogoutChallenge', description: 'Challenge for iframe logout' },
)

export type IframeLogoutChallenge = Static<typeof IframeLogoutChallengeSchema>

export const SAMLBindingsEnumSchema = Type.Union([Type.Literal('redirect'), Type.Literal('post')], {
  ref: 'SAMLBindingsEnum',
})

export type SAMLBindingsEnum = Static<typeof SAMLBindingsEnumSchema>

export const NativeLogoutChallengeSchema = Type.Object(
  {
    flow_info: Type.Optional(ContextualFlowInfoSchema),
    component: Type.Optional(Type.String({ default: 'ak-provider-saml-native-logout' })),
    response_errors: Type.Optional(Type.Record(Type.String(), Type.Array(ErrorDetailSchema))),
    provider_name: Type.Optional(Type.String()),
    is_complete: Type.Optional(Type.Boolean({ default: false })),
    post_url: Type.Optional(Type.String()),
    redirect_url: Type.Optional(Type.String()),
    saml_binding: Type.Optional(SAMLBindingsEnumSchema),
    saml_request: Type.Optional(Type.String()),
    saml_response: Type.Optional(Type.String()),
    saml_relay_state: Type.Optional(Type.String()),
  },
  { ref: 'NativeLogoutChallenge', description: 'Challenge for native browser logout' },
)

export type NativeLogoutChallenge = Static<typeof NativeLogoutChallengeSchema>

export const OAuthDeviceCodeChallengeSchema = Type.Object(
  {
    flow_info: Type.Optional(ContextualFlowInfoSchema),
    component: Type.Optional(Type.String({ default: 'ak-provider-oauth2-device-code' })),
    response_errors: Type.Optional(Type.Record(Type.String(), Type.Array(ErrorDetailSchema))),
  },
  { ref: 'OAuthDeviceCodeChallenge', description: 'OAuth Device code challenge' },
)

export type OAuthDeviceCodeChallenge = Static<typeof OAuthDeviceCodeChallengeSchema>

export const OAuthDeviceCodeFinishChallengeSchema = Type.Object(
  {
    flow_info: Type.Optional(ContextualFlowInfoSchema),
    component: Type.Optional(Type.String({ default: 'ak-provider-oauth2-device-code-finish' })),
    response_errors: Type.Optional(Type.Record(Type.String(), Type.Array(ErrorDetailSchema))),
  },
  {
    ref: 'OAuthDeviceCodeFinishChallenge',
    description: 'Final challenge after user enters their code',
  },
)

export type OAuthDeviceCodeFinishChallenge = Static<typeof OAuthDeviceCodeFinishChallengeSchema>

export const PasswordChallengeSchema = Type.Object(
  {
    flow_info: Type.Optional(ContextualFlowInfoSchema),
    component: Type.Optional(Type.String({ default: 'ak-stage-password' })),
    response_errors: Type.Optional(Type.Record(Type.String(), Type.Array(ErrorDetailSchema))),
    pending_user: Type.String(),
    pending_user_avatar: Type.String(),
    recovery_url: Type.Optional(Type.String()),
    allow_show_password: Type.Optional(Type.Boolean({ default: false })),
  },
  { ref: 'PasswordChallenge', description: 'Password challenge UI fields' },
)

export type PasswordChallenge = Static<typeof PasswordChallengeSchema>

export const PromptTypeEnumSchema = Type.Union(
  [
    Type.Literal('text'),
    Type.Literal('text_area'),
    Type.Literal('text_read_only'),
    Type.Literal('text_area_read_only'),
    Type.Literal('username'),
    Type.Literal('email'),
    Type.Literal('password'),
    Type.Literal('password_viewable'),
    Type.Literal('number'),
    Type.Literal('checkbox'),
    Type.Literal('radio-button-group'),
    Type.Literal('dropdown'),
    Type.Literal('date'),
    Type.Literal('date-time'),
    Type.Literal('file'),
    Type.Literal('separator'),
    Type.Literal('hidden'),
    Type.Literal('static'),
    Type.Literal('alert_info'),
    Type.Literal('alert_warning'),
    Type.Literal('alert_danger'),
    Type.Literal('ak-locale'),
  ],
  { ref: 'PromptTypeEnum' },
)

export type PromptTypeEnum = Static<typeof PromptTypeEnumSchema>

export const PromptChoiceSchema = Type.Object(
  { value: Type.String(), label: Type.String() },
  { ref: 'PromptChoice', description: 'Serializer for a single Choice field' },
)

export type PromptChoice = Static<typeof PromptChoiceSchema>

export const StagePromptSchema = Type.Object(
  {
    field_key: Type.String(),
    label: Type.String(),
    type: PromptTypeEnumSchema,
    required: Type.Boolean(),
    placeholder: Type.String(),
    initial_value: Type.String(),
    order: Type.Integer(),
    sub_text: Type.String(),
    choices: Type.Union([Type.Array(PromptChoiceSchema), Type.Null()]),
  },
  { ref: 'StagePrompt', description: 'Serializer for a single Prompt field' },
)

export type StagePrompt = Static<typeof StagePromptSchema>

export const PromptChallengeSchema = Type.Object(
  {
    flow_info: Type.Optional(ContextualFlowInfoSchema),
    component: Type.Optional(Type.String({ default: 'ak-stage-prompt' })),
    response_errors: Type.Optional(Type.Record(Type.String(), Type.Array(ErrorDetailSchema))),
    fields: Type.Array(StagePromptSchema),
  },
  { ref: 'PromptChallenge', description: 'Initial challenge being sent, define fields' },
)

export type PromptChallenge = Static<typeof PromptChallengeSchema>

export const SessionEndChallengeSchema = Type.Object(
  {
    flow_info: Type.Optional(ContextualFlowInfoSchema),
    component: Type.Optional(Type.String({ default: 'ak-stage-session-end' })),
    response_errors: Type.Optional(Type.Record(Type.String(), Type.Array(ErrorDetailSchema))),
    pending_user: Type.String(),
    pending_user_avatar: Type.String(),
    application_name: Type.Optional(Type.String()),
    application_launch_url: Type.Optional(Type.String()),
    invalidation_flow_url: Type.Optional(Type.String()),
    overview_url: Type.Optional(Type.String()),
    brand_name: Type.String(),
  },
  { ref: 'SessionEndChallenge', description: 'Challenge for ending a session' },
)

export type SessionEndChallenge = Static<typeof SessionEndChallengeSchema>

export const ShellChallengeSchema = Type.Object(
  {
    flow_info: Type.Optional(ContextualFlowInfoSchema),
    component: Type.Optional(Type.String({ default: 'xak-flow-shell' })),
    response_errors: Type.Optional(Type.Record(Type.String(), Type.Array(ErrorDetailSchema))),
    body: Type.String(),
  },
  { ref: 'ShellChallenge', description: 'challenge type to render HTML as-is' },
)

export type ShellChallenge = Static<typeof ShellChallengeSchema>

export const UserLoginChallengeSchema = Type.Object(
  {
    flow_info: Type.Optional(ContextualFlowInfoSchema),
    component: Type.Optional(Type.String({ default: 'ak-stage-user-login' })),
    response_errors: Type.Optional(Type.Record(Type.String(), Type.Array(ErrorDetailSchema))),
    pending_user: Type.String(),
    pending_user_avatar: Type.String(),
  },
  { ref: 'UserLoginChallenge', description: 'Empty challenge' },
)

export type UserLoginChallenge = Static<typeof UserLoginChallengeSchema>

export const ChallengeTypesSchema = Type.Union(
  [
    Type.Intersect([
      AccessDeniedChallengeSchema,
      Type.Object({ component: Type.Literal('ak-stage-access-denied') }),
    ]),
    Type.Intersect([
      AppleLoginChallengeSchema,
      Type.Object({ component: Type.Literal('ak-source-oauth-apple') }),
    ]),
    Type.Intersect([
      AuthenticatorDuoChallengeSchema,
      Type.Object({ component: Type.Literal('ak-stage-authenticator-duo') }),
    ]),
    Type.Intersect([
      AuthenticatorEmailChallengeSchema,
      Type.Object({ component: Type.Literal('ak-stage-authenticator-email') }),
    ]),
    Type.Intersect([
      AuthenticatorSMSChallengeSchema,
      Type.Object({ component: Type.Literal('ak-stage-authenticator-sms') }),
    ]),
    Type.Intersect([
      AuthenticatorStaticChallengeSchema,
      Type.Object({ component: Type.Literal('ak-stage-authenticator-static') }),
    ]),
    Type.Intersect([
      AuthenticatorTOTPChallengeSchema,
      Type.Object({ component: Type.Literal('ak-stage-authenticator-totp') }),
    ]),
    Type.Intersect([
      AuthenticatorValidationChallengeSchema,
      Type.Object({ component: Type.Literal('ak-stage-authenticator-validate') }),
    ]),
    Type.Intersect([
      AuthenticatorWebAuthnChallengeSchema,
      Type.Object({ component: Type.Literal('ak-stage-authenticator-webauthn') }),
    ]),
    Type.Intersect([
      AutosubmitChallengeSchema,
      Type.Object({ component: Type.Literal('ak-stage-autosubmit') }),
    ]),
    Type.Intersect([
      CaptchaChallengeSchema,
      Type.Object({ component: Type.Literal('ak-stage-captcha') }),
    ]),
    Type.Intersect([
      ConsentChallengeSchema,
      Type.Object({ component: Type.Literal('ak-stage-consent') }),
    ]),
    Type.Intersect([
      DummyChallengeSchema,
      Type.Object({ component: Type.Literal('ak-stage-dummy') }),
    ]),
    Type.Intersect([
      EmailChallengeSchema,
      Type.Object({ component: Type.Literal('ak-stage-email') }),
    ]),
    Type.Intersect([
      EndpointAgentChallengeSchema,
      Type.Object({ component: Type.Literal('ak-stage-endpoint-agent') }),
    ]),
    Type.Intersect([
      FlowErrorChallengeSchema,
      Type.Object({ component: Type.Literal('ak-stage-flow-error') }),
    ]),
    Type.Intersect([
      FrameChallengeSchema,
      Type.Object({ component: Type.Literal('xak-flow-frame') }),
    ]),
    Type.Intersect([
      IdentificationChallengeSchema,
      Type.Object({ component: Type.Literal('ak-stage-identification') }),
    ]),
    Type.Intersect([
      IframeLogoutChallengeSchema,
      Type.Object({ component: Type.Literal('ak-provider-iframe-logout') }),
    ]),
    Type.Intersect([
      NativeLogoutChallengeSchema,
      Type.Object({ component: Type.Literal('ak-provider-saml-native-logout') }),
    ]),
    Type.Intersect([
      OAuthDeviceCodeChallengeSchema,
      Type.Object({ component: Type.Literal('ak-provider-oauth2-device-code') }),
    ]),
    Type.Intersect([
      OAuthDeviceCodeFinishChallengeSchema,
      Type.Object({ component: Type.Literal('ak-provider-oauth2-device-code-finish') }),
    ]),
    Type.Intersect([
      PasswordChallengeSchema,
      Type.Object({ component: Type.Literal('ak-stage-password') }),
    ]),
    Type.Intersect([
      PlexAuthenticationChallengeSchema,
      Type.Object({ component: Type.Literal('ak-source-plex') }),
    ]),
    Type.Intersect([
      PromptChallengeSchema,
      Type.Object({ component: Type.Literal('ak-stage-prompt') }),
    ]),
    Type.Intersect([
      RedirectChallengeSchema,
      Type.Object({ component: Type.Literal('xak-flow-redirect') }),
    ]),
    Type.Intersect([
      SessionEndChallengeSchema,
      Type.Object({ component: Type.Literal('ak-stage-session-end') }),
    ]),
    Type.Intersect([
      ShellChallengeSchema,
      Type.Object({ component: Type.Literal('xak-flow-shell') }),
    ]),
    Type.Intersect([
      TelegramLoginChallengeSchema,
      Type.Object({ component: Type.Literal('ak-source-telegram') }),
    ]),
    Type.Intersect([
      UserLoginChallengeSchema,
      Type.Object({ component: Type.Literal('ak-stage-user-login') }),
    ]),
  ],
  { ref: 'ChallengeTypes' },
)

export type ChallengeTypes = Static<typeof ChallengeTypesSchema>

export const ClientTypeEnumSchema = Type.Union(
  [Type.Literal('confidential'), Type.Literal('public')],
  { ref: 'ClientTypeEnum' },
)

export type ClientTypeEnum = Static<typeof ClientTypeEnumSchema>

export const CompatibilityModeEnumSchema = Type.Union(
  [
    Type.Literal('default'),
    Type.Literal('aws'),
    Type.Literal('slack'),
    Type.Literal('sfdc'),
    Type.Literal('gitlab'),
    Type.Literal('webex'),
    Type.Literal('vcenter'),
  ],
  { ref: 'CompatibilityModeEnum' },
)

export type CompatibilityModeEnum = Static<typeof CompatibilityModeEnumSchema>

export const RACProviderAuthModeEnumSchema = Type.Union(
  [Type.Literal('static'), Type.Literal('prompt')],
  { ref: 'RACProviderAuthModeEnum' },
)

export type RACProviderAuthModeEnum = Static<typeof RACProviderAuthModeEnumSchema>

export const RACProviderSchema = Type.Object(
  {
    pk: Type.Integer({ readOnly: true }),
    name: Type.String(),
    authentication_flow: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description:
            'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
        }),
        Type.Null(),
      ]),
    ),
    authorization_flow: Type.String({
      format: 'uuid',
      description: 'Flow used when authorizing this provider.',
    }),
    property_mappings: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
    component: Type.String({
      description: 'Get object component so that we know how to edit the object',
      readOnly: true,
    }),
    assigned_application_slug: Type.Union([
      Type.String({ description: 'Internal application name, used in URLs.', readOnly: true }),
      Type.Null(),
    ]),
    assigned_application_name: Type.Union([
      Type.String({ description: "Application's display Name.", readOnly: true }),
      Type.Null(),
    ]),
    assigned_backchannel_application_slug: Type.Union([
      Type.String({ description: 'Internal application name, used in URLs.', readOnly: true }),
      Type.Null(),
    ]),
    assigned_backchannel_application_name: Type.Union([
      Type.String({ description: "Application's display Name.", readOnly: true }),
      Type.Null(),
    ]),
    verbose_name: Type.String({ description: "Return object's verbose_name", readOnly: true }),
    verbose_name_plural: Type.String({
      description: "Return object's plural verbose_name",
      readOnly: true,
    }),
    meta_model_name: Type.String({ description: 'Return internal model name', readOnly: true }),
    settings: Type.Optional(Type.Record(Type.String(), Type.Any())),
    outpost_set: Type.Array(Type.String(), { readOnly: true }),
    access_group: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description:
            'Only devices in this access group can be accessed through this provider. When left empty, every device the user has access to can be accessed.',
        }),
        Type.Null(),
      ]),
    ),
    maximum_connections: Type.Optional(
      Type.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Maximum concurrent connections to a single device. Can be set to -1 to disable the limit.',
      }),
    ),
    auth_mode: Type.Optional(RACProviderAuthModeEnumSchema),
    connection_expiry: Type.Optional(
      Type.String({
        description:
          'Determines how long a session lasts. Default of 0 means that the sessions lasts until the browser is closed. (Format: hours=-1;minutes=-2;seconds=-3)',
      }),
    ),
    delete_token_on_disconnect: Type.Optional(
      Type.Boolean({
        description: 'When set to true, connection tokens will be deleted upon disconnect.',
      }),
    ),
  },
  { ref: 'RACProvider', description: 'RACProvider Serializer' },
)

export type RACProvider = Static<typeof RACProviderSchema>

export const ConnectionTokenSchema = Type.Object(
  {
    pk: Type.Optional(Type.String({ format: 'uuid' })),
    provider: Type.Integer(),
    provider_obj: RACProviderSchema,
    device: Type.String({ format: 'uuid' }),
    device_name: Type.String({ readOnly: true }),
    user: PartialUserSchema,
  },
  { ref: 'ConnectionToken', description: 'ConnectionToken Serializer' },
)

export type ConnectionToken = Static<typeof ConnectionTokenSchema>

export const ConnectionTokenRequestSchema = Type.Object(
  {
    pk: Type.Optional(Type.String({ format: 'uuid' })),
    provider: Type.Integer(),
    device: Type.String({ format: 'uuid' }),
  },
  { ref: 'ConnectionTokenRequest', description: 'ConnectionToken Serializer' },
)

export type ConnectionTokenRequest = Static<typeof ConnectionTokenRequestSchema>

export const ConnectorSchema = Type.Object(
  {
    connector_uuid: Type.Optional(Type.String({ format: 'uuid' })),
    name: Type.String(),
    enabled: Type.Optional(Type.Boolean()),
    component: Type.String({
      description: 'Get object component so that we know how to edit the object',
      readOnly: true,
    }),
    verbose_name: Type.String({ description: "Return object's verbose_name", readOnly: true }),
    verbose_name_plural: Type.String({
      description: "Return object's plural verbose_name",
      readOnly: true,
    }),
    meta_model_name: Type.String({ description: 'Return internal model name', readOnly: true }),
  },
  { ref: 'Connector' },
)

export type Connector = Static<typeof ConnectorSchema>

export const ConsentChallengeResponseRequestSchema = Type.Object(
  {
    component: Type.Optional(Type.String({ minLength: 1, default: 'ak-stage-consent' })),
    token: Type.String({ minLength: 1 }),
  },
  {
    ref: 'ConsentChallengeResponseRequest',
    description: 'Consent challenge response, any valid response request is valid',
  },
)

export type ConsentChallengeResponseRequest = Static<typeof ConsentChallengeResponseRequestSchema>

export const ConsentModeEnumSchema = Type.Union(
  [Type.Literal('always_require'), Type.Literal('permanent'), Type.Literal('expiring')],
  { ref: 'ConsentModeEnum' },
)

export type ConsentModeEnum = Static<typeof ConsentModeEnumSchema>

export const ConsentStageSchema = Type.Object(
  {
    pk: Type.String({ format: 'uuid', readOnly: true }),
    name: Type.String(),
    component: Type.String({
      description: 'Get object type so that we know how to edit the object',
      readOnly: true,
    }),
    verbose_name: Type.String({ description: "Return object's verbose_name", readOnly: true }),
    verbose_name_plural: Type.String({
      description: "Return object's plural verbose_name",
      readOnly: true,
    }),
    meta_model_name: Type.String({ description: 'Return internal model name', readOnly: true }),
    flow_set: Type.Array(FlowSetSchema, { readOnly: true }),
    mode: Type.Optional(ConsentModeEnumSchema),
    consent_expire_in: Type.Optional(
      Type.String({
        description: 'Offset after which consent expires. (Format: hours=1;minutes=2;seconds=3).',
      }),
    ),
  },
  { ref: 'ConsentStage', description: 'ConsentStage Serializer' },
)

export type ConsentStage = Static<typeof ConsentStageSchema>

export const ConsentStageRequestSchema = Type.Object(
  {
    name: Type.String({ minLength: 1 }),
    mode: Type.Optional(ConsentModeEnumSchema),
    consent_expire_in: Type.Optional(
      Type.String({
        minLength: 1,
        description: 'Offset after which consent expires. (Format: hours=1;minutes=2;seconds=3).',
      }),
    ),
  },
  { ref: 'ConsentStageRequest', description: 'ConsentStage Serializer' },
)

export type ConsentStageRequest = Static<typeof ConsentStageRequestSchema>

export const ContentTypeSchema = Type.Object(
  {
    id: Type.Integer({ readOnly: true }),
    app_label: Type.String({ readOnly: true }),
    model: Type.String({ readOnly: true }),
    verbose_name_plural: Type.String({ readOnly: true }),
    fully_qualified_model: Type.String({ readOnly: true }),
  },
  { ref: 'ContentType' },
)

export type ContentType = Static<typeof ContentTypeSchema>

export const ContentTypeEnumSchema = Type.Union(
  [
    Type.Literal('authentik_core.application'),
    Type.Literal('authentik_core.group'),
    Type.Literal('authentik_rbac.role'),
  ],
  { ref: 'ContentTypeEnum' },
)

export type ContentTypeEnum = Static<typeof ContentTypeEnumSchema>

export const CountryCodeEnumSchema = Type.Union(
  [
    Type.Literal('AF'),
    Type.Literal('AX'),
    Type.Literal('AL'),
    Type.Literal('DZ'),
    Type.Literal('AS'),
    Type.Literal('AD'),
    Type.Literal('AO'),
    Type.Literal('AI'),
    Type.Literal('AQ'),
    Type.Literal('AG'),
    Type.Literal('AR'),
    Type.Literal('AM'),
    Type.Literal('AW'),
    Type.Literal('AU'),
    Type.Literal('AT'),
    Type.Literal('AZ'),
    Type.Literal('BS'),
    Type.Literal('BH'),
    Type.Literal('BD'),
    Type.Literal('BB'),
    Type.Literal('BY'),
    Type.Literal('BE'),
    Type.Literal('BZ'),
    Type.Literal('BJ'),
    Type.Literal('BM'),
    Type.Literal('BT'),
    Type.Literal('BO'),
    Type.Literal('BQ'),
    Type.Literal('BA'),
    Type.Literal('BW'),
    Type.Literal('BV'),
    Type.Literal('BR'),
    Type.Literal('IO'),
    Type.Literal('BN'),
    Type.Literal('BG'),
    Type.Literal('BF'),
    Type.Literal('BI'),
    Type.Literal('CV'),
    Type.Literal('KH'),
    Type.Literal('CM'),
    Type.Literal('CA'),
    Type.Literal('KY'),
    Type.Literal('CF'),
    Type.Literal('TD'),
    Type.Literal('CL'),
    Type.Literal('CN'),
    Type.Literal('CX'),
    Type.Literal('CC'),
    Type.Literal('CO'),
    Type.Literal('KM'),
    Type.Literal('CG'),
    Type.Literal('CK'),
    Type.Literal('CR'),
    Type.Literal('CI'),
    Type.Literal('HR'),
    Type.Literal('CU'),
    Type.Literal('CW'),
    Type.Literal('CY'),
    Type.Literal('CZ'),
    Type.Literal('CD'),
    Type.Literal('DK'),
    Type.Literal('DJ'),
    Type.Literal('DM'),
    Type.Literal('DO'),
    Type.Literal('EC'),
    Type.Literal('EG'),
    Type.Literal('SV'),
    Type.Literal('GQ'),
    Type.Literal('ER'),
    Type.Literal('EE'),
    Type.Literal('SZ'),
    Type.Literal('ET'),
    Type.Literal('FK'),
    Type.Literal('FO'),
    Type.Literal('FJ'),
    Type.Literal('FI'),
    Type.Literal('FR'),
    Type.Literal('GF'),
    Type.Literal('PF'),
    Type.Literal('TF'),
    Type.Literal('GA'),
    Type.Literal('GM'),
    Type.Literal('GE'),
    Type.Literal('DE'),
    Type.Literal('GH'),
    Type.Literal('GI'),
    Type.Literal('GR'),
    Type.Literal('GL'),
    Type.Literal('GD'),
    Type.Literal('GP'),
    Type.Literal('GU'),
    Type.Literal('GT'),
    Type.Literal('GG'),
    Type.Literal('GN'),
    Type.Literal('GW'),
    Type.Literal('GY'),
    Type.Literal('HT'),
    Type.Literal('HM'),
    Type.Literal('HN'),
    Type.Literal('HK'),
    Type.Literal('HU'),
    Type.Literal('IS'),
    Type.Literal('IN'),
    Type.Literal('ID'),
    Type.Literal('IR'),
    Type.Literal('IQ'),
    Type.Literal('IE'),
    Type.Literal('IM'),
    Type.Literal('IL'),
    Type.Literal('IT'),
    Type.Literal('JM'),
    Type.Literal('JP'),
    Type.Literal('JE'),
    Type.Literal('JO'),
    Type.Literal('KZ'),
    Type.Literal('KE'),
    Type.Literal('KI'),
    Type.Literal('KW'),
    Type.Literal('KG'),
    Type.Literal('LA'),
    Type.Literal('LV'),
    Type.Literal('LB'),
    Type.Literal('LS'),
    Type.Literal('LR'),
    Type.Literal('LY'),
    Type.Literal('LI'),
    Type.Literal('LT'),
    Type.Literal('LU'),
    Type.Literal('MO'),
    Type.Literal('MG'),
    Type.Literal('MW'),
    Type.Literal('MY'),
    Type.Literal('MV'),
    Type.Literal('ML'),
    Type.Literal('MT'),
    Type.Literal('MH'),
    Type.Literal('MQ'),
    Type.Literal('MR'),
    Type.Literal('MU'),
    Type.Literal('YT'),
    Type.Literal('MX'),
    Type.Literal('FM'),
    Type.Literal('MD'),
    Type.Literal('MC'),
    Type.Literal('MN'),
    Type.Literal('ME'),
    Type.Literal('MS'),
    Type.Literal('MA'),
    Type.Literal('MZ'),
    Type.Literal('MM'),
    Type.Literal('NA'),
    Type.Literal('NR'),
    Type.Literal('NP'),
    Type.Literal('NL'),
    Type.Literal('NC'),
    Type.Literal('NZ'),
    Type.Literal('NI'),
    Type.Literal('NE'),
    Type.Literal('NG'),
    Type.Literal('NU'),
    Type.Literal('NF'),
    Type.Literal('KP'),
    Type.Literal('MK'),
    Type.Literal('MP'),
    Type.Literal('NO'),
    Type.Literal('OM'),
    Type.Literal('PK'),
    Type.Literal('PW'),
    Type.Literal('PS'),
    Type.Literal('PA'),
    Type.Literal('PG'),
    Type.Literal('PY'),
    Type.Literal('PE'),
    Type.Literal('PH'),
    Type.Literal('PN'),
    Type.Literal('PL'),
    Type.Literal('PT'),
    Type.Literal('PR'),
    Type.Literal('QA'),
    Type.Literal('RE'),
    Type.Literal('RO'),
    Type.Literal('RU'),
    Type.Literal('RW'),
    Type.Literal('BL'),
    Type.Literal('SH'),
    Type.Literal('KN'),
    Type.Literal('LC'),
    Type.Literal('MF'),
    Type.Literal('PM'),
    Type.Literal('VC'),
    Type.Literal('WS'),
    Type.Literal('SM'),
    Type.Literal('ST'),
    Type.Literal('SA'),
    Type.Literal('SN'),
    Type.Literal('RS'),
    Type.Literal('SC'),
    Type.Literal('SL'),
    Type.Literal('SG'),
    Type.Literal('SX'),
    Type.Literal('SK'),
    Type.Literal('SI'),
    Type.Literal('SB'),
    Type.Literal('SO'),
    Type.Literal('ZA'),
    Type.Literal('GS'),
    Type.Literal('KR'),
    Type.Literal('SS'),
    Type.Literal('ES'),
    Type.Literal('LK'),
    Type.Literal('SD'),
    Type.Literal('SR'),
    Type.Literal('SJ'),
    Type.Literal('SE'),
    Type.Literal('CH'),
    Type.Literal('SY'),
    Type.Literal('TW'),
    Type.Literal('TJ'),
    Type.Literal('TZ'),
    Type.Literal('TH'),
    Type.Literal('TL'),
    Type.Literal('TG'),
    Type.Literal('TK'),
    Type.Literal('TO'),
    Type.Literal('TT'),
    Type.Literal('TN'),
    Type.Literal('TR'),
    Type.Literal('TM'),
    Type.Literal('TC'),
    Type.Literal('TV'),
    Type.Literal('UG'),
    Type.Literal('UA'),
    Type.Literal('AE'),
    Type.Literal('GB'),
    Type.Literal('UM'),
    Type.Literal('US'),
    Type.Literal('UY'),
    Type.Literal('UZ'),
    Type.Literal('VU'),
    Type.Literal('VA'),
    Type.Literal('VE'),
    Type.Literal('VN'),
    Type.Literal('VG'),
    Type.Literal('VI'),
    Type.Literal('WF'),
    Type.Literal('EH'),
    Type.Literal('YE'),
    Type.Literal('ZM'),
    Type.Literal('ZW'),
  ],
  { ref: 'CountryCodeEnum' },
)

export type CountryCodeEnum = Static<typeof CountryCodeEnumSchema>

export const FooterLinkSchema = Type.Object(
  {
    href: Type.Union([Type.String({ readOnly: true }), Type.Null()]),
    name: Type.String({ readOnly: true }),
  },
  { ref: 'FooterLink', description: 'Links returned in Config API' },
)

export type FooterLink = Static<typeof FooterLinkSchema>

export const UiThemeEnumSchema = Type.Union(
  [Type.Literal('automatic'), Type.Literal('light'), Type.Literal('dark')],
  { ref: 'UiThemeEnum' },
)

export type UiThemeEnum = Static<typeof UiThemeEnumSchema>

export const CurrentBrandSchema = Type.Object(
  {
    matched_domain: Type.String(),
    branding_title: Type.String(),
    branding_logo: Type.String(),
    branding_logo_themed_urls: Type.Union([ThemedUrlsSchema, Type.Null()]),
    branding_favicon: Type.String(),
    branding_favicon_themed_urls: Type.Union([ThemedUrlsSchema, Type.Null()]),
    branding_custom_css: Type.String(),
    branding_map_tiles: Type.String(),
    ui_footer_links: Type.Array(FooterLinkSchema, { readOnly: true }),
    ui_theme: Type.Optional(
      Type.Intersect([UiThemeEnumSchema], { default: 'automatic', readOnly: true }),
    ),
    flow_authentication: Type.Optional(Type.String()),
    flow_user_switch: Type.Optional(Type.String()),
    flow_invalidation: Type.Optional(Type.String()),
    flow_recovery: Type.Optional(Type.String()),
    flow_unenrollment: Type.Optional(Type.String()),
    flow_user_settings: Type.Optional(Type.String()),
    flow_device_code: Type.Optional(Type.String()),
    flow_lockdown: Type.Optional(Type.String()),
    flow_request: Type.Optional(Type.String()),
    default_locale: Type.String({ readOnly: true }),
    flags: Type.Object(
      {
        flows_continuous_login: Type.Boolean({
          description:
            'Upon successful authentication, re-start authentication in other open tabs.',
        }),
      },
      { readOnly: true },
    ),
  },
  { ref: 'CurrentBrand', description: 'Partial brand information for styling' },
)

export type CurrentBrand = Static<typeof CurrentBrandSchema>

export const CustomPermissionSchema = Type.Object(
  {
    pk: Type.Integer({ readOnly: true }),
    codename: Type.String({ maxLength: 100 }),
    name: Type.String({ maxLength: 255 }),
    model: Type.String(),
    permission: Type.String({ readOnly: true }),
  },
  { ref: 'CustomPermission' },
)

export type CustomPermission = Static<typeof CustomPermissionSchema>

export const CustomPermissionRequestSchema = Type.Object(
  {
    codename: Type.String({ minLength: 1, maxLength: 100 }),
    name: Type.String({ minLength: 1, maxLength: 255 }),
    model: Type.String({ minLength: 1 }),
  },
  { ref: 'CustomPermissionRequest' },
)

export type CustomPermissionRequest = Static<typeof CustomPermissionRequestSchema>

export const DataExportSchema = Type.Object(
  {
    id: Type.String({ format: 'uuid', readOnly: true }),
    requested_by: PartialUserSchema,
    requested_on: Type.String({ format: 'date-time', readOnly: true }),
    content_type: ContentTypeSchema,
    query_params: Type.Record(Type.String(), Type.Any()),
    file_url: Type.String({ readOnly: true }),
    completed: Type.Boolean({ readOnly: true }),
  },
  {
    ref: 'DataExport',
    description:
      'Mixin to validate that a valid enterprise license\nexists before allowing to save the object',
  },
)

export type DataExport = Static<typeof DataExportSchema>

export const DeliveryMethodEnumSchema = Type.Union(
  [
    Type.Literal('https://schemas.openid.net/secevent/risc/delivery-method/push'),
    Type.Literal('https://schemas.openid.net/secevent/risc/delivery-method/poll'),
    Type.Literal('urn:ietf:rfc:8935'),
    Type.Literal('urn:ietf:rfc:8936'),
  ],
  { ref: 'DeliveryMethodEnum' },
)

export type DeliveryMethodEnum = Static<typeof DeliveryMethodEnumSchema>

export const DenyStageSchema = Type.Object(
  {
    pk: Type.String({ format: 'uuid', readOnly: true }),
    name: Type.String(),
    component: Type.String({
      description: 'Get object type so that we know how to edit the object',
      readOnly: true,
    }),
    verbose_name: Type.String({ description: "Return object's verbose_name", readOnly: true }),
    verbose_name_plural: Type.String({
      description: "Return object's plural verbose_name",
      readOnly: true,
    }),
    meta_model_name: Type.String({ description: 'Return internal model name', readOnly: true }),
    flow_set: Type.Array(FlowSetSchema, { readOnly: true }),
    deny_message: Type.Optional(Type.String()),
  },
  { ref: 'DenyStage', description: 'DenyStage Serializer' },
)

export type DenyStage = Static<typeof DenyStageSchema>

export const DenyStageRequestSchema = Type.Object(
  { name: Type.String({ minLength: 1 }), deny_message: Type.Optional(Type.String()) },
  { ref: 'DenyStageRequest', description: 'DenyStage Serializer' },
)

export type DenyStageRequest = Static<typeof DenyStageRequestSchema>

export const DetailedCountrySchema = Type.Object(
  { code: CountryCodeEnumSchema, name: Type.String() },
  { ref: 'DetailedCountry' },
)

export type DetailedCountry = Static<typeof DetailedCountrySchema>

export const DeviceSchema = Type.Object(
  {
    verbose_name: Type.String({ description: "Return object's verbose_name", readOnly: true }),
    verbose_name_plural: Type.String({
      description: "Return object's plural verbose_name",
      readOnly: true,
    }),
    meta_model_name: Type.String({ description: 'Return internal model name', readOnly: true }),
    pk: Type.String(),
    name: Type.String(),
    type: Type.String({ description: 'Get type of device', readOnly: true }),
    confirmed: Type.Boolean(),
    created: Type.String({ format: 'date-time', readOnly: true }),
    last_updated: Type.String({ format: 'date-time', readOnly: true }),
    last_used: Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    extra_description: Type.Union([
      Type.String({ description: 'Get extra description', readOnly: true }),
      Type.Null(),
    ]),
    external_id: Type.Union([
      Type.String({ description: 'Get external Device ID', readOnly: true }),
      Type.Null(),
    ]),
  },
  { ref: 'Device', description: 'Serializer for authenticator devices' },
)

export type Device = Static<typeof DeviceSchema>

export const DeviceAccessGroupSchema = Type.Object(
  {
    pbm_uuid: Type.String({ format: 'uuid', readOnly: true }),
    name: Type.String(),
    attributes: Type.Optional(Type.Record(Type.String(), Type.Any())),
  },
  { ref: 'DeviceAccessGroup' },
)

export type DeviceAccessGroup = Static<typeof DeviceAccessGroupSchema>

export const DeviceAccessGroupRequestSchema = Type.Object(
  {
    name: Type.String({ minLength: 1 }),
    attributes: Type.Optional(Type.Record(Type.String(), Type.Any())),
  },
  { ref: 'DeviceAccessGroupRequest' },
)

export type DeviceAccessGroupRequest = Static<typeof DeviceAccessGroupRequestSchema>

export const DeviceFactsOSFamilySchema = Type.Union(
  [
    Type.Literal('linux'),
    Type.Literal('unix'),
    Type.Literal('bsd'),
    Type.Literal('windows'),
    Type.Literal('mac_os'),
    Type.Literal('android'),
    Type.Literal('i_os'),
    Type.Literal('other'),
  ],
  { ref: 'DeviceFactsOSFamily' },
)

export type DeviceFactsOSFamily = Static<typeof DeviceFactsOSFamilySchema>

export const OperatingSystemSchema = Type.Object(
  {
    family: DeviceFactsOSFamilySchema,
    name: Type.Optional(
      Type.String({ description: "Operating System name, such as 'Server 2022' or 'Ubuntu'" }),
    ),
    version: Type.Optional(
      Type.String({
        description:
          'Operating System version, must always be the version number but may contain build name',
      }),
    ),
    arch: Type.Optional(Type.String()),
  },
  {
    ref: 'OperatingSystem',
    description:
      'For example:\n{"family":"linux","name":"Ubuntu","version":"24.04.3 LTS (Noble Numbat)","arch":"amd64"}\n{"family": "windows","name":"Server 2022 Datacenter","version":"10.0.20348.4405","arch":"amd64"}\n{"family": "windows","name":"Server 2022 Datacenter","version":"10.0.20348.4405","arch":"amd64"}\n{"family": "mac_os", "name": "", "version": "26.2", "arch": "arm64"}',
  },
)

export type OperatingSystem = Static<typeof OperatingSystemSchema>

export const DiskSchema = Type.Object(
  {
    name: Type.String(),
    mountpoint: Type.String(),
    label: Type.Optional(Type.String()),
    capacity_total_bytes: Type.Optional(Type.Integer()),
    capacity_used_bytes: Type.Optional(Type.Integer()),
    encryption_enabled: Type.Optional(Type.Boolean({ default: false })),
  },
  { ref: 'Disk' },
)

export type Disk = Static<typeof DiskSchema>

export const NetworkInterfaceSchema = Type.Object(
  {
    name: Type.String(),
    hardware_address: Type.String(),
    ip_addresses: Type.Optional(Type.Array(Type.String())),
    dns_servers: Type.Optional(Type.Array(Type.String())),
  },
  { ref: 'NetworkInterface' },
)

export type NetworkInterface = Static<typeof NetworkInterfaceSchema>

export const NetworkSchema = Type.Object(
  {
    hostname: Type.String(),
    firewall_enabled: Type.Optional(Type.Boolean()),
    interfaces: Type.Array(NetworkInterfaceSchema),
    gateway: Type.Optional(Type.String()),
  },
  { ref: 'Network' },
)

export type Network = Static<typeof NetworkSchema>

export const HardwareSchema = Type.Object(
  {
    model: Type.Optional(Type.String()),
    manufacturer: Type.Optional(Type.String()),
    serial: Type.String(),
    cpu_name: Type.Optional(Type.String()),
    cpu_count: Type.Optional(Type.Integer()),
    memory_bytes: Type.Optional(Type.Integer()),
  },
  { ref: 'Hardware' },
)

export type Hardware = Static<typeof HardwareSchema>

export const SoftwareSchema = Type.Object(
  {
    name: Type.String(),
    version: Type.Optional(Type.String()),
    source: Type.String(),
    path: Type.Optional(Type.String()),
  },
  { ref: 'Software' },
)

export type Software = Static<typeof SoftwareSchema>

export const ProcessSchema = Type.Object(
  { id: Type.Integer(), name: Type.String(), user: Type.Optional(Type.String()) },
  { ref: 'Process' },
)

export type Process = Static<typeof ProcessSchema>

export const DeviceUserSchema = Type.Object(
  {
    id: Type.String(),
    username: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    home: Type.Optional(Type.String()),
  },
  { ref: 'DeviceUser' },
)

export type DeviceUser = Static<typeof DeviceUserSchema>

export const DeviceGroupSchema = Type.Object(
  { id: Type.String(), name: Type.Optional(Type.String()) },
  { ref: 'DeviceGroup' },
)

export type DeviceGroup = Static<typeof DeviceGroupSchema>

export const DeviceFactsSchema = Type.Object(
  {
    os: Type.Optional(Type.Union([OperatingSystemSchema, Type.Null()])),
    disks: Type.Optional(Type.Union([Type.Array(DiskSchema), Type.Null()])),
    network: Type.Optional(Type.Union([NetworkSchema, Type.Null()])),
    hardware: Type.Optional(Type.Union([HardwareSchema, Type.Null()])),
    software: Type.Optional(Type.Union([Type.Array(SoftwareSchema), Type.Null()])),
    processes: Type.Optional(Type.Union([Type.Array(ProcessSchema), Type.Null()])),
    users: Type.Optional(Type.Union([Type.Array(DeviceUserSchema), Type.Null()])),
    groups: Type.Optional(Type.Union([Type.Array(DeviceGroupSchema), Type.Null()])),
    vendor: Type.Optional(Type.Record(Type.String(), Type.Any())),
  },
  { ref: 'DeviceFacts' },
)

export type DeviceFacts = Static<typeof DeviceFactsSchema>

export const VendorEnumSchema = Type.Union(
  [
    Type.Literal('goauthentik.io/@merged'),
    Type.Literal('goauthentik.io/platform'),
    Type.Literal('fleetdm.com'),
    Type.Literal('chrome.google.com'),
    Type.Literal('intune.microsoft.com'),
  ],
  { ref: 'VendorEnum' },
)

export type VendorEnum = Static<typeof VendorEnumSchema>

export const DeviceFactSnapshotSchema = Type.Object(
  {
    data: DeviceFactsSchema,
    connection: Type.String({ format: 'uuid' }),
    created: Type.String({ format: 'date-time', readOnly: true }),
    expires: Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    vendor: VendorEnumSchema,
  },
  { ref: 'DeviceFactSnapshot' },
)

export type DeviceFactSnapshot = Static<typeof DeviceFactSnapshotSchema>

export const DeviceConnectionSchema = Type.Object(
  {
    device: Type.String({ format: 'uuid' }),
    connector: Type.String({ format: 'uuid' }),
    connector_obj: ConnectorSchema,
    latest_snapshot: Type.Union([DeviceFactSnapshotSchema, Type.Null()]),
  },
  { ref: 'DeviceConnection' },
)

export type DeviceConnection = Static<typeof DeviceConnectionSchema>

export const OperatingSystemRequestSchema = Type.Object(
  {
    family: DeviceFactsOSFamilySchema,
    name: Type.Optional(
      Type.String({
        minLength: 1,
        description: "Operating System name, such as 'Server 2022' or 'Ubuntu'",
      }),
    ),
    version: Type.Optional(
      Type.String({
        minLength: 1,
        description:
          'Operating System version, must always be the version number but may contain build name',
      }),
    ),
    arch: Type.Optional(Type.String({ minLength: 1 })),
  },
  {
    ref: 'OperatingSystemRequest',
    description:
      'For example:\n{"family":"linux","name":"Ubuntu","version":"24.04.3 LTS (Noble Numbat)","arch":"amd64"}\n{"family": "windows","name":"Server 2022 Datacenter","version":"10.0.20348.4405","arch":"amd64"}\n{"family": "windows","name":"Server 2022 Datacenter","version":"10.0.20348.4405","arch":"amd64"}\n{"family": "mac_os", "name": "", "version": "26.2", "arch": "arm64"}',
  },
)

export type OperatingSystemRequest = Static<typeof OperatingSystemRequestSchema>

export const DiskRequestSchema = Type.Object(
  {
    name: Type.String({ minLength: 1 }),
    mountpoint: Type.String({ minLength: 1 }),
    label: Type.Optional(Type.String()),
    capacity_total_bytes: Type.Optional(Type.Integer()),
    capacity_used_bytes: Type.Optional(Type.Integer()),
    encryption_enabled: Type.Optional(Type.Boolean({ default: false })),
  },
  { ref: 'DiskRequest' },
)

export type DiskRequest = Static<typeof DiskRequestSchema>

export const NetworkInterfaceRequestSchema = Type.Object(
  {
    name: Type.String({ minLength: 1 }),
    hardware_address: Type.String({ minLength: 1 }),
    ip_addresses: Type.Optional(Type.Array(Type.String({ minLength: 1 }))),
    dns_servers: Type.Optional(Type.Array(Type.String({ minLength: 1 }))),
  },
  { ref: 'NetworkInterfaceRequest' },
)

export type NetworkInterfaceRequest = Static<typeof NetworkInterfaceRequestSchema>

export const NetworkRequestSchema = Type.Object(
  {
    hostname: Type.String({ minLength: 1 }),
    firewall_enabled: Type.Optional(Type.Boolean()),
    interfaces: Type.Array(NetworkInterfaceRequestSchema),
    gateway: Type.Optional(Type.String({ minLength: 1 })),
  },
  { ref: 'NetworkRequest' },
)

export type NetworkRequest = Static<typeof NetworkRequestSchema>

export const HardwareRequestSchema = Type.Object(
  {
    model: Type.Optional(Type.String({ minLength: 1 })),
    manufacturer: Type.Optional(Type.String({ minLength: 1 })),
    serial: Type.String({ minLength: 1 }),
    cpu_name: Type.Optional(Type.String({ minLength: 1 })),
    cpu_count: Type.Optional(Type.Integer()),
    memory_bytes: Type.Optional(Type.Integer()),
  },
  { ref: 'HardwareRequest' },
)

export type HardwareRequest = Static<typeof HardwareRequestSchema>

export const SoftwareRequestSchema = Type.Object(
  {
    name: Type.String({ minLength: 1 }),
    version: Type.Optional(Type.String()),
    source: Type.String({ minLength: 1 }),
    path: Type.Optional(Type.String({ minLength: 1 })),
  },
  { ref: 'SoftwareRequest' },
)

export type SoftwareRequest = Static<typeof SoftwareRequestSchema>

export const ProcessRequestSchema = Type.Object(
  {
    id: Type.Integer(),
    name: Type.String({ minLength: 1 }),
    user: Type.Optional(Type.String({ minLength: 1 })),
  },
  { ref: 'ProcessRequest' },
)

export type ProcessRequest = Static<typeof ProcessRequestSchema>

export const DeviceUserRequestSchema = Type.Object(
  {
    id: Type.String({ minLength: 1 }),
    username: Type.Optional(Type.String({ minLength: 1 })),
    name: Type.Optional(Type.String({ minLength: 1 })),
    home: Type.Optional(Type.String({ minLength: 1 })),
  },
  { ref: 'DeviceUserRequest' },
)

export type DeviceUserRequest = Static<typeof DeviceUserRequestSchema>

export const DeviceGroupRequestSchema = Type.Object(
  { id: Type.String({ minLength: 1 }), name: Type.Optional(Type.String({ minLength: 1 })) },
  { ref: 'DeviceGroupRequest' },
)

export type DeviceGroupRequest = Static<typeof DeviceGroupRequestSchema>

export const DeviceFactsRequestSchema = Type.Object(
  {
    os: Type.Optional(Type.Union([OperatingSystemRequestSchema, Type.Null()])),
    disks: Type.Optional(Type.Union([Type.Array(DiskRequestSchema), Type.Null()])),
    network: Type.Optional(Type.Union([NetworkRequestSchema, Type.Null()])),
    hardware: Type.Optional(Type.Union([HardwareRequestSchema, Type.Null()])),
    software: Type.Optional(Type.Union([Type.Array(SoftwareRequestSchema), Type.Null()])),
    processes: Type.Optional(Type.Union([Type.Array(ProcessRequestSchema), Type.Null()])),
    users: Type.Optional(Type.Union([Type.Array(DeviceUserRequestSchema), Type.Null()])),
    groups: Type.Optional(Type.Union([Type.Array(DeviceGroupRequestSchema), Type.Null()])),
    vendor: Type.Optional(Type.Record(Type.String(), Type.Any())),
  },
  { ref: 'DeviceFactsRequest' },
)

export type DeviceFactsRequest = Static<typeof DeviceFactsRequestSchema>

export const DeviceSummarySchema = Type.Object(
  {
    total_count: Type.Integer(),
    unreachable_count: Type.Integer(),
    outdated_agent_count: Type.Integer(),
  },
  { ref: 'DeviceSummary', description: 'Summary of registered devices' },
)

export type DeviceSummary = Static<typeof DeviceSummarySchema>

export const PolicySchema = Type.Object(
  {
    pk: Type.String({ format: 'uuid', readOnly: true }),
    name: Type.String(),
    execution_logging: Type.Optional(
      Type.Boolean({
        description:
          'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
      }),
    ),
    component: Type.String({
      description: 'Get object component so that we know how to edit the object',
      readOnly: true,
    }),
    verbose_name: Type.String({ description: "Return object's verbose_name", readOnly: true }),
    verbose_name_plural: Type.String({
      description: "Return object's plural verbose_name",
      readOnly: true,
    }),
    meta_model_name: Type.String({ description: 'Return internal model name', readOnly: true }),
    bound_to: Type.Integer({ description: 'Return objects policy is bound to', readOnly: true }),
    last_updated: Type.String({ format: 'date-time', readOnly: true }),
    created: Type.String({ format: 'date-time', readOnly: true }),
  },
  { ref: 'Policy', description: 'Policy Serializer' },
)

export type Policy = Static<typeof PolicySchema>

export const PartialGroupSchema = Type.Object(
  {
    pk: Type.String({ format: 'uuid', readOnly: true }),
    num_pk: Type.Integer({
      description: 'Get a numerical, int32 ID for the group',
      readOnly: true,
    }),
    name: Type.String(),
    is_superuser: Type.Optional(
      Type.Boolean({ description: 'Users added to this group will be superusers.' }),
    ),
    attributes: Type.Optional(Type.Record(Type.String(), Type.Any())),
  },
  {
    ref: 'PartialGroup',
    description: 'Partial Group Serializer, does not include child relations.',
  },
)

export type PartialGroup = Static<typeof PartialGroupSchema>

export const DeviceUserBindingSchema = Type.Object(
  {
    pk: Type.String({ format: 'uuid', readOnly: true }),
    policy: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
    group: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
    user: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    policy_obj: Type.Union([PolicySchema, Type.Null()]),
    group_obj: Type.Union([PartialGroupSchema, Type.Null()]),
    user_obj: Type.Union([PartialUserSchema, Type.Null()]),
    target: Type.String({ format: 'uuid' }),
    negate: Type.Optional(
      Type.Boolean({ description: 'Negates the outcome of the policy. Messages are unaffected.' }),
    ),
    enabled: Type.Optional(Type.Boolean()),
    dry_run: Type.Optional(
      Type.Boolean({ description: 'Execute the policy but ignore its result.' }),
    ),
    order: Type.Integer({ minimum: -2147483648, maximum: 2147483647 }),
    timeout: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 2147483647,
        description: 'Timeout after which Policy execution is terminated.',
      }),
    ),
    failure_result: Type.Optional(
      Type.Boolean({ description: 'Result if the Policy execution fails.' }),
    ),
    expires: Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    expiring: Type.Boolean({ readOnly: true }),
    is_primary: Type.Optional(Type.Boolean()),
    connector: Type.Union([Type.String({ format: 'uuid', readOnly: true }), Type.Null()]),
    connector_obj: ConnectorSchema,
  },
  { ref: 'DeviceUserBinding', description: 'PolicyBinding Serializer' },
)

export type DeviceUserBinding = Static<typeof DeviceUserBindingSchema>

export const DeviceUserBindingRequestSchema = Type.Object(
  {
    policy: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
    group: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
    user: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    target: Type.String({ format: 'uuid' }),
    negate: Type.Optional(
      Type.Boolean({ description: 'Negates the outcome of the policy. Messages are unaffected.' }),
    ),
    enabled: Type.Optional(Type.Boolean()),
    dry_run: Type.Optional(
      Type.Boolean({ description: 'Execute the policy but ignore its result.' }),
    ),
    order: Type.Integer({ minimum: -2147483648, maximum: 2147483647 }),
    timeout: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 2147483647,
        description: 'Timeout after which Policy execution is terminated.',
      }),
    ),
    failure_result: Type.Optional(
      Type.Boolean({ description: 'Result if the Policy execution fails.' }),
    ),
    is_primary: Type.Optional(Type.Boolean()),
  },
  { ref: 'DeviceUserBindingRequest', description: 'PolicyBinding Serializer' },
)

export type DeviceUserBindingRequest = Static<typeof DeviceUserBindingRequestSchema>

export const DiagramEdgeTypeEnumSchema = Type.Union(
  [
    Type.Literal('proceed'),
    Type.Literal('binding'),
    Type.Literal('policy-passed'),
    Type.Literal('policy-denied'),
    Type.Literal('requirement-fulfilled'),
    Type.Literal('requirement-unfulfilled'),
  ],
  { ref: 'DiagramEdgeTypeEnum' },
)

export type DiagramEdgeTypeEnum = Static<typeof DiagramEdgeTypeEnumSchema>

export const DiagramEdgeSchema = Type.Object(
  {
    origin: Type.String({ readOnly: true }),
    target: Type.String({ readOnly: true }),
    type: DiagramEdgeTypeEnumSchema,
  },
  {
    ref: 'DiagramEdge',
    description: "Base serializer class which doesn't implement create/update methods",
  },
)

export type DiagramEdge = Static<typeof DiagramEdgeSchema>

export const DiagramNodeTypeEnumSchema = Type.Union(
  [
    Type.Literal('flow-start'),
    Type.Literal('pre-flow-policies'),
    Type.Literal('authentication-requirement'),
    Type.Literal('stage'),
    Type.Literal('policy'),
    Type.Literal('flow-end'),
  ],
  { ref: 'DiagramNodeTypeEnum' },
)

export type DiagramNodeTypeEnum = Static<typeof DiagramNodeTypeEnumSchema>

export const DiagramNodeSchema = Type.Object(
  {
    identifier: Type.String({ readOnly: true }),
    type: DiagramNodeTypeEnumSchema,
    name: Type.String({ readOnly: true }),
    verbose_name: Type.String({ readOnly: true }),
    model: Type.String({ readOnly: true }),
    pk: Type.String({ readOnly: true }),
    component: Type.String({ readOnly: true }),
    binding_model: Type.String({ readOnly: true }),
    binding_pk: Type.String({ readOnly: true }),
    binding_order: Type.Union([Type.Integer({ readOnly: true }), Type.Null()]),
  },
  {
    ref: 'DiagramNode',
    description: "Base serializer class which doesn't implement create/update methods",
  },
)

export type DiagramNode = Static<typeof DiagramNodeSchema>

export const DigestAlgorithmEnumSchema = Type.Union(
  [
    Type.Literal('http://www.w3.org/2000/09/xmldsig#sha1'),
    Type.Literal('http://www.w3.org/2001/04/xmlenc#sha256'),
    Type.Literal('http://www.w3.org/2001/04/xmldsig-more#sha384'),
    Type.Literal('http://www.w3.org/2001/04/xmlenc#sha512'),
  ],
  { ref: 'DigestAlgorithmEnum' },
)

export type DigestAlgorithmEnum = Static<typeof DigestAlgorithmEnumSchema>

export const DockerServiceConnectionSchema = Type.Object(
  {
    pk: Type.String({ format: 'uuid', readOnly: true }),
    name: Type.String(),
    local: Type.Optional(
      Type.Boolean({
        description:
          'If enabled, use the local connection. Required Docker socket/Kubernetes Integration',
      }),
    ),
    component: Type.String({ readOnly: true }),
    verbose_name: Type.String({ description: "Return object's verbose_name", readOnly: true }),
    verbose_name_plural: Type.String({
      description: "Return object's plural verbose_name",
      readOnly: true,
    }),
    meta_model_name: Type.String({ description: 'Return internal model name', readOnly: true }),
    url: Type.String({
      description:
        "Can be in the format of 'unix://<path>' when connecting to a local docker daemon, or 'https://<hostname>:2376' when connecting to a remote system.",
    }),
    tls_verification: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description:
            "CA which the endpoint's Certificate is verified against. Can be left empty for no validation.",
        }),
        Type.Null(),
      ]),
    ),
    tls_authentication: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description:
            'Certificate/Key used for authentication. Can be left empty for no authentication.',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'DockerServiceConnection', description: 'DockerServiceConnection Serializer' },
)

export type DockerServiceConnection = Static<typeof DockerServiceConnectionSchema>

export const DockerServiceConnectionRequestSchema = Type.Object(
  {
    name: Type.String({ minLength: 1 }),
    local: Type.Optional(
      Type.Boolean({
        description:
          'If enabled, use the local connection. Required Docker socket/Kubernetes Integration',
      }),
    ),
    url: Type.String({
      minLength: 1,
      description:
        "Can be in the format of 'unix://<path>' when connecting to a local docker daemon, or 'https://<hostname>:2376' when connecting to a remote system.",
    }),
    tls_verification: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description:
            "CA which the endpoint's Certificate is verified against. Can be left empty for no validation.",
        }),
        Type.Null(),
      ]),
    ),
    tls_authentication: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description:
            'Certificate/Key used for authentication. Can be left empty for no authentication.',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'DockerServiceConnectionRequest', description: 'DockerServiceConnection Serializer' },
)

export type DockerServiceConnectionRequest = Static<typeof DockerServiceConnectionRequestSchema>

export const DummyChallengeResponseRequestSchema = Type.Object(
  { component: Type.Optional(Type.String({ minLength: 1, default: 'ak-stage-dummy' })) },
  { ref: 'DummyChallengeResponseRequest', description: 'Dummy challenge response' },
)

export type DummyChallengeResponseRequest = Static<typeof DummyChallengeResponseRequestSchema>

export const DummyPolicySchema = Type.Object(
  {
    pk: Type.String({ format: 'uuid', readOnly: true }),
    name: Type.String(),
    execution_logging: Type.Optional(
      Type.Boolean({
        description:
          'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
      }),
    ),
    component: Type.String({
      description: 'Get object component so that we know how to edit the object',
      readOnly: true,
    }),
    verbose_name: Type.String({ description: "Return object's verbose_name", readOnly: true }),
    verbose_name_plural: Type.String({
      description: "Return object's plural verbose_name",
      readOnly: true,
    }),
    meta_model_name: Type.String({ description: 'Return internal model name', readOnly: true }),
    bound_to: Type.Integer({ description: 'Return objects policy is bound to', readOnly: true }),
    last_updated: Type.String({ format: 'date-time', readOnly: true }),
    created: Type.String({ format: 'date-time', readOnly: true }),
    result: Type.Optional(Type.Boolean()),
    wait_min: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    wait_max: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
  },
  { ref: 'DummyPolicy', description: 'Dummy Policy Serializer' },
)

export type DummyPolicy = Static<typeof DummyPolicySchema>

export const DummyPolicyRequestSchema = Type.Object(
  {
    name: Type.String({ minLength: 1 }),
    execution_logging: Type.Optional(
      Type.Boolean({
        description:
          'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
      }),
    ),
    result: Type.Optional(Type.Boolean()),
    wait_min: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    wait_max: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
  },
  { ref: 'DummyPolicyRequest', description: 'Dummy Policy Serializer' },
)

export type DummyPolicyRequest = Static<typeof DummyPolicyRequestSchema>

export const DummyStageSchema = Type.Object(
  {
    pk: Type.String({ format: 'uuid', readOnly: true }),
    name: Type.String(),
    component: Type.String({
      description: 'Get object type so that we know how to edit the object',
      readOnly: true,
    }),
    verbose_name: Type.String({ description: "Return object's verbose_name", readOnly: true }),
    verbose_name_plural: Type.String({
      description: "Return object's plural verbose_name",
      readOnly: true,
    }),
    meta_model_name: Type.String({ description: 'Return internal model name', readOnly: true }),
    flow_set: Type.Array(FlowSetSchema, { readOnly: true }),
    throw_error: Type.Optional(Type.Boolean()),
  },
  { ref: 'DummyStage', description: 'DummyStage Serializer' },
)

export type DummyStage = Static<typeof DummyStageSchema>

export const DummyStageRequestSchema = Type.Object(
  { name: Type.String({ minLength: 1 }), throw_error: Type.Optional(Type.Boolean()) },
  { ref: 'DummyStageRequest', description: 'DummyStage Serializer' },
)

export type DummyStageRequest = Static<typeof DummyStageRequestSchema>

export const DuoDeviceSchema = Type.Object(
  {
    pk: Type.Integer({ readOnly: true }),
    name: Type.String({ maxLength: 64, description: 'The human-readable name of this device.' }),
    user: PartialUserSchema,
  },
  { ref: 'DuoDevice', description: 'Serializer for Duo authenticator devices' },
)

export type DuoDevice = Static<typeof DuoDeviceSchema>

export const DuoResponseEnumSchema = Type.Union(
  [Type.Literal('success'), Type.Literal('waiting'), Type.Literal('invalid')],
  { ref: 'DuoResponseEnum' },
)

export type DuoResponseEnum = Static<typeof DuoResponseEnumSchema>

export const DuoDeviceEnrollmentStatusSchema = Type.Object(
  { duo_response: DuoResponseEnumSchema },
  { ref: 'DuoDeviceEnrollmentStatus' },
)

export type DuoDeviceEnrollmentStatus = Static<typeof DuoDeviceEnrollmentStatusSchema>

export const DuoDeviceRequestSchema = Type.Object(
  {
    name: Type.String({
      minLength: 1,
      maxLength: 64,
      description: 'The human-readable name of this device.',
    }),
  },
  { ref: 'DuoDeviceRequest', description: 'Serializer for Duo authenticator devices' },
)

export type DuoDeviceRequest = Static<typeof DuoDeviceRequestSchema>

export const EmailChallengeResponseRequestSchema = Type.Object(
  { component: Type.Optional(Type.String({ minLength: 1, default: 'ak-stage-email' })) },
  {
    ref: 'EmailChallengeResponseRequest',
    description:
      'Email challenge resposen. No fields. This challenge is\nalways declared invalid to give the user a chance to retry',
  },
)

export type EmailChallengeResponseRequest = Static<typeof EmailChallengeResponseRequestSchema>

export const EmailDeviceSchema = Type.Object(
  {
    name: Type.String({ maxLength: 64, description: 'The human-readable name of this device.' }),
    pk: Type.Integer({ readOnly: true }),
    email: Type.String({ format: 'email', readOnly: true }),
    user: PartialUserSchema,
  },
  { ref: 'EmailDevice', description: 'Serializer for email authenticator devices' },
)

export type EmailDevice = Static<typeof EmailDeviceSchema>

export const EmailDeviceRequestSchema = Type.Object(
  {
    name: Type.String({
      minLength: 1,
      maxLength: 64,
      description: 'The human-readable name of this device.',
    }),
  },
  { ref: 'EmailDeviceRequest', description: 'Serializer for email authenticator devices' },
)

export type EmailDeviceRequest = Static<typeof EmailDeviceRequestSchema>

export const EmailStageSchema = Type.Object(
  {
    pk: Type.String({ format: 'uuid', readOnly: true }),
    name: Type.String(),
    component: Type.String({
      description: 'Get object type so that we know how to edit the object',
      readOnly: true,
    }),
    verbose_name: Type.String({ description: "Return object's verbose_name", readOnly: true }),
    verbose_name_plural: Type.String({
      description: "Return object's plural verbose_name",
      readOnly: true,
    }),
    meta_model_name: Type.String({ description: 'Return internal model name', readOnly: true }),
    flow_set: Type.Array(FlowSetSchema, { readOnly: true }),
    use_global_settings: Type.Optional(
      Type.Boolean({
        description:
          'When enabled, global Email connection settings will be used and connection settings below will be ignored.',
      }),
    ),
    host: Type.Optional(Type.String()),
    port: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    username: Type.Optional(Type.String()),
    use_tls: Type.Optional(Type.Boolean()),
    use_ssl: Type.Optional(Type.Boolean()),
    timeout: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    from_address: Type.Optional(Type.String({ format: 'email', maxLength: 254 })),
    token_expiry: Type.Optional(
      Type.String({
        description: 'Time the token sent is valid (Format: hours=3,minutes=17,seconds=300).',
      }),
    ),
    subject: Type.Optional(Type.String()),
    template: Type.Optional(Type.String()),
    activate_user_on_success: Type.Optional(
      Type.Boolean({ description: 'Activate users upon completion of stage.' }),
    ),
    recovery_max_attempts: Type.Optional(Type.Integer({ minimum: 0, maximum: 2147483647 })),
    recovery_cache_timeout: Type.Optional(
      Type.String({
        description:
          'The time window used to count recent account recovery attempts. If the number of attempts exceed recovery_max_attempts within this period, further attempts will be rate-limited. (Format: hours=1;minutes=2;seconds=3).',
      }),
    ),
  },
  { ref: 'EmailStage', description: 'EmailStage Serializer' },
)

export type EmailStage = Static<typeof EmailStageSchema>

export const EmailStageRequestSchema = Type.Object(
  {
    name: Type.String({ minLength: 1 }),
    use_global_settings: Type.Optional(
      Type.Boolean({
        description:
          'When enabled, global Email connection settings will be used and connection settings below will be ignored.',
      }),
    ),
    host: Type.Optional(Type.String({ minLength: 1 })),
    port: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    username: Type.Optional(Type.String()),
    password: Type.Optional(Type.String({ writeOnly: true })),
    use_tls: Type.Optional(Type.Boolean()),
    use_ssl: Type.Optional(Type.Boolean()),
    timeout: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    from_address: Type.Optional(Type.String({ format: 'email', minLength: 1, maxLength: 254 })),
    token_expiry: Type.Optional(
      Type.String({
        minLength: 1,
        description: 'Time the token sent is valid (Format: hours=3,minutes=17,seconds=300).',
      }),
    ),
    subject: Type.Optional(Type.String({ minLength: 1 })),
    template: Type.Optional(Type.String({ minLength: 1 })),
    activate_user_on_success: Type.Optional(
      Type.Boolean({ description: 'Activate users upon completion of stage.' }),
    ),
    recovery_max_attempts: Type.Optional(Type.Integer({ minimum: 0, maximum: 2147483647 })),
    recovery_cache_timeout: Type.Optional(
      Type.String({
        minLength: 1,
        description:
          'The time window used to count recent account recovery attempts. If the number of attempts exceed recovery_max_attempts within this period, further attempts will be rate-limited. (Format: hours=1;minutes=2;seconds=3).',
      }),
    ),
  },
  { ref: 'EmailStageRequest', description: 'EmailStage Serializer' },
)

export type EmailStageRequest = Static<typeof EmailStageRequestSchema>

export const EncryptionAlgorithmEnumSchema = Type.Union(
  [
    Type.Literal('http://www.w3.org/2001/04/xmlenc#aes128-cbc'),
    Type.Literal('http://www.w3.org/2001/04/xmlenc#aes256-cbc'),
    Type.Literal('http://www.w3.org/2009/xmlenc11#aes128-gcm'),
    Type.Literal('http://www.w3.org/2009/xmlenc11#aes256-gcm'),
  ],
  { ref: 'EncryptionAlgorithmEnum' },
)

export type EncryptionAlgorithmEnum = Static<typeof EncryptionAlgorithmEnumSchema>

export const EndpointSchema = Type.Object(
  { id: Type.String(), functions: Type.Array(Type.String()) },
  {
    ref: 'Endpoint',
    description: "Base serializer class which doesn't implement create/update methods",
  },
)

export type Endpoint = Static<typeof EndpointSchema>

export const EndpointAgentChallengeResponseRequestSchema = Type.Object(
  {
    component: Type.Optional(Type.String({ minLength: 1, default: 'ak-stage-endpoint-agent' })),
    response: Type.Optional(Type.Union([Type.String({ minLength: 1 }), Type.Null()])),
  },
  { ref: 'EndpointAgentChallengeResponseRequest', description: 'Response to signed challenge' },
)

export type EndpointAgentChallengeResponseRequest = Static<
  typeof EndpointAgentChallengeResponseRequestSchema
>

export const ProtocolEnumSchema = Type.Union(
  [Type.Literal('rdp'), Type.Literal('vnc'), Type.Literal('ssh')],
  { ref: 'ProtocolEnum' },
)

export type ProtocolEnum = Static<typeof ProtocolEnumSchema>

export const RACConnectionOverrideSchema = Type.Object(
  {
    host: Type.String({ description: 'Hostname/IP to connect to. Optionally specify the port.' }),
    protocol: ProtocolEnumSchema,
  },
  { ref: 'RACConnectionOverride', description: 'RACConnectionOverride Serializer' },
)

export type RACConnectionOverride = Static<typeof RACConnectionOverrideSchema>

export const EndpointDeviceSchema = Type.Object(
  {
    device_uuid: Type.Optional(Type.String({ format: 'uuid' })),
    pbm_uuid: Type.String({ format: 'uuid', readOnly: true }),
    name: Type.String(),
    access_group: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
    access_group_obj: Type.Optional(DeviceAccessGroupSchema),
    expiring: Type.Optional(Type.Boolean()),
    expires: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    facts: Type.Union([DeviceFactSnapshotSchema, Type.Null()]),
    attributes: Type.Optional(Type.Record(Type.String(), Type.Any())),
    primary_binding_obj: Type.Union([DeviceUserBindingSchema, Type.Null()]),
    rac: Type.Union([RACConnectionOverrideSchema, Type.Null()]),
  },
  { ref: 'EndpointDevice' },
)

export type EndpointDevice = Static<typeof EndpointDeviceSchema>

export const EndpointDeviceDetailsSchema = Type.Object(
  {
    device_uuid: Type.Optional(Type.String({ format: 'uuid' })),
    pbm_uuid: Type.String({ format: 'uuid', readOnly: true }),
    name: Type.String(),
    access_group: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
    access_group_obj: Type.Optional(DeviceAccessGroupSchema),
    expiring: Type.Optional(Type.Boolean()),
    expires: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    facts: Type.Union([DeviceFactSnapshotSchema, Type.Null()]),
    attributes: Type.Optional(Type.Record(Type.String(), Type.Any())),
    primary_binding_obj: Type.Union([DeviceUserBindingSchema, Type.Null()]),
    rac: Type.Union([RACConnectionOverrideSchema, Type.Null()]),
    connections_obj: Type.Array(DeviceConnectionSchema),
    policies: Type.Array(Type.String({ format: 'uuid' }), { readOnly: true }),
    connections: Type.Array(Type.String({ format: 'uuid' }), { readOnly: true }),
  },
  { ref: 'EndpointDeviceDetails' },
)

export type EndpointDeviceDetails = Static<typeof EndpointDeviceDetailsSchema>

export const RACConnectionOverrideRequestSchema = Type.Object(
  {
    host: Type.String({
      minLength: 1,
      description: 'Hostname/IP to connect to. Optionally specify the port.',
    }),
    protocol: ProtocolEnumSchema,
  },
  { ref: 'RACConnectionOverrideRequest', description: 'RACConnectionOverride Serializer' },
)

export type RACConnectionOverrideRequest = Static<typeof RACConnectionOverrideRequestSchema>

export const EndpointDeviceRequestSchema = Type.Object(
  {
    device_uuid: Type.Optional(Type.String({ format: 'uuid' })),
    name: Type.String({ minLength: 1 }),
    access_group: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
    access_group_obj: Type.Optional(DeviceAccessGroupRequestSchema),
    expiring: Type.Optional(Type.Boolean()),
    expires: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    attributes: Type.Optional(Type.Record(Type.String(), Type.Any())),
    rac: Type.Union([RACConnectionOverrideRequestSchema, Type.Null()]),
  },
  { ref: 'EndpointDeviceRequest' },
)

export type EndpointDeviceRequest = Static<typeof EndpointDeviceRequestSchema>

export const StageModeEnumSchema = Type.Union(
  [Type.Literal('optional'), Type.Literal('required')],
  { ref: 'StageModeEnum' },
)

export type StageModeEnum = Static<typeof StageModeEnumSchema>

export const EndpointStageSchema = Type.Object(
  {
    pk: Type.String({ format: 'uuid', readOnly: true }),
    name: Type.String(),
    component: Type.String({
      description: 'Get object type so that we know how to edit the object',
      readOnly: true,
    }),
    verbose_name: Type.String({ description: "Return object's verbose_name", readOnly: true }),
    verbose_name_plural: Type.String({
      description: "Return object's plural verbose_name",
      readOnly: true,
    }),
    meta_model_name: Type.String({ description: 'Return internal model name', readOnly: true }),
    flow_set: Type.Array(FlowSetSchema, { readOnly: true }),
    connector: Type.String({ format: 'uuid' }),
    connector_obj: ConnectorSchema,
    mode: Type.Optional(StageModeEnumSchema),
  },
  { ref: 'EndpointStage', description: 'EndpointStage Serializer' },
)

export type EndpointStage = Static<typeof EndpointStageSchema>

export const EndpointStageRequestSchema = Type.Object(
  {
    name: Type.String({ minLength: 1 }),
    connector: Type.String({ format: 'uuid' }),
    mode: Type.Optional(StageModeEnumSchema),
  },
  { ref: 'EndpointStageRequest', description: 'EndpointStage Serializer' },
)

export type EndpointStageRequest = Static<typeof EndpointStageRequestSchema>

export const EnrollRequestSchema = Type.Object(
  { device_serial: Type.String({ minLength: 1 }), device_name: Type.String({ minLength: 1 }) },
  {
    ref: 'EnrollRequest',
    description: "Base serializer class which doesn't implement create/update methods",
  },
)

export type EnrollRequest = Static<typeof EnrollRequestSchema>

export const EnrollmentTokenSchema = Type.Object(
  {
    token_uuid: Type.String({ format: 'uuid', readOnly: true }),
    device_group: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
    device_group_obj: Type.Union([DeviceAccessGroupSchema, Type.Null()]),
    connector: Type.String({ format: 'uuid' }),
    name: Type.String(),
    expiring: Type.Optional(Type.Boolean()),
    expires: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
  },
  { ref: 'EnrollmentToken' },
)

export type EnrollmentToken = Static<typeof EnrollmentTokenSchema>

export const EnrollmentTokenRequestSchema = Type.Object(
  {
    device_group: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
    connector: Type.String({ format: 'uuid' }),
    name: Type.String({ minLength: 1 }),
    expiring: Type.Optional(Type.Boolean()),
    expires: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
  },
  { ref: 'EnrollmentTokenRequest' },
)

export type EnrollmentTokenRequest = Static<typeof EnrollmentTokenRequestSchema>

export const EventActionsSchema = Type.Union(
  [
    Type.Literal('login'),
    Type.Literal('login_failed'),
    Type.Literal('logout'),
    Type.Literal('user_write'),
    Type.Literal('user_offboarded'),
    Type.Literal('user_expiration_warning'),
    Type.Literal('suspicious_request'),
    Type.Literal('password_set'),
    Type.Literal('authenticator_locked'),
    Type.Literal('authenticator_unlocked'),
    Type.Literal('required_action_completed'),
    Type.Literal('secret_view'),
    Type.Literal('secret_rotate'),
    Type.Literal('invitation_used'),
    Type.Literal('authorize_application'),
    Type.Literal('source_linked'),
    Type.Literal('impersonation_started'),
    Type.Literal('impersonation_ended'),
    Type.Literal('flow_execution'),
    Type.Literal('policy_execution'),
    Type.Literal('policy_exception'),
    Type.Literal('property_mapping_exception'),
    Type.Literal('system_task_execution'),
    Type.Literal('system_task_exception'),
    Type.Literal('system_exception'),
    Type.Literal('configuration_error'),
    Type.Literal('configuration_warning'),
    Type.Literal('model_created'),
    Type.Literal('model_updated'),
    Type.Literal('model_deleted'),
    Type.Literal('email_sent'),
    Type.Literal('update_available'),
    Type.Literal('export_ready'),
    Type.Literal('review_initiated'),
    Type.Literal('review_overdue'),
    Type.Literal('review_attested'),
    Type.Literal('review_completed'),
    Type.Literal('access_request_created'),
    Type.Literal('access_request_approved'),
    Type.Literal('access_request_denied'),
    Type.Literal('access_request_revoked'),
    Type.Literal('custom_'),
  ],
  { ref: 'EventActions' },
)

export type EventActions = Static<typeof EventActionsSchema>

export const EventSchema = Type.Object(
  {
    pk: Type.String({ format: 'uuid', readOnly: true }),
    user: Type.Optional(Type.Record(Type.String(), Type.Any())),
    action: EventActionsSchema,
    app: Type.String(),
    context: Type.Optional(Type.Record(Type.String(), Type.Any())),
    client_ip: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    created: Type.String({ format: 'date-time', readOnly: true }),
    expires: Type.Optional(Type.String({ format: 'date-time' })),
    brand: Type.Optional(Type.Record(Type.String(), Type.Any())),
  },
  { ref: 'Event', description: 'Event Serializer' },
)

export type Event = Static<typeof EventSchema>

export const ModelEnumSchema = Type.Union(
  [
    Type.Literal('authentik_core.group'),
    Type.Literal('authentik_core.user'),
    Type.Literal('authentik_core.application'),
    Type.Literal('authentik_core.applicationentitlement'),
    Type.Literal('authentik_core.token'),
    Type.Literal('authentik_core.objectattribute'),
    Type.Literal('authentik_core.actor'),
    Type.Literal('authentik_crypto.certificatekeypair'),
    Type.Literal('authentik_endpoints.deviceuserbinding'),
    Type.Literal('authentik_endpoints.deviceaccessgroup'),
    Type.Literal('authentik_endpoints.endpointstage'),
    Type.Literal('authentik_endpoints_connectors_agent.agentconnector'),
    Type.Literal('authentik_endpoints_connectors_agent.agentdeviceuserbinding'),
    Type.Literal('authentik_endpoints_connectors_agent.enrollmenttoken'),
    Type.Literal('authentik_enterprise.license'),
    Type.Literal('authentik_events.event'),
    Type.Literal('authentik_events.notificationtransport'),
    Type.Literal('authentik_events.notification'),
    Type.Literal('authentik_events.notificationrule'),
    Type.Literal('authentik_events.notificationwebhookmapping'),
    Type.Literal('authentik_flows.flow'),
    Type.Literal('authentik_flows.flowstagebinding'),
    Type.Literal('authentik_outposts.dockerserviceconnection'),
    Type.Literal('authentik_outposts.kubernetesserviceconnection'),
    Type.Literal('authentik_outposts.outpost'),
    Type.Literal('authentik_policies_dummy.dummypolicy'),
    Type.Literal('authentik_policies_event_matcher.eventmatcherpolicy'),
    Type.Literal('authentik_policies_expiry.passwordexpirypolicy'),
    Type.Literal('authentik_policies_expression.expressionpolicy'),
    Type.Literal('authentik_policies_geoip.geoippolicy'),
    Type.Literal('authentik_policies_password.passwordpolicy'),
    Type.Literal('authentik_policies_reputation.reputationpolicy'),
    Type.Literal('authentik_policies.policybinding'),
    Type.Literal('authentik_providers_ldap.ldapprovider'),
    Type.Literal('authentik_providers_oauth2.scopemapping'),
    Type.Literal('authentik_providers_oauth2.oauth2provider'),
    Type.Literal('authentik_providers_oauth2.oauth2dynamicclientregistration'),
    Type.Literal('authentik_providers_proxy.proxyprovider'),
    Type.Literal('authentik_providers_rac.racprovider'),
    Type.Literal('authentik_providers_rac.racpropertymapping'),
    Type.Literal('authentik_providers_radius.radiusprovider'),
    Type.Literal('authentik_providers_radius.radiusproviderpropertymapping'),
    Type.Literal('authentik_providers_saml.samlprovider'),
    Type.Literal('authentik_providers_saml.samlpropertymapping'),
    Type.Literal('authentik_providers_scim.scimprovider'),
    Type.Literal('authentik_providers_scim.scimmapping'),
    Type.Literal('authentik_rbac.role'),
    Type.Literal('authentik_rbac.initialpermissions'),
    Type.Literal('authentik_rbac.custompermission'),
    Type.Literal('authentik_rbac.permissioncheck'),
    Type.Literal('authentik_sources_kerberos.kerberossource'),
    Type.Literal('authentik_sources_kerberos.kerberossourcepropertymapping'),
    Type.Literal('authentik_sources_kerberos.userkerberossourceconnection'),
    Type.Literal('authentik_sources_kerberos.groupkerberossourceconnection'),
    Type.Literal('authentik_sources_ldap.ldapsource'),
    Type.Literal('authentik_sources_ldap.ldapsourcepropertymapping'),
    Type.Literal('authentik_sources_ldap.userldapsourceconnection'),
    Type.Literal('authentik_sources_ldap.groupldapsourceconnection'),
    Type.Literal('authentik_sources_oauth.oauthsource'),
    Type.Literal('authentik_sources_oauth.oauthsourcepropertymapping'),
    Type.Literal('authentik_sources_oauth.useroauthsourceconnection'),
    Type.Literal('authentik_sources_oauth.groupoauthsourceconnection'),
    Type.Literal('authentik_sources_plex.plexsource'),
    Type.Literal('authentik_sources_plex.plexsourcepropertymapping'),
    Type.Literal('authentik_sources_plex.userplexsourceconnection'),
    Type.Literal('authentik_sources_plex.groupplexsourceconnection'),
    Type.Literal('authentik_sources_saml.samlsource'),
    Type.Literal('authentik_sources_saml.samlsourcepropertymapping'),
    Type.Literal('authentik_sources_saml.usersamlsourceconnection'),
    Type.Literal('authentik_sources_saml.groupsamlsourceconnection'),
    Type.Literal('authentik_sources_scim.scimsource'),
    Type.Literal('authentik_sources_scim.scimsourcepropertymapping'),
    Type.Literal('authentik_sources_telegram.telegramsource'),
    Type.Literal('authentik_sources_telegram.telegramsourcepropertymapping'),
    Type.Literal('authentik_sources_telegram.usertelegramsourceconnection'),
    Type.Literal('authentik_sources_telegram.grouptelegramsourceconnection'),
    Type.Literal('authentik_stages_authenticator_duo.authenticatorduostage'),
    Type.Literal('authentik_stages_authenticator_duo.duodevice'),
    Type.Literal('authentik_stages_authenticator_email.authenticatoremailstage'),
    Type.Literal('authentik_stages_authenticator_email.emaildevice'),
    Type.Literal('authentik_stages_authenticator_sms.authenticatorsmsstage'),
    Type.Literal('authentik_stages_authenticator_sms.smsdevice'),
    Type.Literal('authentik_stages_authenticator_static.authenticatorstaticstage'),
    Type.Literal('authentik_stages_authenticator_static.staticdevice'),
    Type.Literal('authentik_stages_authenticator_totp.authenticatortotpstage'),
    Type.Literal('authentik_stages_authenticator_totp.totpdevice'),
    Type.Literal('authentik_stages_authenticator_validate.authenticatorvalidatestage'),
    Type.Literal('authentik_stages_authenticator_webauthn.authenticatorwebauthnstage'),
    Type.Literal('authentik_stages_authenticator_webauthn.webauthndevice'),
    Type.Literal('authentik_stages_captcha.captchastage'),
    Type.Literal('authentik_stages_consent.consentstage'),
    Type.Literal('authentik_stages_deny.denystage'),
    Type.Literal('authentik_stages_dummy.dummystage'),
    Type.Literal('authentik_stages_email.emailstage'),
    Type.Literal('authentik_stages_identification.identificationstage'),
    Type.Literal('authentik_stages_invitation.invitationstage'),
    Type.Literal('authentik_stages_invitation.invitation'),
    Type.Literal('authentik_stages_password.passwordstage'),
    Type.Literal('authentik_stages_prompt.prompt'),
    Type.Literal('authentik_stages_prompt.promptstage'),
    Type.Literal('authentik_stages_redirect.redirectstage'),
    Type.Literal('authentik_stages_user_delete.userdeletestage'),
    Type.Literal('authentik_stages_user_login.userloginstage'),
    Type.Literal('authentik_stages_user_logout.userlogoutstage'),
    Type.Literal('authentik_stages_user_write.userwritestage'),
    Type.Literal('authentik_tasks_schedules.schedule'),
    Type.Literal('authentik_brands.brand'),
    Type.Literal('authentik_blueprints.blueprintinstance'),
    Type.Literal('authentik_agents.agent'),
    Type.Literal('authentik_endpoints_connectors_fleet.fleetconnector'),
    Type.Literal('authentik_endpoints_connectors_google_chrome.googlechromeconnector'),
    Type.Literal('authentik_endpoints_connectors_microsoft_intune.microsoftintuneconnector'),
    Type.Literal('authentik_lifecycle.lifecyclerule'),
    Type.Literal('authentik_lifecycle.lifecycleiteration'),
    Type.Literal('authentik_lifecycle.review'),
    Type.Literal('authentik_lifecycle.useroffboarding'),
    Type.Literal('authentik_lifecycle.userexpirationrule'),
    Type.Literal('authentik_policies_unique_password.uniquepasswordpolicy'),
    Type.Literal('authentik_providers_google_workspace.googleworkspaceprovider'),
    Type.Literal('authentik_providers_google_workspace.googleworkspaceprovidermapping'),
    Type.Literal('authentik_providers_microsoft_entra.microsoftentraprovider'),
    Type.Literal('authentik_providers_microsoft_entra.microsoftentraprovidermapping'),
    Type.Literal('authentik_providers_ssf.ssfprovider'),
    Type.Literal('authentik_providers_ws_federation.wsfederationprovider'),
    Type.Literal('authentik_reports.dataexport'),
    Type.Literal('authentik_requests.requestrulechildbinding'),
    Type.Literal('authentik_requests.requestrulebinding'),
    Type.Literal('authentik_requests.requestrule'),
    Type.Literal('authentik_requests.grantrequest'),
    Type.Literal('authentik_stages_account_lockdown.accountlockdownstage'),
    Type.Literal('authentik_stages_authenticator_endpoint_gdtc.authenticatorendpointgdtcstage'),
    Type.Literal('authentik_stages_mtls.mutualtlsstage'),
    Type.Literal('authentik_stages_source.sourcestage'),
  ],
  { ref: 'ModelEnum' },
)

export type ModelEnum = Static<typeof ModelEnumSchema>

export const EventMatcherPolicySchema = Type.Object(
  {
    pk: Type.String({ format: 'uuid', readOnly: true }),
    name: Type.String(),
    execution_logging: Type.Optional(
      Type.Boolean({
        description:
          'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
      }),
    ),
    component: Type.String({
      description: 'Get object component so that we know how to edit the object',
      readOnly: true,
    }),
    verbose_name: Type.String({ description: "Return object's verbose_name", readOnly: true }),
    verbose_name_plural: Type.String({
      description: "Return object's plural verbose_name",
      readOnly: true,
    }),
    meta_model_name: Type.String({ description: 'Return internal model name', readOnly: true }),
    bound_to: Type.Integer({ description: 'Return objects policy is bound to', readOnly: true }),
    last_updated: Type.String({ format: 'date-time', readOnly: true }),
    created: Type.String({ format: 'date-time', readOnly: true }),
    action: Type.Optional(Type.Union([EventActionsSchema, Type.Null()])),
    client_ip: Type.Optional(
      Type.Union([
        Type.String({
          description:
            "Matches Event's Client IP (strict matching, for network matching use an Expression Policy)",
        }),
        Type.Null(),
      ]),
    ),
    app: Type.Optional(Type.Union([AppEnumSchema, Type.Null()])),
    model: Type.Optional(Type.Union([ModelEnumSchema, Type.Null()])),
    query: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'EventMatcherPolicy', description: 'Event Matcher Policy Serializer' },
)

export type EventMatcherPolicy = Static<typeof EventMatcherPolicySchema>

export const EventMatcherPolicyRequestSchema = Type.Object(
  {
    name: Type.String({ minLength: 1 }),
    execution_logging: Type.Optional(
      Type.Boolean({
        description:
          'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
      }),
    ),
    action: Type.Optional(Type.Union([EventActionsSchema, Type.Null()])),
    client_ip: Type.Optional(
      Type.Union([
        Type.String({
          minLength: 1,
          description:
            "Matches Event's Client IP (strict matching, for network matching use an Expression Policy)",
        }),
        Type.Null(),
      ]),
    ),
    app: Type.Optional(Type.Union([AppEnumSchema, Type.Null()])),
    model: Type.Optional(Type.Union([ModelEnumSchema, Type.Null()])),
    query: Type.Optional(Type.Union([Type.String({ minLength: 1 }), Type.Null()])),
  },
  { ref: 'EventMatcherPolicyRequest', description: 'Event Matcher Policy Serializer' },
)

export type EventMatcherPolicyRequest = Static<typeof EventMatcherPolicyRequestSchema>

export const EventRequestSchema = Type.Object(
  {
    user: Type.Optional(Type.Record(Type.String(), Type.Any())),
    action: EventActionsSchema,
    app: Type.String({ minLength: 1 }),
    context: Type.Optional(Type.Record(Type.String(), Type.Any())),
    client_ip: Type.Optional(Type.Union([Type.String({ minLength: 1 }), Type.Null()])),
    expires: Type.Optional(Type.String({ format: 'date-time' })),
    brand: Type.Optional(Type.Record(Type.String(), Type.Any())),
  },
  { ref: 'EventRequest', description: 'Event Serializer' },
)

export type EventRequest = Static<typeof EventRequestSchema>

export const EventStatsSchema = Type.Object(
  { unique_users: Type.Integer(), count_step: Type.Record(Type.String(), Type.Any()) },
  {
    ref: 'EventStats',
    description: 'Count of unique users in events and aggregated counts per specified deltas',
  },
)

export type EventStats = Static<typeof EventStatsSchema>

export const EventTopPerUserSchema = Type.Object(
  {
    application: Type.Record(Type.String(), Type.Any()),
    counted_events: Type.Integer(),
    unique_users: Type.Integer(),
  },
  { ref: 'EventTopPerUser', description: "Response object of Event's top_per_user" },
)

export type EventTopPerUser = Static<typeof EventTopPerUserSchema>

export const EventVolumeSchema = Type.Object(
  { action: EventActionsSchema, time: Type.String({ format: 'date-time' }), count: Type.Integer() },
  {
    ref: 'EventVolume',
    description: 'Count of events of action created on day for a single event action',
  },
)

export type EventVolume = Static<typeof EventVolumeSchema>

export const EventsRequestedEnumSchema = Type.Union(
  [
    Type.Literal('https://schemas.openid.net/secevent/caep/event-type/session-revoked'),
    Type.Literal('https://schemas.openid.net/secevent/caep/event-type/token-claims-change'),
    Type.Literal('https://schemas.openid.net/secevent/caep/event-type/credential-change'),
    Type.Literal('https://schemas.openid.net/secevent/caep/event-type/assurance-level-change'),
    Type.Literal('https://schemas.openid.net/secevent/caep/event-type/device-compliance-change'),
    Type.Literal('https://schemas.openid.net/secevent/caep/event-type/session-established'),
    Type.Literal('https://schemas.openid.net/secevent/caep/event-type/session-presented'),
    Type.Literal('https://schemas.openid.net/secevent/caep/event-type/risk-level-change'),
    Type.Literal('https://schemas.openid.net/secevent/ssf/event-type/verification'),
  ],
  { ref: 'EventsRequestedEnum' },
)

export type EventsRequestedEnum = Static<typeof EventsRequestedEnumSchema>

export const RoleSchema = Type.Object(
  { pk: Type.String({ format: 'uuid', readOnly: true }), name: Type.String() },
  { ref: 'Role', description: 'Role serializer' },
)

export type Role = Static<typeof RoleSchema>

export const UserTypeEnumSchema = Type.Union(
  [
    Type.Literal('internal'),
    Type.Literal('external'),
    Type.Literal('service_account'),
    Type.Literal('internal_service_account'),
  ],
  { ref: 'UserTypeEnum' },
)

export type UserTypeEnum = Static<typeof UserTypeEnumSchema>

export const UserSchema = Type.Object(
  {
    pk: Type.Integer({ readOnly: true }),
    username: Type.String({ maxLength: 150 }),
    name: Type.String({ description: "User's display name." }),
    is_active: Type.Optional(
      Type.Boolean({
        description:
          'Designates whether this user should be treated as active. Unselect this instead of deleting accounts.',
      }),
    ),
    last_login: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    date_joined: Type.String({ format: 'date-time', readOnly: true }),
    is_superuser: Type.Boolean({ readOnly: true }),
    groups: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
    groups_obj: Type.Union([Type.Array(PartialGroupSchema, { readOnly: true }), Type.Null()]),
    roles: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
    roles_obj: Type.Union([Type.Array(RoleSchema, { readOnly: true }), Type.Null()]),
    email: Type.Optional(Type.String({ format: 'email', maxLength: 254 })),
    avatar: Type.String({
      description: "User's avatar, either a http/https URL or a data URI",
      readOnly: true,
    }),
    attributes: Type.Optional(Type.Record(Type.String(), Type.Any())),
    uid: Type.String({ readOnly: true }),
    path: Type.Optional(Type.String()),
    type: Type.Optional(UserTypeEnumSchema),
    uuid: Type.String({ format: 'uuid', readOnly: true }),
    password_change_date: Type.String({ format: 'date-time', readOnly: true }),
    password_locked: Type.Boolean({
      description: "Whether the user's password currently refuses authentication.",
      readOnly: true,
    }),
    password_device: Type.Union([Type.Integer({ readOnly: true }), Type.Null()]),
    last_updated: Type.String({ format: 'date-time', readOnly: true }),
  },
  { ref: 'User', description: 'User Serializer' },
)

export type User = Static<typeof UserSchema>

export const ExpiringBaseGrantModelSchema = Type.Object(
  {
    pk: Type.Integer({ readOnly: true }),
    provider: ProviderSchema,
    user: UserSchema,
    is_expired: Type.Boolean({ description: 'Check if token is expired yet.', readOnly: true }),
    expires: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    scope: Type.Array(Type.String()),
  },
  {
    ref: 'ExpiringBaseGrantModel',
    description: 'Serializer for BaseGrantModel and ExpiringBaseGrant',
  },
)

export type ExpiringBaseGrantModel = Static<typeof ExpiringBaseGrantModelSchema>

export const ExpressionPolicySchema = Type.Object(
  {
    pk: Type.String({ format: 'uuid', readOnly: true }),
    name: Type.String(),
    execution_logging: Type.Optional(
      Type.Boolean({
        description:
          'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
      }),
    ),
    component: Type.String({
      description: 'Get object component so that we know how to edit the object',
      readOnly: true,
    }),
    verbose_name: Type.String({ description: "Return object's verbose_name", readOnly: true }),
    verbose_name_plural: Type.String({
      description: "Return object's plural verbose_name",
      readOnly: true,
    }),
    meta_model_name: Type.String({ description: 'Return internal model name', readOnly: true }),
    bound_to: Type.Integer({ description: 'Return objects policy is bound to', readOnly: true }),
    last_updated: Type.String({ format: 'date-time', readOnly: true }),
    created: Type.String({ format: 'date-time', readOnly: true }),
    expression: Type.String(),
  },
  { ref: 'ExpressionPolicy', description: 'Group Membership Policy Serializer' },
)

export type ExpressionPolicy = Static<typeof ExpressionPolicySchema>

export const ExpressionPolicyRequestSchema = Type.Object(
  {
    name: Type.String({ minLength: 1 }),
    execution_logging: Type.Optional(
      Type.Boolean({
        description:
          'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
      }),
    ),
    expression: Type.String({ minLength: 1 }),
  },
  { ref: 'ExpressionPolicyRequest', description: 'Group Membership Policy Serializer' },
)

export type ExpressionPolicyRequest = Static<typeof ExpressionPolicyRequestSchema>

export const ExtraRoleObjectPermissionSchema = Type.Object(
  {
    id: Type.Integer({ readOnly: true }),
    codename: Type.String({ readOnly: true }),
    model: Type.String({ readOnly: true }),
    app_label: Type.String({ readOnly: true }),
    object_pk: Type.String(),
    name: Type.String({ readOnly: true }),
    app_label_verbose: Type.String({
      description: "Get app label from permission's model",
      readOnly: true,
    }),
    model_verbose: Type.String({
      description: "Get model label from permission's model",
      readOnly: true,
    }),
    object_description: Type.Union([
      Type.String({
        description:
          'Get model description from attached model. This operation takes at least\none additional query, and the description is only shown if the role has the\nview_ permission on the object',
        readOnly: true,
      }),
      Type.Null(),
    ]),
  },
  {
    ref: 'ExtraRoleObjectPermission',
    description: 'Role permission with additional object-related data',
  },
)

export type ExtraRoleObjectPermission = Static<typeof ExtraRoleObjectPermissionSchema>

export const FileListSchema = Type.Object(
  {
    name: Type.String(),
    mime_type: Type.String(),
    url: Type.String(),
    themed_urls: Type.Optional(Type.Union([ThemedUrlsSchema, Type.Null()])),
  },
  {
    ref: 'FileList',
    description: "Base serializer class which doesn't implement create/update methods",
  },
)

export type FileList = Static<typeof FileListSchema>

export const FileUploadRequestSchema = Type.Object(
  {
    file: Type.String(),
    name: Type.Optional(Type.String()),
    usage: Type.Optional(Type.String({ minLength: 1, default: 'media' })),
  },
  {
    ref: 'FileUploadRequest',
    description: "Base serializer class which doesn't implement create/update methods",
  },
)

export type FileUploadRequest = Static<typeof FileUploadRequestSchema>

export const FleetConnectorSchema = Type.Object(
  {
    connector_uuid: Type.Optional(Type.String({ format: 'uuid' })),
    name: Type.String(),
    enabled: Type.Optional(Type.Boolean()),
    component: Type.String({
      description: 'Get object component so that we know how to edit the object',
      readOnly: true,
    }),
    verbose_name: Type.String({ description: "Return object's verbose_name", readOnly: true }),
    verbose_name_plural: Type.String({
      description: "Return object's plural verbose_name",
      readOnly: true,
    }),
    meta_model_name: Type.String({ description: 'Return internal model name', readOnly: true }),
    url: Type.String({ format: 'uri', maxLength: 200 }),
    headers_mapping: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description:
            'Configure additional headers to be sent. Mapping should return a dictionary of key-value pairs',
        }),
        Type.Null(),
      ]),
    ),
    map_users: Type.Optional(Type.Boolean()),
    map_teams_access_group: Type.Optional(Type.Boolean()),
  },
  { ref: 'FleetConnector', description: 'FleetConnector Serializer' },
)

export type FleetConnector = Static<typeof FleetConnectorSchema>

export const FleetConnectorRequestSchema = Type.Object(
  {
    connector_uuid: Type.Optional(Type.String({ format: 'uuid' })),
    name: Type.String({ minLength: 1 }),
    enabled: Type.Optional(Type.Boolean()),
    url: Type.String({ format: 'uri', minLength: 1, maxLength: 200 }),
    token: Type.String({ minLength: 1, writeOnly: true }),
    headers_mapping: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description:
            'Configure additional headers to be sent. Mapping should return a dictionary of key-value pairs',
        }),
        Type.Null(),
      ]),
    ),
    map_users: Type.Optional(Type.Boolean()),
    map_teams_access_group: Type.Optional(Type.Boolean()),
  },
  { ref: 'FleetConnectorRequest', description: 'FleetConnector Serializer' },
)

export type FleetConnectorRequest = Static<typeof FleetConnectorRequestSchema>

export const FlowSchema = Type.Object(
  {
    pk: Type.String({ format: 'uuid', readOnly: true }),
    policybindingmodel_ptr_id: Type.String({ format: 'uuid', readOnly: true }),
    name: Type.String(),
    slug: Type.String({ pattern: '^[-a-zA-Z0-9_]+$', description: 'Visible in the URL.' }),
    title: Type.String({ description: 'Shown as the Title in Flow pages.' }),
    designation: FlowDesignationEnumSchema,
    background: Type.Optional(Type.String({ description: 'Background shown during execution' })),
    background_url: Type.String({
      description: 'Get the URL to the background image',
      readOnly: true,
    }),
    background_themed_urls: Type.Union([ThemedUrlsSchema, Type.Null()]),
    stages: Type.Array(Type.String({ format: 'uuid' }), { readOnly: true }),
    policies: Type.Array(Type.String({ format: 'uuid' }), { readOnly: true }),
    cache_count: Type.Integer({ description: 'Get count of cached flows', readOnly: true }),
    policy_engine_mode: Type.Optional(PolicyEngineModeSchema),
    compatibility_mode: Type.Optional(
      Type.Boolean({
        description:
          'Enable compatibility mode, increases compatibility with password managers on mobile devices.',
      }),
    ),
    export_url: Type.String({ description: 'Get export URL for flow', readOnly: true }),
    layout: Type.Optional(FlowLayoutEnumSchema),
    denied_action: Type.Optional(DeniedActionEnumSchema),
    authentication: Type.Optional(AuthenticationEnumSchema),
  },
  { ref: 'Flow', description: 'Flow Serializer' },
)

export type Flow = Static<typeof FlowSchema>

export const FrameChallengeResponseRequestSchema = Type.Object(
  { component: Type.Optional(Type.String({ minLength: 1, default: 'xak-flow-frame' })) },
  { ref: 'FrameChallengeResponseRequest', description: 'Base class for all challenge responses' },
)

export type FrameChallengeResponseRequest = Static<typeof FrameChallengeResponseRequestSchema>

export const IdentificationChallengeResponseRequestSchema = Type.Object(
  {
    component: Type.Optional(Type.String({ minLength: 1, default: 'ak-stage-identification' })),
    uid_field: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    password: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    captcha_token: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    passkey: Type.Optional(Type.Union([Type.Record(Type.String(), Type.Any()), Type.Null()])),
  },
  { ref: 'IdentificationChallengeResponseRequest', description: 'Identification challenge' },
)

export type IdentificationChallengeResponseRequest = Static<
  typeof IdentificationChallengeResponseRequestSchema
>

export const IframeLogoutChallengeResponseRequestSchema = Type.Object(
  { component: Type.Optional(Type.String({ minLength: 1, default: 'ak-provider-iframe-logout' })) },
  { ref: 'IframeLogoutChallengeResponseRequest', description: 'Response for iframe logout' },
)

export type IframeLogoutChallengeResponseRequest = Static<
  typeof IframeLogoutChallengeResponseRequestSchema
>

export const NativeLogoutChallengeResponseRequestSchema = Type.Object(
  {
    component: Type.Optional(
      Type.String({ minLength: 1, default: 'ak-provider-saml-native-logout' }),
    ),
  },
  {
    ref: 'NativeLogoutChallengeResponseRequest',
    description: 'Response for native browser logout',
  },
)

export type NativeLogoutChallengeResponseRequest = Static<
  typeof NativeLogoutChallengeResponseRequestSchema
>

export const OAuthDeviceCodeChallengeResponseRequestSchema = Type.Object(
  {
    component: Type.Optional(
      Type.String({ minLength: 1, default: 'ak-provider-oauth2-device-code' }),
    ),
    code: Type.String({ minLength: 1 }),
  },
  {
    ref: 'OAuthDeviceCodeChallengeResponseRequest',
    description: 'Response that includes the user-entered device code',
  },
)

export type OAuthDeviceCodeChallengeResponseRequest = Static<
  typeof OAuthDeviceCodeChallengeResponseRequestSchema
>

export const OAuthDeviceCodeFinishChallengeResponseRequestSchema = Type.Object(
  {
    component: Type.Optional(
      Type.String({ minLength: 1, default: 'ak-provider-oauth2-device-code-finish' }),
    ),
  },
  {
    ref: 'OAuthDeviceCodeFinishChallengeResponseRequest',
    description: 'Response that device has been authenticated and tab can be closed',
  },
)

export type OAuthDeviceCodeFinishChallengeResponseRequest = Static<
  typeof OAuthDeviceCodeFinishChallengeResponseRequestSchema
>

export const PasswordChallengeResponseRequestSchema = Type.Object(
  {
    component: Type.Optional(Type.String({ minLength: 1, default: 'ak-stage-password' })),
    password: Type.String({ minLength: 1 }),
  },
  { ref: 'PasswordChallengeResponseRequest', description: 'Password challenge response' },
)

export type PasswordChallengeResponseRequest = Static<typeof PasswordChallengeResponseRequestSchema>

export const PlexAuthenticationChallengeResponseRequestSchema = Type.Object(
  { component: Type.Optional(Type.String({ minLength: 1, default: 'ak-source-plex' })) },
  {
    ref: 'PlexAuthenticationChallengeResponseRequest',
    description: 'Pseudo class for plex response',
  },
)

export type PlexAuthenticationChallengeResponseRequest = Static<
  typeof PlexAuthenticationChallengeResponseRequestSchema
>

export const PromptChallengeResponseRequestSchema = Type.Object(
  { component: Type.Optional(Type.String({ minLength: 1, default: 'ak-stage-prompt' })) },
  {
    ref: 'PromptChallengeResponseRequest',
    additionalProperties: Type.Any(),
    description: 'Validate response, fields are dynamically created based\non the stage',
  },
)

export type PromptChallengeResponseRequest = Static<typeof PromptChallengeResponseRequestSchema>

export const RedirectChallengeResponseRequestSchema = Type.Object(
  {
    component: Type.Optional(Type.String({ minLength: 1, default: 'xak-flow-redirect' })),
    to: Type.String({ minLength: 1 }),
  },
  { ref: 'RedirectChallengeResponseRequest', description: 'Redirect challenge response' },
)

export type RedirectChallengeResponseRequest = Static<typeof RedirectChallengeResponseRequestSchema>

export const TelegramChallengeResponseRequestSchema = Type.Object(
  {
    id: Type.Integer(),
    first_name: Type.Optional(Type.String({ minLength: 1, maxLength: 255 })),
    last_name: Type.Optional(Type.String({ minLength: 1, maxLength: 255 })),
    username: Type.Optional(Type.String({ minLength: 1, maxLength: 255 })),
    photo_url: Type.Optional(Type.String({ format: 'uri', minLength: 1 })),
    auth_date: Type.Integer(),
    hash: Type.String({ minLength: 1, maxLength: 64 }),
    component: Type.Optional(Type.String({ minLength: 1, default: 'ak-source-telegram' })),
  },
  {
    ref: 'TelegramChallengeResponseRequest',
    description: 'Base class for all challenge responses',
  },
)

export type TelegramChallengeResponseRequest = Static<typeof TelegramChallengeResponseRequestSchema>

export const UserLoginChallengeResponseRequestSchema = Type.Object(
  {
    component: Type.Optional(Type.String({ minLength: 1, default: 'ak-stage-user-login' })),
    remember_me: Type.Boolean(),
  },
  { ref: 'UserLoginChallengeResponseRequest', description: 'User login challenge' },
)

export type UserLoginChallengeResponseRequest = Static<
  typeof UserLoginChallengeResponseRequestSchema
>

export const FlowChallengeResponseRequestSchema = Type.Union(
  [
    Type.Intersect([
      AppleChallengeResponseRequestSchema,
      Type.Object({ component: Type.Literal('ak-source-oauth-apple') }),
    ]),
    Type.Intersect([
      AuthenticatorDuoChallengeResponseRequestSchema,
      Type.Object({ component: Type.Literal('ak-stage-authenticator-duo') }),
    ]),
    Type.Intersect([
      AuthenticatorEmailChallengeResponseRequestSchema,
      Type.Object({ component: Type.Literal('ak-stage-authenticator-email') }),
    ]),
    Type.Intersect([
      AuthenticatorSMSChallengeResponseRequestSchema,
      Type.Object({ component: Type.Literal('ak-stage-authenticator-sms') }),
    ]),
    Type.Intersect([
      AuthenticatorStaticChallengeResponseRequestSchema,
      Type.Object({ component: Type.Literal('ak-stage-authenticator-static') }),
    ]),
    Type.Intersect([
      AuthenticatorTOTPChallengeResponseRequestSchema,
      Type.Object({ component: Type.Literal('ak-stage-authenticator-totp') }),
    ]),
    Type.Intersect([
      AuthenticatorValidationChallengeResponseRequestSchema,
      Type.Object({ component: Type.Literal('ak-stage-authenticator-validate') }),
    ]),
    Type.Intersect([
      AuthenticatorWebAuthnChallengeResponseRequestSchema,
      Type.Object({ component: Type.Literal('ak-stage-authenticator-webauthn') }),
    ]),
    Type.Intersect([
      AutoSubmitChallengeResponseRequestSchema,
      Type.Object({ component: Type.Literal('ak-stage-autosubmit') }),
    ]),
    Type.Intersect([
      CaptchaChallengeResponseRequestSchema,
      Type.Object({ component: Type.Literal('ak-stage-captcha') }),
    ]),
    Type.Intersect([
      ConsentChallengeResponseRequestSchema,
      Type.Object({ component: Type.Literal('ak-stage-consent') }),
    ]),
    Type.Intersect([
      DummyChallengeResponseRequestSchema,
      Type.Object({ component: Type.Literal('ak-stage-dummy') }),
    ]),
    Type.Intersect([
      EmailChallengeResponseRequestSchema,
      Type.Object({ component: Type.Literal('ak-stage-email') }),
    ]),
    Type.Intersect([
      EndpointAgentChallengeResponseRequestSchema,
      Type.Object({ component: Type.Literal('ak-stage-endpoint-agent') }),
    ]),
    Type.Intersect([
      FrameChallengeResponseRequestSchema,
      Type.Object({ component: Type.Literal('xak-flow-frame') }),
    ]),
    Type.Intersect([
      IdentificationChallengeResponseRequestSchema,
      Type.Object({ component: Type.Literal('ak-stage-identification') }),
    ]),
    Type.Intersect([
      IframeLogoutChallengeResponseRequestSchema,
      Type.Object({ component: Type.Literal('ak-provider-iframe-logout') }),
    ]),
    Type.Intersect([
      NativeLogoutChallengeResponseRequestSchema,
      Type.Object({ component: Type.Literal('ak-provider-saml-native-logout') }),
    ]),
    Type.Intersect([
      OAuthDeviceCodeChallengeResponseRequestSchema,
      Type.Object({ component: Type.Literal('ak-provider-oauth2-device-code') }),
    ]),
    Type.Intersect([
      OAuthDeviceCodeFinishChallengeResponseRequestSchema,
      Type.Object({ component: Type.Literal('ak-provider-oauth2-device-code-finish') }),
    ]),
    Type.Intersect([
      PasswordChallengeResponseRequestSchema,
      Type.Object({ component: Type.Literal('ak-stage-password') }),
    ]),
    Type.Intersect([
      PlexAuthenticationChallengeResponseRequestSchema,
      Type.Object({ component: Type.Literal('ak-source-plex') }),
    ]),
    Type.Intersect([
      PromptChallengeResponseRequestSchema,
      Type.Object({ component: Type.Literal('ak-stage-prompt') }),
    ]),
    Type.Intersect([
      RedirectChallengeResponseRequestSchema,
      Type.Object({ component: Type.Literal('xak-flow-redirect') }),
    ]),
    Type.Intersect([
      TelegramChallengeResponseRequestSchema,
      Type.Object({ component: Type.Literal('ak-source-telegram') }),
    ]),
    Type.Intersect([
      UserLoginChallengeResponseRequestSchema,
      Type.Object({ component: Type.Literal('ak-stage-user-login') }),
    ]),
  ],
  { ref: 'FlowChallengeResponseRequest' },
)

export type FlowChallengeResponseRequest = Static<typeof FlowChallengeResponseRequestSchema>

export const FlowDiagramSchema = Type.Object(
  {
    nodes: Type.Array(DiagramNodeSchema, { readOnly: true }),
    edges: Type.Array(DiagramEdgeSchema, { readOnly: true }),
  },
  {
    ref: 'FlowDiagram',
    description: "Base serializer class which doesn't implement create/update methods",
  },
)

export type FlowDiagram = Static<typeof FlowDiagramSchema>

export const StageSchema = Type.Object(
  {
    pk: Type.String({ format: 'uuid', readOnly: true }),
    name: Type.String(),
    component: Type.String({
      description: 'Get object type so that we know how to edit the object',
      readOnly: true,
    }),
    verbose_name: Type.String({ description: "Return object's verbose_name", readOnly: true }),
    verbose_name_plural: Type.String({
      description: "Return object's plural verbose_name",
      readOnly: true,
    }),
    meta_model_name: Type.String({ description: 'Return internal model name', readOnly: true }),
    flow_set: Type.Array(FlowSetSchema, { readOnly: true }),
  },
  { ref: 'Stage', description: 'Stage Serializer' },
)

export type Stage = Static<typeof StageSchema>

export const InvalidResponseActionEnumSchema = Type.Union(
  [Type.Literal('retry'), Type.Literal('restart'), Type.Literal('restart_with_context')],
  { ref: 'InvalidResponseActionEnum' },
)

export type InvalidResponseActionEnum = Static<typeof InvalidResponseActionEnumSchema>

export const FlowStageBindingSchema = Type.Object(
  {
    pk: Type.String({ format: 'uuid', readOnly: true }),
    policybindingmodel_ptr_id: Type.String({ format: 'uuid', readOnly: true }),
    target: Type.String({ format: 'uuid' }),
    stage: Type.String({ format: 'uuid' }),
    stage_obj: StageSchema,
    evaluate_on_plan: Type.Optional(
      Type.Boolean({ description: 'Evaluate policies during the Flow planning process.' }),
    ),
    re_evaluate_policies: Type.Optional(
      Type.Boolean({ description: 'Evaluate policies when the Stage is presented to the user.' }),
    ),
    order: Type.Integer({ minimum: -2147483648, maximum: 2147483647 }),
    policy_engine_mode: Type.Optional(PolicyEngineModeSchema),
    invalid_response_action: Type.Optional(InvalidResponseActionEnumSchema),
  },
  { ref: 'FlowStageBinding', description: 'FlowStageBinding Serializer' },
)

export type FlowStageBinding = Static<typeof FlowStageBindingSchema>

export const FlowInspectorPlanSchema = Type.Object(
  {
    current_stage: FlowStageBindingSchema,
    next_planned_stage: FlowStageBindingSchema,
    plan_context: Type.Record(Type.String(), Type.Any(), {
      description: "Get the plan's context, sanitized",
      readOnly: true,
    }),
    session_id: Type.String({ description: 'Get a unique session ID', readOnly: true }),
  },
  { ref: 'FlowInspectorPlan', description: 'Serializer for an active FlowPlan' },
)

export type FlowInspectorPlan = Static<typeof FlowInspectorPlanSchema>

export const FlowInspectionSchema = Type.Object(
  {
    plans: Type.Array(FlowInspectorPlanSchema),
    current_plan: Type.Optional(FlowInspectorPlanSchema),
    is_completed: Type.Boolean(),
  },
  { ref: 'FlowInspection', description: 'Serializer for inspect endpoint' },
)

export type FlowInspection = Static<typeof FlowInspectionSchema>

export const FlowRequestSchema = Type.Object(
  {
    name: Type.String({ minLength: 1 }),
    slug: Type.String({
      pattern: '^[-a-zA-Z0-9_]+$',
      minLength: 1,
      description: 'Visible in the URL.',
    }),
    title: Type.String({ minLength: 1, description: 'Shown as the Title in Flow pages.' }),
    designation: FlowDesignationEnumSchema,
    background: Type.Optional(Type.String({ description: 'Background shown during execution' })),
    policy_engine_mode: Type.Optional(PolicyEngineModeSchema),
    compatibility_mode: Type.Optional(
      Type.Boolean({
        description:
          'Enable compatibility mode, increases compatibility with password managers on mobile devices.',
      }),
    ),
    layout: Type.Optional(FlowLayoutEnumSchema),
    denied_action: Type.Optional(DeniedActionEnumSchema),
    authentication: Type.Optional(AuthenticationEnumSchema),
  },
  { ref: 'FlowRequest', description: 'Flow Serializer' },
)

export type FlowRequest = Static<typeof FlowRequestSchema>

export const FlowStageBindingRequestSchema = Type.Object(
  {
    target: Type.String({ format: 'uuid' }),
    stage: Type.String({ format: 'uuid' }),
    evaluate_on_plan: Type.Optional(
      Type.Boolean({ description: 'Evaluate policies during the Flow planning process.' }),
    ),
    re_evaluate_policies: Type.Optional(
      Type.Boolean({ description: 'Evaluate policies when the Stage is presented to the user.' }),
    ),
    order: Type.Integer({ minimum: -2147483648, maximum: 2147483647 }),
    policy_engine_mode: Type.Optional(PolicyEngineModeSchema),
    invalid_response_action: Type.Optional(InvalidResponseActionEnumSchema),
  },
  { ref: 'FlowStageBindingRequest', description: 'FlowStageBinding Serializer' },
)

export type FlowStageBindingRequest = Static<typeof FlowStageBindingRequestSchema>

export const ForceBindingEnumSchema = Type.Union(
  [
    Type.Literal('urn:oasis:names:tc:SAML:2.0:bindings:HTTP-POST'),
    Type.Literal('urn:oasis:names:tc:SAML:2.0:bindings:HTTP-Redirect'),
  ],
  { ref: 'ForceBindingEnum' },
)

export type ForceBindingEnum = Static<typeof ForceBindingEnumSchema>

export const FormatEnumSchema = Type.Union([Type.Literal('json'), Type.Literal('yaml')], {
  ref: 'FormatEnum',
})

export type FormatEnum = Static<typeof FormatEnumSchema>

export const GenericErrorSchema = Type.Object(
  { detail: Type.String(), code: Type.Optional(Type.String()) },
  { ref: 'GenericError', description: 'Generic API Error' },
)

export type GenericError = Static<typeof GenericErrorSchema>

export const GeoIPPolicySchema = Type.Object(
  {
    pk: Type.String({ format: 'uuid', readOnly: true }),
    name: Type.String(),
    execution_logging: Type.Optional(
      Type.Boolean({
        description:
          'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
      }),
    ),
    component: Type.String({
      description: 'Get object component so that we know how to edit the object',
      readOnly: true,
    }),
    verbose_name: Type.String({ description: "Return object's verbose_name", readOnly: true }),
    verbose_name_plural: Type.String({
      description: "Return object's plural verbose_name",
      readOnly: true,
    }),
    meta_model_name: Type.String({ description: 'Return internal model name', readOnly: true }),
    bound_to: Type.Integer({ description: 'Return objects policy is bound to', readOnly: true }),
    last_updated: Type.String({ format: 'date-time', readOnly: true }),
    created: Type.String({ format: 'date-time', readOnly: true }),
    asns: Type.Optional(Type.Array(Type.Integer({ minimum: -2147483648, maximum: 2147483647 }))),
    countries: Type.Array(CountryCodeEnumSchema, { maxItems: 249 }),
    countries_obj: Type.Array(
      Type.Object({ code: Type.String({ minLength: 2, maxLength: 2 }), name: Type.String() }),
      { readOnly: true },
    ),
    check_history_distance: Type.Optional(Type.Boolean()),
    history_max_distance_km: Type.Optional(
      Type.Integer({ minimum: 0, maximum: 9223372036854776000 }),
    ),
    distance_tolerance_km: Type.Optional(Type.Integer({ minimum: 0, maximum: 2147483647 })),
    history_login_count: Type.Optional(Type.Integer({ minimum: 0, maximum: 2147483647 })),
    check_impossible_travel: Type.Optional(Type.Boolean()),
    impossible_tolerance_km: Type.Optional(Type.Integer({ minimum: 0, maximum: 2147483647 })),
  },
  { ref: 'GeoIPPolicy', description: 'GeoIP Policy Serializer' },
)

export type GeoIPPolicy = Static<typeof GeoIPPolicySchema>

export const GeoIPPolicyRequestSchema = Type.Object(
  {
    name: Type.String({ minLength: 1 }),
    execution_logging: Type.Optional(
      Type.Boolean({
        description:
          'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
      }),
    ),
    asns: Type.Optional(Type.Array(Type.Integer({ minimum: -2147483648, maximum: 2147483647 }))),
    countries: Type.Array(CountryCodeEnumSchema, { maxItems: 249 }),
    check_history_distance: Type.Optional(Type.Boolean()),
    history_max_distance_km: Type.Optional(
      Type.Integer({ minimum: 0, maximum: 9223372036854776000 }),
    ),
    distance_tolerance_km: Type.Optional(Type.Integer({ minimum: 0, maximum: 2147483647 })),
    history_login_count: Type.Optional(Type.Integer({ minimum: 0, maximum: 2147483647 })),
    check_impossible_travel: Type.Optional(Type.Boolean()),
    impossible_tolerance_km: Type.Optional(Type.Integer({ minimum: 0, maximum: 2147483647 })),
  },
  { ref: 'GeoIPPolicyRequest', description: 'GeoIP Policy Serializer' },
)

export type GeoIPPolicyRequest = Static<typeof GeoIPPolicyRequestSchema>

export const GeoipBindingEnumSchema = Type.Union(
  [
    Type.Literal('no_binding'),
    Type.Literal('bind_continent'),
    Type.Literal('bind_continent_country'),
    Type.Literal('bind_continent_country_city'),
  ],
  { ref: 'GeoipBindingEnum' },
)

export type GeoipBindingEnum = Static<typeof GeoipBindingEnumSchema>

export const GlobalTaskStatusSchema = Type.Object(
  {
    queued: Type.Integer({ readOnly: true }),
    consumed: Type.Integer({ readOnly: true }),
    preprocess: Type.Integer({ readOnly: true }),
    running: Type.Integer({ readOnly: true }),
    postprocess: Type.Integer({ readOnly: true }),
    rejected: Type.Integer({ readOnly: true }),
    done: Type.Integer({ readOnly: true }),
    info: Type.Integer({ readOnly: true }),
    warning: Type.Integer({ readOnly: true }),
    error: Type.Integer({ readOnly: true }),
  },
  { ref: 'GlobalTaskStatus' },
)

export type GlobalTaskStatus = Static<typeof GlobalTaskStatusSchema>

export const GoogleChromeConnectorSchema = Type.Object(
  {
    connector_uuid: Type.Optional(Type.String({ format: 'uuid' })),
    name: Type.String(),
    enabled: Type.Optional(Type.Boolean()),
    component: Type.String({
      description: 'Get object component so that we know how to edit the object',
      readOnly: true,
    }),
    verbose_name: Type.String({ description: "Return object's verbose_name", readOnly: true }),
    verbose_name_plural: Type.String({
      description: "Return object's plural verbose_name",
      readOnly: true,
    }),
    meta_model_name: Type.String({ description: 'Return internal model name', readOnly: true }),
    credentials: Type.Record(Type.String(), Type.Any()),
    chrome_url: Type.Union([
      Type.String({
        description: 'Full URL to be used in Google Workspace configuration',
        readOnly: true,
      }),
      Type.Null(),
    ]),
  },
  { ref: 'GoogleChromeConnector', description: 'GoogleChromeConnector Serializer' },
)

export type GoogleChromeConnector = Static<typeof GoogleChromeConnectorSchema>

export const GoogleChromeConnectorRequestSchema = Type.Object(
  {
    connector_uuid: Type.Optional(Type.String({ format: 'uuid' })),
    name: Type.String({ minLength: 1 }),
    enabled: Type.Optional(Type.Boolean()),
    credentials: Type.Record(Type.String(), Type.Any()),
  },
  { ref: 'GoogleChromeConnectorRequest', description: 'GoogleChromeConnector Serializer' },
)

export type GoogleChromeConnectorRequest = Static<typeof GoogleChromeConnectorRequestSchema>

export const GoogleEndpointDeviceSchema = Type.Object(
  {
    pk: Type.Optional(Type.String({ format: 'uuid' })),
    name: Type.String({ maxLength: 64, description: 'The human-readable name of this device.' }),
  },
  { ref: 'GoogleEndpointDevice', description: 'Serializer for Endpoint authenticator devices' },
)

export type GoogleEndpointDevice = Static<typeof GoogleEndpointDeviceSchema>

export const GoogleEndpointDeviceRequestSchema = Type.Object(
  {
    pk: Type.Optional(Type.String({ format: 'uuid' })),
    name: Type.String({
      minLength: 1,
      maxLength: 64,
      description: 'The human-readable name of this device.',
    }),
  },
  {
    ref: 'GoogleEndpointDeviceRequest',
    description: 'Serializer for Endpoint authenticator devices',
  },
)

export type GoogleEndpointDeviceRequest = Static<typeof GoogleEndpointDeviceRequestSchema>

export const OutgoingSyncDeleteActionSchema = Type.Union(
  [Type.Literal('do_nothing'), Type.Literal('delete'), Type.Literal('suspend')],
  { ref: 'OutgoingSyncDeleteAction' },
)

export type OutgoingSyncDeleteAction = Static<typeof OutgoingSyncDeleteActionSchema>

export const GoogleWorkspaceProviderSchema = Type.Object(
  {
    pk: Type.Integer({ readOnly: true }),
    name: Type.String(),
    property_mappings: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
    property_mappings_group: Type.Optional(
      Type.Array(Type.String({ format: 'uuid' }), {
        description: 'Property mappings used for group creation/updating.',
      }),
    ),
    component: Type.String({
      description: 'Get object component so that we know how to edit the object',
      readOnly: true,
    }),
    assigned_backchannel_application_slug: Type.Union([
      Type.String({ description: 'Internal application name, used in URLs.', readOnly: true }),
      Type.Null(),
    ]),
    assigned_backchannel_application_name: Type.Union([
      Type.String({ description: "Application's display Name.", readOnly: true }),
      Type.Null(),
    ]),
    verbose_name: Type.String({ description: "Return object's verbose_name", readOnly: true }),
    verbose_name_plural: Type.String({
      description: "Return object's plural verbose_name",
      readOnly: true,
    }),
    meta_model_name: Type.String({ description: 'Return internal model name', readOnly: true }),
    delegated_subject: Type.String({ format: 'email', maxLength: 254 }),
    credentials: Type.Record(Type.String(), Type.Any()),
    scopes: Type.Optional(Type.String()),
    exclude_users_service_account: Type.Optional(Type.Boolean()),
    group_filters: Type.Optional(
      Type.Array(Type.String({ format: 'uuid' }), {
        description: 'Group filters used to define sync-scope for groups.',
      }),
    ),
    user_delete_action: Type.Optional(OutgoingSyncDeleteActionSchema),
    group_delete_action: Type.Optional(OutgoingSyncDeleteActionSchema),
    default_group_email_domain: Type.String(),
    sync_page_size: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 2147483647,
        description: 'Controls the number of objects synced in a single task',
      }),
    ),
    sync_page_timeout: Type.Optional(
      Type.String({ description: 'Timeout for synchronization of a single page' }),
    ),
    dry_run: Type.Optional(
      Type.Boolean({
        description:
          'When enabled, provider will not modify or create objects in the remote system.',
      }),
    ),
    discovery_enabled: Type.Optional(
      Type.Boolean({
        description:
          'When enabled, authentik will attempt to discover existing resources in the remote system.',
      }),
    ),
  },
  { ref: 'GoogleWorkspaceProvider', description: 'GoogleWorkspaceProvider Serializer' },
)

export type GoogleWorkspaceProvider = Static<typeof GoogleWorkspaceProviderSchema>

export const GoogleWorkspaceProviderGroupSchema = Type.Object(
  {
    id: Type.String({ format: 'uuid', readOnly: true }),
    google_id: Type.String(),
    group: Type.String({ format: 'uuid' }),
    group_obj: PartialGroupSchema,
    provider: Type.Integer(),
    attributes: Type.Record(Type.String(), Type.Any(), { readOnly: true }),
  },
  { ref: 'GoogleWorkspaceProviderGroup', description: 'GoogleWorkspaceProviderGroup Serializer' },
)

export type GoogleWorkspaceProviderGroup = Static<typeof GoogleWorkspaceProviderGroupSchema>

export const GoogleWorkspaceProviderGroupRequestSchema = Type.Object(
  {
    google_id: Type.String({ minLength: 1 }),
    group: Type.String({ format: 'uuid' }),
    provider: Type.Integer(),
  },
  {
    ref: 'GoogleWorkspaceProviderGroupRequest',
    description: 'GoogleWorkspaceProviderGroup Serializer',
  },
)

export type GoogleWorkspaceProviderGroupRequest = Static<
  typeof GoogleWorkspaceProviderGroupRequestSchema
>

export const GoogleWorkspaceProviderMappingSchema = Type.Object(
  {
    pk: Type.String({ format: 'uuid', readOnly: true }),
    managed: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
        }),
        Type.Null(),
      ]),
    ),
    name: Type.String(),
    expression: Type.String(),
    component: Type.String({
      description: "Get object's component so that we know how to edit the object",
      readOnly: true,
    }),
    verbose_name: Type.String({ description: "Return object's verbose_name", readOnly: true }),
    verbose_name_plural: Type.String({
      description: "Return object's plural verbose_name",
      readOnly: true,
    }),
    meta_model_name: Type.String({ description: 'Return internal model name', readOnly: true }),
  },
  {
    ref: 'GoogleWorkspaceProviderMapping',
    description: 'GoogleWorkspaceProviderMapping Serializer',
  },
)

export type GoogleWorkspaceProviderMapping = Static<typeof GoogleWorkspaceProviderMappingSchema>

export const GoogleWorkspaceProviderMappingRequestSchema = Type.Object(
  {
    managed: Type.Optional(
      Type.Union([
        Type.String({
          minLength: 1,
          description:
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
        }),
        Type.Null(),
      ]),
    ),
    name: Type.String({ minLength: 1 }),
    expression: Type.String({ minLength: 1 }),
  },
  {
    ref: 'GoogleWorkspaceProviderMappingRequest',
    description: 'GoogleWorkspaceProviderMapping Serializer',
  },
)

export type GoogleWorkspaceProviderMappingRequest = Static<
  typeof GoogleWorkspaceProviderMappingRequestSchema
>

export const GoogleWorkspaceProviderRequestSchema = Type.Object(
  {
    name: Type.String({ minLength: 1 }),
    property_mappings: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
    property_mappings_group: Type.Optional(
      Type.Array(Type.String({ format: 'uuid' }), {
        description: 'Property mappings used for group creation/updating.',
      }),
    ),
    delegated_subject: Type.String({ format: 'email', minLength: 1, maxLength: 254 }),
    credentials: Type.Record(Type.String(), Type.Any()),
    scopes: Type.Optional(Type.String({ minLength: 1 })),
    exclude_users_service_account: Type.Optional(Type.Boolean()),
    group_filters: Type.Optional(
      Type.Array(Type.String({ format: 'uuid' }), {
        description: 'Group filters used to define sync-scope for groups.',
      }),
    ),
    user_delete_action: Type.Optional(OutgoingSyncDeleteActionSchema),
    group_delete_action: Type.Optional(OutgoingSyncDeleteActionSchema),
    default_group_email_domain: Type.String({ minLength: 1 }),
    sync_page_size: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 2147483647,
        description: 'Controls the number of objects synced in a single task',
      }),
    ),
    sync_page_timeout: Type.Optional(
      Type.String({ minLength: 1, description: 'Timeout for synchronization of a single page' }),
    ),
    dry_run: Type.Optional(
      Type.Boolean({
        description:
          'When enabled, provider will not modify or create objects in the remote system.',
      }),
    ),
    discovery_enabled: Type.Optional(
      Type.Boolean({
        description:
          'When enabled, authentik will attempt to discover existing resources in the remote system.',
      }),
    ),
  },
  { ref: 'GoogleWorkspaceProviderRequest', description: 'GoogleWorkspaceProvider Serializer' },
)

export type GoogleWorkspaceProviderRequest = Static<typeof GoogleWorkspaceProviderRequestSchema>

export const GoogleWorkspaceProviderUserSchema = Type.Object(
  {
    id: Type.String({ format: 'uuid', readOnly: true }),
    google_id: Type.String(),
    user: Type.Integer(),
    user_obj: PartialUserSchema,
    provider: Type.Integer(),
    attributes: Type.Record(Type.String(), Type.Any(), { readOnly: true }),
  },
  { ref: 'GoogleWorkspaceProviderUser', description: 'GoogleWorkspaceProviderUser Serializer' },
)

export type GoogleWorkspaceProviderUser = Static<typeof GoogleWorkspaceProviderUserSchema>

export const GoogleWorkspaceProviderUserRequestSchema = Type.Object(
  { google_id: Type.String({ minLength: 1 }), user: Type.Integer(), provider: Type.Integer() },
  {
    ref: 'GoogleWorkspaceProviderUserRequest',
    description: 'GoogleWorkspaceProviderUser Serializer',
  },
)

export type GoogleWorkspaceProviderUserRequest = Static<
  typeof GoogleWorkspaceProviderUserRequestSchema
>

export const GrantRequestCreateRequestSchema = Type.Object(
  {
    pbms: Type.Array(Type.String({ format: 'uuid' })),
    expiry: Type.Optional(
      Type.String({
        description:
          "Optional override for how long the grant should last once approved. Clamped to the granting rule binding(s)' expiry_granted_max.",
      }),
    ),
  },
  {
    ref: 'GrantRequestCreateRequest',
    description: "Base serializer class which doesn't implement create/update methods",
  },
)

export type GrantRequestCreateRequest = Static<typeof GrantRequestCreateRequestSchema>

export const GrantTypeEnumSchema = Type.Union(
  [
    Type.Literal('authorization_code'),
    Type.Literal('implicit'),
    Type.Literal('hybrid'),
    Type.Literal('refresh_token'),
    Type.Literal('client_credentials'),
    Type.Literal('password'),
    Type.Literal('urn:ietf:params:oauth:grant-type:device_code'),
    Type.Literal('urn:ietf:params:oauth:grant-type:token-exchange'),
  ],
  { ref: 'GrantTypeEnum' },
)

export type GrantTypeEnum = Static<typeof GrantTypeEnumSchema>

export const RelatedGroupSchema = Type.Object(
  {
    pk: Type.String({ format: 'uuid', readOnly: true }),
    name: Type.String(),
    is_superuser: Type.Optional(
      Type.Boolean({ description: 'Users added to this group will be superusers.' }),
    ),
    attributes: Type.Optional(Type.Record(Type.String(), Type.Any())),
    group_uuid: Type.String({ format: 'uuid', readOnly: true }),
  },
  {
    ref: 'RelatedGroup',
    description: 'Stripped down group serializer to show relevant children/parents for groups',
  },
)

export type RelatedGroup = Static<typeof RelatedGroupSchema>

export const GroupSchema = Type.Object(
  {
    pk: Type.String({ format: 'uuid', readOnly: true }),
    num_pk: Type.Integer({ readOnly: true }),
    name: Type.String(),
    is_superuser: Type.Optional(
      Type.Boolean({ description: 'Users added to this group will be superusers.' }),
    ),
    parents: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
    parents_obj: Type.Union([Type.Array(RelatedGroupSchema, { readOnly: true }), Type.Null()]),
    users: Type.Optional(Type.Array(Type.Integer())),
    users_obj: Type.Union([Type.Array(PartialUserSchema, { readOnly: true }), Type.Null()]),
    attributes: Type.Optional(Type.Record(Type.String(), Type.Any())),
    roles: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
    roles_obj: Type.Array(RoleSchema, { readOnly: true }),
    inherited_roles_obj: Type.Union([Type.Array(RoleSchema, { readOnly: true }), Type.Null()]),
    children: Type.Array(Type.String({ format: 'uuid' }), { readOnly: true }),
    children_obj: Type.Union([Type.Array(RelatedGroupSchema, { readOnly: true }), Type.Null()]),
  },
  { ref: 'Group', description: 'Group Serializer' },
)

export type Group = Static<typeof GroupSchema>

export const UserMatchingModeEnumSchema = Type.Union(
  [
    Type.Literal('identifier'),
    Type.Literal('email_link'),
    Type.Literal('email_deny'),
    Type.Literal('username_link'),
    Type.Literal('username_deny'),
  ],
  { ref: 'UserMatchingModeEnum' },
)

export type UserMatchingModeEnum = Static<typeof UserMatchingModeEnumSchema>

export const SourceSchema = Type.Object(
  {
    pk: Type.String({ format: 'uuid', readOnly: true }),
    name: Type.String({ description: "Source's display Name." }),
    slug: Type.String({
      pattern: '^[-a-zA-Z0-9_]+$',
      description: 'Internal source name, used in URLs.',
    }),
    enabled: Type.Optional(Type.Boolean()),
    promoted: Type.Optional(
      Type.Boolean({
        description:
          'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
      }),
    ),
    authentication_flow: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'Flow to use when authenticating existing users.',
        }),
        Type.Null(),
      ]),
    ),
    enrollment_flow: Type.Optional(
      Type.Union([
        Type.String({ format: 'uuid', description: 'Flow to use when enrolling new users.' }),
        Type.Null(),
      ]),
    ),
    user_property_mappings: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
    group_property_mappings: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
    component: Type.String({
      description: 'Get object component so that we know how to edit the object',
      readOnly: true,
    }),
    verbose_name: Type.String({ description: "Return object's verbose_name", readOnly: true }),
    verbose_name_plural: Type.String({
      description: "Return object's plural verbose_name",
      readOnly: true,
    }),
    meta_model_name: Type.String({ description: 'Return internal model name', readOnly: true }),
    policy_engine_mode: Type.Optional(PolicyEngineModeSchema),
    user_matching_mode: Type.Optional(UserMatchingModeEnumSchema),
    managed: Type.Union([
      Type.String({
        description:
          'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
        readOnly: true,
      }),
      Type.Null(),
    ]),
    user_path_template: Type.Optional(Type.String()),
    icon: Type.Optional(Type.String()),
    icon_url: Type.Union([
      Type.String({ description: 'Get the URL to the source icon', readOnly: true }),
      Type.Null(),
    ]),
    icon_themed_urls: Type.Union([ThemedUrlsSchema, Type.Null()]),
  },
  { ref: 'Source', description: 'Source Serializer' },
)

export type Source = Static<typeof SourceSchema>

export const GroupKerberosSourceConnectionSchema = Type.Object(
  {
    pk: Type.Integer({ readOnly: true }),
    group: Type.String({ format: 'uuid', readOnly: true }),
    source: Type.String({ format: 'uuid' }),
    source_obj: SourceSchema,
    identifier: Type.String(),
    created: Type.String({ format: 'date-time', readOnly: true }),
    last_updated: Type.String({ format: 'date-time', readOnly: true }),
  },
  { ref: 'GroupKerberosSourceConnection', description: 'Group Source Connection' },
)

export type GroupKerberosSourceConnection = Static<typeof GroupKerberosSourceConnectionSchema>

export const GroupKerberosSourceConnectionRequestSchema = Type.Object(
  { source: Type.String({ format: 'uuid' }), identifier: Type.String({ minLength: 1 }) },
  { ref: 'GroupKerberosSourceConnectionRequest', description: 'Group Source Connection' },
)

export type GroupKerberosSourceConnectionRequest = Static<
  typeof GroupKerberosSourceConnectionRequestSchema
>

export const GroupLDAPSourceConnectionSchema = Type.Object(
  {
    pk: Type.Integer({ readOnly: true }),
    group: Type.String({ format: 'uuid', readOnly: true }),
    source: Type.String({ format: 'uuid' }),
    source_obj: SourceSchema,
    identifier: Type.String(),
    created: Type.String({ format: 'date-time', readOnly: true }),
    last_updated: Type.String({ format: 'date-time', readOnly: true }),
    group_obj: PartialGroupSchema,
  },
  { ref: 'GroupLDAPSourceConnection', description: 'Group Source Connection' },
)

export type GroupLDAPSourceConnection = Static<typeof GroupLDAPSourceConnectionSchema>

export const GroupLDAPSourceConnectionRequestSchema = Type.Object(
  { source: Type.String({ format: 'uuid' }), identifier: Type.String({ minLength: 1 }) },
  { ref: 'GroupLDAPSourceConnectionRequest', description: 'Group Source Connection' },
)

export type GroupLDAPSourceConnectionRequest = Static<typeof GroupLDAPSourceConnectionRequestSchema>

export const GroupMatchingModeEnumSchema = Type.Union(
  [Type.Literal('identifier'), Type.Literal('name_link'), Type.Literal('name_deny')],
  { ref: 'GroupMatchingModeEnum' },
)

export type GroupMatchingModeEnum = Static<typeof GroupMatchingModeEnumSchema>

export const GroupOAuthSourceConnectionSchema = Type.Object(
  {
    pk: Type.Integer({ readOnly: true }),
    group: Type.String({ format: 'uuid', readOnly: true }),
    source: Type.String({ format: 'uuid' }),
    source_obj: SourceSchema,
    identifier: Type.String(),
    created: Type.String({ format: 'date-time', readOnly: true }),
    last_updated: Type.String({ format: 'date-time', readOnly: true }),
  },
  { ref: 'GroupOAuthSourceConnection', description: 'Group Source Connection' },
)

export type GroupOAuthSourceConnection = Static<typeof GroupOAuthSourceConnectionSchema>

export const GroupOAuthSourceConnectionRequestSchema = Type.Object(
  { source: Type.String({ format: 'uuid' }), identifier: Type.String({ minLength: 1 }) },
  { ref: 'GroupOAuthSourceConnectionRequest', description: 'Group Source Connection' },
)

export type GroupOAuthSourceConnectionRequest = Static<
  typeof GroupOAuthSourceConnectionRequestSchema
>

export const GroupPlexSourceConnectionSchema = Type.Object(
  {
    pk: Type.Integer({ readOnly: true }),
    group: Type.String({ format: 'uuid', readOnly: true }),
    source: Type.String({ format: 'uuid' }),
    source_obj: SourceSchema,
    identifier: Type.String(),
    created: Type.String({ format: 'date-time', readOnly: true }),
    last_updated: Type.String({ format: 'date-time', readOnly: true }),
  },
  { ref: 'GroupPlexSourceConnection', description: 'Group Source Connection' },
)

export type GroupPlexSourceConnection = Static<typeof GroupPlexSourceConnectionSchema>

export const GroupPlexSourceConnectionRequestSchema = Type.Object(
  { source: Type.String({ format: 'uuid' }), identifier: Type.String({ minLength: 1 }) },
  { ref: 'GroupPlexSourceConnectionRequest', description: 'Group Source Connection' },
)

export type GroupPlexSourceConnectionRequest = Static<typeof GroupPlexSourceConnectionRequestSchema>

export const GroupRequestSchema = Type.Object(
  {
    name: Type.String({ minLength: 1 }),
    is_superuser: Type.Optional(
      Type.Boolean({ description: 'Users added to this group will be superusers.' }),
    ),
    parents: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
    users: Type.Optional(Type.Array(Type.Integer())),
    attributes: Type.Optional(Type.Record(Type.String(), Type.Any())),
    roles: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
  },
  { ref: 'GroupRequest', description: 'Group Serializer' },
)

export type GroupRequest = Static<typeof GroupRequestSchema>

export const GroupSAMLSourceConnectionSchema = Type.Object(
  {
    pk: Type.Integer({ readOnly: true }),
    group: Type.String({ format: 'uuid', readOnly: true }),
    source: Type.String({ format: 'uuid' }),
    source_obj: SourceSchema,
    identifier: Type.String(),
    created: Type.String({ format: 'date-time', readOnly: true }),
    last_updated: Type.String({ format: 'date-time', readOnly: true }),
  },
  { ref: 'GroupSAMLSourceConnection', description: 'Group Source Connection' },
)

export type GroupSAMLSourceConnection = Static<typeof GroupSAMLSourceConnectionSchema>

export const GroupSAMLSourceConnectionRequestSchema = Type.Object(
  { source: Type.String({ format: 'uuid' }), identifier: Type.String({ minLength: 1 }) },
  { ref: 'GroupSAMLSourceConnectionRequest', description: 'Group Source Connection' },
)

export type GroupSAMLSourceConnectionRequest = Static<typeof GroupSAMLSourceConnectionRequestSchema>

export const GroupSourceConnectionSchema = Type.Object(
  {
    pk: Type.Integer({ readOnly: true }),
    group: Type.String({ format: 'uuid', readOnly: true }),
    source: Type.String({ format: 'uuid' }),
    source_obj: SourceSchema,
    identifier: Type.String(),
    created: Type.String({ format: 'date-time', readOnly: true }),
    last_updated: Type.String({ format: 'date-time', readOnly: true }),
  },
  { ref: 'GroupSourceConnection', description: 'Group Source Connection' },
)

export type GroupSourceConnection = Static<typeof GroupSourceConnectionSchema>

export const GroupSourceConnectionRequestSchema = Type.Object(
  { source: Type.String({ format: 'uuid' }), identifier: Type.String({ minLength: 1 }) },
  { ref: 'GroupSourceConnectionRequest', description: 'Group Source Connection' },
)

export type GroupSourceConnectionRequest = Static<typeof GroupSourceConnectionRequestSchema>

export const GroupTelegramSourceConnectionSchema = Type.Object(
  {
    pk: Type.Integer({ readOnly: true }),
    group: Type.String({ format: 'uuid', readOnly: true }),
    source: Type.String({ format: 'uuid' }),
    source_obj: SourceSchema,
    identifier: Type.String(),
    created: Type.String({ format: 'date-time', readOnly: true }),
    last_updated: Type.String({ format: 'date-time', readOnly: true }),
  },
  { ref: 'GroupTelegramSourceConnection', description: 'Group Source Connection' },
)

export type GroupTelegramSourceConnection = Static<typeof GroupTelegramSourceConnectionSchema>

export const GroupTelegramSourceConnectionRequestSchema = Type.Object(
  { source: Type.String({ format: 'uuid' }), identifier: Type.String({ minLength: 1 }) },
  { ref: 'GroupTelegramSourceConnectionRequest', description: 'Group Source Connection' },
)

export type GroupTelegramSourceConnectionRequest = Static<
  typeof GroupTelegramSourceConnectionRequestSchema
>

export const UserFieldsEnumSchema = Type.Union(
  [Type.Literal('email'), Type.Literal('username'), Type.Literal('upn')],
  { ref: 'UserFieldsEnum' },
)

export type UserFieldsEnum = Static<typeof UserFieldsEnumSchema>

export const IdentificationStageSchema = Type.Object(
  {
    pk: Type.String({ format: 'uuid', readOnly: true }),
    name: Type.String(),
    component: Type.String({
      description: 'Get object type so that we know how to edit the object',
      readOnly: true,
    }),
    verbose_name: Type.String({ description: "Return object's verbose_name", readOnly: true }),
    verbose_name_plural: Type.String({
      description: "Return object's plural verbose_name",
      readOnly: true,
    }),
    meta_model_name: Type.String({ description: 'Return internal model name', readOnly: true }),
    flow_set: Type.Array(FlowSetSchema, { readOnly: true }),
    user_fields: Type.Optional(
      Type.Array(UserFieldsEnumSchema, {
        description:
          'Fields of the user object to match against. (Hold shift to select multiple options)',
      }),
    ),
    password_stage: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description:
            'When set, shows a password field, instead of showing the password field as separate step.',
        }),
        Type.Null(),
      ]),
    ),
    captcha_stage: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description:
            'When set, adds functionality exactly like a Captcha stage, but baked into the Identification stage.',
        }),
        Type.Null(),
      ]),
    ),
    case_insensitive_matching: Type.Optional(
      Type.Boolean({
        description: 'When enabled, user fields are matched regardless of their casing.',
      }),
    ),
    show_matched_user: Type.Optional(
      Type.Boolean({
        description:
          "When a valid username/email has been entered, and this option is enabled, the user's username and avatar will be shown. Otherwise, the text that the user entered will be shown",
      }),
    ),
    enrollment_flow: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'Optional enrollment flow, which is linked at the bottom of the page.',
        }),
        Type.Null(),
      ]),
    ),
    recovery_flow: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'Optional recovery flow, which is linked at the bottom of the page.',
        }),
        Type.Null(),
      ]),
    ),
    passwordless_flow: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'Optional passwordless flow, which is linked at the bottom of the page.',
        }),
        Type.Null(),
      ]),
    ),
    sources: Type.Optional(
      Type.Array(Type.String({ format: 'uuid' }), {
        description: 'Specify which sources should be shown.',
      }),
    ),
    show_source_labels: Type.Optional(Type.Boolean()),
    pretend_user_exists: Type.Optional(
      Type.Boolean({
        description:
          'When enabled, the stage will succeed and continue even when incorrect user info is entered.',
      }),
    ),
    enable_remember_me: Type.Optional(
      Type.Boolean({
        description:
          "Show the user the 'Remember me on this device' toggle, allowing repeat users to skip straight to entering their password.",
      }),
    ),
    webauthn_stage: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description:
            'When set, and conditional WebAuthn is available, allow the user to use their passkey as a first factor.',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'IdentificationStage', description: 'IdentificationStage Serializer' },
)

export type IdentificationStage = Static<typeof IdentificationStageSchema>

export const IdentificationStageRequestSchema = Type.Object(
  {
    name: Type.String({ minLength: 1 }),
    user_fields: Type.Optional(
      Type.Array(UserFieldsEnumSchema, {
        description:
          'Fields of the user object to match against. (Hold shift to select multiple options)',
      }),
    ),
    password_stage: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description:
            'When set, shows a password field, instead of showing the password field as separate step.',
        }),
        Type.Null(),
      ]),
    ),
    captcha_stage: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description:
            'When set, adds functionality exactly like a Captcha stage, but baked into the Identification stage.',
        }),
        Type.Null(),
      ]),
    ),
    case_insensitive_matching: Type.Optional(
      Type.Boolean({
        description: 'When enabled, user fields are matched regardless of their casing.',
      }),
    ),
    show_matched_user: Type.Optional(
      Type.Boolean({
        description:
          "When a valid username/email has been entered, and this option is enabled, the user's username and avatar will be shown. Otherwise, the text that the user entered will be shown",
      }),
    ),
    enrollment_flow: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'Optional enrollment flow, which is linked at the bottom of the page.',
        }),
        Type.Null(),
      ]),
    ),
    recovery_flow: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'Optional recovery flow, which is linked at the bottom of the page.',
        }),
        Type.Null(),
      ]),
    ),
    passwordless_flow: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'Optional passwordless flow, which is linked at the bottom of the page.',
        }),
        Type.Null(),
      ]),
    ),
    sources: Type.Optional(
      Type.Array(Type.String({ format: 'uuid' }), {
        description: 'Specify which sources should be shown.',
      }),
    ),
    show_source_labels: Type.Optional(Type.Boolean()),
    pretend_user_exists: Type.Optional(
      Type.Boolean({
        description:
          'When enabled, the stage will succeed and continue even when incorrect user info is entered.',
      }),
    ),
    enable_remember_me: Type.Optional(
      Type.Boolean({
        description:
          "Show the user the 'Remember me on this device' toggle, allowing repeat users to skip straight to entering their password.",
      }),
    ),
    webauthn_stage: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description:
            'When set, and conditional WebAuthn is available, allow the user to use their passkey as a first factor.',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'IdentificationStageRequest', description: 'IdentificationStage Serializer' },
)

export type IdentificationStageRequest = Static<typeof IdentificationStageRequestSchema>

export const ImpersonationRequestSchema = Type.Object(
  { reason: Type.String({ minLength: 1 }) },
  { ref: 'ImpersonationRequest' },
)

export type ImpersonationRequest = Static<typeof ImpersonationRequestSchema>

export const PermissionSchema = Type.Object(
  {
    id: Type.Integer({ readOnly: true }),
    name: Type.String({ maxLength: 255 }),
    codename: Type.String({ maxLength: 100 }),
    model: Type.String({ readOnly: true }),
    app_label: Type.String({ readOnly: true }),
    app_label_verbose: Type.String({ description: 'Human-readable app label', readOnly: true }),
    model_verbose: Type.String({ description: 'Human-readable model name', readOnly: true }),
  },
  { ref: 'Permission', description: 'Global permission' },
)

export type Permission = Static<typeof PermissionSchema>

export const InitialPermissionsSchema = Type.Object(
  {
    pk: Type.Integer({ readOnly: true }),
    name: Type.String({ maxLength: 150 }),
    role: Type.String({ format: 'uuid' }),
    permissions: Type.Optional(Type.Array(Type.Integer())),
    permissions_obj: Type.Array(PermissionSchema, { readOnly: true }),
  },
  { ref: 'InitialPermissions', description: 'InitialPermissions serializer' },
)

export type InitialPermissions = Static<typeof InitialPermissionsSchema>

export const InitialPermissionsRequestSchema = Type.Object(
  {
    name: Type.String({ minLength: 1, maxLength: 150 }),
    role: Type.String({ format: 'uuid' }),
    permissions: Type.Optional(Type.Array(Type.Integer())),
  },
  { ref: 'InitialPermissionsRequest', description: 'InitialPermissions serializer' },
)

export type InitialPermissionsRequest = Static<typeof InitialPermissionsRequestSchema>

export const InstallIDSchema = Type.Object({ install_id: Type.String() }, { ref: 'InstallID' })

export type InstallID = Static<typeof InstallIDSchema>

export const IntentEnumSchema = Type.Union(
  [
    Type.Literal('verification'),
    Type.Literal('api'),
    Type.Literal('recovery'),
    Type.Literal('app_password'),
  ],
  { ref: 'IntentEnum' },
)

export type IntentEnum = Static<typeof IntentEnumSchema>

export const InvitationSchema = Type.Object(
  {
    pk: Type.String({ format: 'uuid', readOnly: true }),
    name: Type.String({ pattern: '^[-a-zA-Z0-9_]+$' }),
    expires: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    fixed_data: Type.Optional(Type.Record(Type.String(), Type.Any())),
    created_by: PartialUserSchema,
    single_use: Type.Optional(
      Type.Boolean({ description: 'When enabled, the invitation will be deleted after usage.' }),
    ),
    flow: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'When set, only the configured flow can use this invitation.',
        }),
        Type.Null(),
      ]),
    ),
    flow_obj: FlowSchema,
  },
  { ref: 'Invitation', description: 'Invitation Serializer' },
)

export type Invitation = Static<typeof InvitationSchema>

export const InvitationRequestSchema = Type.Object(
  {
    name: Type.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1 }),
    expires: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    fixed_data: Type.Optional(Type.Record(Type.String(), Type.Any())),
    single_use: Type.Optional(
      Type.Boolean({ description: 'When enabled, the invitation will be deleted after usage.' }),
    ),
    flow: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'When set, only the configured flow can use this invitation.',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'InvitationRequest', description: 'Invitation Serializer' },
)

export type InvitationRequest = Static<typeof InvitationRequestSchema>

export const InvitationSendEmailRequestSchema = Type.Object(
  {
    email_addresses: Type.Array(Type.Any()),
    cc_addresses: Type.Optional(Type.Array(Type.Any())),
    bcc_addresses: Type.Optional(Type.Array(Type.Any())),
    template: Type.Optional(Type.String({ minLength: 1, default: 'invitation' })),
  },
  { ref: 'InvitationSendEmailRequest', description: 'Serializer for sending invitation emails' },
)

export type InvitationSendEmailRequest = Static<typeof InvitationSendEmailRequestSchema>

export const InvitationStageSchema = Type.Object(
  {
    pk: Type.String({ format: 'uuid', readOnly: true }),
    name: Type.String(),
    component: Type.String({
      description: 'Get object type so that we know how to edit the object',
      readOnly: true,
    }),
    verbose_name: Type.String({ description: "Return object's verbose_name", readOnly: true }),
    verbose_name_plural: Type.String({
      description: "Return object's plural verbose_name",
      readOnly: true,
    }),
    meta_model_name: Type.String({ description: 'Return internal model name', readOnly: true }),
    flow_set: Type.Array(FlowSetSchema, { readOnly: true }),
    continue_flow_without_invitation: Type.Optional(
      Type.Boolean({
        description:
          'If this flag is set, this Stage will jump to the next Stage when no Invitation is given. By default this Stage will cancel the Flow when no invitation is given.',
      }),
    ),
  },
  { ref: 'InvitationStage', description: 'InvitationStage Serializer' },
)

export type InvitationStage = Static<typeof InvitationStageSchema>

export const InvitationStageRequestSchema = Type.Object(
  {
    name: Type.String({ minLength: 1 }),
    continue_flow_without_invitation: Type.Optional(
      Type.Boolean({
        description:
          'If this flag is set, this Stage will jump to the next Stage when no Invitation is given. By default this Stage will cancel the Flow when no invitation is given.',
      }),
    ),
  },
  { ref: 'InvitationStageRequest', description: 'InvitationStage Serializer' },
)

export type InvitationStageRequest = Static<typeof InvitationStageRequestSchema>

export const IssuerModeEnumSchema = Type.Union(
  [Type.Literal('global'), Type.Literal('per_provider')],
  { ref: 'IssuerModeEnum' },
)

export type IssuerModeEnum = Static<typeof IssuerModeEnumSchema>

export const KadminTypeEnumSchema = Type.Union([Type.Literal('MIT'), Type.Literal('Heimdal')], {
  ref: 'KadminTypeEnum',
})

export type KadminTypeEnum = Static<typeof KadminTypeEnumSchema>

export const SyncOutgoingTriggerModeEnumSchema = Type.Union(
  [Type.Literal('none'), Type.Literal('immediate'), Type.Literal('deferred_end')],
  { ref: 'SyncOutgoingTriggerModeEnum' },
)

export type SyncOutgoingTriggerModeEnum = Static<typeof SyncOutgoingTriggerModeEnumSchema>

export const KerberosSourceSchema = Type.Object(
  {
    pk: Type.String({ format: 'uuid', readOnly: true }),
    name: Type.String({ description: "Source's display Name." }),
    slug: Type.String({
      pattern: '^[-a-zA-Z0-9_]+$',
      description: 'Internal source name, used in URLs.',
    }),
    enabled: Type.Optional(Type.Boolean()),
    promoted: Type.Optional(
      Type.Boolean({
        description:
          'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
      }),
    ),
    authentication_flow: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'Flow to use when authenticating existing users.',
        }),
        Type.Null(),
      ]),
    ),
    enrollment_flow: Type.Optional(
      Type.Union([
        Type.String({ format: 'uuid', description: 'Flow to use when enrolling new users.' }),
        Type.Null(),
      ]),
    ),
    user_property_mappings: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
    group_property_mappings: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
    component: Type.String({
      description: 'Get object component so that we know how to edit the object',
      readOnly: true,
    }),
    verbose_name: Type.String({ description: "Return object's verbose_name", readOnly: true }),
    verbose_name_plural: Type.String({
      description: "Return object's plural verbose_name",
      readOnly: true,
    }),
    meta_model_name: Type.String({ description: 'Return internal model name', readOnly: true }),
    policy_engine_mode: Type.Optional(PolicyEngineModeSchema),
    user_matching_mode: Type.Optional(UserMatchingModeEnumSchema),
    managed: Type.Union([
      Type.String({
        description:
          'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
        readOnly: true,
      }),
      Type.Null(),
    ]),
    user_path_template: Type.Optional(Type.String()),
    icon: Type.Optional(Type.String()),
    icon_url: Type.String({ readOnly: true }),
    icon_themed_urls: Type.Union([ThemedUrlsSchema, Type.Null()]),
    group_matching_mode: Type.Optional(GroupMatchingModeEnumSchema),
    realm: Type.String({ description: 'Kerberos realm' }),
    krb5_conf: Type.Optional(
      Type.String({ description: 'Custom krb5.conf to use. Uses the system one by default' }),
    ),
    kadmin_type: Type.Optional(KadminTypeEnumSchema),
    sync_users: Type.Optional(
      Type.Boolean({ description: 'Sync users from Kerberos into authentik' }),
    ),
    sync_users_password: Type.Optional(
      Type.Boolean({ description: 'When a user changes their password, sync it back to Kerberos' }),
    ),
    sync_principal: Type.Optional(
      Type.String({ description: 'Principal to authenticate to kadmin for sync.' }),
    ),
    connectivity: Type.Union([
      Type.Record(Type.String(), Type.String(), {
        description: 'Get cached source connectivity',
        readOnly: true,
      }),
      Type.Null(),
    ]),
    spnego_server_name: Type.Optional(
      Type.String({
        description:
          'Force the use of a specific server name for SPNEGO. Must be in the form HTTP@hostname',
      }),
    ),
    password_login_update_internal_password: Type.Optional(
      Type.Boolean({
        description:
          'If enabled, the authentik-stored password will be updated upon login with the Kerberos password backend',
      }),
    ),
    sync_outgoing_trigger_mode: Type.Optional(SyncOutgoingTriggerModeEnumSchema),
  },
  { ref: 'KerberosSource', description: 'Kerberos Source Serializer' },
)

export type KerberosSource = Static<typeof KerberosSourceSchema>

export const KerberosSourcePropertyMappingSchema = Type.Object(
  {
    pk: Type.String({ format: 'uuid', readOnly: true }),
    managed: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
        }),
        Type.Null(),
      ]),
    ),
    name: Type.String(),
    expression: Type.String(),
    component: Type.String({
      description: "Get object's component so that we know how to edit the object",
      readOnly: true,
    }),
    verbose_name: Type.String({ description: "Return object's verbose_name", readOnly: true }),
    verbose_name_plural: Type.String({
      description: "Return object's plural verbose_name",
      readOnly: true,
    }),
    meta_model_name: Type.String({ description: 'Return internal model name', readOnly: true }),
  },
  { ref: 'KerberosSourcePropertyMapping', description: 'Kerberos PropertyMapping Serializer' },
)

export type KerberosSourcePropertyMapping = Static<typeof KerberosSourcePropertyMappingSchema>

export const KerberosSourcePropertyMappingRequestSchema = Type.Object(
  {
    managed: Type.Optional(
      Type.Union([
        Type.String({
          minLength: 1,
          description:
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
        }),
        Type.Null(),
      ]),
    ),
    name: Type.String({ minLength: 1 }),
    expression: Type.String({ minLength: 1 }),
  },
  {
    ref: 'KerberosSourcePropertyMappingRequest',
    description: 'Kerberos PropertyMapping Serializer',
  },
)

export type KerberosSourcePropertyMappingRequest = Static<
  typeof KerberosSourcePropertyMappingRequestSchema
>

export const KerberosSourceRequestSchema = Type.Object(
  {
    name: Type.String({ minLength: 1, description: "Source's display Name." }),
    slug: Type.String({
      pattern: '^[-a-zA-Z0-9_]+$',
      minLength: 1,
      description: 'Internal source name, used in URLs.',
    }),
    enabled: Type.Optional(Type.Boolean()),
    promoted: Type.Optional(
      Type.Boolean({
        description:
          'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
      }),
    ),
    authentication_flow: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'Flow to use when authenticating existing users.',
        }),
        Type.Null(),
      ]),
    ),
    enrollment_flow: Type.Optional(
      Type.Union([
        Type.String({ format: 'uuid', description: 'Flow to use when enrolling new users.' }),
        Type.Null(),
      ]),
    ),
    user_property_mappings: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
    group_property_mappings: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
    policy_engine_mode: Type.Optional(PolicyEngineModeSchema),
    user_matching_mode: Type.Optional(UserMatchingModeEnumSchema),
    user_path_template: Type.Optional(Type.String({ minLength: 1 })),
    icon: Type.Optional(Type.String()),
    group_matching_mode: Type.Optional(GroupMatchingModeEnumSchema),
    realm: Type.String({ minLength: 1, description: 'Kerberos realm' }),
    krb5_conf: Type.Optional(
      Type.String({ description: 'Custom krb5.conf to use. Uses the system one by default' }),
    ),
    kadmin_type: Type.Optional(KadminTypeEnumSchema),
    sync_users: Type.Optional(
      Type.Boolean({ description: 'Sync users from Kerberos into authentik' }),
    ),
    sync_users_password: Type.Optional(
      Type.Boolean({ description: 'When a user changes their password, sync it back to Kerberos' }),
    ),
    sync_principal: Type.Optional(
      Type.String({ description: 'Principal to authenticate to kadmin for sync.' }),
    ),
    sync_password: Type.Optional(
      Type.String({ description: 'Password to authenticate to kadmin for sync', writeOnly: true }),
    ),
    sync_keytab: Type.Optional(
      Type.String({
        description:
          'Keytab to authenticate to kadmin for sync. Must be base64-encoded or in the form TYPE:residual',
        writeOnly: true,
      }),
    ),
    sync_ccache: Type.Optional(
      Type.String({
        description:
          'Credentials cache to authenticate to kadmin for sync. Must be in the form TYPE:residual',
        writeOnly: true,
      }),
    ),
    spnego_server_name: Type.Optional(
      Type.String({
        description:
          'Force the use of a specific server name for SPNEGO. Must be in the form HTTP@hostname',
      }),
    ),
    spnego_keytab: Type.Optional(
      Type.String({
        description: 'SPNEGO keytab base64-encoded or path to keytab in the form FILE:path',
        writeOnly: true,
      }),
    ),
    spnego_ccache: Type.Optional(
      Type.String({
        description: 'Credential cache to use for SPNEGO in form type:residual',
        writeOnly: true,
      }),
    ),
    password_login_update_internal_password: Type.Optional(
      Type.Boolean({
        description:
          'If enabled, the authentik-stored password will be updated upon login with the Kerberos password backend',
      }),
    ),
    sync_outgoing_trigger_mode: Type.Optional(SyncOutgoingTriggerModeEnumSchema),
  },
  { ref: 'KerberosSourceRequest', description: 'Kerberos Source Serializer' },
)

export type KerberosSourceRequest = Static<typeof KerberosSourceRequestSchema>

export const KeyTypeEnumSchema = Type.Union(
  [
    Type.Literal('dsa'),
    Type.Literal('ec'),
    Type.Literal('ed25519'),
    Type.Literal('ed448'),
    Type.Literal('mldsa44'),
    Type.Literal('mldsa65'),
    Type.Literal('mldsa87'),
    Type.Literal('rsa'),
  ],
  { ref: 'KeyTypeEnum' },
)

export type KeyTypeEnum = Static<typeof KeyTypeEnumSchema>

export const KubernetesServiceConnectionSchema = Type.Object(
  {
    pk: Type.String({ format: 'uuid', readOnly: true }),
    name: Type.String(),
    local: Type.Optional(
      Type.Boolean({
        description:
          'If enabled, use the local connection. Required Docker socket/Kubernetes Integration',
      }),
    ),
    component: Type.String({ readOnly: true }),
    verbose_name: Type.String({ description: "Return object's verbose_name", readOnly: true }),
    verbose_name_plural: Type.String({
      description: "Return object's plural verbose_name",
      readOnly: true,
    }),
    meta_model_name: Type.String({ description: 'Return internal model name', readOnly: true }),
    kubeconfig: Type.Optional(
      Type.Record(Type.String(), Type.Any(), {
        description:
          'Paste your kubeconfig here. authentik will automatically use the currently selected context.',
      }),
    ),
    verify_ssl: Type.Optional(
      Type.Boolean({ description: 'Verify SSL Certificates of the Kubernetes API endpoint' }),
    ),
  },
  { ref: 'KubernetesServiceConnection', description: 'KubernetesServiceConnection Serializer' },
)

export type KubernetesServiceConnection = Static<typeof KubernetesServiceConnectionSchema>

export const KubernetesServiceConnectionRequestSchema = Type.Object(
  {
    name: Type.String({ minLength: 1 }),
    local: Type.Optional(
      Type.Boolean({
        description:
          'If enabled, use the local connection. Required Docker socket/Kubernetes Integration',
      }),
    ),
    kubeconfig: Type.Optional(
      Type.Record(Type.String(), Type.Any(), {
        description:
          'Paste your kubeconfig here. authentik will automatically use the currently selected context.',
      }),
    ),
    verify_ssl: Type.Optional(
      Type.Boolean({ description: 'Verify SSL Certificates of the Kubernetes API endpoint' }),
    ),
  },
  {
    ref: 'KubernetesServiceConnectionRequest',
    description: 'KubernetesServiceConnection Serializer',
  },
)

export type KubernetesServiceConnectionRequest = Static<
  typeof KubernetesServiceConnectionRequestSchema
>

export const LDAPAPIAccessModeSchema = Type.Union(
  [Type.Literal('direct'), Type.Literal('cached')],
  { ref: 'LDAPAPIAccessMode' },
)

export type LDAPAPIAccessMode = Static<typeof LDAPAPIAccessModeSchema>

export const PolicyTestResultSchema = Type.Object(
  {
    passing: Type.Boolean(),
    messages: Type.Array(Type.String(), { readOnly: true }),
    log_messages: Type.Array(LogEventSchema, { readOnly: true }),
  },
  { ref: 'PolicyTestResult', description: 'result of a policy test' },
)

export type PolicyTestResult = Static<typeof PolicyTestResultSchema>

export const LDAPCheckAccessSchema = Type.Object(
  { has_search_permission: Type.Optional(Type.Boolean()), access: PolicyTestResultSchema },
  {
    ref: 'LDAPCheckAccess',
    description: "Base serializer class which doesn't implement create/update methods",
  },
)

export type LDAPCheckAccess = Static<typeof LDAPCheckAccessSchema>

export const LDAPDebugSchema = Type.Object(
  {
    user: Type.Array(Type.Record(Type.String(), Type.Any()), { readOnly: true }),
    group: Type.Array(Type.Record(Type.String(), Type.Any()), { readOnly: true }),
    membership: Type.Array(Type.Record(Type.String(), Type.Any()), { readOnly: true }),
  },
  { ref: 'LDAPDebug' },
)

export type LDAPDebug = Static<typeof LDAPDebugSchema>

export const LDAPOutpostConfigSchema = Type.Object(
  {
    pk: Type.Integer({ readOnly: true }),
    name: Type.String(),
    base_dn: Type.Optional(Type.String({ description: 'DN under which objects are accessible.' })),
    bind_flow_slug: Type.String(),
    unbind_flow_slug: Type.Union([
      Type.String({
        description: "Get slug for unbind flow, defaulting to brand's default flow.",
        readOnly: true,
      }),
      Type.Null(),
    ]),
    application_slug: Type.String({
      description: 'Prioritize backchannel slug over direct application slug',
      readOnly: true,
    }),
    certificate: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
    tls_server_name: Type.Optional(Type.String()),
    uid_start_number: Type.Optional(
      Type.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "The start for uidNumbers, this number is added to the user.pk to make sure that the numbers aren't too low for POSIX users. Default is 2000 to ensure that we don't collide with local users uidNumber",
      }),
    ),
    gid_start_number: Type.Optional(
      Type.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "The start for gidNumbers, this number is added to a number generated from the group.pk to make sure that the numbers aren't too low for POSIX groups. Default is 4000 to ensure that we don't collide with local groups or users primary groups gidNumber",
      }),
    ),
    search_mode: Type.Optional(LDAPAPIAccessModeSchema),
    bind_mode: Type.Optional(LDAPAPIAccessModeSchema),
    mfa_support: Type.Optional(
      Type.Boolean({
        description:
          'When enabled, code-based multi-factor authentication can be used by appending a semicolon and the TOTP code to the password. This should only be enabled if all users that will bind to this provider have a TOTP device configured, as otherwise a password may incorrectly be rejected if it contains a semicolon.',
      }),
    ),
  },
  { ref: 'LDAPOutpostConfig', description: 'LDAPProvider Serializer' },
)

export type LDAPOutpostConfig = Static<typeof LDAPOutpostConfigSchema>

export const LDAPProviderSchema = Type.Object(
  {
    pk: Type.Integer({ readOnly: true }),
    name: Type.String(),
    authentication_flow: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description:
            'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
        }),
        Type.Null(),
      ]),
    ),
    authorization_flow: Type.String({
      format: 'uuid',
      description: 'Flow used when authorizing this provider.',
    }),
    invalidation_flow: Type.String({
      format: 'uuid',
      description: 'Flow used ending the session from a provider.',
    }),
    property_mappings: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
    component: Type.String({
      description: 'Get object component so that we know how to edit the object',
      readOnly: true,
    }),
    assigned_application_slug: Type.Union([
      Type.String({ description: 'Internal application name, used in URLs.', readOnly: true }),
      Type.Null(),
    ]),
    assigned_application_name: Type.Union([
      Type.String({ description: "Application's display Name.", readOnly: true }),
      Type.Null(),
    ]),
    assigned_backchannel_application_slug: Type.Union([
      Type.String({ description: 'Internal application name, used in URLs.', readOnly: true }),
      Type.Null(),
    ]),
    assigned_backchannel_application_name: Type.Union([
      Type.String({ description: "Application's display Name.", readOnly: true }),
      Type.Null(),
    ]),
    verbose_name: Type.String({ description: "Return object's verbose_name", readOnly: true }),
    verbose_name_plural: Type.String({
      description: "Return object's plural verbose_name",
      readOnly: true,
    }),
    meta_model_name: Type.String({ description: 'Return internal model name', readOnly: true }),
    base_dn: Type.Optional(Type.String({ description: 'DN under which objects are accessible.' })),
    certificate: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
    tls_server_name: Type.Optional(Type.String()),
    uid_start_number: Type.Optional(
      Type.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "The start for uidNumbers, this number is added to the user.pk to make sure that the numbers aren't too low for POSIX users. Default is 2000 to ensure that we don't collide with local users uidNumber",
      }),
    ),
    gid_start_number: Type.Optional(
      Type.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "The start for gidNumbers, this number is added to a number generated from the group.pk to make sure that the numbers aren't too low for POSIX groups. Default is 4000 to ensure that we don't collide with local groups or users primary groups gidNumber",
      }),
    ),
    outpost_set: Type.Array(Type.String(), { readOnly: true }),
    search_mode: Type.Optional(LDAPAPIAccessModeSchema),
    bind_mode: Type.Optional(LDAPAPIAccessModeSchema),
    mfa_support: Type.Optional(
      Type.Boolean({
        description:
          'When enabled, code-based multi-factor authentication can be used by appending a semicolon and the TOTP code to the password. This should only be enabled if all users that will bind to this provider have a TOTP device configured, as otherwise a password may incorrectly be rejected if it contains a semicolon.',
      }),
    ),
  },
  { ref: 'LDAPProvider', description: 'LDAPProvider Serializer' },
)

export type LDAPProvider = Static<typeof LDAPProviderSchema>

export const LDAPProviderRequestSchema = Type.Object(
  {
    name: Type.String({ minLength: 1 }),
    authentication_flow: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description:
            'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
        }),
        Type.Null(),
      ]),
    ),
    authorization_flow: Type.String({
      format: 'uuid',
      description: 'Flow used when authorizing this provider.',
    }),
    invalidation_flow: Type.String({
      format: 'uuid',
      description: 'Flow used ending the session from a provider.',
    }),
    property_mappings: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
    base_dn: Type.Optional(
      Type.String({ minLength: 1, description: 'DN under which objects are accessible.' }),
    ),
    certificate: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
    tls_server_name: Type.Optional(Type.String()),
    uid_start_number: Type.Optional(
      Type.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "The start for uidNumbers, this number is added to the user.pk to make sure that the numbers aren't too low for POSIX users. Default is 2000 to ensure that we don't collide with local users uidNumber",
      }),
    ),
    gid_start_number: Type.Optional(
      Type.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "The start for gidNumbers, this number is added to a number generated from the group.pk to make sure that the numbers aren't too low for POSIX groups. Default is 4000 to ensure that we don't collide with local groups or users primary groups gidNumber",
      }),
    ),
    search_mode: Type.Optional(LDAPAPIAccessModeSchema),
    bind_mode: Type.Optional(LDAPAPIAccessModeSchema),
    mfa_support: Type.Optional(
      Type.Boolean({
        description:
          'When enabled, code-based multi-factor authentication can be used by appending a semicolon and the TOTP code to the password. This should only be enabled if all users that will bind to this provider have a TOTP device configured, as otherwise a password may incorrectly be rejected if it contains a semicolon.',
      }),
    ),
  },
  { ref: 'LDAPProviderRequest', description: 'LDAPProvider Serializer' },
)

export type LDAPProviderRequest = Static<typeof LDAPProviderRequestSchema>

export const ServiceBindMethodEnumSchema = Type.Union(
  [Type.Literal('simple'), Type.Literal('sasl_external')],
  { ref: 'ServiceBindMethodEnum' },
)

export type ServiceBindMethodEnum = Static<typeof ServiceBindMethodEnumSchema>

export const LDAPSourceSchema = Type.Object(
  {
    pk: Type.String({ format: 'uuid', readOnly: true }),
    name: Type.String({ description: "Source's display Name." }),
    slug: Type.String({
      pattern: '^[-a-zA-Z0-9_]+$',
      description: 'Internal source name, used in URLs.',
    }),
    enabled: Type.Optional(Type.Boolean()),
    promoted: Type.Optional(
      Type.Boolean({
        description:
          'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
      }),
    ),
    authentication_flow: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'Flow to use when authenticating existing users.',
        }),
        Type.Null(),
      ]),
    ),
    enrollment_flow: Type.Optional(
      Type.Union([
        Type.String({ format: 'uuid', description: 'Flow to use when enrolling new users.' }),
        Type.Null(),
      ]),
    ),
    user_property_mappings: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
    group_property_mappings: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
    component: Type.String({
      description: 'Get object component so that we know how to edit the object',
      readOnly: true,
    }),
    verbose_name: Type.String({ description: "Return object's verbose_name", readOnly: true }),
    verbose_name_plural: Type.String({
      description: "Return object's plural verbose_name",
      readOnly: true,
    }),
    meta_model_name: Type.String({ description: 'Return internal model name', readOnly: true }),
    policy_engine_mode: Type.Optional(PolicyEngineModeSchema),
    user_matching_mode: Type.Optional(UserMatchingModeEnumSchema),
    managed: Type.Union([
      Type.String({
        description:
          'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
        readOnly: true,
      }),
      Type.Null(),
    ]),
    user_path_template: Type.Optional(Type.String()),
    icon: Type.Optional(Type.String()),
    icon_url: Type.String({ readOnly: true }),
    icon_themed_urls: Type.Union([ThemedUrlsSchema, Type.Null()]),
    server_uri: Type.String({ format: 'uri' }),
    peer_certificate: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description:
            "Optionally verify the LDAP Server's Certificate against the CA Chain in this keypair.",
        }),
        Type.Null(),
      ]),
    ),
    client_certificate: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: "Client certificate to authenticate against the LDAP Server's Certificate.",
        }),
        Type.Null(),
      ]),
    ),
    bind_cn: Type.Optional(Type.String()),
    service_bind_method: Type.Optional(ServiceBindMethodEnumSchema),
    start_tls: Type.Optional(Type.Boolean()),
    sni: Type.Optional(Type.Boolean()),
    base_dn: Type.String(),
    additional_user_dn: Type.Optional(
      Type.String({ description: 'Prepended to Base DN for User-queries.' }),
    ),
    additional_group_dn: Type.Optional(
      Type.String({ description: 'Prepended to Base DN for Group-queries.' }),
    ),
    user_object_filter: Type.Optional(
      Type.String({ description: 'Consider Objects matching this filter to be Users.' }),
    ),
    group_object_filter: Type.Optional(
      Type.String({ description: 'Consider Objects matching this filter to be Groups.' }),
    ),
    group_membership_field: Type.Optional(
      Type.String({ description: 'Field which contains members of a group.' }),
    ),
    user_membership_attribute: Type.Optional(
      Type.String({
        description: 'Attribute which matches the value of `group_membership_field`.',
      }),
    ),
    object_uniqueness_field: Type.Optional(
      Type.String({ description: 'Field which contains a unique Identifier.' }),
    ),
    password_login_update_internal_password: Type.Optional(
      Type.Boolean({
        description: 'Update internal authentik password when login succeeds with LDAP',
      }),
    ),
    sync_users: Type.Optional(Type.Boolean()),
    sync_users_password: Type.Optional(
      Type.Boolean({
        description:
          'When a user changes their password, sync it back to LDAP. This can only be enabled on a single LDAP source.',
      }),
    ),
    sync_groups: Type.Optional(Type.Boolean()),
    sync_parent_group: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
    connectivity: Type.Union([
      Type.Record(Type.String(), Type.Record(Type.String(), Type.String()), {
        description: 'Get cached source connectivity',
        readOnly: true,
      }),
      Type.Null(),
    ]),
    lookup_groups_from_user: Type.Optional(
      Type.Boolean({
        description:
          'Lookup group membership based on a user attribute instead of a group attribute. This allows nested group resolution on systems like FreeIPA and Active Directory',
      }),
    ),
    delete_not_found_objects: Type.Optional(
      Type.Boolean({
        description:
          'Delete authentik users and groups which were previously supplied by this source, but are now missing from it.',
      }),
    ),
    sync_outgoing_trigger_mode: Type.Optional(SyncOutgoingTriggerModeEnumSchema),
    sync_group_hierarchy: Type.Optional(
      Type.Boolean({ description: 'Sync group parentage/hierarchy from LDAP directories.' }),
    ),
  },
  { ref: 'LDAPSource', description: 'LDAP Source Serializer' },
)

export type LDAPSource = Static<typeof LDAPSourceSchema>

export const LDAPSourcePropertyMappingSchema = Type.Object(
  {
    pk: Type.String({ format: 'uuid', readOnly: true }),
    managed: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
        }),
        Type.Null(),
      ]),
    ),
    name: Type.String(),
    expression: Type.String(),
    component: Type.String({
      description: "Get object's component so that we know how to edit the object",
      readOnly: true,
    }),
    verbose_name: Type.String({ description: "Return object's verbose_name", readOnly: true }),
    verbose_name_plural: Type.String({
      description: "Return object's plural verbose_name",
      readOnly: true,
    }),
    meta_model_name: Type.String({ description: 'Return internal model name', readOnly: true }),
  },
  { ref: 'LDAPSourcePropertyMapping', description: 'LDAP PropertyMapping Serializer' },
)

export type LDAPSourcePropertyMapping = Static<typeof LDAPSourcePropertyMappingSchema>

export const LDAPSourcePropertyMappingRequestSchema = Type.Object(
  {
    managed: Type.Optional(
      Type.Union([
        Type.String({
          minLength: 1,
          description:
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
        }),
        Type.Null(),
      ]),
    ),
    name: Type.String({ minLength: 1 }),
    expression: Type.String({ minLength: 1 }),
  },
  { ref: 'LDAPSourcePropertyMappingRequest', description: 'LDAP PropertyMapping Serializer' },
)

export type LDAPSourcePropertyMappingRequest = Static<typeof LDAPSourcePropertyMappingRequestSchema>

export const LDAPSourceRequestSchema = Type.Object(
  {
    name: Type.String({ minLength: 1, description: "Source's display Name." }),
    slug: Type.String({
      pattern: '^[-a-zA-Z0-9_]+$',
      minLength: 1,
      description: 'Internal source name, used in URLs.',
    }),
    enabled: Type.Optional(Type.Boolean()),
    promoted: Type.Optional(
      Type.Boolean({
        description:
          'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
      }),
    ),
    authentication_flow: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'Flow to use when authenticating existing users.',
        }),
        Type.Null(),
      ]),
    ),
    enrollment_flow: Type.Optional(
      Type.Union([
        Type.String({ format: 'uuid', description: 'Flow to use when enrolling new users.' }),
        Type.Null(),
      ]),
    ),
    user_property_mappings: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
    group_property_mappings: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
    policy_engine_mode: Type.Optional(PolicyEngineModeSchema),
    user_matching_mode: Type.Optional(UserMatchingModeEnumSchema),
    user_path_template: Type.Optional(Type.String({ minLength: 1 })),
    icon: Type.Optional(Type.String()),
    server_uri: Type.String({ format: 'uri', minLength: 1 }),
    peer_certificate: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description:
            "Optionally verify the LDAP Server's Certificate against the CA Chain in this keypair.",
        }),
        Type.Null(),
      ]),
    ),
    client_certificate: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: "Client certificate to authenticate against the LDAP Server's Certificate.",
        }),
        Type.Null(),
      ]),
    ),
    bind_cn: Type.Optional(Type.String()),
    bind_password: Type.Optional(Type.String({ writeOnly: true })),
    service_bind_method: Type.Optional(ServiceBindMethodEnumSchema),
    start_tls: Type.Optional(Type.Boolean()),
    sni: Type.Optional(Type.Boolean()),
    base_dn: Type.String({ minLength: 1 }),
    additional_user_dn: Type.Optional(
      Type.String({ description: 'Prepended to Base DN for User-queries.' }),
    ),
    additional_group_dn: Type.Optional(
      Type.String({ description: 'Prepended to Base DN for Group-queries.' }),
    ),
    user_object_filter: Type.Optional(
      Type.String({
        minLength: 1,
        description: 'Consider Objects matching this filter to be Users.',
      }),
    ),
    group_object_filter: Type.Optional(
      Type.String({
        minLength: 1,
        description: 'Consider Objects matching this filter to be Groups.',
      }),
    ),
    group_membership_field: Type.Optional(
      Type.String({ minLength: 1, description: 'Field which contains members of a group.' }),
    ),
    user_membership_attribute: Type.Optional(
      Type.String({
        minLength: 1,
        description: 'Attribute which matches the value of `group_membership_field`.',
      }),
    ),
    object_uniqueness_field: Type.Optional(
      Type.String({ minLength: 1, description: 'Field which contains a unique Identifier.' }),
    ),
    password_login_update_internal_password: Type.Optional(
      Type.Boolean({
        description: 'Update internal authentik password when login succeeds with LDAP',
      }),
    ),
    sync_users: Type.Optional(Type.Boolean()),
    sync_users_password: Type.Optional(
      Type.Boolean({
        description:
          'When a user changes their password, sync it back to LDAP. This can only be enabled on a single LDAP source.',
      }),
    ),
    sync_groups: Type.Optional(Type.Boolean()),
    sync_parent_group: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
    lookup_groups_from_user: Type.Optional(
      Type.Boolean({
        description:
          'Lookup group membership based on a user attribute instead of a group attribute. This allows nested group resolution on systems like FreeIPA and Active Directory',
      }),
    ),
    delete_not_found_objects: Type.Optional(
      Type.Boolean({
        description:
          'Delete authentik users and groups which were previously supplied by this source, but are now missing from it.',
      }),
    ),
    sync_outgoing_trigger_mode: Type.Optional(SyncOutgoingTriggerModeEnumSchema),
    sync_group_hierarchy: Type.Optional(
      Type.Boolean({ description: 'Sync group parentage/hierarchy from LDAP directories.' }),
    ),
  },
  { ref: 'LDAPSourceRequest', description: 'LDAP Source Serializer' },
)

export type LDAPSourceRequest = Static<typeof LDAPSourceRequestSchema>

export const LangEnumSchema = Type.Union(
  [
    Type.Literal('af'),
    Type.Literal('ar'),
    Type.Literal('ar-dz'),
    Type.Literal('ast'),
    Type.Literal('az'),
    Type.Literal('be'),
    Type.Literal('bg'),
    Type.Literal('bn'),
    Type.Literal('br'),
    Type.Literal('bs'),
    Type.Literal('ca'),
    Type.Literal('ckb'),
    Type.Literal('cs'),
    Type.Literal('cy'),
    Type.Literal('da'),
    Type.Literal('de'),
    Type.Literal('dsb'),
    Type.Literal('el'),
    Type.Literal('en'),
    Type.Literal('en-au'),
    Type.Literal('en-gb'),
    Type.Literal('eo'),
    Type.Literal('es'),
    Type.Literal('es-ar'),
    Type.Literal('es-co'),
    Type.Literal('es-mx'),
    Type.Literal('es-ni'),
    Type.Literal('es-ve'),
    Type.Literal('et'),
    Type.Literal('eu'),
    Type.Literal('fa'),
    Type.Literal('fi'),
    Type.Literal('fr'),
    Type.Literal('fy'),
    Type.Literal('ga'),
    Type.Literal('gd'),
    Type.Literal('gl'),
    Type.Literal('he'),
    Type.Literal('hi'),
    Type.Literal('hr'),
    Type.Literal('hsb'),
    Type.Literal('hu'),
    Type.Literal('hy'),
    Type.Literal('ia'),
    Type.Literal('id'),
    Type.Literal('ig'),
    Type.Literal('io'),
    Type.Literal('is'),
    Type.Literal('it'),
    Type.Literal('ja'),
    Type.Literal('ka'),
    Type.Literal('kab'),
    Type.Literal('kk'),
    Type.Literal('km'),
    Type.Literal('kn'),
    Type.Literal('ko'),
    Type.Literal('ky'),
    Type.Literal('lb'),
    Type.Literal('lt'),
    Type.Literal('lv'),
    Type.Literal('mk'),
    Type.Literal('ml'),
    Type.Literal('mn'),
    Type.Literal('mr'),
    Type.Literal('ms'),
    Type.Literal('my'),
    Type.Literal('nb'),
    Type.Literal('ne'),
    Type.Literal('nl'),
    Type.Literal('nn'),
    Type.Literal('os'),
    Type.Literal('pa'),
    Type.Literal('pl'),
    Type.Literal('pt'),
    Type.Literal('pt-br'),
    Type.Literal('ro'),
    Type.Literal('ru'),
    Type.Literal('sk'),
    Type.Literal('sl'),
    Type.Literal('sq'),
    Type.Literal('sr'),
    Type.Literal('sr-latn'),
    Type.Literal('sv'),
    Type.Literal('sw'),
    Type.Literal('ta'),
    Type.Literal('te'),
    Type.Literal('tg'),
    Type.Literal('th'),
    Type.Literal('tk'),
    Type.Literal('tr'),
    Type.Literal('tt'),
    Type.Literal('udm'),
    Type.Literal('ug'),
    Type.Literal('uk'),
    Type.Literal('ur'),
    Type.Literal('uz'),
    Type.Literal('vi'),
    Type.Literal('zh-hans'),
    Type.Literal('zh-hant'),
  ],
  { ref: 'LangEnum' },
)

export type LangEnum = Static<typeof LangEnumSchema>

export const LastTaskStatusEnumSchema = Type.Union(
  [
    Type.Literal('waiting_for_dependencies'),
    Type.Literal('queued'),
    Type.Literal('consumed'),
    Type.Literal('preprocess'),
    Type.Literal('running'),
    Type.Literal('postprocess'),
    Type.Literal('rejected'),
    Type.Literal('done'),
    Type.Literal('info'),
    Type.Literal('warning'),
    Type.Literal('error'),
  ],
  { ref: 'LastTaskStatusEnum' },
)

export type LastTaskStatusEnum = Static<typeof LastTaskStatusEnumSchema>

export const LicenseSchema = Type.Object(
  {
    license_uuid: Type.String({ format: 'uuid', readOnly: true }),
    name: Type.String({ readOnly: true }),
    key: Type.String(),
    expiry: Type.String({ format: 'date-time', readOnly: true }),
    internal_users: Type.Integer({ readOnly: true }),
    external_users: Type.Integer({ readOnly: true }),
  },
  { ref: 'License', description: 'License Serializer' },
)

export type License = Static<typeof LicenseSchema>

export const LicenseFlagsEnumSchema = Type.Union(
  [Type.Literal('trial'), Type.Literal('non_production')],
  { ref: 'LicenseFlagsEnum' },
)

export type LicenseFlagsEnum = Static<typeof LicenseFlagsEnumSchema>

export const LicenseRequestSchema = Type.Object(
  { key: Type.String({ minLength: 1 }) },
  { ref: 'LicenseRequest', description: 'License Serializer' },
)

export type LicenseRequest = Static<typeof LicenseRequestSchema>

export const LicenseSummaryStatusEnumSchema = Type.Union(
  [
    Type.Literal('unlicensed'),
    Type.Literal('valid'),
    Type.Literal('expired'),
    Type.Literal('expiry_soon'),
    Type.Literal('limit_exceeded_admin'),
    Type.Literal('limit_exceeded_user'),
    Type.Literal('read_only'),
  ],
  { ref: 'LicenseSummaryStatusEnum' },
)

export type LicenseSummaryStatusEnum = Static<typeof LicenseSummaryStatusEnumSchema>

export const LicenseSummarySchema = Type.Object(
  {
    internal_users: Type.Integer(),
    external_users: Type.Integer(),
    status: LicenseSummaryStatusEnumSchema,
    latest_valid: Type.String({ format: 'date-time' }),
    license_flags: Type.Array(LicenseFlagsEnumSchema),
  },
  { ref: 'LicenseSummary', description: 'Serializer for license status' },
)

export type LicenseSummary = Static<typeof LicenseSummarySchema>

export const LicenseUserCountRangeSchema = Type.Object(
  {
    start: Type.String({ format: 'date-time' }),
    end: Type.String({ format: 'date-time' }),
    interval: Type.Union([Type.String(), Type.Null()]),
    internal_users_added: Type.Integer(),
    external_users_added: Type.Integer(),
  },
  {
    ref: 'LicenseUserCountRange',
    description: 'Counts of active users added within a date range.',
  },
)

export type LicenseUserCountRange = Static<typeof LicenseUserCountRangeSchema>

export const LicenseUserCountsSchema = Type.Object(
  {
    active_internal_users: Type.Integer(),
    active_external_users: Type.Integer(),
    ranges: Type.Array(LicenseUserCountRangeSchema),
  },
  {
    ref: 'LicenseUserCounts',
    description: 'Current active user totals and counts for requested date ranges.',
  },
)

export type LicenseUserCounts = Static<typeof LicenseUserCountsSchema>

export const LifecycleIterationStateEnumSchema = Type.Union(
  [
    Type.Literal('REVIEWED'),
    Type.Literal('PENDING'),
    Type.Literal('OVERDUE'),
    Type.Literal('CANCELED'),
  ],
  { ref: 'LifecycleIterationStateEnum' },
)

export type LifecycleIterationStateEnum = Static<typeof LifecycleIterationStateEnumSchema>

export const ReviewSchema = Type.Object(
  {
    id: Type.String({ format: 'uuid', readOnly: true }),
    iteration: Type.String({ format: 'uuid' }),
    reviewer: PartialUserSchema,
    timestamp: Type.String({ format: 'date-time', readOnly: true }),
    note: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  {
    ref: 'Review',
    description:
      'Mixin to validate that a valid enterprise license\nexists before allowing to save the object',
  },
)

export type Review = Static<typeof ReviewSchema>

export const RelatedRuleSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ format: 'uuid' })),
    name: Type.String(),
    reviewer_groups: Type.Array(PartialGroupSchema, { readOnly: true }),
    min_reviewers: Type.Integer({ readOnly: true }),
    reviewers: Type.Array(PartialUserSchema, { readOnly: true }),
  },
  {
    ref: 'RelatedRule',
    description:
      'Mixin to validate that a valid enterprise license\nexists before allowing to save the object',
  },
)

export type RelatedRule = Static<typeof RelatedRuleSchema>

export const LifecycleIterationSchema = Type.Object(
  {
    id: Type.String({ format: 'uuid', readOnly: true }),
    content_type: ContentTypeEnumSchema,
    object_id: Type.String({ readOnly: true }),
    object_verbose: Type.String({ readOnly: true }),
    object_admin_url: Type.String({ readOnly: true }),
    state: LifecycleIterationStateEnumSchema,
    opened_on: Type.String({ format: 'date-time', readOnly: true }),
    grace_period_end: Type.String({ format: 'date-time', readOnly: true }),
    next_review_date: Type.String({ format: 'date-time', readOnly: true }),
    reviews: Type.Array(ReviewSchema, { readOnly: true }),
    rule: RelatedRuleSchema,
    user_can_review: Type.Boolean({ readOnly: true }),
  },
  {
    ref: 'LifecycleIteration',
    description:
      'Mixin to validate that a valid enterprise license\nexists before allowing to save the object',
  },
)

export type LifecycleIteration = Static<typeof LifecycleIterationSchema>

export const LifecycleIterationRequestSchema = Type.Object(
  { content_type: ContentTypeEnumSchema },
  {
    ref: 'LifecycleIterationRequest',
    description:
      'Mixin to validate that a valid enterprise license\nexists before allowing to save the object',
  },
)

export type LifecycleIterationRequest = Static<typeof LifecycleIterationRequestSchema>

export const LifecycleRuleSchema = Type.Object(
  {
    id: Type.String({ format: 'uuid', readOnly: true }),
    name: Type.String(),
    content_type: ContentTypeEnumSchema,
    object_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    interval: Type.Optional(Type.String()),
    grace_period: Type.Optional(Type.String()),
    reviewer_groups: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
    reviewer_groups_obj: Type.Array(PartialGroupSchema, { readOnly: true }),
    min_reviewers: Type.Optional(Type.Integer({ minimum: 0, maximum: 32767 })),
    min_reviewers_is_per_group: Type.Optional(Type.Boolean()),
    reviewers: Type.Array(Type.String({ format: 'uuid' })),
    reviewers_obj: Type.Array(PartialUserSchema, { readOnly: true }),
    notification_transports: Type.Optional(
      Type.Array(Type.String({ format: 'uuid' }), {
        description:
          'Select which transports should be used to notify the reviewers. If none are selected, the notification will only be shown in the authentik UI.',
      }),
    ),
    target_verbose: Type.String({ readOnly: true }),
  },
  {
    ref: 'LifecycleRule',
    description:
      'Mixin to validate that a valid enterprise license\nexists before allowing to save the object',
  },
)

export type LifecycleRule = Static<typeof LifecycleRuleSchema>

export const LifecycleRuleRequestSchema = Type.Object(
  {
    name: Type.String({ minLength: 1 }),
    content_type: ContentTypeEnumSchema,
    object_id: Type.Optional(Type.Union([Type.String({ minLength: 1 }), Type.Null()])),
    interval: Type.Optional(Type.String({ minLength: 1 })),
    grace_period: Type.Optional(Type.String({ minLength: 1 })),
    reviewer_groups: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
    min_reviewers: Type.Optional(Type.Integer({ minimum: 0, maximum: 32767 })),
    min_reviewers_is_per_group: Type.Optional(Type.Boolean()),
    reviewers: Type.Array(Type.String({ format: 'uuid' })),
    notification_transports: Type.Optional(
      Type.Array(Type.String({ format: 'uuid' }), {
        description:
          'Select which transports should be used to notify the reviewers. If none are selected, the notification will only be shown in the authentik UI.',
      }),
    ),
  },
  {
    ref: 'LifecycleRuleRequest',
    description:
      'Mixin to validate that a valid enterprise license\nexists before allowing to save the object',
  },
)

export type LifecycleRuleRequest = Static<typeof LifecycleRuleRequestSchema>

export const LinkSchema = Type.Object(
  { link: Type.String() },
  { ref: 'Link', description: 'Returns a single link' },
)

export type Link = Static<typeof LinkSchema>

export const MDMConfigRequestSchema = Type.Object(
  { platform: DeviceFactsOSFamilySchema, enrollment_token: Type.String({ format: 'uuid' }) },
  {
    ref: 'MDMConfigRequest',
    description: "Base serializer class which doesn't implement create/update methods",
  },
)

export type MDMConfigRequest = Static<typeof MDMConfigRequestSchema>

export const MDMConfigResponseSchema = Type.Object(
  { config: Type.String(), mime_type: Type.String(), filename: Type.String() },
  {
    ref: 'MDMConfigResponse',
    description: "Base serializer class which doesn't implement create/update methods",
  },
)

export type MDMConfigResponse = Static<typeof MDMConfigResponseSchema>

export const MatchingModeEnumSchema = Type.Union([Type.Literal('strict'), Type.Literal('regex')], {
  ref: 'MatchingModeEnum',
})

export type MatchingModeEnum = Static<typeof MatchingModeEnumSchema>

export const MicrosoftEntraProviderSchema = Type.Object(
  {
    pk: Type.Integer({ readOnly: true }),
    name: Type.String(),
    property_mappings: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
    property_mappings_group: Type.Optional(
      Type.Array(Type.String({ format: 'uuid' }), {
        description: 'Property mappings used for group creation/updating.',
      }),
    ),
    component: Type.String({
      description: 'Get object component so that we know how to edit the object',
      readOnly: true,
    }),
    assigned_backchannel_application_slug: Type.Union([
      Type.String({ description: 'Internal application name, used in URLs.', readOnly: true }),
      Type.Null(),
    ]),
    assigned_backchannel_application_name: Type.Union([
      Type.String({ description: "Application's display Name.", readOnly: true }),
      Type.Null(),
    ]),
    verbose_name: Type.String({ description: "Return object's verbose_name", readOnly: true }),
    verbose_name_plural: Type.String({
      description: "Return object's plural verbose_name",
      readOnly: true,
    }),
    meta_model_name: Type.String({ description: 'Return internal model name', readOnly: true }),
    client_id: Type.String(),
    tenant_id: Type.String(),
    exclude_users_service_account: Type.Optional(Type.Boolean()),
    group_filters: Type.Optional(
      Type.Array(Type.String({ format: 'uuid' }), {
        description: 'Group filters used to define sync-scope for groups.',
      }),
    ),
    user_delete_action: Type.Optional(OutgoingSyncDeleteActionSchema),
    group_delete_action: Type.Optional(OutgoingSyncDeleteActionSchema),
    sync_page_size: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 2147483647,
        description: 'Controls the number of objects synced in a single task',
      }),
    ),
    discovery_enabled: Type.Optional(
      Type.Boolean({
        description:
          'When enabled, authentik will attempt to discover existing resources in the remote system.',
      }),
    ),
    sync_page_timeout: Type.Optional(
      Type.String({ description: 'Timeout for synchronization of a single page' }),
    ),
    dry_run: Type.Optional(
      Type.Boolean({
        description:
          'When enabled, provider will not modify or create objects in the remote system.',
      }),
    ),
  },
  { ref: 'MicrosoftEntraProvider', description: 'MicrosoftEntraProvider Serializer' },
)

export type MicrosoftEntraProvider = Static<typeof MicrosoftEntraProviderSchema>

export const MicrosoftEntraProviderGroupSchema = Type.Object(
  {
    id: Type.String({ format: 'uuid', readOnly: true }),
    microsoft_id: Type.String(),
    group: Type.String({ format: 'uuid' }),
    group_obj: PartialGroupSchema,
    provider: Type.Integer(),
    attributes: Type.Record(Type.String(), Type.Any(), { readOnly: true }),
  },
  { ref: 'MicrosoftEntraProviderGroup', description: 'MicrosoftEntraProviderGroup Serializer' },
)

export type MicrosoftEntraProviderGroup = Static<typeof MicrosoftEntraProviderGroupSchema>

export const MicrosoftEntraProviderGroupRequestSchema = Type.Object(
  {
    microsoft_id: Type.String({ minLength: 1 }),
    group: Type.String({ format: 'uuid' }),
    provider: Type.Integer(),
  },
  {
    ref: 'MicrosoftEntraProviderGroupRequest',
    description: 'MicrosoftEntraProviderGroup Serializer',
  },
)

export type MicrosoftEntraProviderGroupRequest = Static<
  typeof MicrosoftEntraProviderGroupRequestSchema
>

export const MicrosoftEntraProviderMappingSchema = Type.Object(
  {
    pk: Type.String({ format: 'uuid', readOnly: true }),
    managed: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
        }),
        Type.Null(),
      ]),
    ),
    name: Type.String(),
    expression: Type.String(),
    component: Type.String({
      description: "Get object's component so that we know how to edit the object",
      readOnly: true,
    }),
    verbose_name: Type.String({ description: "Return object's verbose_name", readOnly: true }),
    verbose_name_plural: Type.String({
      description: "Return object's plural verbose_name",
      readOnly: true,
    }),
    meta_model_name: Type.String({ description: 'Return internal model name', readOnly: true }),
  },
  { ref: 'MicrosoftEntraProviderMapping', description: 'MicrosoftEntraProviderMapping Serializer' },
)

export type MicrosoftEntraProviderMapping = Static<typeof MicrosoftEntraProviderMappingSchema>

export const MicrosoftEntraProviderMappingRequestSchema = Type.Object(
  {
    managed: Type.Optional(
      Type.Union([
        Type.String({
          minLength: 1,
          description:
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
        }),
        Type.Null(),
      ]),
    ),
    name: Type.String({ minLength: 1 }),
    expression: Type.String({ minLength: 1 }),
  },
  {
    ref: 'MicrosoftEntraProviderMappingRequest',
    description: 'MicrosoftEntraProviderMapping Serializer',
  },
)

export type MicrosoftEntraProviderMappingRequest = Static<
  typeof MicrosoftEntraProviderMappingRequestSchema
>

export const MicrosoftEntraProviderRequestSchema = Type.Object(
  {
    name: Type.String({ minLength: 1 }),
    property_mappings: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
    property_mappings_group: Type.Optional(
      Type.Array(Type.String({ format: 'uuid' }), {
        description: 'Property mappings used for group creation/updating.',
      }),
    ),
    client_id: Type.String({ minLength: 1 }),
    client_secret: Type.String({ minLength: 1, writeOnly: true }),
    tenant_id: Type.String({ minLength: 1 }),
    exclude_users_service_account: Type.Optional(Type.Boolean()),
    group_filters: Type.Optional(
      Type.Array(Type.String({ format: 'uuid' }), {
        description: 'Group filters used to define sync-scope for groups.',
      }),
    ),
    user_delete_action: Type.Optional(OutgoingSyncDeleteActionSchema),
    group_delete_action: Type.Optional(OutgoingSyncDeleteActionSchema),
    sync_page_size: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 2147483647,
        description: 'Controls the number of objects synced in a single task',
      }),
    ),
    discovery_enabled: Type.Optional(
      Type.Boolean({
        description:
          'When enabled, authentik will attempt to discover existing resources in the remote system.',
      }),
    ),
    sync_page_timeout: Type.Optional(
      Type.String({ minLength: 1, description: 'Timeout for synchronization of a single page' }),
    ),
    dry_run: Type.Optional(
      Type.Boolean({
        description:
          'When enabled, provider will not modify or create objects in the remote system.',
      }),
    ),
  },
  { ref: 'MicrosoftEntraProviderRequest', description: 'MicrosoftEntraProvider Serializer' },
)

export type MicrosoftEntraProviderRequest = Static<typeof MicrosoftEntraProviderRequestSchema>

export const MicrosoftEntraProviderUserSchema = Type.Object(
  {
    id: Type.String({ format: 'uuid', readOnly: true }),
    microsoft_id: Type.String(),
    user: Type.Integer(),
    user_obj: PartialUserSchema,
    provider: Type.Integer(),
    attributes: Type.Record(Type.String(), Type.Any(), { readOnly: true }),
  },
  { ref: 'MicrosoftEntraProviderUser', description: 'MicrosoftEntraProviderUser Serializer' },
)

export type MicrosoftEntraProviderUser = Static<typeof MicrosoftEntraProviderUserSchema>

export const MicrosoftEntraProviderUserRequestSchema = Type.Object(
  { microsoft_id: Type.String({ minLength: 1 }), user: Type.Integer(), provider: Type.Integer() },
  {
    ref: 'MicrosoftEntraProviderUserRequest',
    description: 'MicrosoftEntraProviderUser Serializer',
  },
)

export type MicrosoftEntraProviderUserRequest = Static<
  typeof MicrosoftEntraProviderUserRequestSchema
>

export const MicrosoftIntuneConnectorSchema = Type.Object(
  {
    connector_uuid: Type.Optional(Type.String({ format: 'uuid' })),
    name: Type.String(),
    enabled: Type.Optional(Type.Boolean()),
    component: Type.String({
      description: 'Get object component so that we know how to edit the object',
      readOnly: true,
    }),
    verbose_name: Type.String({ description: "Return object's verbose_name", readOnly: true }),
    verbose_name_plural: Type.String({
      description: "Return object's plural verbose_name",
      readOnly: true,
    }),
    meta_model_name: Type.String({ description: 'Return internal model name', readOnly: true }),
    client_id: Type.String(),
    tenant_id: Type.String(),
    certificate_authorities: Type.Optional(
      Type.Array(Type.String({ format: 'uuid' }), {
        description:
          'Certificate authorities which issue device certificates via Intune (Cloud PKI, SCEP or PKCS profiles), used by the endpoint stage to validate certificates. This option has a higher priority than the `client_certificate` option on `Brand`.',
      }),
    ),
  },
  { ref: 'MicrosoftIntuneConnector', description: 'MicrosoftIntuneConnector Serializer' },
)

export type MicrosoftIntuneConnector = Static<typeof MicrosoftIntuneConnectorSchema>

export const MicrosoftIntuneConnectorRequestSchema = Type.Object(
  {
    connector_uuid: Type.Optional(Type.String({ format: 'uuid' })),
    name: Type.String({ minLength: 1 }),
    enabled: Type.Optional(Type.Boolean()),
    client_id: Type.String({ minLength: 1 }),
    client_secret: Type.String({ minLength: 1, writeOnly: true }),
    tenant_id: Type.String({ minLength: 1 }),
    certificate_authorities: Type.Optional(
      Type.Array(Type.String({ format: 'uuid' }), {
        description:
          'Certificate authorities which issue device certificates via Intune (Cloud PKI, SCEP or PKCS profiles), used by the endpoint stage to validate certificates. This option has a higher priority than the `client_certificate` option on `Brand`.',
      }),
    ),
  },
  { ref: 'MicrosoftIntuneConnectorRequest', description: 'MicrosoftIntuneConnector Serializer' },
)

export type MicrosoftIntuneConnectorRequest = Static<typeof MicrosoftIntuneConnectorRequestSchema>

export const UserAttributeEnumSchema = Type.Union(
  [Type.Literal('username'), Type.Literal('email')],
  { ref: 'UserAttributeEnum' },
)

export type UserAttributeEnum = Static<typeof UserAttributeEnumSchema>

export const MutualTLSStageSchema = Type.Object(
  {
    pk: Type.String({ format: 'uuid', readOnly: true }),
    name: Type.String(),
    component: Type.String({
      description: 'Get object type so that we know how to edit the object',
      readOnly: true,
    }),
    verbose_name: Type.String({ description: "Return object's verbose_name", readOnly: true }),
    verbose_name_plural: Type.String({
      description: "Return object's plural verbose_name",
      readOnly: true,
    }),
    meta_model_name: Type.String({ description: 'Return internal model name', readOnly: true }),
    flow_set: Type.Array(FlowSetSchema, { readOnly: true }),
    mode: StageModeEnumSchema,
    certificate_authorities: Type.Optional(
      Type.Array(Type.String({ format: 'uuid' }), {
        description:
          'Configure certificate authorities to validate the certificate against. This option has a higher priority than the `client_certificate` option on `Brand`.',
      }),
    ),
    cert_attribute: CertAttributeEnumSchema,
    user_attribute: UserAttributeEnumSchema,
  },
  { ref: 'MutualTLSStage', description: 'MutualTLSStage Serializer' },
)

export type MutualTLSStage = Static<typeof MutualTLSStageSchema>

export const MutualTLSStageRequestSchema = Type.Object(
  {
    name: Type.String({ minLength: 1 }),
    mode: StageModeEnumSchema,
    certificate_authorities: Type.Optional(
      Type.Array(Type.String({ format: 'uuid' }), {
        description:
          'Configure certificate authorities to validate the certificate against. This option has a higher priority than the `client_certificate` option on `Brand`.',
      }),
    ),
    cert_attribute: CertAttributeEnumSchema,
    user_attribute: UserAttributeEnumSchema,
  },
  { ref: 'MutualTLSStageRequest', description: 'MutualTLSStage Serializer' },
)

export type MutualTLSStageRequest = Static<typeof MutualTLSStageRequestSchema>

export const NetworkBindingEnumSchema = Type.Union(
  [
    Type.Literal('no_binding'),
    Type.Literal('bind_asn'),
    Type.Literal('bind_asn_network'),
    Type.Literal('bind_asn_network_ip'),
  ],
  { ref: 'NetworkBindingEnum' },
)

export type NetworkBindingEnum = Static<typeof NetworkBindingEnumSchema>

export const SeverityEnumSchema = Type.Union(
  [Type.Literal('notice'), Type.Literal('warning'), Type.Literal('alert')],
  { ref: 'SeverityEnum' },
)

export type SeverityEnum = Static<typeof SeverityEnumSchema>

export const NotificationSchema = Type.Object(
  {
    pk: Type.String({ format: 'uuid', readOnly: true }),
    severity: SeverityEnumSchema,
    body: Type.String({ readOnly: true }),
    hyperlink: Type.Optional(Type.Union([Type.String({ maxLength: 4096 }), Type.Null()])),
    hyperlink_label: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    created: Type.String({ format: 'date-time', readOnly: true }),
    event: Type.Optional(EventSchema),
    seen: Type.Optional(Type.Boolean()),
  },
  { ref: 'Notification', description: 'Notification Serializer' },
)

export type Notification = Static<typeof NotificationSchema>

export const NotificationModeEnumSchema = Type.Union(
  [Type.Literal('all'), Type.Literal('direct'), Type.Literal('random_min_reviewers')],
  { ref: 'NotificationModeEnum' },
)

export type NotificationModeEnum = Static<typeof NotificationModeEnumSchema>

export const NotificationRequestSchema = Type.Object(
  {
    hyperlink: Type.Optional(Type.Union([Type.String({ maxLength: 4096 }), Type.Null()])),
    hyperlink_label: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    event: Type.Optional(EventRequestSchema),
    seen: Type.Optional(Type.Boolean()),
  },
  { ref: 'NotificationRequest', description: 'Notification Serializer' },
)

export type NotificationRequest = Static<typeof NotificationRequestSchema>

export const NotificationRuleSchema = Type.Object(
  {
    pk: Type.String({ format: 'uuid', readOnly: true }),
    name: Type.String(),
    transports: Type.Optional(
      Type.Array(Type.String({ format: 'uuid' }), {
        description:
          'Select which transports should be used to notify the user. If none are selected, the notification will only be shown in the authentik UI.',
      }),
    ),
    severity: Type.Optional(SeverityEnumSchema),
    destination_group: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description:
            "Define which group of users this notification should be sent and shown to. If left empty, Notification won't ben sent.",
        }),
        Type.Null(),
      ]),
    ),
    destination_group_obj: Type.Union([GroupSchema, Type.Null()]),
    destination_event_user: Type.Optional(
      Type.Boolean({
        description:
          'When enabled, notification will be sent to user the user that triggered the event.When destination_group is configured, notification is sent to both.',
      }),
    ),
  },
  { ref: 'NotificationRule', description: 'NotificationRule Serializer' },
)

export type NotificationRule = Static<typeof NotificationRuleSchema>

export const NotificationRuleRequestSchema = Type.Object(
  {
    name: Type.String({ minLength: 1 }),
    transports: Type.Optional(
      Type.Array(Type.String({ format: 'uuid' }), {
        description:
          'Select which transports should be used to notify the user. If none are selected, the notification will only be shown in the authentik UI.',
      }),
    ),
    severity: Type.Optional(SeverityEnumSchema),
    destination_group: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description:
            "Define which group of users this notification should be sent and shown to. If left empty, Notification won't ben sent.",
        }),
        Type.Null(),
      ]),
    ),
    destination_event_user: Type.Optional(
      Type.Boolean({
        description:
          'When enabled, notification will be sent to user the user that triggered the event.When destination_group is configured, notification is sent to both.',
      }),
    ),
  },
  { ref: 'NotificationRuleRequest', description: 'NotificationRule Serializer' },
)

export type NotificationRuleRequest = Static<typeof NotificationRuleRequestSchema>

export const TransportModeEnumSchema = Type.Union(
  [
    Type.Literal('local'),
    Type.Literal('webhook'),
    Type.Literal('webhook_slack'),
    Type.Literal('email'),
  ],
  { ref: 'TransportModeEnum' },
)

export type TransportModeEnum = Static<typeof TransportModeEnumSchema>

export const NotificationTransportSchema = Type.Object(
  {
    pk: Type.String({ format: 'uuid', readOnly: true }),
    name: Type.String(),
    mode: Type.Optional(TransportModeEnumSchema),
    mode_verbose: Type.String({
      description: 'Return selected mode with a UI Label',
      readOnly: true,
    }),
    webhook_url: Type.Optional(Type.String({ format: 'uri' })),
    webhook_ca: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description:
            'When set, the selected certificate is used to validate the certificate of the webhook server.',
        }),
        Type.Null(),
      ]),
    ),
    webhook_mapping_body: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description:
            'Customize the body of the request. Mapping should return data that is JSON-serializable.',
        }),
        Type.Null(),
      ]),
    ),
    webhook_mapping_headers: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description:
            'Configure additional headers to be sent. Mapping should return a dictionary of key-value pairs',
        }),
        Type.Null(),
      ]),
    ),
    email_subject_prefix: Type.Optional(Type.String()),
    email_template: Type.Optional(Type.String()),
    send_once: Type.Optional(
      Type.Boolean({
        description:
          'Only send notification once, for example when sending a webhook into a chat channel.',
      }),
    ),
  },
  { ref: 'NotificationTransport', description: 'NotificationTransport Serializer' },
)

export type NotificationTransport = Static<typeof NotificationTransportSchema>

export const NotificationTransportRequestSchema = Type.Object(
  {
    name: Type.String({ minLength: 1 }),
    mode: Type.Optional(TransportModeEnumSchema),
    webhook_url: Type.Optional(Type.String({ format: 'uri' })),
    webhook_ca: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description:
            'When set, the selected certificate is used to validate the certificate of the webhook server.',
        }),
        Type.Null(),
      ]),
    ),
    webhook_mapping_body: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description:
            'Customize the body of the request. Mapping should return data that is JSON-serializable.',
        }),
        Type.Null(),
      ]),
    ),
    webhook_mapping_headers: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description:
            'Configure additional headers to be sent. Mapping should return a dictionary of key-value pairs',
        }),
        Type.Null(),
      ]),
    ),
    email_subject_prefix: Type.Optional(Type.String()),
    email_template: Type.Optional(Type.String({ minLength: 1 })),
    send_once: Type.Optional(
      Type.Boolean({
        description:
          'Only send notification once, for example when sending a webhook into a chat channel.',
      }),
    ),
  },
  { ref: 'NotificationTransportRequest', description: 'NotificationTransport Serializer' },
)

export type NotificationTransportRequest = Static<typeof NotificationTransportRequestSchema>

export const NotificationTransportTestSchema = Type.Object(
  { messages: Type.Array(Type.String()) },
  { ref: 'NotificationTransportTest', description: 'Notification test serializer' },
)

export type NotificationTransportTest = Static<typeof NotificationTransportTestSchema>

export const NotificationWebhookMappingSchema = Type.Object(
  {
    pk: Type.String({ format: 'uuid', readOnly: true }),
    name: Type.String(),
    expression: Type.String(),
  },
  { ref: 'NotificationWebhookMapping', description: 'NotificationWebhookMapping Serializer' },
)

export type NotificationWebhookMapping = Static<typeof NotificationWebhookMappingSchema>

export const NotificationWebhookMappingRequestSchema = Type.Object(
  { name: Type.String({ minLength: 1 }), expression: Type.String({ minLength: 1 }) },
  {
    ref: 'NotificationWebhookMappingRequest',
    description: 'NotificationWebhookMapping Serializer',
  },
)

export type NotificationWebhookMappingRequest = Static<
  typeof NotificationWebhookMappingRequestSchema
>

export const OAuth2DynamicClientRegistrationSchema = Type.Object(
  {
    pbm_uuid: Type.String({ format: 'uuid', readOnly: true }),
    provider: Type.Integer(),
    default_application_group: Type.Optional(
      Type.String({ description: 'Group to assign to automatically created applications.' }),
    ),
    override_authorization_flow: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'Authorization flow applied to dynamically registered clients.',
        }),
        Type.Null(),
      ]),
    ),
    override_invalidation_flow: Type.Optional(
      Type.Union([Type.String({ format: 'uuid' }), Type.Null()]),
    ),
    override_property_mappings: Type.Optional(
      Type.Array(Type.String({ format: 'uuid' }), {
        description: 'Scope mappings applied to dynamically registered clients.',
      }),
    ),
    access_token_validity: Type.Optional(
      Type.String({
        description:
          'Maximum access token validity for registered clients (Format: hours=1;minutes=2;seconds=3).',
      }),
    ),
    refresh_token_validity: Type.Optional(
      Type.String({
        description:
          'Maximum refresh token validity for registered clients (Format: hours=1;minutes=2;seconds=3).',
      }),
    ),
    allowed_grant_types: Type.Optional(
      Type.Array(GrantTypeEnumSchema, { description: 'If empty, all grant types are allowed.' }),
    ),
    policy_engine_mode: Type.Optional(PolicyEngineModeSchema),
  },
  {
    ref: 'OAuth2DynamicClientRegistration',
    description: 'Serializer for OAuth2DynamicClientRegistration',
  },
)

export type OAuth2DynamicClientRegistration = Static<typeof OAuth2DynamicClientRegistrationSchema>

export const OAuth2DynamicClientRegistrationRequestSchema = Type.Object(
  {
    provider: Type.Integer(),
    default_application_group: Type.Optional(
      Type.String({ description: 'Group to assign to automatically created applications.' }),
    ),
    override_authorization_flow: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'Authorization flow applied to dynamically registered clients.',
        }),
        Type.Null(),
      ]),
    ),
    override_invalidation_flow: Type.Optional(
      Type.Union([Type.String({ format: 'uuid' }), Type.Null()]),
    ),
    override_property_mappings: Type.Optional(
      Type.Array(Type.String({ format: 'uuid' }), {
        description: 'Scope mappings applied to dynamically registered clients.',
      }),
    ),
    access_token_validity: Type.Optional(
      Type.String({
        minLength: 1,
        description:
          'Maximum access token validity for registered clients (Format: hours=1;minutes=2;seconds=3).',
      }),
    ),
    refresh_token_validity: Type.Optional(
      Type.String({
        minLength: 1,
        description:
          'Maximum refresh token validity for registered clients (Format: hours=1;minutes=2;seconds=3).',
      }),
    ),
    allowed_grant_types: Type.Optional(
      Type.Array(GrantTypeEnumSchema, { description: 'If empty, all grant types are allowed.' }),
    ),
    policy_engine_mode: Type.Optional(PolicyEngineModeSchema),
  },
  {
    ref: 'OAuth2DynamicClientRegistrationRequest',
    description: 'Serializer for OAuth2DynamicClientRegistration',
  },
)

export type OAuth2DynamicClientRegistrationRequest = Static<
  typeof OAuth2DynamicClientRegistrationRequestSchema
>

export const RedirectURITypeEnumSchema = Type.Union(
  [Type.Literal('authorization'), Type.Literal('logout')],
  { ref: 'RedirectURITypeEnum' },
)

export type RedirectURITypeEnum = Static<typeof RedirectURITypeEnumSchema>

export const RedirectURISchema = Type.Object(
  {
    matching_mode: MatchingModeEnumSchema,
    url: Type.String(),
    redirect_uri_type: Type.Optional(
      Type.Intersect([RedirectURITypeEnumSchema], { default: 'authorization' }),
    ),
  },
  { ref: 'RedirectURI', description: 'A single allowed redirect URI entry' },
)

export type RedirectURI = Static<typeof RedirectURISchema>

export const OAuth2ProviderLogoutMethodEnumSchema = Type.Union(
  [Type.Literal('backchannel'), Type.Literal('frontchannel')],
  { ref: 'OAuth2ProviderLogoutMethodEnum' },
)

export type OAuth2ProviderLogoutMethodEnum = Static<typeof OAuth2ProviderLogoutMethodEnumSchema>

export const SubModeEnumSchema = Type.Union(
  [
    Type.Literal('hashed_user_id'),
    Type.Literal('user_id'),
    Type.Literal('user_uuid'),
    Type.Literal('user_username'),
    Type.Literal('user_email'),
    Type.Literal('user_upn'),
  ],
  { ref: 'SubModeEnum' },
)

export type SubModeEnum = Static<typeof SubModeEnumSchema>

export const OAuth2ProviderSchema = Type.Object(
  {
    pk: Type.Integer({ readOnly: true }),
    name: Type.String(),
    authentication_flow: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description:
            'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
        }),
        Type.Null(),
      ]),
    ),
    authorization_flow: Type.String({
      format: 'uuid',
      description: 'Flow used when authorizing this provider.',
    }),
    invalidation_flow: Type.String({
      format: 'uuid',
      description: 'Flow used ending the session from a provider.',
    }),
    property_mappings: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
    component: Type.String({
      description: 'Get object component so that we know how to edit the object',
      readOnly: true,
    }),
    assigned_application_slug: Type.Union([
      Type.String({ description: 'Internal application name, used in URLs.', readOnly: true }),
      Type.Null(),
    ]),
    assigned_application_name: Type.Union([
      Type.String({ description: "Application's display Name.", readOnly: true }),
      Type.Null(),
    ]),
    assigned_backchannel_application_slug: Type.Union([
      Type.String({ description: 'Internal application name, used in URLs.', readOnly: true }),
      Type.Null(),
    ]),
    assigned_backchannel_application_name: Type.Union([
      Type.String({ description: "Application's display Name.", readOnly: true }),
      Type.Null(),
    ]),
    verbose_name: Type.String({ description: "Return object's verbose_name", readOnly: true }),
    verbose_name_plural: Type.String({
      description: "Return object's plural verbose_name",
      readOnly: true,
    }),
    meta_model_name: Type.String({ description: 'Return internal model name', readOnly: true }),
    client_type: Type.Optional(ClientTypeEnumSchema),
    grant_types: Type.Optional(Type.Array(GrantTypeEnumSchema)),
    client_id: Type.Optional(Type.String({ maxLength: 255 })),
    client_secret: Type.Optional(Type.String({ maxLength: 255 })),
    access_code_validity: Type.Optional(
      Type.String({
        description:
          'Access codes not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
      }),
    ),
    access_token_validity: Type.Optional(
      Type.String({
        description:
          'Tokens not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
      }),
    ),
    refresh_token_validity: Type.Optional(
      Type.String({
        description:
          'Tokens not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
      }),
    ),
    refresh_token_threshold: Type.Optional(
      Type.String({
        description:
          'When refreshing a token, if the refresh token is valid for less than this duration, it will be renewed. When set to seconds=0, token will always be renewed. (Format: hours=1;minutes=2;seconds=3).',
      }),
    ),
    include_claims_in_id_token: Type.Optional(
      Type.Boolean({
        description:
          "Include User claims from scopes in the id_token, for applications that don't access the userinfo endpoint.",
      }),
    ),
    signing_key: Type.Optional(
      Type.Union([
        Type.String({ format: 'uuid', description: 'Key used to sign the tokens.' }),
        Type.Null(),
      ]),
    ),
    encryption_key: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description:
            'Key used to encrypt the tokens. When set, tokens will be encrypted and returned as JWEs.',
        }),
        Type.Null(),
      ]),
    ),
    redirect_uris: Type.Array(RedirectURISchema),
    logout_uri: Type.Optional(Type.String({ format: 'uri' })),
    logout_method: Type.Optional(OAuth2ProviderLogoutMethodEnumSchema),
    sub_mode: Type.Optional(SubModeEnumSchema),
    issuer_mode: Type.Optional(IssuerModeEnumSchema),
    jwt_federation_sources: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
    jwt_federation_providers: Type.Optional(Type.Array(Type.Integer())),
  },
  { ref: 'OAuth2Provider', description: 'OAuth2Provider Serializer' },
)

export type OAuth2Provider = Static<typeof OAuth2ProviderSchema>

export const RedirectURIRequestSchema = Type.Object(
  {
    matching_mode: MatchingModeEnumSchema,
    url: Type.String({ minLength: 1 }),
    redirect_uri_type: Type.Optional(
      Type.Intersect([RedirectURITypeEnumSchema], { default: 'authorization' }),
    ),
  },
  { ref: 'RedirectURIRequest', description: 'A single allowed redirect URI entry' },
)

export type RedirectURIRequest = Static<typeof RedirectURIRequestSchema>

export const OAuth2ProviderRequestSchema = Type.Object(
  {
    name: Type.String({ minLength: 1 }),
    authentication_flow: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description:
            'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
        }),
        Type.Null(),
      ]),
    ),
    authorization_flow: Type.String({
      format: 'uuid',
      description: 'Flow used when authorizing this provider.',
    }),
    invalidation_flow: Type.String({
      format: 'uuid',
      description: 'Flow used ending the session from a provider.',
    }),
    property_mappings: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
    client_type: Type.Optional(ClientTypeEnumSchema),
    grant_types: Type.Optional(Type.Array(GrantTypeEnumSchema)),
    client_id: Type.Optional(Type.String({ minLength: 1, maxLength: 255 })),
    client_secret: Type.Optional(Type.String({ maxLength: 255 })),
    access_code_validity: Type.Optional(
      Type.String({
        minLength: 1,
        description:
          'Access codes not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
      }),
    ),
    access_token_validity: Type.Optional(
      Type.String({
        minLength: 1,
        description:
          'Tokens not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
      }),
    ),
    refresh_token_validity: Type.Optional(
      Type.String({
        minLength: 1,
        description:
          'Tokens not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
      }),
    ),
    refresh_token_threshold: Type.Optional(
      Type.String({
        minLength: 1,
        description:
          'When refreshing a token, if the refresh token is valid for less than this duration, it will be renewed. When set to seconds=0, token will always be renewed. (Format: hours=1;minutes=2;seconds=3).',
      }),
    ),
    include_claims_in_id_token: Type.Optional(
      Type.Boolean({
        description:
          "Include User claims from scopes in the id_token, for applications that don't access the userinfo endpoint.",
      }),
    ),
    signing_key: Type.Optional(
      Type.Union([
        Type.String({ format: 'uuid', description: 'Key used to sign the tokens.' }),
        Type.Null(),
      ]),
    ),
    encryption_key: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description:
            'Key used to encrypt the tokens. When set, tokens will be encrypted and returned as JWEs.',
        }),
        Type.Null(),
      ]),
    ),
    redirect_uris: Type.Array(RedirectURIRequestSchema),
    logout_uri: Type.Optional(Type.String({ format: 'uri' })),
    logout_method: Type.Optional(OAuth2ProviderLogoutMethodEnumSchema),
    sub_mode: Type.Optional(SubModeEnumSchema),
    issuer_mode: Type.Optional(IssuerModeEnumSchema),
    jwt_federation_sources: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
    jwt_federation_providers: Type.Optional(Type.Array(Type.Integer())),
  },
  { ref: 'OAuth2ProviderRequest', description: 'OAuth2Provider Serializer' },
)

export type OAuth2ProviderRequest = Static<typeof OAuth2ProviderRequestSchema>

export const OAuth2ProviderSetupURLsSchema = Type.Object(
  {
    issuer: Type.String({ readOnly: true }),
    authorize: Type.String({ readOnly: true }),
    token: Type.String({ readOnly: true }),
    user_info: Type.String({ readOnly: true }),
    provider_info: Type.String({ readOnly: true }),
    logout: Type.String({ readOnly: true }),
    jwks: Type.String({ readOnly: true }),
    dcr_registration: Type.Union([Type.String({ readOnly: true }), Type.Null()]),
  },
  { ref: 'OAuth2ProviderSetupURLs', description: 'OAuth2 Provider Metadata serializer' },
)

export type OAuth2ProviderSetupURLs = Static<typeof OAuth2ProviderSetupURLsSchema>

export const ProviderTypeEnumSchema = Type.Union(
  [
    Type.Literal('openidconnect'),
    Type.Literal('apple'),
    Type.Literal('discord'),
    Type.Literal('entraid'),
    Type.Literal('facebook'),
    Type.Literal('github'),
    Type.Literal('gitlab'),
    Type.Literal('google'),
    Type.Literal('mailcow'),
    Type.Literal('okta'),
    Type.Literal('patreon'),
    Type.Literal('reddit'),
    Type.Literal('slack'),
    Type.Literal('twitch'),
    Type.Literal('twitter'),
    Type.Literal('wechat'),
  ],
  { ref: 'ProviderTypeEnum' },
)

export type ProviderTypeEnum = Static<typeof ProviderTypeEnumSchema>

export const PKCEMethodEnumSchema = Type.Union(
  [Type.Literal('none'), Type.Literal('plain'), Type.Literal('S256')],
  { ref: 'PKCEMethodEnum' },
)

export type PKCEMethodEnum = Static<typeof PKCEMethodEnumSchema>

export const SourceTypeSchema = Type.Object(
  {
    name: Type.String(),
    verbose_name: Type.String(),
    urls_customizable: Type.Boolean(),
    request_token_url: Type.Union([Type.String({ readOnly: true }), Type.Null()]),
    authorization_url: Type.Union([Type.String({ readOnly: true }), Type.Null()]),
    access_token_url: Type.Union([Type.String({ readOnly: true }), Type.Null()]),
    profile_url: Type.Union([Type.String({ readOnly: true }), Type.Null()]),
    oidc_well_known_url: Type.Union([Type.String({ readOnly: true }), Type.Null()]),
    oidc_jwks_url: Type.Union([Type.String({ readOnly: true }), Type.Null()]),
  },
  { ref: 'SourceType', description: 'Serializer for SourceType' },
)

export type SourceType = Static<typeof SourceTypeSchema>

export const OAuthSourceSchema = Type.Object(
  {
    pk: Type.String({ format: 'uuid', readOnly: true }),
    name: Type.String({ description: "Source's display Name." }),
    slug: Type.String({
      pattern: '^[-a-zA-Z0-9_]+$',
      description: 'Internal source name, used in URLs.',
    }),
    enabled: Type.Optional(Type.Boolean()),
    promoted: Type.Optional(
      Type.Boolean({
        description:
          'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
      }),
    ),
    authentication_flow: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'Flow to use when authenticating existing users.',
        }),
        Type.Null(),
      ]),
    ),
    enrollment_flow: Type.Optional(
      Type.Union([
        Type.String({ format: 'uuid', description: 'Flow to use when enrolling new users.' }),
        Type.Null(),
      ]),
    ),
    user_property_mappings: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
    group_property_mappings: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
    component: Type.String({
      description: 'Get object component so that we know how to edit the object',
      readOnly: true,
    }),
    verbose_name: Type.String({ description: "Return object's verbose_name", readOnly: true }),
    verbose_name_plural: Type.String({
      description: "Return object's plural verbose_name",
      readOnly: true,
    }),
    meta_model_name: Type.String({ description: 'Return internal model name', readOnly: true }),
    policy_engine_mode: Type.Optional(PolicyEngineModeSchema),
    user_matching_mode: Type.Optional(UserMatchingModeEnumSchema),
    managed: Type.Union([
      Type.String({
        description:
          'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
        readOnly: true,
      }),
      Type.Null(),
    ]),
    user_path_template: Type.Optional(Type.String()),
    icon: Type.Optional(Type.String()),
    icon_url: Type.Union([Type.String({ readOnly: true }), Type.Null()]),
    icon_themed_urls: Type.Union([ThemedUrlsSchema, Type.Null()]),
    group_matching_mode: Type.Optional(GroupMatchingModeEnumSchema),
    provider_type: ProviderTypeEnumSchema,
    request_token_url: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'URL used to request the initial token. This URL is only required for OAuth 1.',
        }),
        Type.Null(),
      ]),
    ),
    authorization_url: Type.Optional(
      Type.Union([
        Type.String({ description: 'URL the user is redirect to to conest the flow.' }),
        Type.Null(),
      ]),
    ),
    access_token_url: Type.Optional(
      Type.Union([
        Type.String({ description: 'URL used by authentik to retrieve tokens.' }),
        Type.Null(),
      ]),
    ),
    profile_url: Type.Optional(
      Type.Union([
        Type.String({ description: 'URL used by authentik to get user information.' }),
        Type.Null(),
      ]),
    ),
    pkce: Type.Optional(PKCEMethodEnumSchema),
    consumer_key: Type.String(),
    callback_url: Type.String({ description: 'Get OAuth Callback URL', readOnly: true }),
    additional_scopes: Type.Optional(Type.String()),
    type: SourceTypeSchema,
    oidc_well_known_url: Type.Optional(Type.String()),
    oidc_jwks_url: Type.Optional(Type.String()),
    oidc_jwks: Type.Optional(Type.Record(Type.String(), Type.Any())),
    authorization_code_auth_method: Type.Optional(AuthorizationCodeAuthMethodEnumSchema),
  },
  { ref: 'OAuthSource', description: 'OAuth Source Serializer' },
)

export type OAuthSource = Static<typeof OAuthSourceSchema>

export const OAuthSourcePropertyMappingSchema = Type.Object(
  {
    pk: Type.String({ format: 'uuid', readOnly: true }),
    managed: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
        }),
        Type.Null(),
      ]),
    ),
    name: Type.String(),
    expression: Type.String(),
    component: Type.String({
      description: "Get object's component so that we know how to edit the object",
      readOnly: true,
    }),
    verbose_name: Type.String({ description: "Return object's verbose_name", readOnly: true }),
    verbose_name_plural: Type.String({
      description: "Return object's plural verbose_name",
      readOnly: true,
    }),
    meta_model_name: Type.String({ description: 'Return internal model name', readOnly: true }),
  },
  { ref: 'OAuthSourcePropertyMapping', description: 'OAuthSourcePropertyMapping Serializer' },
)

export type OAuthSourcePropertyMapping = Static<typeof OAuthSourcePropertyMappingSchema>

export const OAuthSourcePropertyMappingRequestSchema = Type.Object(
  {
    managed: Type.Optional(
      Type.Union([
        Type.String({
          minLength: 1,
          description:
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
        }),
        Type.Null(),
      ]),
    ),
    name: Type.String({ minLength: 1 }),
    expression: Type.String({ minLength: 1 }),
  },
  {
    ref: 'OAuthSourcePropertyMappingRequest',
    description: 'OAuthSourcePropertyMapping Serializer',
  },
)

export type OAuthSourcePropertyMappingRequest = Static<
  typeof OAuthSourcePropertyMappingRequestSchema
>

export const OAuthSourceRequestSchema = Type.Object(
  {
    name: Type.String({ minLength: 1, description: "Source's display Name." }),
    slug: Type.String({
      pattern: '^[-a-zA-Z0-9_]+$',
      minLength: 1,
      description: 'Internal source name, used in URLs.',
    }),
    enabled: Type.Optional(Type.Boolean()),
    promoted: Type.Optional(
      Type.Boolean({
        description:
          'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
      }),
    ),
    authentication_flow: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'Flow to use when authenticating existing users.',
        }),
        Type.Null(),
      ]),
    ),
    enrollment_flow: Type.Optional(
      Type.Union([
        Type.String({ format: 'uuid', description: 'Flow to use when enrolling new users.' }),
        Type.Null(),
      ]),
    ),
    user_property_mappings: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
    group_property_mappings: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
    policy_engine_mode: Type.Optional(PolicyEngineModeSchema),
    user_matching_mode: Type.Optional(UserMatchingModeEnumSchema),
    user_path_template: Type.Optional(Type.String({ minLength: 1 })),
    icon: Type.Optional(Type.String()),
    group_matching_mode: Type.Optional(GroupMatchingModeEnumSchema),
    provider_type: ProviderTypeEnumSchema,
    request_token_url: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'URL used to request the initial token. This URL is only required for OAuth 1.',
        }),
        Type.Null(),
      ]),
    ),
    authorization_url: Type.Optional(
      Type.Union([
        Type.String({ description: 'URL the user is redirect to to conest the flow.' }),
        Type.Null(),
      ]),
    ),
    access_token_url: Type.Optional(
      Type.Union([
        Type.String({ description: 'URL used by authentik to retrieve tokens.' }),
        Type.Null(),
      ]),
    ),
    profile_url: Type.Optional(
      Type.Union([
        Type.String({ description: 'URL used by authentik to get user information.' }),
        Type.Null(),
      ]),
    ),
    pkce: Type.Optional(PKCEMethodEnumSchema),
    consumer_key: Type.String({ minLength: 1 }),
    consumer_secret: Type.Optional(Type.String({ writeOnly: true })),
    additional_scopes: Type.Optional(Type.String()),
    oidc_well_known_url: Type.Optional(Type.String()),
    oidc_jwks_url: Type.Optional(Type.String()),
    oidc_jwks: Type.Optional(Type.Record(Type.String(), Type.Any())),
    authorization_code_auth_method: Type.Optional(AuthorizationCodeAuthMethodEnumSchema),
  },
  { ref: 'OAuthSourceRequest', description: 'OAuth Source Serializer' },
)

export type OAuthSourceRequest = Static<typeof OAuthSourceRequestSchema>

export const ObjectAttributeTypeEnumSchema = Type.Union(
  [Type.Literal('text'), Type.Literal('number'), Type.Literal('boolean')],
  { ref: 'ObjectAttributeTypeEnum' },
)

export type ObjectAttributeTypeEnum = Static<typeof ObjectAttributeTypeEnumSchema>

export const ObjectAttributeSchema = Type.Object(
  {
    pk: Type.String({ format: 'uuid', readOnly: true }),
    object_type: Type.String(),
    object_type_obj: ContentTypeSchema,
    enabled: Type.Optional(Type.Boolean({ default: true })),
    created: Type.String({ format: 'date-time', readOnly: true }),
    key: Type.String(),
    label: Type.String(),
    last_updated: Type.String({ format: 'date-time', readOnly: true }),
    regex: Type.Optional(Type.String()),
    type: ObjectAttributeTypeEnumSchema,
    group: Type.Optional(Type.String()),
    managed: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
        }),
        Type.Null(),
      ]),
    ),
    is_unique: Type.Optional(Type.Boolean()),
    is_required: Type.Optional(Type.Boolean()),
  },
  { ref: 'ObjectAttribute' },
)

export type ObjectAttribute = Static<typeof ObjectAttributeSchema>

export const ObjectAttributeRequestSchema = Type.Object(
  {
    object_type: Type.String({ minLength: 1 }),
    enabled: Type.Optional(Type.Boolean({ default: true })),
    key: Type.String({ minLength: 1 }),
    label: Type.String({ minLength: 1 }),
    regex: Type.Optional(Type.String()),
    type: ObjectAttributeTypeEnumSchema,
    group: Type.Optional(Type.String()),
    managed: Type.Optional(
      Type.Union([
        Type.String({
          minLength: 1,
          description:
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
        }),
        Type.Null(),
      ]),
    ),
    is_unique: Type.Optional(Type.Boolean()),
    is_required: Type.Optional(Type.Boolean()),
  },
  { ref: 'ObjectAttributeRequest' },
)

export type ObjectAttributeRequest = Static<typeof ObjectAttributeRequestSchema>

export const OffboardingActionEnumSchema = Type.Union(
  [Type.Literal('deactivate'), Type.Literal('delete')],
  { ref: 'OffboardingActionEnum' },
)

export type OffboardingActionEnum = Static<typeof OffboardingActionEnumSchema>

export const OffboardingStatusEnumSchema = Type.Union(
  [
    Type.Literal('pending'),
    Type.Literal('completed'),
    Type.Literal('failed'),
    Type.Literal('canceled'),
  ],
  { ref: 'OffboardingStatusEnum' },
)

export type OffboardingStatusEnum = Static<typeof OffboardingStatusEnumSchema>

export const OpenIDConnectConfigurationSchema = Type.Object(
  {
    issuer: Type.String(),
    authorization_endpoint: Type.String(),
    token_endpoint: Type.String(),
    userinfo_endpoint: Type.String(),
    end_session_endpoint: Type.String(),
    introspection_endpoint: Type.String(),
    jwks_uri: Type.String(),
    response_types_supported: Type.Array(Type.String()),
    id_token_signing_alg_values_supported: Type.Array(Type.String()),
    subject_types_supported: Type.Array(Type.String()),
    token_endpoint_auth_methods_supported: Type.Array(Type.String()),
  },
  {
    ref: 'OpenIDConnectConfiguration',
    description: 'rest_framework Serializer for OIDC Configuration',
  },
)

export type OpenIDConnectConfiguration = Static<typeof OpenIDConnectConfigurationSchema>

export const OutpostTypeEnumSchema = Type.Union(
  [Type.Literal('proxy'), Type.Literal('ldap'), Type.Literal('radius'), Type.Literal('rac')],
  { ref: 'OutpostTypeEnum' },
)

export type OutpostTypeEnum = Static<typeof OutpostTypeEnumSchema>

export const ServiceConnectionSchema = Type.Object(
  {
    pk: Type.String({ format: 'uuid', readOnly: true }),
    name: Type.String(),
    local: Type.Optional(
      Type.Boolean({
        description:
          'If enabled, use the local connection. Required Docker socket/Kubernetes Integration',
      }),
    ),
    component: Type.String({
      description: 'Return component used to edit this object',
      readOnly: true,
    }),
    verbose_name: Type.String({ description: "Return object's verbose_name", readOnly: true }),
    verbose_name_plural: Type.String({
      description: "Return object's plural verbose_name",
      readOnly: true,
    }),
    meta_model_name: Type.String({ description: 'Return internal model name', readOnly: true }),
  },
  { ref: 'ServiceConnection', description: 'ServiceConnection Serializer' },
)

export type ServiceConnection = Static<typeof ServiceConnectionSchema>

export const OutpostSchema = Type.Object(
  {
    pk: Type.String({ format: 'uuid', readOnly: true }),
    name: Type.String(),
    type: OutpostTypeEnumSchema,
    providers: Type.Array(Type.Integer()),
    providers_obj: Type.Array(ProviderSchema, { readOnly: true }),
    service_connection: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description:
            'Select Service-Connection authentik should use to manage this outpost. Leave empty if authentik should not handle the deployment.',
        }),
        Type.Null(),
      ]),
    ),
    service_connection_obj: Type.Union([ServiceConnectionSchema, Type.Null()]),
    refresh_interval_s: Type.Integer({ readOnly: true }),
    token_identifier: Type.String({ description: 'Get Token identifier', readOnly: true }),
    config: Type.Record(Type.String(), Type.Any()),
    managed: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'Outpost', description: 'Outpost Serializer' },
)

export type Outpost = Static<typeof OutpostSchema>

export const OutpostDefaultConfigSchema = Type.Object(
  { config: Type.Record(Type.String(), Type.Any(), { readOnly: true }) },
  { ref: 'OutpostDefaultConfig', description: 'Global default outpost config' },
)

export type OutpostDefaultConfig = Static<typeof OutpostDefaultConfigSchema>

export const OutpostHealthSchema = Type.Object(
  {
    uid: Type.String({ readOnly: true }),
    last_seen: Type.String({ format: 'date-time', readOnly: true }),
    version: Type.String({ readOnly: true }),
    golang_version: Type.String({ readOnly: true }),
    openssl_enabled: Type.Boolean({ readOnly: true }),
    openssl_version: Type.String({ readOnly: true }),
    fips_enabled: Type.Union([
      Type.Boolean({ description: 'Get FIPS enabled', readOnly: true }),
      Type.Null(),
    ]),
    version_should: Type.String({ readOnly: true }),
    version_outdated: Type.Boolean({ readOnly: true }),
    build_hash: Type.String({ readOnly: true }),
    build_hash_should: Type.String({ readOnly: true }),
    hostname: Type.String({ readOnly: true }),
  },
  { ref: 'OutpostHealth', description: 'Outpost health status' },
)

export type OutpostHealth = Static<typeof OutpostHealthSchema>

export const OutpostRequestSchema = Type.Object(
  {
    name: Type.String({ minLength: 1 }),
    type: OutpostTypeEnumSchema,
    providers: Type.Array(Type.Integer()),
    service_connection: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description:
            'Select Service-Connection authentik should use to manage this outpost. Leave empty if authentik should not handle the deployment.',
        }),
        Type.Null(),
      ]),
    ),
    config: Type.Record(Type.String(), Type.Any()),
    managed: Type.Optional(
      Type.Union([
        Type.String({
          minLength: 1,
          description:
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'OutpostRequest', description: 'Outpost Serializer' },
)

export type OutpostRequest = Static<typeof OutpostRequestSchema>

export const PaginationSchema = Type.Object(
  {
    next: Type.Number(),
    previous: Type.Number(),
    count: Type.Number(),
    current: Type.Number(),
    total_pages: Type.Number(),
    start_index: Type.Number(),
    end_index: Type.Number(),
  },
  { ref: 'Pagination' },
)

export type Pagination = Static<typeof PaginationSchema>

export const PaginatedAccountLockdownStageListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    results: Type.Array(AccountLockdownStageSchema),
    autocomplete: AutocompleteSchema,
  },
  { ref: 'PaginatedAccountLockdownStageList' },
)

export type PaginatedAccountLockdownStageList = Static<
  typeof PaginatedAccountLockdownStageListSchema
>

export const PaginatedAgentConnectorListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    results: Type.Array(AgentConnectorSchema),
    autocomplete: AutocompleteSchema,
  },
  { ref: 'PaginatedAgentConnectorList' },
)

export type PaginatedAgentConnectorList = Static<typeof PaginatedAgentConnectorListSchema>

export const PaginatedAgentListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    results: Type.Array(AgentSchema),
    autocomplete: AutocompleteSchema,
  },
  { ref: 'PaginatedAgentList' },
)

export type PaginatedAgentList = Static<typeof PaginatedAgentListSchema>

export const PaginatedAppleIndependentSecureEnclaveListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    results: Type.Array(AppleIndependentSecureEnclaveSchema),
    autocomplete: AutocompleteSchema,
  },
  { ref: 'PaginatedAppleIndependentSecureEnclaveList' },
)

export type PaginatedAppleIndependentSecureEnclaveList = Static<
  typeof PaginatedAppleIndependentSecureEnclaveListSchema
>

export const PaginatedApplicationEntitlementListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    results: Type.Array(ApplicationEntitlementSchema),
    autocomplete: AutocompleteSchema,
  },
  { ref: 'PaginatedApplicationEntitlementList' },
)

export type PaginatedApplicationEntitlementList = Static<
  typeof PaginatedApplicationEntitlementListSchema
>

export const PaginatedApplicationListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    results: Type.Array(ApplicationSchema),
    autocomplete: AutocompleteSchema,
  },
  { ref: 'PaginatedApplicationList' },
)

export type PaginatedApplicationList = Static<typeof PaginatedApplicationListSchema>

export const PaginatedAuthenticatedSessionListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    results: Type.Array(AuthenticatedSessionSchema),
    autocomplete: AutocompleteSchema,
  },
  { ref: 'PaginatedAuthenticatedSessionList' },
)

export type PaginatedAuthenticatedSessionList = Static<
  typeof PaginatedAuthenticatedSessionListSchema
>

export const PaginatedAuthenticatorDuoStageListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    results: Type.Array(AuthenticatorDuoStageSchema),
    autocomplete: AutocompleteSchema,
  },
  { ref: 'PaginatedAuthenticatorDuoStageList' },
)

export type PaginatedAuthenticatorDuoStageList = Static<
  typeof PaginatedAuthenticatorDuoStageListSchema
>

export const PaginatedAuthenticatorEmailStageListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    results: Type.Array(AuthenticatorEmailStageSchema),
    autocomplete: AutocompleteSchema,
  },
  { ref: 'PaginatedAuthenticatorEmailStageList' },
)

export type PaginatedAuthenticatorEmailStageList = Static<
  typeof PaginatedAuthenticatorEmailStageListSchema
>

export const PaginatedAuthenticatorEndpointGDTCStageListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    results: Type.Array(AuthenticatorEndpointGDTCStageSchema),
    autocomplete: AutocompleteSchema,
  },
  { ref: 'PaginatedAuthenticatorEndpointGDTCStageList' },
)

export type PaginatedAuthenticatorEndpointGDTCStageList = Static<
  typeof PaginatedAuthenticatorEndpointGDTCStageListSchema
>

export const PaginatedAuthenticatorSMSStageListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    results: Type.Array(AuthenticatorSMSStageSchema),
    autocomplete: AutocompleteSchema,
  },
  { ref: 'PaginatedAuthenticatorSMSStageList' },
)

export type PaginatedAuthenticatorSMSStageList = Static<
  typeof PaginatedAuthenticatorSMSStageListSchema
>

export const PaginatedAuthenticatorStaticStageListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    results: Type.Array(AuthenticatorStaticStageSchema),
    autocomplete: AutocompleteSchema,
  },
  { ref: 'PaginatedAuthenticatorStaticStageList' },
)

export type PaginatedAuthenticatorStaticStageList = Static<
  typeof PaginatedAuthenticatorStaticStageListSchema
>

export const PaginatedAuthenticatorTOTPStageListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    results: Type.Array(AuthenticatorTOTPStageSchema),
    autocomplete: AutocompleteSchema,
  },
  { ref: 'PaginatedAuthenticatorTOTPStageList' },
)

export type PaginatedAuthenticatorTOTPStageList = Static<
  typeof PaginatedAuthenticatorTOTPStageListSchema
>

export const PaginatedAuthenticatorValidateStageListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    results: Type.Array(AuthenticatorValidateStageSchema),
    autocomplete: AutocompleteSchema,
  },
  { ref: 'PaginatedAuthenticatorValidateStageList' },
)

export type PaginatedAuthenticatorValidateStageList = Static<
  typeof PaginatedAuthenticatorValidateStageListSchema
>

export const PaginatedAuthenticatorWebAuthnStageListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    results: Type.Array(AuthenticatorWebAuthnStageSchema),
    autocomplete: AutocompleteSchema,
  },
  { ref: 'PaginatedAuthenticatorWebAuthnStageList' },
)

export type PaginatedAuthenticatorWebAuthnStageList = Static<
  typeof PaginatedAuthenticatorWebAuthnStageListSchema
>

export const PaginatedBlueprintInstanceListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    results: Type.Array(BlueprintInstanceSchema),
    autocomplete: AutocompleteSchema,
  },
  { ref: 'PaginatedBlueprintInstanceList' },
)

export type PaginatedBlueprintInstanceList = Static<typeof PaginatedBlueprintInstanceListSchema>

export const PaginatedBrandListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    results: Type.Array(BrandSchema),
    autocomplete: AutocompleteSchema,
  },
  { ref: 'PaginatedBrandList' },
)

export type PaginatedBrandList = Static<typeof PaginatedBrandListSchema>

export const PaginatedCaptchaStageListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    results: Type.Array(CaptchaStageSchema),
    autocomplete: AutocompleteSchema,
  },
  { ref: 'PaginatedCaptchaStageList' },
)

export type PaginatedCaptchaStageList = Static<typeof PaginatedCaptchaStageListSchema>

export const PaginatedCertificateKeyPairListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    results: Type.Array(CertificateKeyPairSchema),
    autocomplete: AutocompleteSchema,
  },
  { ref: 'PaginatedCertificateKeyPairList' },
)

export type PaginatedCertificateKeyPairList = Static<typeof PaginatedCertificateKeyPairListSchema>

export const PaginatedConnectionTokenListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    results: Type.Array(ConnectionTokenSchema),
    autocomplete: AutocompleteSchema,
  },
  { ref: 'PaginatedConnectionTokenList' },
)

export type PaginatedConnectionTokenList = Static<typeof PaginatedConnectionTokenListSchema>

export const PaginatedConnectorListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    results: Type.Array(ConnectorSchema),
    autocomplete: AutocompleteSchema,
  },
  { ref: 'PaginatedConnectorList' },
)

export type PaginatedConnectorList = Static<typeof PaginatedConnectorListSchema>

export const PaginatedConsentStageListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    results: Type.Array(ConsentStageSchema),
    autocomplete: AutocompleteSchema,
  },
  { ref: 'PaginatedConsentStageList' },
)

export type PaginatedConsentStageList = Static<typeof PaginatedConsentStageListSchema>

export const PaginatedCustomPermissionListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    results: Type.Array(CustomPermissionSchema),
    autocomplete: AutocompleteSchema,
  },
  { ref: 'PaginatedCustomPermissionList' },
)

export type PaginatedCustomPermissionList = Static<typeof PaginatedCustomPermissionListSchema>

export const PaginatedDataExportListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    results: Type.Array(DataExportSchema),
    autocomplete: AutocompleteSchema,
  },
  { ref: 'PaginatedDataExportList' },
)

export type PaginatedDataExportList = Static<typeof PaginatedDataExportListSchema>

export const PaginatedDenyStageListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    results: Type.Array(DenyStageSchema),
    autocomplete: AutocompleteSchema,
  },
  { ref: 'PaginatedDenyStageList' },
)

export type PaginatedDenyStageList = Static<typeof PaginatedDenyStageListSchema>

export const PaginatedDeviceAccessGroupListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    results: Type.Array(DeviceAccessGroupSchema),
    autocomplete: AutocompleteSchema,
  },
  { ref: 'PaginatedDeviceAccessGroupList' },
)

export type PaginatedDeviceAccessGroupList = Static<typeof PaginatedDeviceAccessGroupListSchema>

export const PaginatedDeviceUserBindingListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    results: Type.Array(DeviceUserBindingSchema),
    autocomplete: AutocompleteSchema,
  },
  { ref: 'PaginatedDeviceUserBindingList' },
)

export type PaginatedDeviceUserBindingList = Static<typeof PaginatedDeviceUserBindingListSchema>

export const PaginatedDockerServiceConnectionListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    results: Type.Array(DockerServiceConnectionSchema),
    autocomplete: AutocompleteSchema,
  },
  { ref: 'PaginatedDockerServiceConnectionList' },
)

export type PaginatedDockerServiceConnectionList = Static<
  typeof PaginatedDockerServiceConnectionListSchema
>

export const PaginatedDummyPolicyListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    results: Type.Array(DummyPolicySchema),
    autocomplete: AutocompleteSchema,
  },
  { ref: 'PaginatedDummyPolicyList' },
)

export type PaginatedDummyPolicyList = Static<typeof PaginatedDummyPolicyListSchema>

export const PaginatedDummyStageListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    results: Type.Array(DummyStageSchema),
    autocomplete: AutocompleteSchema,
  },
  { ref: 'PaginatedDummyStageList' },
)

export type PaginatedDummyStageList = Static<typeof PaginatedDummyStageListSchema>

export const PaginatedDuoDeviceListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    results: Type.Array(DuoDeviceSchema),
    autocomplete: AutocompleteSchema,
  },
  { ref: 'PaginatedDuoDeviceList' },
)

export type PaginatedDuoDeviceList = Static<typeof PaginatedDuoDeviceListSchema>

export const PaginatedEmailDeviceListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    results: Type.Array(EmailDeviceSchema),
    autocomplete: AutocompleteSchema,
  },
  { ref: 'PaginatedEmailDeviceList' },
)

export type PaginatedEmailDeviceList = Static<typeof PaginatedEmailDeviceListSchema>

export const PaginatedEmailStageListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    results: Type.Array(EmailStageSchema),
    autocomplete: AutocompleteSchema,
  },
  { ref: 'PaginatedEmailStageList' },
)

export type PaginatedEmailStageList = Static<typeof PaginatedEmailStageListSchema>

export const PaginatedEndpointDeviceListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    results: Type.Array(EndpointDeviceSchema),
    autocomplete: AutocompleteSchema,
  },
  { ref: 'PaginatedEndpointDeviceList' },
)

export type PaginatedEndpointDeviceList = Static<typeof PaginatedEndpointDeviceListSchema>

export const PaginatedEndpointStageListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    results: Type.Array(EndpointStageSchema),
    autocomplete: AutocompleteSchema,
  },
  { ref: 'PaginatedEndpointStageList' },
)

export type PaginatedEndpointStageList = Static<typeof PaginatedEndpointStageListSchema>

export const PaginatedEnrollmentTokenListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    results: Type.Array(EnrollmentTokenSchema),
    autocomplete: AutocompleteSchema,
  },
  { ref: 'PaginatedEnrollmentTokenList' },
)

export type PaginatedEnrollmentTokenList = Static<typeof PaginatedEnrollmentTokenListSchema>

export const PaginatedEventListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    results: Type.Array(EventSchema),
    autocomplete: AutocompleteSchema,
  },
  { ref: 'PaginatedEventList' },
)

export type PaginatedEventList = Static<typeof PaginatedEventListSchema>

export const PaginatedEventMatcherPolicyListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    results: Type.Array(EventMatcherPolicySchema),
    autocomplete: AutocompleteSchema,
  },
  { ref: 'PaginatedEventMatcherPolicyList' },
)

export type PaginatedEventMatcherPolicyList = Static<typeof PaginatedEventMatcherPolicyListSchema>

export const PaginatedExpiringBaseGrantModelListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    results: Type.Array(ExpiringBaseGrantModelSchema),
    autocomplete: AutocompleteSchema,
  },
  { ref: 'PaginatedExpiringBaseGrantModelList' },
)

export type PaginatedExpiringBaseGrantModelList = Static<
  typeof PaginatedExpiringBaseGrantModelListSchema
>

export const PaginatedExpressionPolicyListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    results: Type.Array(ExpressionPolicySchema),
    autocomplete: AutocompleteSchema,
  },
  { ref: 'PaginatedExpressionPolicyList' },
)

export type PaginatedExpressionPolicyList = Static<typeof PaginatedExpressionPolicyListSchema>

export const PaginatedExtraRoleObjectPermissionListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    results: Type.Array(ExtraRoleObjectPermissionSchema),
    autocomplete: AutocompleteSchema,
  },
  { ref: 'PaginatedExtraRoleObjectPermissionList' },
)

export type PaginatedExtraRoleObjectPermissionList = Static<
  typeof PaginatedExtraRoleObjectPermissionListSchema
>

export const PaginatedFleetConnectorListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    results: Type.Array(FleetConnectorSchema),
    autocomplete: AutocompleteSchema,
  },
  { ref: 'PaginatedFleetConnectorList' },
)

export type PaginatedFleetConnectorList = Static<typeof PaginatedFleetConnectorListSchema>

export const PaginatedFlowListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    results: Type.Array(FlowSchema),
    autocomplete: AutocompleteSchema,
  },
  { ref: 'PaginatedFlowList' },
)

export type PaginatedFlowList = Static<typeof PaginatedFlowListSchema>

export const PaginatedFlowStageBindingListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    results: Type.Array(FlowStageBindingSchema),
    autocomplete: AutocompleteSchema,
  },
  { ref: 'PaginatedFlowStageBindingList' },
)

export type PaginatedFlowStageBindingList = Static<typeof PaginatedFlowStageBindingListSchema>

export const PaginatedGeoIPPolicyListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    results: Type.Array(GeoIPPolicySchema),
    autocomplete: AutocompleteSchema,
  },
  { ref: 'PaginatedGeoIPPolicyList' },
)

export type PaginatedGeoIPPolicyList = Static<typeof PaginatedGeoIPPolicyListSchema>

export const PaginatedGoogleChromeConnectorListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    results: Type.Array(GoogleChromeConnectorSchema),
    autocomplete: AutocompleteSchema,
  },
  { ref: 'PaginatedGoogleChromeConnectorList' },
)

export type PaginatedGoogleChromeConnectorList = Static<
  typeof PaginatedGoogleChromeConnectorListSchema
>

export const PaginatedGoogleEndpointDeviceListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    results: Type.Array(GoogleEndpointDeviceSchema),
    autocomplete: AutocompleteSchema,
  },
  { ref: 'PaginatedGoogleEndpointDeviceList' },
)

export type PaginatedGoogleEndpointDeviceList = Static<
  typeof PaginatedGoogleEndpointDeviceListSchema
>

export const PaginatedGoogleWorkspaceProviderGroupListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    results: Type.Array(GoogleWorkspaceProviderGroupSchema),
    autocomplete: AutocompleteSchema,
  },
  { ref: 'PaginatedGoogleWorkspaceProviderGroupList' },
)

export type PaginatedGoogleWorkspaceProviderGroupList = Static<
  typeof PaginatedGoogleWorkspaceProviderGroupListSchema
>

export const PaginatedGoogleWorkspaceProviderListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    results: Type.Array(GoogleWorkspaceProviderSchema),
    autocomplete: AutocompleteSchema,
  },
  { ref: 'PaginatedGoogleWorkspaceProviderList' },
)

export type PaginatedGoogleWorkspaceProviderList = Static<
  typeof PaginatedGoogleWorkspaceProviderListSchema
>

export const PaginatedGoogleWorkspaceProviderMappingListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    results: Type.Array(GoogleWorkspaceProviderMappingSchema),
    autocomplete: AutocompleteSchema,
  },
  { ref: 'PaginatedGoogleWorkspaceProviderMappingList' },
)

export type PaginatedGoogleWorkspaceProviderMappingList = Static<
  typeof PaginatedGoogleWorkspaceProviderMappingListSchema
>

export const PaginatedGoogleWorkspaceProviderUserListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    results: Type.Array(GoogleWorkspaceProviderUserSchema),
    autocomplete: AutocompleteSchema,
  },
  { ref: 'PaginatedGoogleWorkspaceProviderUserList' },
)

export type PaginatedGoogleWorkspaceProviderUserList = Static<
  typeof PaginatedGoogleWorkspaceProviderUserListSchema
>

export const PaginatedGrantRequestListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    results: Type.Array(GrantRequestSchema),
    autocomplete: AutocompleteSchema,
  },
  { ref: 'PaginatedGrantRequestList' },
)

export type PaginatedGrantRequestList = Static<typeof PaginatedGrantRequestListSchema>

export const PaginatedGroupKerberosSourceConnectionListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    results: Type.Array(GroupKerberosSourceConnectionSchema),
    autocomplete: AutocompleteSchema,
  },
  { ref: 'PaginatedGroupKerberosSourceConnectionList' },
)

export type PaginatedGroupKerberosSourceConnectionList = Static<
  typeof PaginatedGroupKerberosSourceConnectionListSchema
>

export const PaginatedGroupLDAPSourceConnectionListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    results: Type.Array(GroupLDAPSourceConnectionSchema),
    autocomplete: AutocompleteSchema,
  },
  { ref: 'PaginatedGroupLDAPSourceConnectionList' },
)

export type PaginatedGroupLDAPSourceConnectionList = Static<
  typeof PaginatedGroupLDAPSourceConnectionListSchema
>

export const PaginatedGroupListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    results: Type.Array(GroupSchema),
    autocomplete: AutocompleteSchema,
  },
  { ref: 'PaginatedGroupList' },
)

export type PaginatedGroupList = Static<typeof PaginatedGroupListSchema>

export const PaginatedGroupOAuthSourceConnectionListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    results: Type.Array(GroupOAuthSourceConnectionSchema),
    autocomplete: AutocompleteSchema,
  },
  { ref: 'PaginatedGroupOAuthSourceConnectionList' },
)

export type PaginatedGroupOAuthSourceConnectionList = Static<
  typeof PaginatedGroupOAuthSourceConnectionListSchema
>

export const PaginatedGroupPlexSourceConnectionListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    results: Type.Array(GroupPlexSourceConnectionSchema),
    autocomplete: AutocompleteSchema,
  },
  { ref: 'PaginatedGroupPlexSourceConnectionList' },
)

export type PaginatedGroupPlexSourceConnectionList = Static<
  typeof PaginatedGroupPlexSourceConnectionListSchema
>

export const PaginatedGroupSAMLSourceConnectionListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    results: Type.Array(GroupSAMLSourceConnectionSchema),
    autocomplete: AutocompleteSchema,
  },
  { ref: 'PaginatedGroupSAMLSourceConnectionList' },
)

export type PaginatedGroupSAMLSourceConnectionList = Static<
  typeof PaginatedGroupSAMLSourceConnectionListSchema
>

export const PaginatedGroupSourceConnectionListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    results: Type.Array(GroupSourceConnectionSchema),
    autocomplete: AutocompleteSchema,
  },
  { ref: 'PaginatedGroupSourceConnectionList' },
)

export type PaginatedGroupSourceConnectionList = Static<
  typeof PaginatedGroupSourceConnectionListSchema
>

export const PaginatedGroupTelegramSourceConnectionListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    results: Type.Array(GroupTelegramSourceConnectionSchema),
    autocomplete: AutocompleteSchema,
  },
  { ref: 'PaginatedGroupTelegramSourceConnectionList' },
)

export type PaginatedGroupTelegramSourceConnectionList = Static<
  typeof PaginatedGroupTelegramSourceConnectionListSchema
>

export const PaginatedIdentificationStageListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    results: Type.Array(IdentificationStageSchema),
    autocomplete: AutocompleteSchema,
  },
  { ref: 'PaginatedIdentificationStageList' },
)

export type PaginatedIdentificationStageList = Static<typeof PaginatedIdentificationStageListSchema>

export const PaginatedInitialPermissionsListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    results: Type.Array(InitialPermissionsSchema),
    autocomplete: AutocompleteSchema,
  },
  { ref: 'PaginatedInitialPermissionsList' },
)

export type PaginatedInitialPermissionsList = Static<typeof PaginatedInitialPermissionsListSchema>

export const PaginatedInvitationListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    results: Type.Array(InvitationSchema),
    autocomplete: AutocompleteSchema,
  },
  { ref: 'PaginatedInvitationList' },
)

export type PaginatedInvitationList = Static<typeof PaginatedInvitationListSchema>

export const PaginatedInvitationStageListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    results: Type.Array(InvitationStageSchema),
    autocomplete: AutocompleteSchema,
  },
  { ref: 'PaginatedInvitationStageList' },
)

export type PaginatedInvitationStageList = Static<typeof PaginatedInvitationStageListSchema>

export const PaginatedKerberosSourceListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    results: Type.Array(KerberosSourceSchema),
    autocomplete: AutocompleteSchema,
  },
  { ref: 'PaginatedKerberosSourceList' },
)

export type PaginatedKerberosSourceList = Static<typeof PaginatedKerberosSourceListSchema>

export const PaginatedKerberosSourcePropertyMappingListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    results: Type.Array(KerberosSourcePropertyMappingSchema),
    autocomplete: AutocompleteSchema,
  },
  { ref: 'PaginatedKerberosSourcePropertyMappingList' },
)

export type PaginatedKerberosSourcePropertyMappingList = Static<
  typeof PaginatedKerberosSourcePropertyMappingListSchema
>

export const PaginatedKubernetesServiceConnectionListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    results: Type.Array(KubernetesServiceConnectionSchema),
    autocomplete: AutocompleteSchema,
  },
  { ref: 'PaginatedKubernetesServiceConnectionList' },
)

export type PaginatedKubernetesServiceConnectionList = Static<
  typeof PaginatedKubernetesServiceConnectionListSchema
>

export const PaginatedLDAPOutpostConfigListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    results: Type.Array(LDAPOutpostConfigSchema),
    autocomplete: AutocompleteSchema,
  },
  { ref: 'PaginatedLDAPOutpostConfigList' },
)

export type PaginatedLDAPOutpostConfigList = Static<typeof PaginatedLDAPOutpostConfigListSchema>

export const PaginatedLDAPProviderListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    results: Type.Array(LDAPProviderSchema),
    autocomplete: AutocompleteSchema,
  },
  { ref: 'PaginatedLDAPProviderList' },
)

export type PaginatedLDAPProviderList = Static<typeof PaginatedLDAPProviderListSchema>

export const PaginatedLDAPSourceListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    results: Type.Array(LDAPSourceSchema),
    autocomplete: AutocompleteSchema,
  },
  { ref: 'PaginatedLDAPSourceList' },
)

export type PaginatedLDAPSourceList = Static<typeof PaginatedLDAPSourceListSchema>

export const PaginatedLDAPSourcePropertyMappingListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    results: Type.Array(LDAPSourcePropertyMappingSchema),
    autocomplete: AutocompleteSchema,
  },
  { ref: 'PaginatedLDAPSourcePropertyMappingList' },
)

export type PaginatedLDAPSourcePropertyMappingList = Static<
  typeof PaginatedLDAPSourcePropertyMappingListSchema
>

export const PaginatedLicenseListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    results: Type.Array(LicenseSchema),
    autocomplete: AutocompleteSchema,
  },
  { ref: 'PaginatedLicenseList' },
)

export type PaginatedLicenseList = Static<typeof PaginatedLicenseListSchema>

export const PaginatedLifecycleIterationListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    results: Type.Array(LifecycleIterationSchema),
    autocomplete: AutocompleteSchema,
  },
  { ref: 'PaginatedLifecycleIterationList' },
)

export type PaginatedLifecycleIterationList = Static<typeof PaginatedLifecycleIterationListSchema>

export const PaginatedLifecycleRuleListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    results: Type.Array(LifecycleRuleSchema),
    autocomplete: AutocompleteSchema,
  },
  { ref: 'PaginatedLifecycleRuleList' },
)

export type PaginatedLifecycleRuleList = Static<typeof PaginatedLifecycleRuleListSchema>

export const PaginatedMicrosoftEntraProviderGroupListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    results: Type.Array(MicrosoftEntraProviderGroupSchema),
    autocomplete: AutocompleteSchema,
  },
  { ref: 'PaginatedMicrosoftEntraProviderGroupList' },
)

export type PaginatedMicrosoftEntraProviderGroupList = Static<
  typeof PaginatedMicrosoftEntraProviderGroupListSchema
>

export const PaginatedMicrosoftEntraProviderListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    results: Type.Array(MicrosoftEntraProviderSchema),
    autocomplete: AutocompleteSchema,
  },
  { ref: 'PaginatedMicrosoftEntraProviderList' },
)

export type PaginatedMicrosoftEntraProviderList = Static<
  typeof PaginatedMicrosoftEntraProviderListSchema
>

export const PaginatedMicrosoftEntraProviderMappingListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    results: Type.Array(MicrosoftEntraProviderMappingSchema),
    autocomplete: AutocompleteSchema,
  },
  { ref: 'PaginatedMicrosoftEntraProviderMappingList' },
)

export type PaginatedMicrosoftEntraProviderMappingList = Static<
  typeof PaginatedMicrosoftEntraProviderMappingListSchema
>

export const PaginatedMicrosoftEntraProviderUserListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    results: Type.Array(MicrosoftEntraProviderUserSchema),
    autocomplete: AutocompleteSchema,
  },
  { ref: 'PaginatedMicrosoftEntraProviderUserList' },
)

export type PaginatedMicrosoftEntraProviderUserList = Static<
  typeof PaginatedMicrosoftEntraProviderUserListSchema
>

export const PaginatedMicrosoftIntuneConnectorListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    results: Type.Array(MicrosoftIntuneConnectorSchema),
    autocomplete: AutocompleteSchema,
  },
  { ref: 'PaginatedMicrosoftIntuneConnectorList' },
)

export type PaginatedMicrosoftIntuneConnectorList = Static<
  typeof PaginatedMicrosoftIntuneConnectorListSchema
>

export const PaginatedMutualTLSStageListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    results: Type.Array(MutualTLSStageSchema),
    autocomplete: AutocompleteSchema,
  },
  { ref: 'PaginatedMutualTLSStageList' },
)

export type PaginatedMutualTLSStageList = Static<typeof PaginatedMutualTLSStageListSchema>

export const PaginatedNotificationListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    results: Type.Array(NotificationSchema),
    autocomplete: AutocompleteSchema,
  },
  { ref: 'PaginatedNotificationList' },
)

export type PaginatedNotificationList = Static<typeof PaginatedNotificationListSchema>

export const PaginatedNotificationRuleListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    results: Type.Array(NotificationRuleSchema),
    autocomplete: AutocompleteSchema,
  },
  { ref: 'PaginatedNotificationRuleList' },
)

export type PaginatedNotificationRuleList = Static<typeof PaginatedNotificationRuleListSchema>

export const PaginatedNotificationTransportListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    results: Type.Array(NotificationTransportSchema),
    autocomplete: AutocompleteSchema,
  },
  { ref: 'PaginatedNotificationTransportList' },
)

export type PaginatedNotificationTransportList = Static<
  typeof PaginatedNotificationTransportListSchema
>

export const PaginatedNotificationWebhookMappingListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    results: Type.Array(NotificationWebhookMappingSchema),
    autocomplete: AutocompleteSchema,
  },
  { ref: 'PaginatedNotificationWebhookMappingList' },
)

export type PaginatedNotificationWebhookMappingList = Static<
  typeof PaginatedNotificationWebhookMappingListSchema
>

export const PaginatedOAuth2DynamicClientRegistrationListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    results: Type.Array(OAuth2DynamicClientRegistrationSchema),
    autocomplete: AutocompleteSchema,
  },
  { ref: 'PaginatedOAuth2DynamicClientRegistrationList' },
)

export type PaginatedOAuth2DynamicClientRegistrationList = Static<
  typeof PaginatedOAuth2DynamicClientRegistrationListSchema
>

export const PaginatedOAuth2ProviderListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    results: Type.Array(OAuth2ProviderSchema),
    autocomplete: AutocompleteSchema,
  },
  { ref: 'PaginatedOAuth2ProviderList' },
)

export type PaginatedOAuth2ProviderList = Static<typeof PaginatedOAuth2ProviderListSchema>

export const PaginatedOAuthSourceListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    results: Type.Array(OAuthSourceSchema),
    autocomplete: AutocompleteSchema,
  },
  { ref: 'PaginatedOAuthSourceList' },
)

export type PaginatedOAuthSourceList = Static<typeof PaginatedOAuthSourceListSchema>

export const PaginatedOAuthSourcePropertyMappingListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    results: Type.Array(OAuthSourcePropertyMappingSchema),
    autocomplete: AutocompleteSchema,
  },
  { ref: 'PaginatedOAuthSourcePropertyMappingList' },
)

export type PaginatedOAuthSourcePropertyMappingList = Static<
  typeof PaginatedOAuthSourcePropertyMappingListSchema
>

export const PaginatedObjectAttributeListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    results: Type.Array(ObjectAttributeSchema),
    autocomplete: AutocompleteSchema,
  },
  { ref: 'PaginatedObjectAttributeList' },
)

export type PaginatedObjectAttributeList = Static<typeof PaginatedObjectAttributeListSchema>

export const PaginatedOutpostListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    results: Type.Array(OutpostSchema),
    autocomplete: AutocompleteSchema,
  },
  { ref: 'PaginatedOutpostList' },
)

export type PaginatedOutpostList = Static<typeof PaginatedOutpostListSchema>

export const PasswordExpiryPolicySchema = Type.Object(
  {
    pk: Type.String({ format: 'uuid', readOnly: true }),
    name: Type.String(),
    execution_logging: Type.Optional(
      Type.Boolean({
        description:
          'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
      }),
    ),
    component: Type.String({
      description: 'Get object component so that we know how to edit the object',
      readOnly: true,
    }),
    verbose_name: Type.String({ description: "Return object's verbose_name", readOnly: true }),
    verbose_name_plural: Type.String({
      description: "Return object's plural verbose_name",
      readOnly: true,
    }),
    meta_model_name: Type.String({ description: 'Return internal model name', readOnly: true }),
    bound_to: Type.Integer({ description: 'Return objects policy is bound to', readOnly: true }),
    last_updated: Type.String({ format: 'date-time', readOnly: true }),
    created: Type.String({ format: 'date-time', readOnly: true }),
    days: Type.Integer({ minimum: -2147483648, maximum: 2147483647 }),
    deny_only: Type.Optional(Type.Boolean()),
  },
  { ref: 'PasswordExpiryPolicy', description: 'Password Expiry Policy Serializer' },
)

export type PasswordExpiryPolicy = Static<typeof PasswordExpiryPolicySchema>

export const PaginatedPasswordExpiryPolicyListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    results: Type.Array(PasswordExpiryPolicySchema),
    autocomplete: AutocompleteSchema,
  },
  { ref: 'PaginatedPasswordExpiryPolicyList' },
)

export type PaginatedPasswordExpiryPolicyList = Static<
  typeof PaginatedPasswordExpiryPolicyListSchema
>

export const PasswordPolicySchema = Type.Object(
  {
    pk: Type.String({ format: 'uuid', readOnly: true }),
    name: Type.String(),
    execution_logging: Type.Optional(
      Type.Boolean({
        description:
          'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
      }),
    ),
    component: Type.String({
      description: 'Get object component so that we know how to edit the object',
      readOnly: true,
    }),
    verbose_name: Type.String({ description: "Return object's verbose_name", readOnly: true }),
    verbose_name_plural: Type.String({
      description: "Return object's plural verbose_name",
      readOnly: true,
    }),
    meta_model_name: Type.String({ description: 'Return internal model name', readOnly: true }),
    bound_to: Type.Integer({ description: 'Return objects policy is bound to', readOnly: true }),
    last_updated: Type.String({ format: 'date-time', readOnly: true }),
    created: Type.String({ format: 'date-time', readOnly: true }),
    password_field: Type.Optional(
      Type.String({
        description: 'Field key to check, field keys defined in Prompt stages are available.',
      }),
    ),
    amount_digits: Type.Optional(Type.Integer({ minimum: 0, maximum: 2147483647 })),
    amount_uppercase: Type.Optional(Type.Integer({ minimum: 0, maximum: 2147483647 })),
    amount_lowercase: Type.Optional(Type.Integer({ minimum: 0, maximum: 2147483647 })),
    amount_symbols: Type.Optional(Type.Integer({ minimum: 0, maximum: 2147483647 })),
    length_min: Type.Optional(Type.Integer({ minimum: 0, maximum: 2147483647 })),
    symbol_charset: Type.Optional(Type.String()),
    error_message: Type.Optional(Type.String()),
    check_static_rules: Type.Optional(Type.Boolean()),
    check_have_i_been_pwned: Type.Optional(Type.Boolean()),
    check_zxcvbn: Type.Optional(Type.Boolean()),
    hibp_allowed_count: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 2147483647,
        description: 'How many times the password hash is allowed to be on haveibeenpwned',
      }),
    ),
    zxcvbn_score_threshold: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 2147483647,
        description: 'If the zxcvbn score is equal or less than this value, the policy will fail.',
      }),
    ),
  },
  { ref: 'PasswordPolicy', description: 'Password Policy Serializer' },
)

export type PasswordPolicy = Static<typeof PasswordPolicySchema>

export const PaginatedPasswordPolicyListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    results: Type.Array(PasswordPolicySchema),
    autocomplete: AutocompleteSchema,
  },
  { ref: 'PaginatedPasswordPolicyList' },
)

export type PaginatedPasswordPolicyList = Static<typeof PaginatedPasswordPolicyListSchema>

export const PasswordStageSchema = Type.Object(
  {
    pk: Type.String({ format: 'uuid', readOnly: true }),
    name: Type.String(),
    component: Type.String({
      description: 'Get object type so that we know how to edit the object',
      readOnly: true,
    }),
    verbose_name: Type.String({ description: "Return object's verbose_name", readOnly: true }),
    verbose_name_plural: Type.String({
      description: "Return object's plural verbose_name",
      readOnly: true,
    }),
    meta_model_name: Type.String({ description: 'Return internal model name', readOnly: true }),
    flow_set: Type.Array(FlowSetSchema, { readOnly: true }),
    backends: Type.Array(BackendsEnumSchema, {
      description: 'Selection of backends to test the password against.',
    }),
    configure_flow: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description:
            'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
        }),
        Type.Null(),
      ]),
    ),
    failed_attempts_before_cancel: Type.Optional(
      Type.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "How many attempts a user has before the flow is canceled. This only cancels the flow, it does not lock the user's password.",
      }),
    ),
    failed_attempts_before_lockout: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 2147483647,
        description:
          "How many consecutive failed attempts lock the user's password until an administrator unlocks it. Set to 0 to never lock.",
      }),
    ),
    last_attempt_warning_message: Type.Optional(
      Type.String({
        description:
          'Warning shown when the user has one password attempt remaining. Leave blank to show no warning.',
      }),
    ),
    lockout_message: Type.Optional(
      Type.String({
        description:
          "Message shown when the user's password has been locked. Leave blank to show a generic authentication error.",
      }),
    ),
    allow_show_password: Type.Optional(
      Type.Boolean({
        description:
          "When enabled, provides a 'show password' button with the password input field.",
      }),
    ),
  },
  { ref: 'PasswordStage', description: 'PasswordStage Serializer' },
)

export type PasswordStage = Static<typeof PasswordStageSchema>

export const PaginatedPasswordStageListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    results: Type.Array(PasswordStageSchema),
    autocomplete: AutocompleteSchema,
  },
  { ref: 'PaginatedPasswordStageList' },
)

export type PaginatedPasswordStageList = Static<typeof PaginatedPasswordStageListSchema>

export const PermissionCheckSchema = Type.Object(
  {
    pk: Type.String({ format: 'uuid', readOnly: true }),
    name: Type.String(),
    expression: Type.String(),
    endpoints: Type.Array(Type.String()),
    unknown_endpoints: Type.Array(Type.String(), { readOnly: true }),
    unknown_fields: Type.Record(Type.String(), Type.Array(Type.String()), { readOnly: true }),
  },
  { ref: 'PermissionCheck' },
)

export type PermissionCheck = Static<typeof PermissionCheckSchema>

export const PaginatedPermissionCheckListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    results: Type.Array(PermissionCheckSchema),
    autocomplete: AutocompleteSchema,
  },
  { ref: 'PaginatedPermissionCheckList' },
)

export type PaginatedPermissionCheckList = Static<typeof PaginatedPermissionCheckListSchema>

export const PaginatedPermissionListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    results: Type.Array(PermissionSchema),
    autocomplete: AutocompleteSchema,
  },
  { ref: 'PaginatedPermissionList' },
)

export type PaginatedPermissionList = Static<typeof PaginatedPermissionListSchema>

export const PlexSourceSchema = Type.Object(
  {
    pk: Type.String({ format: 'uuid', readOnly: true }),
    name: Type.String({ description: "Source's display Name." }),
    slug: Type.String({
      pattern: '^[-a-zA-Z0-9_]+$',
      description: 'Internal source name, used in URLs.',
    }),
    enabled: Type.Optional(Type.Boolean()),
    promoted: Type.Optional(
      Type.Boolean({
        description:
          'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
      }),
    ),
    authentication_flow: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'Flow to use when authenticating existing users.',
        }),
        Type.Null(),
      ]),
    ),
    enrollment_flow: Type.Optional(
      Type.Union([
        Type.String({ format: 'uuid', description: 'Flow to use when enrolling new users.' }),
        Type.Null(),
      ]),
    ),
    user_property_mappings: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
    group_property_mappings: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
    component: Type.String({
      description: 'Get object component so that we know how to edit the object',
      readOnly: true,
    }),
    verbose_name: Type.String({ description: "Return object's verbose_name", readOnly: true }),
    verbose_name_plural: Type.String({
      description: "Return object's plural verbose_name",
      readOnly: true,
    }),
    meta_model_name: Type.String({ description: 'Return internal model name', readOnly: true }),
    policy_engine_mode: Type.Optional(PolicyEngineModeSchema),
    user_matching_mode: Type.Optional(UserMatchingModeEnumSchema),
    managed: Type.Union([
      Type.String({
        description:
          'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
        readOnly: true,
      }),
      Type.Null(),
    ]),
    user_path_template: Type.Optional(Type.String()),
    icon: Type.Optional(Type.String()),
    icon_url: Type.String({ readOnly: true }),
    icon_themed_urls: Type.Union([ThemedUrlsSchema, Type.Null()]),
    group_matching_mode: Type.Optional(GroupMatchingModeEnumSchema),
    client_id: Type.Optional(
      Type.String({ description: 'Client identifier used to talk to Plex.' }),
    ),
    allowed_servers: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Which servers a user has to be a member of to be granted access. Empty list allows every server.',
      }),
    ),
    allow_friends: Type.Optional(
      Type.Boolean({
        description: "Allow friends to authenticate, even if you don't share a server.",
      }),
    ),
    plex_token: Type.String({ description: 'Plex token used to check friends' }),
  },
  { ref: 'PlexSource', description: 'Plex Source Serializer' },
)

export type PlexSource = Static<typeof PlexSourceSchema>

export const PaginatedPlexSourceListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    results: Type.Array(PlexSourceSchema),
    autocomplete: AutocompleteSchema,
  },
  { ref: 'PaginatedPlexSourceList' },
)

export type PaginatedPlexSourceList = Static<typeof PaginatedPlexSourceListSchema>

export const PlexSourcePropertyMappingSchema = Type.Object(
  {
    pk: Type.String({ format: 'uuid', readOnly: true }),
    managed: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
        }),
        Type.Null(),
      ]),
    ),
    name: Type.String(),
    expression: Type.String(),
    component: Type.String({
      description: "Get object's component so that we know how to edit the object",
      readOnly: true,
    }),
    verbose_name: Type.String({ description: "Return object's verbose_name", readOnly: true }),
    verbose_name_plural: Type.String({
      description: "Return object's plural verbose_name",
      readOnly: true,
    }),
    meta_model_name: Type.String({ description: 'Return internal model name', readOnly: true }),
  },
  { ref: 'PlexSourcePropertyMapping', description: 'PlexSourcePropertyMapping Serializer' },
)

export type PlexSourcePropertyMapping = Static<typeof PlexSourcePropertyMappingSchema>

export const PaginatedPlexSourcePropertyMappingListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    results: Type.Array(PlexSourcePropertyMappingSchema),
    autocomplete: AutocompleteSchema,
  },
  { ref: 'PaginatedPlexSourcePropertyMappingList' },
)

export type PaginatedPlexSourcePropertyMappingList = Static<
  typeof PaginatedPlexSourcePropertyMappingListSchema
>

export const PolicyBindingSchema = Type.Object(
  {
    pk: Type.String({ format: 'uuid', readOnly: true }),
    policy: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
    group: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
    user: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    policy_obj: Type.Union([PolicySchema, Type.Null()]),
    group_obj: Type.Union([PartialGroupSchema, Type.Null()]),
    user_obj: Type.Union([PartialUserSchema, Type.Null()]),
    target: Type.String({ format: 'uuid' }),
    negate: Type.Optional(
      Type.Boolean({ description: 'Negates the outcome of the policy. Messages are unaffected.' }),
    ),
    enabled: Type.Optional(Type.Boolean()),
    dry_run: Type.Optional(
      Type.Boolean({ description: 'Execute the policy but ignore its result.' }),
    ),
    order: Type.Integer({ minimum: -2147483648, maximum: 2147483647 }),
    timeout: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 2147483647,
        description: 'Timeout after which Policy execution is terminated.',
      }),
    ),
    failure_result: Type.Optional(
      Type.Boolean({ description: 'Result if the Policy execution fails.' }),
    ),
    expires: Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    expiring: Type.Boolean({ readOnly: true }),
  },
  { ref: 'PolicyBinding', description: 'PolicyBinding Serializer' },
)

export type PolicyBinding = Static<typeof PolicyBindingSchema>

export const PaginatedPolicyBindingListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    results: Type.Array(PolicyBindingSchema),
    autocomplete: AutocompleteSchema,
  },
  { ref: 'PaginatedPolicyBindingList' },
)

export type PaginatedPolicyBindingList = Static<typeof PaginatedPolicyBindingListSchema>

export const PaginatedPolicyListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    results: Type.Array(PolicySchema),
    autocomplete: AutocompleteSchema,
  },
  { ref: 'PaginatedPolicyList' },
)

export type PaginatedPolicyList = Static<typeof PaginatedPolicyListSchema>

export const PromptStageSchema = Type.Object(
  {
    pk: Type.String({ format: 'uuid', readOnly: true }),
    name: Type.String(),
    component: Type.String({
      description: 'Get object type so that we know how to edit the object',
      readOnly: true,
    }),
    verbose_name: Type.String({ description: "Return object's verbose_name", readOnly: true }),
    verbose_name_plural: Type.String({
      description: "Return object's plural verbose_name",
      readOnly: true,
    }),
    meta_model_name: Type.String({ description: 'Return internal model name', readOnly: true }),
    flow_set: Type.Array(FlowSetSchema, { readOnly: true }),
    fields: Type.Array(Type.String({ format: 'uuid' })),
    validation_policies: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
  },
  { ref: 'PromptStage', description: 'PromptStage Serializer' },
)

export type PromptStage = Static<typeof PromptStageSchema>

export const PromptSchema = Type.Object(
  {
    pk: Type.String({ format: 'uuid', readOnly: true }),
    name: Type.String(),
    field_key: Type.String({ description: 'Name of the form field, also used to store the value' }),
    label: Type.String(),
    type: PromptTypeEnumSchema,
    required: Type.Optional(Type.Boolean()),
    placeholder: Type.Optional(
      Type.String({
        description:
          'Optionally provide a short hint that describes the expected input value. When creating a fixed choice field, enable interpreting as expression and return a list to return multiple choices.',
      }),
    ),
    initial_value: Type.Optional(
      Type.String({
        description:
          'Optionally pre-fill the input with an initial value. When creating a fixed choice field, enable interpreting as expression and return a list to return multiple default choices.',
      }),
    ),
    order: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    prompt_stages_obj: Type.Array(PromptStageSchema, { readOnly: true }),
    sub_text: Type.Optional(Type.String()),
    placeholder_expression: Type.Optional(Type.Boolean()),
    initial_value_expression: Type.Optional(Type.Boolean()),
  },
  { ref: 'Prompt', description: 'Prompt Serializer' },
)

export type Prompt = Static<typeof PromptSchema>

export const PaginatedPromptListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    results: Type.Array(PromptSchema),
    autocomplete: AutocompleteSchema,
  },
  { ref: 'PaginatedPromptList' },
)

export type PaginatedPromptList = Static<typeof PaginatedPromptListSchema>

export const PaginatedPromptStageListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    results: Type.Array(PromptStageSchema),
    autocomplete: AutocompleteSchema,
  },
  { ref: 'PaginatedPromptStageList' },
)

export type PaginatedPromptStageList = Static<typeof PaginatedPromptStageListSchema>

export const PropertyMappingSchema = Type.Object(
  {
    pk: Type.String({ format: 'uuid', readOnly: true }),
    managed: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
        }),
        Type.Null(),
      ]),
    ),
    name: Type.String(),
    expression: Type.String(),
    component: Type.String({
      description: "Get object's component so that we know how to edit the object",
      readOnly: true,
    }),
    verbose_name: Type.String({ description: "Return object's verbose_name", readOnly: true }),
    verbose_name_plural: Type.String({
      description: "Return object's plural verbose_name",
      readOnly: true,
    }),
    meta_model_name: Type.String({ description: 'Return internal model name', readOnly: true }),
  },
  { ref: 'PropertyMapping', description: 'PropertyMapping Serializer' },
)

export type PropertyMapping = Static<typeof PropertyMappingSchema>

export const PaginatedPropertyMappingListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    results: Type.Array(PropertyMappingSchema),
    autocomplete: AutocompleteSchema,
  },
  { ref: 'PaginatedPropertyMappingList' },
)

export type PaginatedPropertyMappingList = Static<typeof PaginatedPropertyMappingListSchema>

export const PaginatedProviderListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    results: Type.Array(ProviderSchema),
    autocomplete: AutocompleteSchema,
  },
  { ref: 'PaginatedProviderList' },
)

export type PaginatedProviderList = Static<typeof PaginatedProviderListSchema>

export const ProxyModeSchema = Type.Union(
  [Type.Literal('proxy'), Type.Literal('forward_single'), Type.Literal('forward_domain')],
  { ref: 'ProxyMode' },
)

export type ProxyMode = Static<typeof ProxyModeSchema>

export const ProxyOutpostConfigSchema = Type.Object(
  {
    pk: Type.Integer({ readOnly: true }),
    name: Type.String(),
    internal_host: Type.Optional(Type.String({ format: 'uri' })),
    external_host: Type.String({ format: 'uri' }),
    internal_host_ssl_validation: Type.Optional(
      Type.Boolean({ description: 'Validate SSL Certificates of upstream servers' }),
    ),
    client_id: Type.Optional(Type.String({ maxLength: 255 })),
    client_secret: Type.Optional(Type.String({ maxLength: 255 })),
    oidc_configuration: OpenIDConnectConfigurationSchema,
    cookie_secret: Type.Optional(Type.String()),
    certificate: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
    skip_path_regex: Type.Optional(
      Type.String({
        description:
          'Regular expressions for which authentication is not required. Each new line is interpreted as a new Regular Expression.',
      }),
    ),
    basic_auth_enabled: Type.Optional(
      Type.Boolean({
        description:
          'Set a custom HTTP-Basic Authentication header based on values from authentik.',
      }),
    ),
    basic_auth_password_attribute: Type.Optional(
      Type.String({
        description: 'User/Group Attribute used for the password part of the HTTP-Basic Header.',
      }),
    ),
    basic_auth_user_attribute: Type.Optional(
      Type.String({
        description:
          "User/Group Attribute used for the user part of the HTTP-Basic Header. If not set, the user's Email address is used.",
      }),
    ),
    mode: Type.Optional(ProxyModeSchema),
    cookie_domain: Type.Optional(Type.String()),
    access_token_validity: Type.Union([
      Type.Number({ description: 'Get token validity as second count', readOnly: true }),
      Type.Null(),
    ]),
    intercept_header_auth: Type.Optional(
      Type.Boolean({
        description:
          'When enabled, this provider will intercept the authorization header and authenticate requests based on its value.',
      }),
    ),
    scopes_to_request: Type.Array(Type.String(), {
      description:
        'Get all the scope names the outpost should request,\nincluding custom-defined ones',
      readOnly: true,
    }),
    assigned_application_slug: Type.String({
      description: 'Internal application name, used in URLs.',
      readOnly: true,
    }),
    assigned_application_name: Type.String({
      description: "Application's display Name.",
      readOnly: true,
    }),
  },
  { ref: 'ProxyOutpostConfig', description: 'Proxy provider serializer for outposts' },
)

export type ProxyOutpostConfig = Static<typeof ProxyOutpostConfigSchema>

export const PaginatedProxyOutpostConfigListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    results: Type.Array(ProxyOutpostConfigSchema),
    autocomplete: AutocompleteSchema,
  },
  { ref: 'PaginatedProxyOutpostConfigList' },
)

export type PaginatedProxyOutpostConfigList = Static<typeof PaginatedProxyOutpostConfigListSchema>

export const ProxyProviderSchema = Type.Object(
  {
    pk: Type.Integer({ readOnly: true }),
    name: Type.String(),
    authentication_flow: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description:
            'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
        }),
        Type.Null(),
      ]),
    ),
    authorization_flow: Type.String({
      format: 'uuid',
      description: 'Flow used when authorizing this provider.',
    }),
    invalidation_flow: Type.String({
      format: 'uuid',
      description: 'Flow used ending the session from a provider.',
    }),
    property_mappings: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
    component: Type.String({
      description: 'Get object component so that we know how to edit the object',
      readOnly: true,
    }),
    assigned_application_slug: Type.Union([
      Type.String({ description: 'Internal application name, used in URLs.', readOnly: true }),
      Type.Null(),
    ]),
    assigned_application_name: Type.Union([
      Type.String({ description: "Application's display Name.", readOnly: true }),
      Type.Null(),
    ]),
    assigned_backchannel_application_slug: Type.Union([
      Type.String({ description: 'Internal application name, used in URLs.', readOnly: true }),
      Type.Null(),
    ]),
    assigned_backchannel_application_name: Type.Union([
      Type.String({ description: "Application's display Name.", readOnly: true }),
      Type.Null(),
    ]),
    verbose_name: Type.String({ description: "Return object's verbose_name", readOnly: true }),
    verbose_name_plural: Type.String({
      description: "Return object's plural verbose_name",
      readOnly: true,
    }),
    meta_model_name: Type.String({ description: 'Return internal model name', readOnly: true }),
    client_id: Type.String({ readOnly: true }),
    internal_host: Type.Optional(Type.String({ format: 'uri' })),
    external_host: Type.String({ format: 'uri' }),
    internal_host_ssl_validation: Type.Optional(
      Type.Boolean({ description: 'Validate SSL Certificates of upstream servers' }),
    ),
    certificate: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
    skip_path_regex: Type.Optional(
      Type.String({
        description:
          'Regular expressions for which authentication is not required. Each new line is interpreted as a new Regular Expression.',
      }),
    ),
    basic_auth_enabled: Type.Optional(
      Type.Boolean({
        description:
          'Set a custom HTTP-Basic Authentication header based on values from authentik.',
      }),
    ),
    basic_auth_password_attribute: Type.Optional(
      Type.String({
        description: 'User/Group Attribute used for the password part of the HTTP-Basic Header.',
      }),
    ),
    basic_auth_user_attribute: Type.Optional(
      Type.String({
        description:
          "User/Group Attribute used for the user part of the HTTP-Basic Header. If not set, the user's Email address is used.",
      }),
    ),
    mode: Type.Optional(ProxyModeSchema),
    intercept_header_auth: Type.Optional(
      Type.Boolean({
        description:
          'When enabled, this provider will intercept the authorization header and authenticate requests based on its value.',
      }),
    ),
    redirect_uris: Type.Array(RedirectURISchema, { readOnly: true }),
    cookie_domain: Type.Optional(Type.String()),
    jwt_federation_sources: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
    jwt_federation_providers: Type.Optional(Type.Array(Type.Integer())),
    access_token_validity: Type.Optional(
      Type.String({
        description:
          'Tokens not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
      }),
    ),
    refresh_token_validity: Type.Optional(
      Type.String({
        description:
          'Tokens not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
      }),
    ),
    outpost_set: Type.Array(Type.String(), { readOnly: true }),
  },
  { ref: 'ProxyProvider', description: 'ProxyProvider Serializer' },
)

export type ProxyProvider = Static<typeof ProxyProviderSchema>

export const PaginatedProxyProviderListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    results: Type.Array(ProxyProviderSchema),
    autocomplete: AutocompleteSchema,
  },
  { ref: 'PaginatedProxyProviderList' },
)

export type PaginatedProxyProviderList = Static<typeof PaginatedProxyProviderListSchema>

export const RACDeviceProtocolSchema = Type.Object(
  { protocol: Type.String(), launch_url: Type.Union([Type.String(), Type.Null()]) },
  { ref: 'RACDeviceProtocol', description: 'A protocol a device can be connected to with' },
)

export type RACDeviceProtocol = Static<typeof RACDeviceProtocolSchema>

export const RACDeviceSchema = Type.Object(
  {
    device_uuid: Type.Optional(Type.String({ format: 'uuid' })),
    name: Type.String(),
    protocols: Type.Array(RACDeviceProtocolSchema, { readOnly: true }),
    override_pk: Type.Union([
      Type.Integer({
        description: "Primary key of this device's connection override, if it has one",
        readOnly: true,
      }),
      Type.Null(),
    ]),
  },
  {
    ref: 'RACDevice',
    description:
      'Device as it can be launched through a RAC provider. Deliberately does not\ninclude any connection settings, as this is also used by end-users launching a\nconnection.',
  },
)

export type RACDevice = Static<typeof RACDeviceSchema>

export const PaginatedRACDeviceListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    results: Type.Array(RACDeviceSchema),
    autocomplete: AutocompleteSchema,
  },
  { ref: 'PaginatedRACDeviceList' },
)

export type PaginatedRACDeviceList = Static<typeof PaginatedRACDeviceListSchema>

export const RACPropertyMappingSchema = Type.Object(
  {
    pk: Type.String({ format: 'uuid', readOnly: true }),
    managed: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
        }),
        Type.Null(),
      ]),
    ),
    name: Type.String(),
    expression: Type.Optional(Type.String()),
    component: Type.String({
      description: "Get object's component so that we know how to edit the object",
      readOnly: true,
    }),
    verbose_name: Type.String({ description: "Return object's verbose_name", readOnly: true }),
    verbose_name_plural: Type.String({
      description: "Return object's plural verbose_name",
      readOnly: true,
    }),
    meta_model_name: Type.String({ description: 'Return internal model name', readOnly: true }),
    static_settings: Type.Record(Type.String(), Type.Any()),
  },
  { ref: 'RACPropertyMapping', description: 'RACPropertyMapping Serializer' },
)

export type RACPropertyMapping = Static<typeof RACPropertyMappingSchema>

export const PaginatedRACPropertyMappingListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    results: Type.Array(RACPropertyMappingSchema),
    autocomplete: AutocompleteSchema,
  },
  { ref: 'PaginatedRACPropertyMappingList' },
)

export type PaginatedRACPropertyMappingList = Static<typeof PaginatedRACPropertyMappingListSchema>

export const PaginatedRACProviderListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    results: Type.Array(RACProviderSchema),
    autocomplete: AutocompleteSchema,
  },
  { ref: 'PaginatedRACProviderList' },
)

export type PaginatedRACProviderList = Static<typeof PaginatedRACProviderListSchema>

export const RadiusOutpostConfigSchema = Type.Object(
  {
    pk: Type.Integer({ readOnly: true }),
    name: Type.String(),
    application_slug: Type.String(),
    auth_flow_slug: Type.String(),
    client_networks: Type.Optional(
      Type.String({
        description:
          'List of CIDRs (comma-separated) that clients can connect from. A more specific CIDR will match before a looser one. Clients connecting from a non-specified CIDR will be dropped.',
      }),
    ),
    shared_secret: Type.Optional(
      Type.String({ description: 'Shared secret between clients and server to hash packets.' }),
    ),
    mfa_support: Type.Optional(
      Type.Boolean({
        description:
          'When enabled, code-based multi-factor authentication can be used by appending a semicolon and the TOTP code to the password. This should only be enabled if all users that will bind to this provider have a TOTP device configured, as otherwise a password may incorrectly be rejected if it contains a semicolon.',
      }),
    ),
    certificate: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
  },
  { ref: 'RadiusOutpostConfig', description: 'RadiusProvider Serializer' },
)

export type RadiusOutpostConfig = Static<typeof RadiusOutpostConfigSchema>

export const PaginatedRadiusOutpostConfigListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    results: Type.Array(RadiusOutpostConfigSchema),
    autocomplete: AutocompleteSchema,
  },
  { ref: 'PaginatedRadiusOutpostConfigList' },
)

export type PaginatedRadiusOutpostConfigList = Static<typeof PaginatedRadiusOutpostConfigListSchema>

export const RadiusProviderSchema = Type.Object(
  {
    pk: Type.Integer({ readOnly: true }),
    name: Type.String(),
    authentication_flow: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description:
            'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
        }),
        Type.Null(),
      ]),
    ),
    authorization_flow: Type.String({
      format: 'uuid',
      description: 'Flow used when authorizing this provider.',
    }),
    invalidation_flow: Type.String({
      format: 'uuid',
      description: 'Flow used ending the session from a provider.',
    }),
    property_mappings: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
    component: Type.String({
      description: 'Get object component so that we know how to edit the object',
      readOnly: true,
    }),
    assigned_application_slug: Type.Union([
      Type.String({ description: 'Internal application name, used in URLs.', readOnly: true }),
      Type.Null(),
    ]),
    assigned_application_name: Type.Union([
      Type.String({ description: "Application's display Name.", readOnly: true }),
      Type.Null(),
    ]),
    assigned_backchannel_application_slug: Type.Union([
      Type.String({ description: 'Internal application name, used in URLs.', readOnly: true }),
      Type.Null(),
    ]),
    assigned_backchannel_application_name: Type.Union([
      Type.String({ description: "Application's display Name.", readOnly: true }),
      Type.Null(),
    ]),
    verbose_name: Type.String({ description: "Return object's verbose_name", readOnly: true }),
    verbose_name_plural: Type.String({
      description: "Return object's plural verbose_name",
      readOnly: true,
    }),
    meta_model_name: Type.String({ description: 'Return internal model name', readOnly: true }),
    client_networks: Type.Optional(
      Type.String({
        description:
          'List of CIDRs (comma-separated) that clients can connect from. A more specific CIDR will match before a looser one. Clients connecting from a non-specified CIDR will be dropped.',
      }),
    ),
    shared_secret: Type.Optional(
      Type.String({ description: 'Shared secret between clients and server to hash packets.' }),
    ),
    outpost_set: Type.Array(Type.String(), { readOnly: true }),
    mfa_support: Type.Optional(
      Type.Boolean({
        description:
          'When enabled, code-based multi-factor authentication can be used by appending a semicolon and the TOTP code to the password. This should only be enabled if all users that will bind to this provider have a TOTP device configured, as otherwise a password may incorrectly be rejected if it contains a semicolon.',
      }),
    ),
    certificate: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
  },
  { ref: 'RadiusProvider', description: 'RadiusProvider Serializer' },
)

export type RadiusProvider = Static<typeof RadiusProviderSchema>

export const PaginatedRadiusProviderListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    results: Type.Array(RadiusProviderSchema),
    autocomplete: AutocompleteSchema,
  },
  { ref: 'PaginatedRadiusProviderList' },
)

export type PaginatedRadiusProviderList = Static<typeof PaginatedRadiusProviderListSchema>

export const RadiusProviderPropertyMappingSchema = Type.Object(
  {
    pk: Type.String({ format: 'uuid', readOnly: true }),
    managed: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
        }),
        Type.Null(),
      ]),
    ),
    name: Type.String(),
    expression: Type.String(),
    component: Type.String({
      description: "Get object's component so that we know how to edit the object",
      readOnly: true,
    }),
    verbose_name: Type.String({ description: "Return object's verbose_name", readOnly: true }),
    verbose_name_plural: Type.String({
      description: "Return object's plural verbose_name",
      readOnly: true,
    }),
    meta_model_name: Type.String({ description: 'Return internal model name', readOnly: true }),
  },
  { ref: 'RadiusProviderPropertyMapping', description: 'RadiusProviderPropertyMapping Serializer' },
)

export type RadiusProviderPropertyMapping = Static<typeof RadiusProviderPropertyMappingSchema>

export const PaginatedRadiusProviderPropertyMappingListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    results: Type.Array(RadiusProviderPropertyMappingSchema),
    autocomplete: AutocompleteSchema,
  },
  { ref: 'PaginatedRadiusProviderPropertyMappingList' },
)

export type PaginatedRadiusProviderPropertyMappingList = Static<
  typeof PaginatedRadiusProviderPropertyMappingListSchema
>

export const RedirectStageModeEnumSchema = Type.Union(
  [Type.Literal('static'), Type.Literal('flow')],
  { ref: 'RedirectStageModeEnum' },
)

export type RedirectStageModeEnum = Static<typeof RedirectStageModeEnumSchema>

export const RedirectStageSchema = Type.Object(
  {
    pk: Type.String({ format: 'uuid', readOnly: true }),
    name: Type.String(),
    component: Type.String({
      description: 'Get object type so that we know how to edit the object',
      readOnly: true,
    }),
    verbose_name: Type.String({ description: "Return object's verbose_name", readOnly: true }),
    verbose_name_plural: Type.String({
      description: "Return object's plural verbose_name",
      readOnly: true,
    }),
    meta_model_name: Type.String({ description: 'Return internal model name', readOnly: true }),
    flow_set: Type.Array(FlowSetSchema, { readOnly: true }),
    keep_context: Type.Optional(Type.Boolean()),
    mode: RedirectStageModeEnumSchema,
    target_static: Type.Optional(Type.String()),
    target_flow: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
  },
  { ref: 'RedirectStage', description: 'RedirectStage Serializer' },
)

export type RedirectStage = Static<typeof RedirectStageSchema>

export const PaginatedRedirectStageListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    results: Type.Array(RedirectStageSchema),
    autocomplete: AutocompleteSchema,
  },
  { ref: 'PaginatedRedirectStageList' },
)

export type PaginatedRedirectStageList = Static<typeof PaginatedRedirectStageListSchema>

export const ReputationSchema = Type.Object(
  {
    pk: Type.Optional(Type.String({ format: 'uuid' })),
    identifier: Type.String(),
    ip: Type.String(),
    ip_geo_data: Type.Optional(Type.Record(Type.String(), Type.Any())),
    ip_asn_data: Type.Optional(Type.Record(Type.String(), Type.Any())),
    score: Type.Optional(
      Type.Integer({ minimum: -9223372036854776000, maximum: 9223372036854776000 }),
    ),
    updated: Type.String({ format: 'date-time', readOnly: true }),
  },
  { ref: 'Reputation', description: 'Reputation Serializer' },
)

export type Reputation = Static<typeof ReputationSchema>

export const PaginatedReputationListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    results: Type.Array(ReputationSchema),
    autocomplete: AutocompleteSchema,
  },
  { ref: 'PaginatedReputationList' },
)

export type PaginatedReputationList = Static<typeof PaginatedReputationListSchema>

export const ReputationPolicySchema = Type.Object(
  {
    pk: Type.String({ format: 'uuid', readOnly: true }),
    name: Type.String(),
    execution_logging: Type.Optional(
      Type.Boolean({
        description:
          'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
      }),
    ),
    component: Type.String({
      description: 'Get object component so that we know how to edit the object',
      readOnly: true,
    }),
    verbose_name: Type.String({ description: "Return object's verbose_name", readOnly: true }),
    verbose_name_plural: Type.String({
      description: "Return object's plural verbose_name",
      readOnly: true,
    }),
    meta_model_name: Type.String({ description: 'Return internal model name', readOnly: true }),
    bound_to: Type.Integer({ description: 'Return objects policy is bound to', readOnly: true }),
    last_updated: Type.String({ format: 'date-time', readOnly: true }),
    created: Type.String({ format: 'date-time', readOnly: true }),
    check_ip: Type.Optional(Type.Boolean()),
    check_username: Type.Optional(Type.Boolean()),
    threshold: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
  },
  { ref: 'ReputationPolicy', description: 'Reputation Policy Serializer' },
)

export type ReputationPolicy = Static<typeof ReputationPolicySchema>

export const PaginatedReputationPolicyListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    results: Type.Array(ReputationPolicySchema),
    autocomplete: AutocompleteSchema,
  },
  { ref: 'PaginatedReputationPolicyList' },
)

export type PaginatedReputationPolicyList = Static<typeof PaginatedReputationPolicyListSchema>

export const RequestRuleSchema = Type.Object(
  {
    uuid: Type.Optional(Type.String({ format: 'uuid' })),
    pbm_uuid: Type.String({ format: 'uuid', readOnly: true }),
    policy_engine_mode: Type.Optional(PolicyEngineModeSchema),
    name: Type.String(),
    targets: Type.Array(Type.String({ format: 'uuid' }), { readOnly: true }),
    notification_transports: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
    notification_mode: Type.Optional(NotificationModeEnumSchema),
    min_reviewers: Type.Optional(Type.Integer({ minimum: 0, maximum: 32767 })),
    min_reviewers_is_per_group: Type.Optional(Type.Boolean()),
    request_flow: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
  },
  {
    ref: 'RequestRule',
    description:
      'Mixin to validate that a valid enterprise license\nexists before allowing to save the object',
  },
)

export type RequestRule = Static<typeof RequestRuleSchema>

export const RelatedTargetSchema = Type.Object(
  {
    verbose_name: Type.String({ description: "Return object's verbose_name", readOnly: true }),
    verbose_name_plural: Type.String({
      description: "Return object's plural verbose_name",
      readOnly: true,
    }),
    meta_model_name: Type.String({ description: 'Return internal model name', readOnly: true }),
    pbm_uuid: Type.String({ readOnly: true }),
    label: Type.String({ readOnly: true }),
  },
  { ref: 'RelatedTarget', description: 'Simplified related target object' },
)

export type RelatedTarget = Static<typeof RelatedTargetSchema>

export const RequestRuleBindingSchema = Type.Object(
  {
    uuid: Type.Optional(Type.String({ format: 'uuid' })),
    pbm_uuid: Type.String({ format: 'uuid', readOnly: true }),
    policy_engine_mode: Type.Optional(PolicyEngineModeSchema),
    rule: Type.String({ format: 'uuid' }),
    rule_obj: RequestRuleSchema,
    target: Type.String({ format: 'uuid' }),
    related: Type.Array(Type.String({ format: 'uuid' }), { readOnly: true }),
    related_obj: Type.Array(RelatedTargetSchema, { readOnly: true }),
    expiry_pending: Type.Optional(
      Type.String({
        description:
          'How long a request against this binding stays pending before it automatically lapses if not approved or denied.',
      }),
    ),
    expiry_granted_max: Type.Optional(
      Type.String({
        description: 'The maximum duration a grant approved against this binding can last.',
      }),
    ),
  },
  {
    ref: 'RequestRuleBinding',
    description:
      'Mixin to validate that a valid enterprise license\nexists before allowing to save the object',
  },
)

export type RequestRuleBinding = Static<typeof RequestRuleBindingSchema>

export const PaginatedRequestRuleBindingListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    results: Type.Array(RequestRuleBindingSchema),
    autocomplete: AutocompleteSchema,
  },
  { ref: 'PaginatedRequestRuleBindingList' },
)

export type PaginatedRequestRuleBindingList = Static<typeof PaginatedRequestRuleBindingListSchema>

export const RequestRuleChildBindingSchema = Type.Object(
  {
    uuid: Type.Optional(Type.String({ format: 'uuid' })),
    binding: Type.String({ format: 'uuid' }),
    target: Type.String({ format: 'uuid' }),
  },
  { ref: 'RequestRuleChildBinding' },
)

export type RequestRuleChildBinding = Static<typeof RequestRuleChildBindingSchema>

export const PaginatedRequestRuleChildBindingListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    results: Type.Array(RequestRuleChildBindingSchema),
    autocomplete: AutocompleteSchema,
  },
  { ref: 'PaginatedRequestRuleChildBindingList' },
)

export type PaginatedRequestRuleChildBindingList = Static<
  typeof PaginatedRequestRuleChildBindingListSchema
>

export const PaginatedRequestRuleListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    results: Type.Array(RequestRuleSchema),
    autocomplete: AutocompleteSchema,
  },
  { ref: 'PaginatedRequestRuleList' },
)

export type PaginatedRequestRuleList = Static<typeof PaginatedRequestRuleListSchema>

export const PaginatedRequestableTargetListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    results: Type.Array(RequestableTargetSchema),
    autocomplete: AutocompleteSchema,
  },
  { ref: 'PaginatedRequestableTargetList' },
)

export type PaginatedRequestableTargetList = Static<typeof PaginatedRequestableTargetListSchema>

export const RoleObjectPermissionSchema = Type.Object(
  {
    id: Type.Integer({ readOnly: true }),
    codename: Type.String({ readOnly: true }),
    model: Type.String({ readOnly: true }),
    app_label: Type.String({ readOnly: true }),
    object_pk: Type.String(),
    name: Type.String({ readOnly: true }),
  },
  { ref: 'RoleObjectPermission', description: 'Role-bound object level permission' },
)

export type RoleObjectPermission = Static<typeof RoleObjectPermissionSchema>

export const RoleModelPermissionSchema = Type.Object(
  {
    id: Type.Integer({ readOnly: true }),
    codename: Type.String({ readOnly: true }),
    model: Type.String({ readOnly: true }),
    app_label: Type.String({ readOnly: true }),
    name: Type.String({ readOnly: true }),
  },
  { ref: 'RoleModelPermission', description: 'Role-bound object level permission' },
)

export type RoleModelPermission = Static<typeof RoleModelPermissionSchema>

export const RoleAssignedObjectPermissionSchema = Type.Object(
  {
    role_pk: Type.String({ readOnly: true }),
    name: Type.String({ readOnly: true }),
    object_permissions: Type.Array(RoleObjectPermissionSchema),
    model_permissions: Type.Array(RoleModelPermissionSchema),
  },
  {
    ref: 'RoleAssignedObjectPermission',
    description: 'Roles assigned object permission serializer',
  },
)

export type RoleAssignedObjectPermission = Static<typeof RoleAssignedObjectPermissionSchema>

export const PaginatedRoleAssignedObjectPermissionListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    results: Type.Array(RoleAssignedObjectPermissionSchema),
    autocomplete: AutocompleteSchema,
  },
  { ref: 'PaginatedRoleAssignedObjectPermissionList' },
)

export type PaginatedRoleAssignedObjectPermissionList = Static<
  typeof PaginatedRoleAssignedObjectPermissionListSchema
>

export const PaginatedRoleListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    results: Type.Array(RoleSchema),
    autocomplete: AutocompleteSchema,
  },
  { ref: 'PaginatedRoleList' },
)

export type PaginatedRoleList = Static<typeof PaginatedRoleListSchema>

export const SAMLPropertyMappingSchema = Type.Object(
  {
    pk: Type.String({ format: 'uuid', readOnly: true }),
    managed: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
        }),
        Type.Null(),
      ]),
    ),
    name: Type.String(),
    expression: Type.String(),
    component: Type.String({
      description: "Get object's component so that we know how to edit the object",
      readOnly: true,
    }),
    verbose_name: Type.String({ description: "Return object's verbose_name", readOnly: true }),
    verbose_name_plural: Type.String({
      description: "Return object's plural verbose_name",
      readOnly: true,
    }),
    meta_model_name: Type.String({ description: 'Return internal model name', readOnly: true }),
    saml_name: Type.String(),
    friendly_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'SAMLPropertyMapping', description: 'SAMLPropertyMapping Serializer' },
)

export type SAMLPropertyMapping = Static<typeof SAMLPropertyMappingSchema>

export const PaginatedSAMLPropertyMappingListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    results: Type.Array(SAMLPropertyMappingSchema),
    autocomplete: AutocompleteSchema,
  },
  { ref: 'PaginatedSAMLPropertyMappingList' },
)

export type PaginatedSAMLPropertyMappingList = Static<typeof PaginatedSAMLPropertyMappingListSchema>

export const SignatureAlgorithmEnumSchema = Type.Union(
  [
    Type.Literal('http://www.w3.org/2000/09/xmldsig#rsa-sha1'),
    Type.Literal('http://www.w3.org/2001/04/xmldsig-more#rsa-sha256'),
    Type.Literal('http://www.w3.org/2001/04/xmldsig-more#rsa-sha384'),
    Type.Literal('http://www.w3.org/2001/04/xmldsig-more#rsa-sha512'),
    Type.Literal('http://www.w3.org/2001/04/xmldsig-more#ecdsa-sha1'),
    Type.Literal('http://www.w3.org/2001/04/xmldsig-more#ecdsa-sha256'),
    Type.Literal('http://www.w3.org/2001/04/xmldsig-more#ecdsa-sha384'),
    Type.Literal('http://www.w3.org/2001/04/xmldsig-more#ecdsa-sha512'),
    Type.Literal('http://www.w3.org/2000/09/xmldsig#dsa-sha1'),
  ],
  { ref: 'SignatureAlgorithmEnum' },
)

export type SignatureAlgorithmEnum = Static<typeof SignatureAlgorithmEnumSchema>

export const SAMLLogoutMethodsSchema = Type.Union(
  [
    Type.Literal('frontchannel_iframe'),
    Type.Literal('frontchannel_native'),
    Type.Literal('backchannel'),
  ],
  { ref: 'SAMLLogoutMethods' },
)

export type SAMLLogoutMethods = Static<typeof SAMLLogoutMethodsSchema>

export const SAMLNameIDPolicyEnumSchema = Type.Union(
  [
    Type.Literal('urn:oasis:names:tc:SAML:1.1:nameid-format:emailAddress'),
    Type.Literal('urn:oasis:names:tc:SAML:2.0:nameid-format:persistent'),
    Type.Literal('urn:oasis:names:tc:SAML:1.1:nameid-format:X509SubjectName'),
    Type.Literal('urn:oasis:names:tc:SAML:2.0:nameid-format:WindowsDomainQualifiedName'),
    Type.Literal('urn:oasis:names:tc:SAML:2.0:nameid-format:transient'),
    Type.Literal('urn:oasis:names:tc:SAML:1.1:nameid-format:unspecified'),
  ],
  { ref: 'SAMLNameIDPolicyEnum' },
)

export type SAMLNameIDPolicyEnum = Static<typeof SAMLNameIDPolicyEnumSchema>

export const SAMLProviderSchema = Type.Object(
  {
    pk: Type.Integer({ readOnly: true }),
    name: Type.String(),
    authentication_flow: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description:
            'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
        }),
        Type.Null(),
      ]),
    ),
    authorization_flow: Type.String({
      format: 'uuid',
      description: 'Flow used when authorizing this provider.',
    }),
    invalidation_flow: Type.String({
      format: 'uuid',
      description: 'Flow used ending the session from a provider.',
    }),
    property_mappings: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
    component: Type.String({
      description: 'Get object component so that we know how to edit the object',
      readOnly: true,
    }),
    assigned_application_slug: Type.Union([
      Type.String({ description: 'Internal application name, used in URLs.', readOnly: true }),
      Type.Null(),
    ]),
    assigned_application_name: Type.Union([
      Type.String({ description: "Application's display Name.", readOnly: true }),
      Type.Null(),
    ]),
    assigned_backchannel_application_slug: Type.Union([
      Type.String({ description: 'Internal application name, used in URLs.', readOnly: true }),
      Type.Null(),
    ]),
    assigned_backchannel_application_name: Type.Union([
      Type.String({ description: "Application's display Name.", readOnly: true }),
      Type.Null(),
    ]),
    verbose_name: Type.String({ description: "Return object's verbose_name", readOnly: true }),
    verbose_name_plural: Type.String({
      description: "Return object's plural verbose_name",
      readOnly: true,
    }),
    meta_model_name: Type.String({ description: 'Return internal model name', readOnly: true }),
    acs_url: Type.String({ format: 'uri' }),
    sls_url: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'Single Logout Service URL where the logout response should be sent.',
      }),
    ),
    audience: Type.Optional(
      Type.String({
        description:
          'Value of the audience restriction field of the assertion. When left empty, no audience restriction will be added.',
      }),
    ),
    issuer_override: Type.Optional(
      Type.String({
        description:
          'Also known as EntityID. Providing a value overrides the default issuer generated by authentik.',
      }),
    ),
    assertion_valid_not_before: Type.Optional(
      Type.String({
        description:
          'Assertion valid not before current time + this value (Format: hours=-1;minutes=-2;seconds=-3).',
      }),
    ),
    assertion_valid_not_on_or_after: Type.Optional(
      Type.String({
        description:
          'Assertion not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
      }),
    ),
    session_valid_not_on_or_after: Type.Optional(
      Type.String({
        description:
          'Session not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
      }),
    ),
    name_id_mapping: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description:
            'Configure how the NameID value will be created. When left empty, the NameIDPolicy of the incoming request will be considered',
        }),
        Type.Null(),
      ]),
    ),
    authn_context_class_ref_mapping: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description:
            'Configure how the AuthnContextClassRef value will be created. When left empty, the AuthnContextClassRef will be set based on which authentication methods the user used to authenticate.',
        }),
        Type.Null(),
      ]),
    ),
    digest_algorithm: Type.Optional(DigestAlgorithmEnumSchema),
    signature_algorithm: Type.Optional(SignatureAlgorithmEnumSchema),
    signing_kp: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'Keypair used to sign outgoing Responses going to the Service Provider.',
        }),
        Type.Null(),
      ]),
    ),
    verification_kp: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description:
            "When selected, incoming assertion's Signatures will be validated against this certificate. To allow unsigned Requests, leave on default.",
        }),
        Type.Null(),
      ]),
    ),
    encryption_kp: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description:
            'When selected, incoming assertions are encrypted by the IdP using the public key of the encryption keypair. The assertion is decrypted by the SP using the the private key.',
        }),
        Type.Null(),
      ]),
    ),
    encryption_algorithm: Type.Optional(EncryptionAlgorithmEnumSchema),
    sign_assertion: Type.Optional(Type.Boolean()),
    sign_response: Type.Optional(Type.Boolean()),
    sign_logout_request: Type.Optional(Type.Boolean()),
    sign_logout_response: Type.Optional(Type.Boolean()),
    ignore_force_authn: Type.Optional(
      Type.Boolean({
        description:
          'When enabled, the ForceAuthn attribute set by the Service Provider on an AuthnRequest is ignored and an existing session is used. When disabled, ForceAuthn requires the user to re-authenticate.',
      }),
    ),
    sp_binding: Type.Optional(SAMLBindingsEnumSchema),
    sls_binding: Type.Optional(SAMLBindingsEnumSchema),
    logout_method: Type.Optional(SAMLLogoutMethodsSchema),
    default_relay_state: Type.Optional(
      Type.String({ description: 'Default relay_state value for IDP-initiated logins' }),
    ),
    default_name_id_policy: Type.Optional(SAMLNameIDPolicyEnumSchema),
    jwt_federation_providers: Type.Optional(
      Type.Array(Type.Integer(), {
        description:
          'OAuth2 providers which can exchange their JWTs for a SAML Response of this provider via token exchange.',
      }),
    ),
    url_download_metadata: Type.String({
      description: 'Get metadata download URL',
      readOnly: true,
    }),
    url_issuer: Type.String({ description: 'Get Issuer/EntityID URL', readOnly: true }),
    url_unified: Type.String({
      description: 'Get unified SAML endpoint URL (handles SSO and SLO)',
      readOnly: true,
    }),
    url_unified_init: Type.String({ description: 'Get IdP-initiated SAML URL', readOnly: true }),
    url_sso_post: Type.String({ description: 'Get SSO Post URL', readOnly: true }),
    url_sso_redirect: Type.String({ description: 'Get SSO Redirect URL', readOnly: true }),
    url_sso_init: Type.String({ description: 'Get SSO IDP-Initiated URL', readOnly: true }),
    url_slo_post: Type.String({ description: 'Get SLO POST URL', readOnly: true }),
    url_slo_redirect: Type.String({ description: 'Get SLO redirect URL', readOnly: true }),
  },
  { ref: 'SAMLProvider', description: 'SAMLProvider Serializer' },
)

export type SAMLProvider = Static<typeof SAMLProviderSchema>

export const PaginatedSAMLProviderListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    results: Type.Array(SAMLProviderSchema),
    autocomplete: AutocompleteSchema,
  },
  { ref: 'PaginatedSAMLProviderList' },
)

export type PaginatedSAMLProviderList = Static<typeof PaginatedSAMLProviderListSchema>

export const SAMLSourceSchema = Type.Object(
  {
    pk: Type.String({ format: 'uuid', readOnly: true }),
    name: Type.String({ description: "Source's display Name." }),
    slug: Type.String({
      pattern: '^[-a-zA-Z0-9_]+$',
      description: 'Internal source name, used in URLs.',
    }),
    enabled: Type.Optional(Type.Boolean()),
    promoted: Type.Optional(
      Type.Boolean({
        description:
          'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
      }),
    ),
    authentication_flow: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'Flow to use when authenticating existing users.',
        }),
        Type.Null(),
      ]),
    ),
    enrollment_flow: Type.Optional(
      Type.Union([
        Type.String({ format: 'uuid', description: 'Flow to use when enrolling new users.' }),
        Type.Null(),
      ]),
    ),
    user_property_mappings: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
    group_property_mappings: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
    component: Type.String({
      description: 'Get object component so that we know how to edit the object',
      readOnly: true,
    }),
    verbose_name: Type.String({ description: "Return object's verbose_name", readOnly: true }),
    verbose_name_plural: Type.String({
      description: "Return object's plural verbose_name",
      readOnly: true,
    }),
    meta_model_name: Type.String({ description: 'Return internal model name', readOnly: true }),
    policy_engine_mode: Type.Optional(PolicyEngineModeSchema),
    user_matching_mode: Type.Optional(UserMatchingModeEnumSchema),
    managed: Type.Union([
      Type.String({
        description:
          'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
        readOnly: true,
      }),
      Type.Null(),
    ]),
    user_path_template: Type.Optional(Type.String()),
    icon: Type.Optional(Type.String()),
    icon_url: Type.String({ readOnly: true }),
    icon_themed_urls: Type.Union([ThemedUrlsSchema, Type.Null()]),
    group_matching_mode: Type.Optional(GroupMatchingModeEnumSchema),
    pre_authentication_flow: Type.String({
      format: 'uuid',
      description: 'Flow used before authentication.',
    }),
    issuer_override: Type.Optional(
      Type.String({ description: 'Also known as Entity ID. Defaults to the Metadata URL.' }),
    ),
    url_issuer: Type.String({
      description: 'Get the resolved Issuer, falling back to the metadata URL when unset',
      readOnly: true,
    }),
    sso_url: Type.String({
      format: 'uri',
      description: 'URL that the initial Login request is sent to.',
    }),
    slo_url: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uri',
          description: 'Optional URL if your IDP supports Single-Logout.',
        }),
        Type.Null(),
      ]),
    ),
    allow_idp_initiated: Type.Optional(
      Type.Boolean({
        description:
          'Allows authentication flows initiated by the IdP. This can be a security risk, as no validation of the request ID is done.',
      }),
    ),
    force_authn: Type.Optional(
      Type.Boolean({
        description:
          'When enabled, the IdP will re-authenticate the user even if a session exists.',
      }),
    ),
    name_id_policy: Type.Optional(SAMLNameIDPolicyEnumSchema),
    binding_type: Type.Optional(BindingTypeEnumSchema),
    verification_kp: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description:
            "When selected, incoming assertion's Signatures will be validated against this certificate. To allow unsigned Requests, leave on default.",
        }),
        Type.Null(),
      ]),
    ),
    signing_kp: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'Keypair used to sign outgoing Responses going to the Identity Provider.',
        }),
        Type.Null(),
      ]),
    ),
    digest_algorithm: Type.Optional(DigestAlgorithmEnumSchema),
    signature_algorithm: Type.Optional(SignatureAlgorithmEnumSchema),
    temporary_user_delete_after: Type.Optional(
      Type.String({
        description:
          "Time offset when temporary users should be deleted. This only applies if your IDP uses the NameID Format 'transient', and the user doesn't log out manually. (Format: hours=1;minutes=2;seconds=3).",
      }),
    ),
    encryption_kp: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description:
            'When selected, incoming assertions are encrypted by the IdP using the public key of the encryption keypair. The assertion is decrypted by the SP using the the private key.',
        }),
        Type.Null(),
      ]),
    ),
    signed_assertion: Type.Optional(Type.Boolean()),
    signed_response: Type.Optional(Type.Boolean()),
  },
  { ref: 'SAMLSource', description: 'SAMLSource Serializer' },
)

export type SAMLSource = Static<typeof SAMLSourceSchema>

export const PaginatedSAMLSourceListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    results: Type.Array(SAMLSourceSchema),
    autocomplete: AutocompleteSchema,
  },
  { ref: 'PaginatedSAMLSourceList' },
)

export type PaginatedSAMLSourceList = Static<typeof PaginatedSAMLSourceListSchema>

export const SAMLSourcePropertyMappingSchema = Type.Object(
  {
    pk: Type.String({ format: 'uuid', readOnly: true }),
    managed: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
        }),
        Type.Null(),
      ]),
    ),
    name: Type.String(),
    expression: Type.String(),
    component: Type.String({
      description: "Get object's component so that we know how to edit the object",
      readOnly: true,
    }),
    verbose_name: Type.String({ description: "Return object's verbose_name", readOnly: true }),
    verbose_name_plural: Type.String({
      description: "Return object's plural verbose_name",
      readOnly: true,
    }),
    meta_model_name: Type.String({ description: 'Return internal model name', readOnly: true }),
  },
  { ref: 'SAMLSourcePropertyMapping', description: 'SAMLSourcePropertyMapping Serializer' },
)

export type SAMLSourcePropertyMapping = Static<typeof SAMLSourcePropertyMappingSchema>

export const PaginatedSAMLSourcePropertyMappingListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    results: Type.Array(SAMLSourcePropertyMappingSchema),
    autocomplete: AutocompleteSchema,
  },
  { ref: 'PaginatedSAMLSourcePropertyMappingList' },
)

export type PaginatedSAMLSourcePropertyMappingList = Static<
  typeof PaginatedSAMLSourcePropertyMappingListSchema
>

export const SCIMMappingSchema = Type.Object(
  {
    pk: Type.String({ format: 'uuid', readOnly: true }),
    managed: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
        }),
        Type.Null(),
      ]),
    ),
    name: Type.String(),
    expression: Type.String(),
    component: Type.String({
      description: "Get object's component so that we know how to edit the object",
      readOnly: true,
    }),
    verbose_name: Type.String({ description: "Return object's verbose_name", readOnly: true }),
    verbose_name_plural: Type.String({
      description: "Return object's plural verbose_name",
      readOnly: true,
    }),
    meta_model_name: Type.String({ description: 'Return internal model name', readOnly: true }),
  },
  { ref: 'SCIMMapping', description: 'SCIMMapping Serializer' },
)

export type SCIMMapping = Static<typeof SCIMMappingSchema>

export const PaginatedSCIMMappingListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    results: Type.Array(SCIMMappingSchema),
    autocomplete: AutocompleteSchema,
  },
  { ref: 'PaginatedSCIMMappingList' },
)

export type PaginatedSCIMMappingList = Static<typeof PaginatedSCIMMappingListSchema>

export const SCIMProviderGroupSchema = Type.Object(
  {
    id: Type.String({ format: 'uuid', readOnly: true }),
    scim_id: Type.String(),
    group: Type.String({ format: 'uuid' }),
    group_obj: PartialGroupSchema,
    provider: Type.Integer(),
    attributes: Type.Record(Type.String(), Type.Any(), { readOnly: true }),
  },
  { ref: 'SCIMProviderGroup', description: 'SCIMProviderGroup Serializer' },
)

export type SCIMProviderGroup = Static<typeof SCIMProviderGroupSchema>

export const PaginatedSCIMProviderGroupListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    results: Type.Array(SCIMProviderGroupSchema),
    autocomplete: AutocompleteSchema,
  },
  { ref: 'PaginatedSCIMProviderGroupList' },
)

export type PaginatedSCIMProviderGroupList = Static<typeof PaginatedSCIMProviderGroupListSchema>

export const SCIMAuthenticationModeEnumSchema = Type.Union(
  [
    Type.Literal('token'),
    Type.Literal('basic'),
    Type.Literal('oauth'),
    Type.Literal('oauth_interactive'),
  ],
  { ref: 'SCIMAuthenticationModeEnum' },
)

export type SCIMAuthenticationModeEnum = Static<typeof SCIMAuthenticationModeEnumSchema>

export const SCIMProviderSchema = Type.Object(
  {
    pk: Type.Integer({ readOnly: true }),
    name: Type.String(),
    property_mappings: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
    property_mappings_group: Type.Optional(
      Type.Array(Type.String({ format: 'uuid' }), {
        description: 'Property mappings used for group creation/updating.',
      }),
    ),
    component: Type.String({
      description: 'Get object component so that we know how to edit the object',
      readOnly: true,
    }),
    assigned_backchannel_application_slug: Type.Union([
      Type.String({ description: 'Internal application name, used in URLs.', readOnly: true }),
      Type.Null(),
    ]),
    assigned_backchannel_application_name: Type.Union([
      Type.String({ description: "Application's display Name.", readOnly: true }),
      Type.Null(),
    ]),
    verbose_name: Type.String({ description: "Return object's verbose_name", readOnly: true }),
    verbose_name_plural: Type.String({
      description: "Return object's plural verbose_name",
      readOnly: true,
    }),
    meta_model_name: Type.String({ description: 'Return internal model name', readOnly: true }),
    url: Type.String({ description: 'Base URL to SCIM requests, usually ends in /v2' }),
    verify_certificates: Type.Optional(Type.Boolean()),
    auth_mode: Type.Optional(SCIMAuthenticationModeEnumSchema),
    auth_basic_user: Type.Optional(
      Type.String({ description: 'Username used for Basic authentication' }),
    ),
    auth_oauth: Type.Optional(
      Type.Union([
        Type.String({ format: 'uuid', description: 'OAuth Source used for authentication' }),
        Type.Null(),
      ]),
    ),
    auth_oauth_params: Type.Optional(
      Type.Record(Type.String(), Type.Any(), {
        description: 'Additional OAuth parameters, such as grant_type',
      }),
    ),
    auth_oauth_token_last_updated: Type.Union([
      Type.String({ format: 'date-time', readOnly: true }),
      Type.Null(),
    ]),
    auth_oauth_token_expires: Type.Union([
      Type.String({ format: 'date-time', readOnly: true }),
      Type.Null(),
    ]),
    auth_oauth_url_callback: Type.Union([Type.String({ readOnly: true }), Type.Null()]),
    auth_oauth_url_start: Type.Union([Type.String({ readOnly: true }), Type.Null()]),
    compatibility_mode: Type.Optional(CompatibilityModeEnumSchema),
    service_provider_config_cache_timeout: Type.Optional(
      Type.String({
        description:
          'Cache duration for ServiceProviderConfig responses. Set minutes=0 to disable.',
      }),
    ),
    exclude_users_service_account: Type.Optional(Type.Boolean()),
    sync_page_size: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 2147483647,
        description: 'Controls the number of objects synced in a single task',
      }),
    ),
    sync_page_timeout: Type.Optional(
      Type.String({ description: 'Timeout for synchronization of a single page' }),
    ),
    discovery_enabled: Type.Optional(
      Type.Boolean({
        description:
          'When enabled, authentik will attempt to discover existing resources in the remote system.',
      }),
    ),
    group_filters: Type.Optional(
      Type.Array(Type.String({ format: 'uuid' }), {
        description: 'Group filters used to define sync-scope for groups.',
      }),
    ),
    dry_run: Type.Optional(
      Type.Boolean({
        description:
          'When enabled, provider will not modify or create objects in the remote system.',
      }),
    ),
  },
  { ref: 'SCIMProvider', description: 'SCIMProvider Serializer' },
)

export type SCIMProvider = Static<typeof SCIMProviderSchema>

export const PaginatedSCIMProviderListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    results: Type.Array(SCIMProviderSchema),
    autocomplete: AutocompleteSchema,
  },
  { ref: 'PaginatedSCIMProviderList' },
)

export type PaginatedSCIMProviderList = Static<typeof PaginatedSCIMProviderListSchema>

export const SCIMProviderUserSchema = Type.Object(
  {
    id: Type.String({ format: 'uuid', readOnly: true }),
    scim_id: Type.String(),
    user: Type.Integer(),
    user_obj: PartialUserSchema,
    provider: Type.Integer(),
    attributes: Type.Record(Type.String(), Type.Any(), { readOnly: true }),
  },
  { ref: 'SCIMProviderUser', description: 'SCIMProviderUser Serializer' },
)

export type SCIMProviderUser = Static<typeof SCIMProviderUserSchema>

export const PaginatedSCIMProviderUserListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    results: Type.Array(SCIMProviderUserSchema),
    autocomplete: AutocompleteSchema,
  },
  { ref: 'PaginatedSCIMProviderUserList' },
)

export type PaginatedSCIMProviderUserList = Static<typeof PaginatedSCIMProviderUserListSchema>

export const SCIMSourceGroupSchema = Type.Object(
  {
    id: Type.Optional(Type.String()),
    external_id: Type.String(),
    group: Type.String({ format: 'uuid' }),
    group_obj: PartialGroupSchema,
    source: Type.String({ format: 'uuid' }),
    attributes: Type.Optional(Type.Record(Type.String(), Type.Any())),
  },
  { ref: 'SCIMSourceGroup', description: 'SCIMSourceGroup Serializer' },
)

export type SCIMSourceGroup = Static<typeof SCIMSourceGroupSchema>

export const PaginatedSCIMSourceGroupListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    results: Type.Array(SCIMSourceGroupSchema),
    autocomplete: AutocompleteSchema,
  },
  { ref: 'PaginatedSCIMSourceGroupList' },
)

export type PaginatedSCIMSourceGroupList = Static<typeof PaginatedSCIMSourceGroupListSchema>

export const TokenSchema = Type.Object(
  {
    pk: Type.String({ format: 'uuid', readOnly: true }),
    managed: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
        }),
        Type.Null(),
      ]),
    ),
    identifier: Type.String({ pattern: '^[-a-zA-Z0-9_]+$', maxLength: 255 }),
    intent: Type.Optional(IntentEnumSchema),
    user: Type.Optional(Type.Integer()),
    user_obj: PartialUserSchema,
    description: Type.Optional(Type.String()),
    expires: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    expiring: Type.Optional(Type.Boolean()),
  },
  { ref: 'Token', description: 'Token Serializer' },
)

export type Token = Static<typeof TokenSchema>

export const SCIMSourceSchema = Type.Object(
  {
    pk: Type.String({ format: 'uuid', readOnly: true }),
    name: Type.String({ description: "Source's display Name." }),
    slug: Type.String({
      pattern: '^[-a-zA-Z0-9_]+$',
      description: 'Internal source name, used in URLs.',
    }),
    enabled: Type.Optional(Type.Boolean()),
    user_property_mappings: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
    group_property_mappings: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
    component: Type.String({
      description: 'Get object component so that we know how to edit the object',
      readOnly: true,
    }),
    verbose_name: Type.String({ description: "Return object's verbose_name", readOnly: true }),
    verbose_name_plural: Type.String({
      description: "Return object's plural verbose_name",
      readOnly: true,
    }),
    meta_model_name: Type.String({ description: 'Return internal model name', readOnly: true }),
    managed: Type.Union([
      Type.String({
        description:
          'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
        readOnly: true,
      }),
      Type.Null(),
    ]),
    user_path_template: Type.Optional(Type.String()),
    root_url: Type.String({ description: 'Get Root URL', readOnly: true }),
    token_obj: TokenSchema,
  },
  { ref: 'SCIMSource', description: 'SCIMSource Serializer' },
)

export type SCIMSource = Static<typeof SCIMSourceSchema>

export const PaginatedSCIMSourceListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    results: Type.Array(SCIMSourceSchema),
    autocomplete: AutocompleteSchema,
  },
  { ref: 'PaginatedSCIMSourceList' },
)

export type PaginatedSCIMSourceList = Static<typeof PaginatedSCIMSourceListSchema>

export const SCIMSourcePropertyMappingSchema = Type.Object(
  {
    pk: Type.String({ format: 'uuid', readOnly: true }),
    managed: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
        }),
        Type.Null(),
      ]),
    ),
    name: Type.String(),
    expression: Type.String(),
    component: Type.String({
      description: "Get object's component so that we know how to edit the object",
      readOnly: true,
    }),
    verbose_name: Type.String({ description: "Return object's verbose_name", readOnly: true }),
    verbose_name_plural: Type.String({
      description: "Return object's plural verbose_name",
      readOnly: true,
    }),
    meta_model_name: Type.String({ description: 'Return internal model name', readOnly: true }),
  },
  { ref: 'SCIMSourcePropertyMapping', description: 'SCIMSourcePropertyMapping Serializer' },
)

export type SCIMSourcePropertyMapping = Static<typeof SCIMSourcePropertyMappingSchema>

export const PaginatedSCIMSourcePropertyMappingListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    results: Type.Array(SCIMSourcePropertyMappingSchema),
    autocomplete: AutocompleteSchema,
  },
  { ref: 'PaginatedSCIMSourcePropertyMappingList' },
)

export type PaginatedSCIMSourcePropertyMappingList = Static<
  typeof PaginatedSCIMSourcePropertyMappingListSchema
>

export const SCIMSourceUserSchema = Type.Object(
  {
    id: Type.Optional(Type.String()),
    external_id: Type.String(),
    user: Type.Integer(),
    user_obj: PartialUserSchema,
    source: Type.String({ format: 'uuid' }),
    attributes: Type.Optional(Type.Record(Type.String(), Type.Any())),
  },
  { ref: 'SCIMSourceUser', description: 'SCIMSourceUser Serializer' },
)

export type SCIMSourceUser = Static<typeof SCIMSourceUserSchema>

export const PaginatedSCIMSourceUserListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    results: Type.Array(SCIMSourceUserSchema),
    autocomplete: AutocompleteSchema,
  },
  { ref: 'PaginatedSCIMSourceUserList' },
)

export type PaginatedSCIMSourceUserList = Static<typeof PaginatedSCIMSourceUserListSchema>

export const SMSDeviceSchema = Type.Object(
  {
    name: Type.String({ maxLength: 64, description: 'The human-readable name of this device.' }),
    pk: Type.Integer({ readOnly: true }),
    phone_number: Type.String({ readOnly: true }),
    user: PartialUserSchema,
  },
  { ref: 'SMSDevice', description: 'Serializer for sms authenticator devices' },
)

export type SMSDevice = Static<typeof SMSDeviceSchema>

export const PaginatedSMSDeviceListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    results: Type.Array(SMSDeviceSchema),
    autocomplete: AutocompleteSchema,
  },
  { ref: 'PaginatedSMSDeviceList' },
)

export type PaginatedSMSDeviceList = Static<typeof PaginatedSMSDeviceListSchema>

export const SSFProviderSchema = Type.Object(
  {
    pk: Type.Integer({ readOnly: true }),
    name: Type.String(),
    component: Type.String({
      description: 'Get object component so that we know how to edit the object',
      readOnly: true,
    }),
    verbose_name: Type.String({ description: "Return object's verbose_name", readOnly: true }),
    verbose_name_plural: Type.String({
      description: "Return object's plural verbose_name",
      readOnly: true,
    }),
    meta_model_name: Type.String({ description: 'Return internal model name', readOnly: true }),
    signing_key: Type.String({ format: 'uuid', description: 'Key used to sign the SSF Events.' }),
    token_obj: TokenSchema,
    oidc_auth_providers: Type.Optional(Type.Array(Type.Integer())),
    oidc_auth_providers_obj: Type.Array(ProviderSchema, { readOnly: true }),
    ssf_url: Type.Union([Type.String({ readOnly: true }), Type.Null()]),
    event_retention: Type.Optional(Type.String()),
    push_verify_certificates: Type.Optional(Type.Boolean()),
  },
  { ref: 'SSFProvider', description: 'SSFProvider Serializer' },
)

export type SSFProvider = Static<typeof SSFProviderSchema>

export const PaginatedSSFProviderListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    results: Type.Array(SSFProviderSchema),
    autocomplete: AutocompleteSchema,
  },
  { ref: 'PaginatedSSFProviderList' },
)

export type PaginatedSSFProviderList = Static<typeof PaginatedSSFProviderListSchema>

export const SSFStreamStatusEnumSchema = Type.Union(
  [
    Type.Literal('enabled'),
    Type.Literal('paused'),
    Type.Literal('disabled'),
    Type.Literal('disabled_deleted'),
  ],
  { ref: 'SSFStreamStatusEnum' },
)

export type SSFStreamStatusEnum = Static<typeof SSFStreamStatusEnumSchema>

export const SSFStreamSchema = Type.Object(
  {
    pk: Type.String({ format: 'uuid', readOnly: true }),
    status: Type.Optional(SSFStreamStatusEnumSchema),
    provider: Type.Integer(),
    provider_obj: SSFProviderSchema,
    delivery_method: DeliveryMethodEnumSchema,
    endpoint_url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    events_requested: Type.Optional(Type.Array(EventsRequestedEnumSchema)),
    format: Type.String(),
    aud: Type.Optional(Type.Array(Type.String())),
    iss: Type.String(),
  },
  { ref: 'SSFStream', description: 'SSFStream Serializer' },
)

export type SSFStream = Static<typeof SSFStreamSchema>

export const PaginatedSSFStreamListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    results: Type.Array(SSFStreamSchema),
    autocomplete: AutocompleteSchema,
  },
  { ref: 'PaginatedSSFStreamList' },
)

export type PaginatedSSFStreamList = Static<typeof PaginatedSSFStreamListSchema>

export const ScheduleSchema = Type.Object(
  {
    id: Type.String({ format: 'uuid', readOnly: true }),
    identifier: Type.Union([
      Type.String({ description: 'Unique schedule identifier', readOnly: true }),
      Type.Null(),
    ]),
    uid: Type.String({ readOnly: true }),
    actor_name: Type.String({ description: 'Dramatiq actor to call', readOnly: true }),
    rel_obj_app_label: Type.String({ readOnly: true }),
    rel_obj_model: Type.String({ readOnly: true }),
    rel_obj_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    crontab: Type.String({ description: 'When to schedule tasks' }),
    paused: Type.Optional(Type.Boolean({ description: 'Pause this schedule' })),
    next_run: Type.String({ format: 'date-time', readOnly: true }),
    description: Type.Union([Type.String({ readOnly: true }), Type.Null()]),
    last_task_status: Type.Union([LastTaskStatusEnumSchema, Type.Null()]),
  },
  { ref: 'Schedule' },
)

export type Schedule = Static<typeof ScheduleSchema>

export const PaginatedScheduleListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    results: Type.Array(ScheduleSchema),
    autocomplete: AutocompleteSchema,
  },
  { ref: 'PaginatedScheduleList' },
)

export type PaginatedScheduleList = Static<typeof PaginatedScheduleListSchema>

export const ScopeMappingSchema = Type.Object(
  {
    pk: Type.String({ format: 'uuid', readOnly: true }),
    managed: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
        }),
        Type.Null(),
      ]),
    ),
    name: Type.String(),
    expression: Type.String(),
    component: Type.String({
      description: "Get object's component so that we know how to edit the object",
      readOnly: true,
    }),
    verbose_name: Type.String({ description: "Return object's verbose_name", readOnly: true }),
    verbose_name_plural: Type.String({
      description: "Return object's plural verbose_name",
      readOnly: true,
    }),
    meta_model_name: Type.String({ description: 'Return internal model name', readOnly: true }),
    scope_name: Type.String({ description: 'Scope name requested by the client' }),
    description: Type.Optional(
      Type.String({
        description:
          "Description shown to the user when consenting. If left empty, the user won't be informed.",
      }),
    ),
  },
  { ref: 'ScopeMapping', description: 'ScopeMapping Serializer' },
)

export type ScopeMapping = Static<typeof ScopeMappingSchema>

export const PaginatedScopeMappingListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    results: Type.Array(ScopeMappingSchema),
    autocomplete: AutocompleteSchema,
  },
  { ref: 'PaginatedScopeMappingList' },
)

export type PaginatedScopeMappingList = Static<typeof PaginatedScopeMappingListSchema>

export const PaginatedServiceConnectionListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    results: Type.Array(ServiceConnectionSchema),
    autocomplete: AutocompleteSchema,
  },
  { ref: 'PaginatedServiceConnectionList' },
)

export type PaginatedServiceConnectionList = Static<typeof PaginatedServiceConnectionListSchema>

export const PaginatedSourceListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    results: Type.Array(SourceSchema),
    autocomplete: AutocompleteSchema,
  },
  { ref: 'PaginatedSourceList' },
)

export type PaginatedSourceList = Static<typeof PaginatedSourceListSchema>

export const ResumeOnMatchFailuresEnumSchema = Type.Literal('missing_property', {
  ref: 'ResumeOnMatchFailuresEnum',
})

export type ResumeOnMatchFailuresEnum = Static<typeof ResumeOnMatchFailuresEnumSchema>

export const SourceStageSchema = Type.Object(
  {
    pk: Type.String({ format: 'uuid', readOnly: true }),
    name: Type.String(),
    component: Type.String({
      description: 'Get object type so that we know how to edit the object',
      readOnly: true,
    }),
    verbose_name: Type.String({ description: "Return object's verbose_name", readOnly: true }),
    verbose_name_plural: Type.String({
      description: "Return object's plural verbose_name",
      readOnly: true,
    }),
    meta_model_name: Type.String({ description: 'Return internal model name', readOnly: true }),
    flow_set: Type.Array(FlowSetSchema, { readOnly: true }),
    source: Type.String({ format: 'uuid' }),
    resume_timeout: Type.Optional(
      Type.String({
        description:
          'Amount of time a user can take to return from the source to continue the flow (Format: hours=-1;minutes=-2;seconds=-3)',
      }),
    ),
    resume_on_match_failures: Type.Optional(
      Type.Array(ResumeOnMatchFailuresEnumSchema, {
        description: 'Source matching failure reasons for which the flow should resume.',
      }),
    ),
  },
  { ref: 'SourceStage', description: 'SourceStage Serializer' },
)

export type SourceStage = Static<typeof SourceStageSchema>

export const PaginatedSourceStageListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    results: Type.Array(SourceStageSchema),
    autocomplete: AutocompleteSchema,
  },
  { ref: 'PaginatedSourceStageList' },
)

export type PaginatedSourceStageList = Static<typeof PaginatedSourceStageListSchema>

export const PaginatedStageListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    results: Type.Array(StageSchema),
    autocomplete: AutocompleteSchema,
  },
  { ref: 'PaginatedStageList' },
)

export type PaginatedStageList = Static<typeof PaginatedStageListSchema>

export const StaticDeviceTokenSchema = Type.Object(
  { token: Type.String({ maxLength: 100 }) },
  { ref: 'StaticDeviceToken', description: "Serializer for static device's tokens" },
)

export type StaticDeviceToken = Static<typeof StaticDeviceTokenSchema>

export const StaticDeviceSchema = Type.Object(
  {
    name: Type.String({ maxLength: 64, description: 'The human-readable name of this device.' }),
    token_set: Type.Array(StaticDeviceTokenSchema, { readOnly: true }),
    pk: Type.Integer({ readOnly: true }),
    user: PartialUserSchema,
  },
  { ref: 'StaticDevice', description: 'Serializer for static authenticator devices' },
)

export type StaticDevice = Static<typeof StaticDeviceSchema>

export const PaginatedStaticDeviceListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    results: Type.Array(StaticDeviceSchema),
    autocomplete: AutocompleteSchema,
  },
  { ref: 'PaginatedStaticDeviceList' },
)

export type PaginatedStaticDeviceList = Static<typeof PaginatedStaticDeviceListSchema>

export const TOTPDeviceSchema = Type.Object(
  {
    name: Type.String({ maxLength: 64, description: 'The human-readable name of this device.' }),
    pk: Type.Integer({ readOnly: true }),
    user: PartialUserSchema,
  },
  { ref: 'TOTPDevice', description: 'Serializer for totp authenticator devices' },
)

export type TOTPDevice = Static<typeof TOTPDeviceSchema>

export const PaginatedTOTPDeviceListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    results: Type.Array(TOTPDeviceSchema),
    autocomplete: AutocompleteSchema,
  },
  { ref: 'PaginatedTOTPDeviceList' },
)

export type PaginatedTOTPDeviceList = Static<typeof PaginatedTOTPDeviceListSchema>

export const TaskStatusEnumSchema = Type.Union(
  [
    Type.Literal('waiting_for_dependencies'),
    Type.Literal('queued'),
    Type.Literal('consumed'),
    Type.Literal('preprocess'),
    Type.Literal('running'),
    Type.Literal('postprocess'),
    Type.Literal('rejected'),
    Type.Literal('done'),
  ],
  { ref: 'TaskStatusEnum' },
)

export type TaskStatusEnum = Static<typeof TaskStatusEnumSchema>

export const TaskAggregatedStatusEnumSchema = Type.Union(
  [
    Type.Literal('waiting_for_dependencies'),
    Type.Literal('queued'),
    Type.Literal('consumed'),
    Type.Literal('preprocess'),
    Type.Literal('running'),
    Type.Literal('postprocess'),
    Type.Literal('rejected'),
    Type.Literal('done'),
    Type.Literal('info'),
    Type.Literal('warning'),
    Type.Literal('error'),
  ],
  { ref: 'TaskAggregatedStatusEnum' },
)

export type TaskAggregatedStatusEnum = Static<typeof TaskAggregatedStatusEnumSchema>

export const TaskSchema = Type.Object(
  {
    message_id: Type.Optional(Type.String({ format: 'uuid' })),
    queue_name: Type.Optional(Type.String({ description: 'Queue name' })),
    actor_name: Type.String({ description: 'Dramatiq actor name' }),
    state: Type.Optional(TaskStatusEnumSchema),
    mtime: Type.Optional(
      Type.String({ format: 'date-time', description: 'Task last modified time' }),
    ),
    retries: Type.Optional(
      Type.Integer({ minimum: 0, maximum: 9223372036854776000, description: 'Number of retries' }),
    ),
    eta: Type.Optional(
      Type.Union([
        Type.String({ format: 'date-time', description: 'Planned execution time' }),
        Type.Null(),
      ]),
    ),
    rel_obj_app_label: Type.String({ readOnly: true }),
    rel_obj_model: Type.String({ readOnly: true }),
    rel_obj_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    uid: Type.String({ readOnly: true }),
    logs: Type.Array(LogEventSchema, { readOnly: true }),
    previous_logs: Type.Array(LogEventSchema, { readOnly: true }),
    aggregated_status: TaskAggregatedStatusEnumSchema,
    description: Type.Union([Type.String({ readOnly: true }), Type.Null()]),
  },
  { ref: 'Task' },
)

export type Task = Static<typeof TaskSchema>

export const PaginatedTaskListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    results: Type.Array(TaskSchema),
    autocomplete: AutocompleteSchema,
  },
  { ref: 'PaginatedTaskList' },
)

export type PaginatedTaskList = Static<typeof PaginatedTaskListSchema>

export const TelegramSourceSchema = Type.Object(
  {
    pk: Type.String({ format: 'uuid', readOnly: true }),
    name: Type.String({ description: "Source's display Name." }),
    slug: Type.String({
      pattern: '^[-a-zA-Z0-9_]+$',
      description: 'Internal source name, used in URLs.',
    }),
    enabled: Type.Optional(Type.Boolean()),
    promoted: Type.Optional(
      Type.Boolean({
        description:
          'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
      }),
    ),
    authentication_flow: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'Flow to use when authenticating existing users.',
        }),
        Type.Null(),
      ]),
    ),
    enrollment_flow: Type.Optional(
      Type.Union([
        Type.String({ format: 'uuid', description: 'Flow to use when enrolling new users.' }),
        Type.Null(),
      ]),
    ),
    user_property_mappings: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
    group_property_mappings: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
    component: Type.String({
      description: 'Get object component so that we know how to edit the object',
      readOnly: true,
    }),
    verbose_name: Type.String({ description: "Return object's verbose_name", readOnly: true }),
    verbose_name_plural: Type.String({
      description: "Return object's plural verbose_name",
      readOnly: true,
    }),
    meta_model_name: Type.String({ description: 'Return internal model name', readOnly: true }),
    policy_engine_mode: Type.Optional(PolicyEngineModeSchema),
    user_matching_mode: Type.Optional(UserMatchingModeEnumSchema),
    managed: Type.Union([
      Type.String({
        description:
          'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
        readOnly: true,
      }),
      Type.Null(),
    ]),
    user_path_template: Type.Optional(Type.String()),
    icon: Type.Optional(Type.String()),
    icon_url: Type.Union([Type.String({ readOnly: true }), Type.Null()]),
    icon_themed_urls: Type.Union([ThemedUrlsSchema, Type.Null()]),
    bot_username: Type.String({ description: 'Telegram bot username' }),
    request_message_access: Type.Optional(
      Type.Boolean({ description: 'Request access to send messages from your bot.' }),
    ),
    pre_authentication_flow: Type.String({
      format: 'uuid',
      description: 'Flow used before authentication.',
    }),
  },
  { ref: 'TelegramSource', description: 'Source Serializer' },
)

export type TelegramSource = Static<typeof TelegramSourceSchema>

export const PaginatedTelegramSourceListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    results: Type.Array(TelegramSourceSchema),
    autocomplete: AutocompleteSchema,
  },
  { ref: 'PaginatedTelegramSourceList' },
)

export type PaginatedTelegramSourceList = Static<typeof PaginatedTelegramSourceListSchema>

export const TelegramSourcePropertyMappingSchema = Type.Object(
  {
    pk: Type.String({ format: 'uuid', readOnly: true }),
    managed: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
        }),
        Type.Null(),
      ]),
    ),
    name: Type.String(),
    expression: Type.String(),
    component: Type.String({
      description: "Get object's component so that we know how to edit the object",
      readOnly: true,
    }),
    verbose_name: Type.String({ description: "Return object's verbose_name", readOnly: true }),
    verbose_name_plural: Type.String({
      description: "Return object's plural verbose_name",
      readOnly: true,
    }),
    meta_model_name: Type.String({ description: 'Return internal model name', readOnly: true }),
  },
  { ref: 'TelegramSourcePropertyMapping', description: 'TelegramSourcePropertyMapping Serializer' },
)

export type TelegramSourcePropertyMapping = Static<typeof TelegramSourcePropertyMappingSchema>

export const PaginatedTelegramSourcePropertyMappingListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    results: Type.Array(TelegramSourcePropertyMappingSchema),
    autocomplete: AutocompleteSchema,
  },
  { ref: 'PaginatedTelegramSourcePropertyMappingList' },
)

export type PaginatedTelegramSourcePropertyMappingList = Static<
  typeof PaginatedTelegramSourcePropertyMappingListSchema
>

export const PaginatedTokenListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    results: Type.Array(TokenSchema),
    autocomplete: AutocompleteSchema,
  },
  { ref: 'PaginatedTokenList' },
)

export type PaginatedTokenList = Static<typeof PaginatedTokenListSchema>

export const TokenModelSchema = Type.Object(
  {
    pk: Type.Integer({ readOnly: true }),
    provider: ProviderSchema,
    user: UserSchema,
    is_expired: Type.Boolean({ description: 'Check if token is expired yet.', readOnly: true }),
    expires: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    scope: Type.Array(Type.String()),
    id_token: Type.String({
      description: "Get the token's id_token as JSON String",
      readOnly: true,
    }),
    revoked: Type.Optional(Type.Boolean()),
  },
  { ref: 'TokenModel', description: 'Serializer for BaseGrantModel and RefreshToken' },
)

export type TokenModel = Static<typeof TokenModelSchema>

export const PaginatedTokenModelListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    results: Type.Array(TokenModelSchema),
    autocomplete: AutocompleteSchema,
  },
  { ref: 'PaginatedTokenModelList' },
)

export type PaginatedTokenModelList = Static<typeof PaginatedTokenModelListSchema>

export const UniquePasswordPolicySchema = Type.Object(
  {
    pk: Type.String({ format: 'uuid', readOnly: true }),
    name: Type.String(),
    execution_logging: Type.Optional(
      Type.Boolean({
        description:
          'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
      }),
    ),
    component: Type.String({
      description: 'Get object component so that we know how to edit the object',
      readOnly: true,
    }),
    verbose_name: Type.String({ description: "Return object's verbose_name", readOnly: true }),
    verbose_name_plural: Type.String({
      description: "Return object's plural verbose_name",
      readOnly: true,
    }),
    meta_model_name: Type.String({ description: 'Return internal model name', readOnly: true }),
    bound_to: Type.Integer({ description: 'Return objects policy is bound to', readOnly: true }),
    last_updated: Type.String({ format: 'date-time', readOnly: true }),
    created: Type.String({ format: 'date-time', readOnly: true }),
    password_field: Type.Optional(
      Type.String({
        description: 'Field key to check, field keys defined in Prompt stages are available.',
      }),
    ),
    num_historical_passwords: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 2147483647,
        description: 'Number of passwords to check against.',
      }),
    ),
  },
  { ref: 'UniquePasswordPolicy', description: 'Password Uniqueness Policy Serializer' },
)

export type UniquePasswordPolicy = Static<typeof UniquePasswordPolicySchema>

export const PaginatedUniquePasswordPolicyListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    results: Type.Array(UniquePasswordPolicySchema),
    autocomplete: AutocompleteSchema,
  },
  { ref: 'PaginatedUniquePasswordPolicyList' },
)

export type PaginatedUniquePasswordPolicyList = Static<
  typeof PaginatedUniquePasswordPolicyListSchema
>

export const UserConsentSchema = Type.Object(
  {
    pk: Type.Integer({ readOnly: true }),
    expires: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    expiring: Type.Optional(Type.Boolean()),
    user: UserSchema,
    application: ApplicationSchema,
    permissions: Type.Optional(Type.String({ default: '' })),
  },
  { ref: 'UserConsent', description: 'UserConsent Serializer' },
)

export type UserConsent = Static<typeof UserConsentSchema>

export const PaginatedUserConsentListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    results: Type.Array(UserConsentSchema),
    autocomplete: AutocompleteSchema,
  },
  { ref: 'PaginatedUserConsentList' },
)

export type PaginatedUserConsentList = Static<typeof PaginatedUserConsentListSchema>

export const UserDeleteStageSchema = Type.Object(
  {
    pk: Type.String({ format: 'uuid', readOnly: true }),
    name: Type.String(),
    component: Type.String({
      description: 'Get object type so that we know how to edit the object',
      readOnly: true,
    }),
    verbose_name: Type.String({ description: "Return object's verbose_name", readOnly: true }),
    verbose_name_plural: Type.String({
      description: "Return object's plural verbose_name",
      readOnly: true,
    }),
    meta_model_name: Type.String({ description: 'Return internal model name', readOnly: true }),
    flow_set: Type.Array(FlowSetSchema, { readOnly: true }),
  },
  { ref: 'UserDeleteStage', description: 'UserDeleteStage Serializer' },
)

export type UserDeleteStage = Static<typeof UserDeleteStageSchema>

export const PaginatedUserDeleteStageListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    results: Type.Array(UserDeleteStageSchema),
    autocomplete: AutocompleteSchema,
  },
  { ref: 'PaginatedUserDeleteStageList' },
)

export type PaginatedUserDeleteStageList = Static<typeof PaginatedUserDeleteStageListSchema>

export const UserExpirationRuleGroupSchema = Type.Object(
  { pk: Type.String({ format: 'uuid', readOnly: true }), name: Type.String({ readOnly: true }) },
  {
    ref: 'UserExpirationRuleGroup',
    description: "Base serializer class which doesn't implement create/update methods",
  },
)

export type UserExpirationRuleGroup = Static<typeof UserExpirationRuleGroupSchema>

export const UserExpirationRuleSchema = Type.Object(
  {
    pk: Type.Optional(Type.String({ format: 'uuid' })),
    pbm_uuid: Type.String({ format: 'uuid', readOnly: true }),
    name: Type.String(),
    enabled: Type.Optional(Type.Boolean()),
    activity_basis: Type.Optional(ActivityBasisEnumSchema),
    group: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description:
            'Only expire members of this group (including descendant groups). Leave empty to apply to every user.',
        }),
        Type.Null(),
      ]),
    ),
    group_obj: UserExpirationRuleGroupSchema,
    user_types: Type.Optional(
      Type.Array(UserTypeEnumSchema, {
        description: 'Only expire users of these types. Service accounts are excluded by default.',
      }),
    ),
    inactivity_duration: Type.Optional(
      Type.String({ description: 'How long a user may be inactive before they are expired.' }),
    ),
    action: Type.Optional(OffboardingActionEnumSchema),
    revoke_sessions: Type.Optional(Type.Boolean()),
    revoke_tokens: Type.Optional(Type.Boolean()),
    warn_before: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Schedule the offboarding and notify the user this long before they expire. Leave empty to expire users without warning.',
        }),
        Type.Null(),
      ]),
    ),
    notification_transports: Type.Optional(
      Type.Array(Type.String({ format: 'uuid' }), {
        description:
          'Select which transports should be used to warn the user. If none are selected, the notification will only be shown in the authentik UI.',
      }),
    ),
    exclude_superusers: Type.Optional(
      Type.Boolean({ description: 'Never expire members of a superuser group.' }),
    ),
    policy_engine_mode: Type.Optional(PolicyEngineModeSchema),
  },
  {
    ref: 'UserExpirationRule',
    description:
      'Mixin to validate that a valid enterprise license\nexists before allowing to save the object',
  },
)

export type UserExpirationRule = Static<typeof UserExpirationRuleSchema>

export const PaginatedUserExpirationRuleListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    results: Type.Array(UserExpirationRuleSchema),
    autocomplete: AutocompleteSchema,
  },
  { ref: 'PaginatedUserExpirationRuleList' },
)

export type PaginatedUserExpirationRuleList = Static<typeof PaginatedUserExpirationRuleListSchema>

export const UserKerberosSourceConnectionSchema = Type.Object(
  {
    pk: Type.Integer({ readOnly: true }),
    user: Type.Integer({ readOnly: true }),
    source: Type.String({ format: 'uuid' }),
    source_obj: SourceSchema,
    identifier: Type.String(),
    created: Type.String({ format: 'date-time', readOnly: true }),
    last_updated: Type.String({ format: 'date-time', readOnly: true }),
  },
  { ref: 'UserKerberosSourceConnection', description: 'User source connection' },
)

export type UserKerberosSourceConnection = Static<typeof UserKerberosSourceConnectionSchema>

export const PaginatedUserKerberosSourceConnectionListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    results: Type.Array(UserKerberosSourceConnectionSchema),
    autocomplete: AutocompleteSchema,
  },
  { ref: 'PaginatedUserKerberosSourceConnectionList' },
)

export type PaginatedUserKerberosSourceConnectionList = Static<
  typeof PaginatedUserKerberosSourceConnectionListSchema
>

export const UserLDAPSourceConnectionSchema = Type.Object(
  {
    pk: Type.Integer({ readOnly: true }),
    user: Type.Integer({ readOnly: true }),
    source: Type.String({ format: 'uuid' }),
    source_obj: SourceSchema,
    identifier: Type.String(),
    created: Type.String({ format: 'date-time', readOnly: true }),
    last_updated: Type.String({ format: 'date-time', readOnly: true }),
    user_obj: PartialUserSchema,
  },
  { ref: 'UserLDAPSourceConnection', description: 'User source connection' },
)

export type UserLDAPSourceConnection = Static<typeof UserLDAPSourceConnectionSchema>

export const PaginatedUserLDAPSourceConnectionListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    results: Type.Array(UserLDAPSourceConnectionSchema),
    autocomplete: AutocompleteSchema,
  },
  { ref: 'PaginatedUserLDAPSourceConnectionList' },
)

export type PaginatedUserLDAPSourceConnectionList = Static<
  typeof PaginatedUserLDAPSourceConnectionListSchema
>

export const PaginatedUserListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    results: Type.Array(UserSchema),
    autocomplete: AutocompleteSchema,
  },
  { ref: 'PaginatedUserList' },
)

export type PaginatedUserList = Static<typeof PaginatedUserListSchema>

export const UserLoginStageSchema = Type.Object(
  {
    pk: Type.String({ format: 'uuid', readOnly: true }),
    name: Type.String(),
    component: Type.String({
      description: 'Get object type so that we know how to edit the object',
      readOnly: true,
    }),
    verbose_name: Type.String({ description: "Return object's verbose_name", readOnly: true }),
    verbose_name_plural: Type.String({
      description: "Return object's plural verbose_name",
      readOnly: true,
    }),
    meta_model_name: Type.String({ description: 'Return internal model name', readOnly: true }),
    flow_set: Type.Array(FlowSetSchema, { readOnly: true }),
    session_duration: Type.Optional(
      Type.String({
        description:
          'Determines how long a session lasts. Default of 0 means that the sessions lasts until the browser is closed. (Format: hours=-1;minutes=-2;seconds=-3)',
      }),
    ),
    terminate_other_sessions: Type.Optional(
      Type.Boolean({ description: 'Terminate all other sessions of the user logging in.' }),
    ),
    remember_me_offset: Type.Optional(
      Type.String({
        description:
          'Offset the session will be extended by when the user picks the remember me option. Default of 0 means that the remember me option will not be shown. (Format: hours=-1;minutes=-2;seconds=-3)',
      }),
    ),
    network_binding: Type.Optional(NetworkBindingEnumSchema),
    geoip_binding: Type.Optional(GeoipBindingEnumSchema),
    remember_device: Type.Optional(
      Type.String({
        description:
          'When set to a non-zero value, authentik will save a cookie with a longer expiry,to remember the device the user is logging in from. (Format: hours=-1;minutes=-2;seconds=-3)',
      }),
    ),
  },
  { ref: 'UserLoginStage', description: 'UserLoginStage Serializer' },
)

export type UserLoginStage = Static<typeof UserLoginStageSchema>

export const PaginatedUserLoginStageListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    results: Type.Array(UserLoginStageSchema),
    autocomplete: AutocompleteSchema,
  },
  { ref: 'PaginatedUserLoginStageList' },
)

export type PaginatedUserLoginStageList = Static<typeof PaginatedUserLoginStageListSchema>

export const UserLogoutStageSchema = Type.Object(
  {
    pk: Type.String({ format: 'uuid', readOnly: true }),
    name: Type.String(),
    component: Type.String({
      description: 'Get object type so that we know how to edit the object',
      readOnly: true,
    }),
    verbose_name: Type.String({ description: "Return object's verbose_name", readOnly: true }),
    verbose_name_plural: Type.String({
      description: "Return object's plural verbose_name",
      readOnly: true,
    }),
    meta_model_name: Type.String({ description: 'Return internal model name', readOnly: true }),
    flow_set: Type.Array(FlowSetSchema, { readOnly: true }),
  },
  { ref: 'UserLogoutStage', description: 'UserLogoutStage Serializer' },
)

export type UserLogoutStage = Static<typeof UserLogoutStageSchema>

export const PaginatedUserLogoutStageListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    results: Type.Array(UserLogoutStageSchema),
    autocomplete: AutocompleteSchema,
  },
  { ref: 'PaginatedUserLogoutStageList' },
)

export type PaginatedUserLogoutStageList = Static<typeof PaginatedUserLogoutStageListSchema>

export const UserOAuthSourceConnectionSchema = Type.Object(
  {
    pk: Type.Integer({ readOnly: true }),
    user: Type.Integer({ readOnly: true }),
    source: Type.String({ format: 'uuid' }),
    source_obj: SourceSchema,
    identifier: Type.String(),
    created: Type.String({ format: 'date-time', readOnly: true }),
    last_updated: Type.String({ format: 'date-time', readOnly: true }),
    expires: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { ref: 'UserOAuthSourceConnection', description: 'User source connection' },
)

export type UserOAuthSourceConnection = Static<typeof UserOAuthSourceConnectionSchema>

export const PaginatedUserOAuthSourceConnectionListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    results: Type.Array(UserOAuthSourceConnectionSchema),
    autocomplete: AutocompleteSchema,
  },
  { ref: 'PaginatedUserOAuthSourceConnectionList' },
)

export type PaginatedUserOAuthSourceConnectionList = Static<
  typeof PaginatedUserOAuthSourceConnectionListSchema
>

export const PartialUserExpirationRuleSchema = Type.Object(
  { pk: Type.String({ format: 'uuid', readOnly: true }), name: Type.String({ readOnly: true }) },
  {
    ref: 'PartialUserExpirationRule',
    description: "Base serializer class which doesn't implement create/update methods",
  },
)

export type PartialUserExpirationRule = Static<typeof PartialUserExpirationRuleSchema>

export const UserOffboardingSchema = Type.Object(
  {
    id: Type.String({ format: 'uuid', readOnly: true }),
    user: Type.Integer(),
    user_obj: PartialUserSchema,
    scheduled_at: Type.String({
      format: 'date-time',
      description: 'Absolute time at which the offboarding action is executed.',
    }),
    action: Type.Optional(OffboardingActionEnumSchema),
    revoke_sessions: Type.Optional(
      Type.Boolean({ description: "Revoke all of the user's sessions when offboarding." }),
    ),
    revoke_tokens: Type.Optional(
      Type.Boolean({ description: "Revoke all of the user's tokens when offboarding." }),
    ),
    status: Type.Optional(
      Type.Intersect([OffboardingStatusEnumSchema], { default: 'pending', readOnly: true }),
    ),
    created_by_obj: PartialUserSchema,
    created_at: Type.String({ format: 'date-time', readOnly: true }),
    executed_at: Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    rule: Type.Union([Type.String({ format: 'uuid', readOnly: true }), Type.Null()]),
    rule_obj: PartialUserExpirationRuleSchema,
    generated: Type.Boolean({ readOnly: true }),
  },
  {
    ref: 'UserOffboarding',
    description:
      'Mixin to validate that a valid enterprise license\nexists before allowing to save the object',
  },
)

export type UserOffboarding = Static<typeof UserOffboardingSchema>

export const PaginatedUserOffboardingListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    results: Type.Array(UserOffboardingSchema),
    autocomplete: AutocompleteSchema,
  },
  { ref: 'PaginatedUserOffboardingList' },
)

export type PaginatedUserOffboardingList = Static<typeof PaginatedUserOffboardingListSchema>

export const UserPlexSourceConnectionSchema = Type.Object(
  {
    pk: Type.Integer({ readOnly: true }),
    user: Type.Integer({ readOnly: true }),
    source: Type.String({ format: 'uuid' }),
    source_obj: SourceSchema,
    identifier: Type.String(),
    created: Type.String({ format: 'date-time', readOnly: true }),
    last_updated: Type.String({ format: 'date-time', readOnly: true }),
  },
  { ref: 'UserPlexSourceConnection', description: 'User source connection' },
)

export type UserPlexSourceConnection = Static<typeof UserPlexSourceConnectionSchema>

export const PaginatedUserPlexSourceConnectionListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    results: Type.Array(UserPlexSourceConnectionSchema),
    autocomplete: AutocompleteSchema,
  },
  { ref: 'PaginatedUserPlexSourceConnectionList' },
)

export type PaginatedUserPlexSourceConnectionList = Static<
  typeof PaginatedUserPlexSourceConnectionListSchema
>

export const UserSAMLSourceConnectionSchema = Type.Object(
  {
    pk: Type.Integer({ readOnly: true }),
    user: Type.Integer({ readOnly: true }),
    source: Type.String({ format: 'uuid' }),
    source_obj: SourceSchema,
    identifier: Type.String(),
    created: Type.String({ format: 'date-time', readOnly: true }),
    last_updated: Type.String({ format: 'date-time', readOnly: true }),
  },
  { ref: 'UserSAMLSourceConnection', description: 'User source connection' },
)

export type UserSAMLSourceConnection = Static<typeof UserSAMLSourceConnectionSchema>

export const PaginatedUserSAMLSourceConnectionListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    results: Type.Array(UserSAMLSourceConnectionSchema),
    autocomplete: AutocompleteSchema,
  },
  { ref: 'PaginatedUserSAMLSourceConnectionList' },
)

export type PaginatedUserSAMLSourceConnectionList = Static<
  typeof PaginatedUserSAMLSourceConnectionListSchema
>

export const UserSourceConnectionSchema = Type.Object(
  {
    pk: Type.Integer({ readOnly: true }),
    user: Type.Integer({ readOnly: true }),
    source: Type.String({ format: 'uuid' }),
    source_obj: SourceSchema,
    identifier: Type.String(),
    created: Type.String({ format: 'date-time', readOnly: true }),
    last_updated: Type.String({ format: 'date-time', readOnly: true }),
  },
  { ref: 'UserSourceConnection', description: 'User source connection' },
)

export type UserSourceConnection = Static<typeof UserSourceConnectionSchema>

export const PaginatedUserSourceConnectionListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    results: Type.Array(UserSourceConnectionSchema),
    autocomplete: AutocompleteSchema,
  },
  { ref: 'PaginatedUserSourceConnectionList' },
)

export type PaginatedUserSourceConnectionList = Static<
  typeof PaginatedUserSourceConnectionListSchema
>

export const UserTelegramSourceConnectionSchema = Type.Object(
  {
    pk: Type.Integer({ readOnly: true }),
    user: Type.Integer({ readOnly: true }),
    source: Type.String({ format: 'uuid' }),
    source_obj: SourceSchema,
    identifier: Type.String(),
    created: Type.String({ format: 'date-time', readOnly: true }),
    last_updated: Type.String({ format: 'date-time', readOnly: true }),
  },
  { ref: 'UserTelegramSourceConnection', description: 'User source connection' },
)

export type UserTelegramSourceConnection = Static<typeof UserTelegramSourceConnectionSchema>

export const PaginatedUserTelegramSourceConnectionListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    results: Type.Array(UserTelegramSourceConnectionSchema),
    autocomplete: AutocompleteSchema,
  },
  { ref: 'PaginatedUserTelegramSourceConnectionList' },
)

export type PaginatedUserTelegramSourceConnectionList = Static<
  typeof PaginatedUserTelegramSourceConnectionListSchema
>

export const UserCreationModeEnumSchema = Type.Union(
  [
    Type.Literal('never_create'),
    Type.Literal('create_when_required'),
    Type.Literal('always_create'),
  ],
  { ref: 'UserCreationModeEnum' },
)

export type UserCreationModeEnum = Static<typeof UserCreationModeEnumSchema>

export const UserWriteStageSchema = Type.Object(
  {
    pk: Type.String({ format: 'uuid', readOnly: true }),
    name: Type.String(),
    component: Type.String({
      description: 'Get object type so that we know how to edit the object',
      readOnly: true,
    }),
    verbose_name: Type.String({ description: "Return object's verbose_name", readOnly: true }),
    verbose_name_plural: Type.String({
      description: "Return object's plural verbose_name",
      readOnly: true,
    }),
    meta_model_name: Type.String({ description: 'Return internal model name', readOnly: true }),
    flow_set: Type.Array(FlowSetSchema, { readOnly: true }),
    user_creation_mode: Type.Optional(UserCreationModeEnumSchema),
    create_users_as_inactive: Type.Optional(
      Type.Boolean({ description: 'When set, newly created users are inactive and cannot login.' }),
    ),
    create_users_group: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'Optionally add newly created users to this group.',
        }),
        Type.Null(),
      ]),
    ),
    user_type: Type.Optional(UserTypeEnumSchema),
    user_path_template: Type.Optional(Type.String()),
  },
  { ref: 'UserWriteStage', description: 'UserWriteStage Serializer' },
)

export type UserWriteStage = Static<typeof UserWriteStageSchema>

export const PaginatedUserWriteStageListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    results: Type.Array(UserWriteStageSchema),
    autocomplete: AutocompleteSchema,
  },
  { ref: 'PaginatedUserWriteStageList' },
)

export type PaginatedUserWriteStageList = Static<typeof PaginatedUserWriteStageListSchema>

export const WSFedSAMLVersionEnumSchema = Type.Union([Type.Literal('1.1'), Type.Literal('2.0')], {
  ref: 'WSFedSAMLVersionEnum',
})

export type WSFedSAMLVersionEnum = Static<typeof WSFedSAMLVersionEnumSchema>

export const WSFederationProviderSchema = Type.Object(
  {
    pk: Type.Integer({ readOnly: true }),
    name: Type.String(),
    authentication_flow: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description:
            'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
        }),
        Type.Null(),
      ]),
    ),
    authorization_flow: Type.String({
      format: 'uuid',
      description: 'Flow used when authorizing this provider.',
    }),
    invalidation_flow: Type.String({
      format: 'uuid',
      description: 'Flow used ending the session from a provider.',
    }),
    property_mappings: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
    component: Type.String({
      description: 'Get object component so that we know how to edit the object',
      readOnly: true,
    }),
    assigned_application_slug: Type.Union([
      Type.String({ description: 'Internal application name, used in URLs.', readOnly: true }),
      Type.Null(),
    ]),
    assigned_application_name: Type.Union([
      Type.String({ description: "Application's display Name.", readOnly: true }),
      Type.Null(),
    ]),
    assigned_backchannel_application_slug: Type.Union([
      Type.String({ description: 'Internal application name, used in URLs.', readOnly: true }),
      Type.Null(),
    ]),
    assigned_backchannel_application_name: Type.Union([
      Type.String({ description: "Application's display Name.", readOnly: true }),
      Type.Null(),
    ]),
    verbose_name: Type.String({ description: "Return object's verbose_name", readOnly: true }),
    verbose_name_plural: Type.String({
      description: "Return object's plural verbose_name",
      readOnly: true,
    }),
    meta_model_name: Type.String({ description: 'Return internal model name', readOnly: true }),
    reply_url: Type.String({ format: 'uri' }),
    wtrealm: Type.String(),
    assertion_valid_not_before: Type.Optional(
      Type.String({
        description:
          'Assertion valid not before current time + this value (Format: hours=-1;minutes=-2;seconds=-3).',
      }),
    ),
    assertion_valid_not_on_or_after: Type.Optional(
      Type.String({
        description:
          'Assertion not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
      }),
    ),
    session_valid_not_on_or_after: Type.Optional(
      Type.String({
        description:
          'Session not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
      }),
    ),
    name_id_mapping: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description:
            'Configure how the NameID value will be created. When left empty, the NameIDPolicy of the incoming request will be considered',
        }),
        Type.Null(),
      ]),
    ),
    authn_context_class_ref_mapping: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description:
            'Configure how the AuthnContextClassRef value will be created. When left empty, the AuthnContextClassRef will be set based on which authentication methods the user used to authenticate.',
        }),
        Type.Null(),
      ]),
    ),
    saml_version: Type.Optional(WSFedSAMLVersionEnumSchema),
    digest_algorithm: Type.Optional(DigestAlgorithmEnumSchema),
    signature_algorithm: Type.Optional(SignatureAlgorithmEnumSchema),
    signing_kp: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'Keypair used to sign outgoing Responses going to the Service Provider.',
        }),
        Type.Null(),
      ]),
    ),
    encryption_kp: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description:
            'When selected, incoming assertions are encrypted by the IdP using the public key of the encryption keypair. The assertion is decrypted by the SP using the the private key.',
        }),
        Type.Null(),
      ]),
    ),
    encryption_algorithm: Type.Optional(EncryptionAlgorithmEnumSchema),
    sign_assertion: Type.Optional(Type.Boolean()),
    sign_logout_request: Type.Optional(Type.Boolean()),
    default_name_id_policy: Type.Optional(SAMLNameIDPolicyEnumSchema),
    url_download_metadata: Type.String({
      description: 'Get metadata download URL',
      readOnly: true,
    }),
    url_wsfed: Type.String({ description: 'Get WS-Fed url', readOnly: true }),
    url_issuer: Type.String({ description: 'Get Issuer/EntityID URL', readOnly: true }),
  },
  { ref: 'WSFederationProvider', description: 'WSFederationProvider Serializer' },
)

export type WSFederationProvider = Static<typeof WSFederationProviderSchema>

export const PaginatedWSFederationProviderListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    results: Type.Array(WSFederationProviderSchema),
    autocomplete: AutocompleteSchema,
  },
  { ref: 'PaginatedWSFederationProviderList' },
)

export type PaginatedWSFederationProviderList = Static<
  typeof PaginatedWSFederationProviderListSchema
>

export const WebAuthnDeviceSchema = Type.Object(
  {
    pk: Type.Integer({ readOnly: true }),
    name: Type.String({ maxLength: 200 }),
    created_on: Type.String({ format: 'date-time', readOnly: true }),
    device_type: Type.Union([WebAuthnDeviceTypeSchema, Type.Null()]),
    aaguid: Type.String({ readOnly: true }),
    user: PartialUserSchema,
  },
  { ref: 'WebAuthnDevice', description: 'Serializer for WebAuthn authenticator devices' },
)

export type WebAuthnDevice = Static<typeof WebAuthnDeviceSchema>

export const PaginatedWebAuthnDeviceListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    results: Type.Array(WebAuthnDeviceSchema),
    autocomplete: AutocompleteSchema,
  },
  { ref: 'PaginatedWebAuthnDeviceList' },
)

export type PaginatedWebAuthnDeviceList = Static<typeof PaginatedWebAuthnDeviceListSchema>

export const PaginatedWebAuthnDeviceTypeListSchema = Type.Object(
  {
    pagination: PaginationSchema,
    results: Type.Array(WebAuthnDeviceTypeSchema),
    autocomplete: AutocompleteSchema,
  },
  { ref: 'PaginatedWebAuthnDeviceTypeList' },
)

export type PaginatedWebAuthnDeviceTypeList = Static<typeof PaginatedWebAuthnDeviceTypeListSchema>

export const PasswordExpiryPolicyRequestSchema = Type.Object(
  {
    name: Type.String({ minLength: 1 }),
    execution_logging: Type.Optional(
      Type.Boolean({
        description:
          'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
      }),
    ),
    days: Type.Integer({ minimum: -2147483648, maximum: 2147483647 }),
    deny_only: Type.Optional(Type.Boolean()),
  },
  { ref: 'PasswordExpiryPolicyRequest', description: 'Password Expiry Policy Serializer' },
)

export type PasswordExpiryPolicyRequest = Static<typeof PasswordExpiryPolicyRequestSchema>

export const PasswordPolicyRequestSchema = Type.Object(
  {
    name: Type.String({ minLength: 1 }),
    execution_logging: Type.Optional(
      Type.Boolean({
        description:
          'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
      }),
    ),
    password_field: Type.Optional(
      Type.String({
        minLength: 1,
        description: 'Field key to check, field keys defined in Prompt stages are available.',
      }),
    ),
    amount_digits: Type.Optional(Type.Integer({ minimum: 0, maximum: 2147483647 })),
    amount_uppercase: Type.Optional(Type.Integer({ minimum: 0, maximum: 2147483647 })),
    amount_lowercase: Type.Optional(Type.Integer({ minimum: 0, maximum: 2147483647 })),
    amount_symbols: Type.Optional(Type.Integer({ minimum: 0, maximum: 2147483647 })),
    length_min: Type.Optional(Type.Integer({ minimum: 0, maximum: 2147483647 })),
    symbol_charset: Type.Optional(Type.String({ minLength: 1 })),
    error_message: Type.Optional(Type.String()),
    check_static_rules: Type.Optional(Type.Boolean()),
    check_have_i_been_pwned: Type.Optional(Type.Boolean()),
    check_zxcvbn: Type.Optional(Type.Boolean()),
    hibp_allowed_count: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 2147483647,
        description: 'How many times the password hash is allowed to be on haveibeenpwned',
      }),
    ),
    zxcvbn_score_threshold: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 2147483647,
        description: 'If the zxcvbn score is equal or less than this value, the policy will fail.',
      }),
    ),
  },
  { ref: 'PasswordPolicyRequest', description: 'Password Policy Serializer' },
)

export type PasswordPolicyRequest = Static<typeof PasswordPolicyRequestSchema>

export const PasswordStageRequestSchema = Type.Object(
  {
    name: Type.String({ minLength: 1 }),
    backends: Type.Array(BackendsEnumSchema, {
      description: 'Selection of backends to test the password against.',
    }),
    configure_flow: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description:
            'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
        }),
        Type.Null(),
      ]),
    ),
    failed_attempts_before_cancel: Type.Optional(
      Type.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "How many attempts a user has before the flow is canceled. This only cancels the flow, it does not lock the user's password.",
      }),
    ),
    failed_attempts_before_lockout: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 2147483647,
        description:
          "How many consecutive failed attempts lock the user's password until an administrator unlocks it. Set to 0 to never lock.",
      }),
    ),
    last_attempt_warning_message: Type.Optional(
      Type.String({
        description:
          'Warning shown when the user has one password attempt remaining. Leave blank to show no warning.',
      }),
    ),
    lockout_message: Type.Optional(
      Type.String({
        description:
          "Message shown when the user's password has been locked. Leave blank to show a generic authentication error.",
      }),
    ),
    allow_show_password: Type.Optional(
      Type.Boolean({
        description:
          "When enabled, provides a 'show password' button with the password input field.",
      }),
    ),
  },
  { ref: 'PasswordStageRequest', description: 'PasswordStage Serializer' },
)

export type PasswordStageRequest = Static<typeof PasswordStageRequestSchema>

export const PatchedAccountLockdownStageRequestSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ minLength: 1 })),
    deactivate_user: Type.Optional(
      Type.Boolean({ description: 'Deactivate the user account (set is_active to False)' }),
    ),
    set_unusable_password: Type.Optional(
      Type.Boolean({ description: 'Set an unusable password for the user' }),
    ),
    delete_sessions: Type.Optional(
      Type.Boolean({ description: 'Delete all active sessions for the user' }),
    ),
    revoke_tokens: Type.Optional(
      Type.Boolean({
        description:
          'Revoke all tokens for the user (API, app password, recovery, verification, OAuth)',
      }),
    ),
    self_service_completion_flow: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description:
            "Flow to redirect users to after self-service lockdown. This flow should not require authentication since the user's session is deleted.",
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'PatchedAccountLockdownStageRequest', description: 'AccountLockdownStage Serializer' },
)

export type PatchedAccountLockdownStageRequest = Static<
  typeof PatchedAccountLockdownStageRequestSchema
>

export const PatchedAgentConnectorRequestSchema = Type.Object(
  {
    connector_uuid: Type.Optional(Type.String({ format: 'uuid' })),
    name: Type.Optional(Type.String({ minLength: 1 })),
    enabled: Type.Optional(Type.Boolean()),
    snapshot_expiry: Type.Optional(Type.String({ minLength: 1 })),
    auth_session_duration: Type.Optional(Type.String({ minLength: 1 })),
    auth_terminate_session_on_expiry: Type.Optional(Type.Boolean()),
    refresh_interval: Type.Optional(Type.String({ minLength: 1 })),
    authorization_flow: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
    nss_uid_offset: Type.Optional(Type.Integer({ minimum: 0, maximum: 2147483647 })),
    nss_gid_offset: Type.Optional(Type.Integer({ minimum: 0, maximum: 2147483647 })),
    challenge_key: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
    challenge_idle_timeout: Type.Optional(Type.String({ minLength: 1 })),
    challenge_trigger_check_in: Type.Optional(Type.Boolean()),
    jwt_federation_providers: Type.Optional(Type.Array(Type.Integer())),
  },
  { ref: 'PatchedAgentConnectorRequest' },
)

export type PatchedAgentConnectorRequest = Static<typeof PatchedAgentConnectorRequestSchema>

export const PatchedAgentRequestSchema = Type.Object(
  {
    username: Type.Optional(
      Type.String({
        pattern: '^[\\w.@+-]+$',
        minLength: 1,
        maxLength: 150,
        description: 'Required. 150 characters or fewer. Letters, digits and @/./+/-/_ only.',
      }),
    ),
    name: Type.Optional(Type.String({ minLength: 1, description: "User's display name." })),
    is_active: Type.Optional(
      Type.Boolean({
        description:
          'Designates whether this user should be treated as active. Unselect this instead of deleting accounts.',
      }),
    ),
    last_login: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    email: Type.Optional(Type.String({ format: 'email', maxLength: 254 })),
    attributes: Type.Optional(Type.Record(Type.String(), Type.Any())),
    expiring: Type.Optional(Type.Boolean()),
    expires: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
  },
  {
    ref: 'PatchedAgentRequest',
    description:
      'Mixin to validate that a valid enterprise license\nexists before allowing to save the object',
  },
)

export type PatchedAgentRequest = Static<typeof PatchedAgentRequestSchema>

export const PatchedAppleIndependentSecureEnclaveRequestSchema = Type.Object(
  {
    uuid: Type.Optional(Type.String({ format: 'uuid' })),
    user: Type.Optional(Type.Integer({ description: 'The user that this device belongs to.' })),
    apple_secure_enclave_key: Type.Optional(Type.String({ minLength: 1 })),
    apple_enclave_key_id: Type.Optional(Type.String({ minLength: 1 })),
    device_type: Type.Optional(Type.String({ minLength: 1 })),
  },
  { ref: 'PatchedAppleIndependentSecureEnclaveRequest' },
)

export type PatchedAppleIndependentSecureEnclaveRequest = Static<
  typeof PatchedAppleIndependentSecureEnclaveRequestSchema
>

export const PatchedApplicationEntitlementRequestSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ minLength: 1 })),
    app: Type.Optional(Type.String({ format: 'uuid' })),
    attributes: Type.Optional(Type.Record(Type.String(), Type.Any())),
  },
  { ref: 'PatchedApplicationEntitlementRequest', description: 'ApplicationEntitlement Serializer' },
)

export type PatchedApplicationEntitlementRequest = Static<
  typeof PatchedApplicationEntitlementRequestSchema
>

export const PatchedApplicationRequestSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ minLength: 1, description: "Application's display Name." })),
    slug: Type.Optional(
      Type.String({
        pattern: '^[-a-zA-Z0-9_]+$',
        minLength: 1,
        description: 'Internal application name, used in URLs.',
      }),
    ),
    provider: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    backchannel_providers: Type.Optional(Type.Array(Type.Integer())),
    open_in_new_tab: Type.Optional(
      Type.Boolean({ description: 'Open launch URL in a new browser tab or window.' }),
    ),
    meta_launch_url: Type.Optional(Type.String({ format: 'uri' })),
    meta_icon: Type.Optional(Type.String()),
    meta_description: Type.Optional(Type.String()),
    meta_publisher: Type.Optional(Type.String()),
    policy_engine_mode: Type.Optional(PolicyEngineModeSchema),
    group: Type.Optional(Type.String()),
    meta_hide: Type.Optional(
      Type.Boolean({ description: "Hide this application from the user's My applications page." }),
    ),
  },
  { ref: 'PatchedApplicationRequest', description: 'Application Serializer' },
)

export type PatchedApplicationRequest = Static<typeof PatchedApplicationRequestSchema>

export const PatchedAuthenticatorDuoStageRequestSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ minLength: 1 })),
    configure_flow: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description:
            'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
        }),
        Type.Null(),
      ]),
    ),
    friendly_name: Type.Optional(Type.String()),
    client_id: Type.Optional(Type.String({ minLength: 1 })),
    client_secret: Type.Optional(Type.String({ minLength: 1, writeOnly: true })),
    api_hostname: Type.Optional(Type.String({ minLength: 1 })),
    admin_integration_key: Type.Optional(Type.String()),
    admin_secret_key: Type.Optional(Type.String({ writeOnly: true })),
  },
  { ref: 'PatchedAuthenticatorDuoStageRequest', description: 'AuthenticatorDuoStage Serializer' },
)

export type PatchedAuthenticatorDuoStageRequest = Static<
  typeof PatchedAuthenticatorDuoStageRequestSchema
>

export const PatchedAuthenticatorEmailStageRequestSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ minLength: 1 })),
    configure_flow: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description:
            'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
        }),
        Type.Null(),
      ]),
    ),
    friendly_name: Type.Optional(Type.String()),
    use_global_settings: Type.Optional(
      Type.Boolean({
        description:
          'When enabled, global Email connection settings will be used and connection settings below will be ignored.',
      }),
    ),
    host: Type.Optional(Type.String({ minLength: 1 })),
    port: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    username: Type.Optional(Type.String()),
    password: Type.Optional(Type.String({ writeOnly: true })),
    use_tls: Type.Optional(Type.Boolean()),
    use_ssl: Type.Optional(Type.Boolean()),
    timeout: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    from_address: Type.Optional(Type.String({ format: 'email', minLength: 1, maxLength: 254 })),
    subject: Type.Optional(Type.String({ minLength: 1 })),
    token_expiry: Type.Optional(
      Type.String({
        minLength: 1,
        description: 'Time the token sent is valid (Format: hours=3,minutes=17,seconds=300).',
      }),
    ),
    template: Type.Optional(Type.String({ minLength: 1 })),
  },
  {
    ref: 'PatchedAuthenticatorEmailStageRequest',
    description: 'AuthenticatorEmailStage Serializer',
  },
)

export type PatchedAuthenticatorEmailStageRequest = Static<
  typeof PatchedAuthenticatorEmailStageRequestSchema
>

export const PatchedAuthenticatorEndpointGDTCStageRequestSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ minLength: 1 })),
    configure_flow: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description:
            'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
        }),
        Type.Null(),
      ]),
    ),
    friendly_name: Type.Optional(Type.String()),
    credentials: Type.Optional(Type.Record(Type.String(), Type.Any())),
  },
  {
    ref: 'PatchedAuthenticatorEndpointGDTCStageRequest',
    description: 'AuthenticatorEndpointGDTCStage Serializer',
  },
)

export type PatchedAuthenticatorEndpointGDTCStageRequest = Static<
  typeof PatchedAuthenticatorEndpointGDTCStageRequestSchema
>

export const PatchedAuthenticatorSMSStageRequestSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ minLength: 1 })),
    configure_flow: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description:
            'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
        }),
        Type.Null(),
      ]),
    ),
    friendly_name: Type.Optional(Type.String()),
    provider: Type.Optional(ProviderEnumSchema),
    from_number: Type.Optional(Type.String({ minLength: 1 })),
    account_sid: Type.Optional(Type.String({ minLength: 1 })),
    auth: Type.Optional(Type.String({ minLength: 1, writeOnly: true })),
    auth_password: Type.Optional(Type.String({ writeOnly: true })),
    auth_type: Type.Optional(AuthTypeEnumSchema),
    verify_only: Type.Optional(
      Type.Boolean({
        description:
          'When enabled, the Phone number is only used during enrollment to verify the users authenticity. Only a hash of the phone number is saved to ensure it is not reused in the future.',
      }),
    ),
    mapping: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'Optionally modify the payload being sent to custom providers.',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'PatchedAuthenticatorSMSStageRequest', description: 'AuthenticatorSMSStage Serializer' },
)

export type PatchedAuthenticatorSMSStageRequest = Static<
  typeof PatchedAuthenticatorSMSStageRequestSchema
>

export const PatchedAuthenticatorStaticStageRequestSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ minLength: 1 })),
    configure_flow: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description:
            'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
        }),
        Type.Null(),
      ]),
    ),
    friendly_name: Type.Optional(Type.String()),
    token_count: Type.Optional(Type.Integer({ minimum: 0, maximum: 2147483647 })),
    token_length: Type.Optional(Type.Integer({ minimum: 0, maximum: 100 })),
  },
  {
    ref: 'PatchedAuthenticatorStaticStageRequest',
    description: 'AuthenticatorStaticStage Serializer',
  },
)

export type PatchedAuthenticatorStaticStageRequest = Static<
  typeof PatchedAuthenticatorStaticStageRequestSchema
>

export const PatchedAuthenticatorTOTPStageRequestSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ minLength: 1 })),
    configure_flow: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description:
            'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
        }),
        Type.Null(),
      ]),
    ),
    friendly_name: Type.Optional(Type.String()),
    digits: Type.Optional(DigitsEnumSchema),
  },
  { ref: 'PatchedAuthenticatorTOTPStageRequest', description: 'AuthenticatorTOTPStage Serializer' },
)

export type PatchedAuthenticatorTOTPStageRequest = Static<
  typeof PatchedAuthenticatorTOTPStageRequestSchema
>

export const PatchedAuthenticatorValidateStageRequestSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ minLength: 1 })),
    not_configured_action: Type.Optional(NotConfiguredActionEnumSchema),
    device_classes: Type.Optional(
      Type.Array(DeviceClassesEnumSchema, {
        description: 'Device classes which can be used to authenticate',
      }),
    ),
    configuration_stages: Type.Optional(
      Type.Array(Type.String({ format: 'uuid' }), {
        description:
          "Stages used to configure Authenticator when user doesn't have any compatible devices. After this configuration Stage passes, the user is not prompted again.",
      }),
    ),
    last_auth_threshold: Type.Optional(
      Type.String({
        minLength: 1,
        description:
          "If any of the user's device has been used within this threshold, this stage will be skipped",
      }),
    ),
    webauthn_user_verification: Type.Optional(UserVerificationEnumSchema),
    webauthn_hints: Type.Optional(Type.Array(WebAuthnHintEnumSchema)),
    webauthn_additional_accepted_origins: Type.Optional(
      Type.Array(Type.String({ minLength: 1 }), {
        description: 'Additional trusted origins for WebAuthn authentication. Matched exactly.',
      }),
    ),
    webauthn_allowed_device_types: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
    email_otp_throttling_factor: Type.Optional(Type.Number()),
    sms_otp_throttling_factor: Type.Optional(Type.Number()),
    totp_otp_throttling_factor: Type.Optional(Type.Number()),
    static_otp_throttling_factor: Type.Optional(Type.Number()),
  },
  {
    ref: 'PatchedAuthenticatorValidateStageRequest',
    description: 'AuthenticatorValidateStage Serializer',
  },
)

export type PatchedAuthenticatorValidateStageRequest = Static<
  typeof PatchedAuthenticatorValidateStageRequestSchema
>

export const PatchedAuthenticatorWebAuthnStageRequestSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ minLength: 1 })),
    configure_flow: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description:
            'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
        }),
        Type.Null(),
      ]),
    ),
    friendly_name: Type.Optional(Type.String()),
    user_verification: Type.Optional(UserVerificationEnumSchema),
    authenticator_attachment: Type.Optional(
      Type.Union([AuthenticatorAttachmentEnumSchema, Type.Null()]),
    ),
    resident_key_requirement: Type.Optional(UserVerificationEnumSchema),
    hints: Type.Optional(Type.Array(WebAuthnHintEnumSchema)),
    additional_accepted_origins: Type.Optional(
      Type.Array(Type.String({ minLength: 1 }), {
        description: 'Additional trusted origins for WebAuthn registration. Matched exactly.',
      }),
    ),
    device_type_restrictions: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
    max_attempts: Type.Optional(Type.Integer({ minimum: 0, maximum: 2147483647 })),
  },
  {
    ref: 'PatchedAuthenticatorWebAuthnStageRequest',
    description: 'AuthenticatorWebAuthnStage Serializer',
  },
)

export type PatchedAuthenticatorWebAuthnStageRequest = Static<
  typeof PatchedAuthenticatorWebAuthnStageRequestSchema
>

export const PatchedBlueprintInstanceRequestSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ minLength: 1 })),
    path: Type.Optional(Type.String({ default: '' })),
    context: Type.Optional(Type.Record(Type.String(), Type.Any())),
    enabled: Type.Optional(Type.Boolean()),
    content: Type.Optional(Type.String()),
  },
  {
    ref: 'PatchedBlueprintInstanceRequest',
    description: 'Info about a single blueprint instance file',
  },
)

export type PatchedBlueprintInstanceRequest = Static<typeof PatchedBlueprintInstanceRequestSchema>

export const PatchedBrandRequestSchema = Type.Object(
  {
    domain: Type.Optional(
      Type.String({
        minLength: 1,
        description:
          'Domain that activates this brand. Can be a superset, i.e. `a.b` for `aa.b` and `ba.b`',
      }),
    ),
    default: Type.Optional(Type.Boolean()),
    branding_title: Type.Optional(Type.String({ minLength: 1 })),
    branding_logo: Type.Optional(Type.String({ minLength: 1 })),
    branding_favicon: Type.Optional(Type.String({ minLength: 1 })),
    branding_custom_css: Type.Optional(Type.String()),
    branding_default_flow_background: Type.Optional(Type.String({ minLength: 1 })),
    branding_map_tiles: Type.Optional(
      Type.String({
        description:
          'URL template for the vector tile source used by the events map. Supports XYZ templates with {z}, {x} and {y} placeholders, or pmtiles:// archive URLs. When empty, the frontend uses the bundled hexworld basemap. This value is part of the brand information served to unauthenticated clients; do not embed API keys or other credentials in it.',
      }),
    ),
    flow_authentication: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
    flow_user_switch: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
    flow_invalidation: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
    flow_recovery: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
    flow_unenrollment: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
    flow_user_settings: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
    flow_device_code: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
    flow_lockdown: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
    flow_request: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
    default_application: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description:
            'When set, external users will be redirected to this application after authenticating.',
        }),
        Type.Null(),
      ]),
    ),
    web_certificate: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'Web Certificate used by the authentik Core webserver.',
        }),
        Type.Null(),
      ]),
    ),
    client_certificates: Type.Optional(
      Type.Array(Type.String({ format: 'uuid' }), {
        description: 'Certificates used for client authentication.',
      }),
    ),
    attributes: Type.Optional(Type.Record(Type.String(), Type.Any())),
  },
  { ref: 'PatchedBrandRequest', description: 'Brand Serializer' },
)

export type PatchedBrandRequest = Static<typeof PatchedBrandRequestSchema>

export const PatchedCaptchaStageRequestSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ minLength: 1 })),
    public_key: Type.Optional(
      Type.String({ minLength: 1, description: 'Public key, acquired your captcha Provider.' }),
    ),
    private_key: Type.Optional(
      Type.String({
        minLength: 1,
        description: 'Private key, acquired your captcha Provider.',
        writeOnly: true,
      }),
    ),
    js_url: Type.Optional(Type.String({ minLength: 1 })),
    api_url: Type.Optional(Type.String({ minLength: 1 })),
    request_content_type: Type.Optional(RequestContentTypeEnumSchema),
    interactive: Type.Optional(Type.Boolean()),
    score_min_threshold: Type.Optional(Type.Number()),
    score_max_threshold: Type.Optional(Type.Number()),
    error_on_invalid_score: Type.Optional(
      Type.Boolean({
        description:
          'When enabled and the received captcha score is outside of the given threshold, the stage will show an error message. When not enabled, the flow will continue, but the data from the captcha will be available in the context for policy decisions',
      }),
    ),
  },
  { ref: 'PatchedCaptchaStageRequest', description: 'CaptchaStage Serializer' },
)

export type PatchedCaptchaStageRequest = Static<typeof PatchedCaptchaStageRequestSchema>

export const PatchedCertificateKeyPairRequestSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ minLength: 1 })),
    certificate_data: Type.Optional(
      Type.String({ minLength: 1, description: 'PEM-encoded Certificate data', writeOnly: true }),
    ),
    key_data: Type.Optional(
      Type.String({
        description:
          'Optional Private Key. If this is set, you can use this keypair for encryption.',
        writeOnly: true,
      }),
    ),
  },
  { ref: 'PatchedCertificateKeyPairRequest', description: 'CertificateKeyPair Serializer' },
)

export type PatchedCertificateKeyPairRequest = Static<typeof PatchedCertificateKeyPairRequestSchema>

export const PatchedConnectionTokenRequestSchema = Type.Object(
  {
    pk: Type.Optional(Type.String({ format: 'uuid' })),
    provider: Type.Optional(Type.Integer()),
    device: Type.Optional(Type.String({ format: 'uuid' })),
  },
  { ref: 'PatchedConnectionTokenRequest', description: 'ConnectionToken Serializer' },
)

export type PatchedConnectionTokenRequest = Static<typeof PatchedConnectionTokenRequestSchema>

export const PatchedConsentStageRequestSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ minLength: 1 })),
    mode: Type.Optional(ConsentModeEnumSchema),
    consent_expire_in: Type.Optional(
      Type.String({
        minLength: 1,
        description: 'Offset after which consent expires. (Format: hours=1;minutes=2;seconds=3).',
      }),
    ),
  },
  { ref: 'PatchedConsentStageRequest', description: 'ConsentStage Serializer' },
)

export type PatchedConsentStageRequest = Static<typeof PatchedConsentStageRequestSchema>

export const PatchedCustomPermissionRequestSchema = Type.Object(
  {
    codename: Type.Optional(Type.String({ minLength: 1, maxLength: 100 })),
    name: Type.Optional(Type.String({ minLength: 1, maxLength: 255 })),
    model: Type.Optional(Type.String({ minLength: 1 })),
  },
  { ref: 'PatchedCustomPermissionRequest' },
)

export type PatchedCustomPermissionRequest = Static<typeof PatchedCustomPermissionRequestSchema>

export const PatchedDenyStageRequestSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ minLength: 1 })),
    deny_message: Type.Optional(Type.String()),
  },
  { ref: 'PatchedDenyStageRequest', description: 'DenyStage Serializer' },
)

export type PatchedDenyStageRequest = Static<typeof PatchedDenyStageRequestSchema>

export const PatchedDeviceAccessGroupRequestSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ minLength: 1 })),
    attributes: Type.Optional(Type.Record(Type.String(), Type.Any())),
  },
  { ref: 'PatchedDeviceAccessGroupRequest' },
)

export type PatchedDeviceAccessGroupRequest = Static<typeof PatchedDeviceAccessGroupRequestSchema>

export const PatchedDeviceUserBindingRequestSchema = Type.Object(
  {
    policy: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
    group: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
    user: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    target: Type.Optional(Type.String({ format: 'uuid' })),
    negate: Type.Optional(
      Type.Boolean({ description: 'Negates the outcome of the policy. Messages are unaffected.' }),
    ),
    enabled: Type.Optional(Type.Boolean()),
    dry_run: Type.Optional(
      Type.Boolean({ description: 'Execute the policy but ignore its result.' }),
    ),
    order: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    timeout: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 2147483647,
        description: 'Timeout after which Policy execution is terminated.',
      }),
    ),
    failure_result: Type.Optional(
      Type.Boolean({ description: 'Result if the Policy execution fails.' }),
    ),
    is_primary: Type.Optional(Type.Boolean()),
  },
  { ref: 'PatchedDeviceUserBindingRequest', description: 'PolicyBinding Serializer' },
)

export type PatchedDeviceUserBindingRequest = Static<typeof PatchedDeviceUserBindingRequestSchema>

export const PatchedDockerServiceConnectionRequestSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ minLength: 1 })),
    local: Type.Optional(
      Type.Boolean({
        description:
          'If enabled, use the local connection. Required Docker socket/Kubernetes Integration',
      }),
    ),
    url: Type.Optional(
      Type.String({
        minLength: 1,
        description:
          "Can be in the format of 'unix://<path>' when connecting to a local docker daemon, or 'https://<hostname>:2376' when connecting to a remote system.",
      }),
    ),
    tls_verification: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description:
            "CA which the endpoint's Certificate is verified against. Can be left empty for no validation.",
        }),
        Type.Null(),
      ]),
    ),
    tls_authentication: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description:
            'Certificate/Key used for authentication. Can be left empty for no authentication.',
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'PatchedDockerServiceConnectionRequest',
    description: 'DockerServiceConnection Serializer',
  },
)

export type PatchedDockerServiceConnectionRequest = Static<
  typeof PatchedDockerServiceConnectionRequestSchema
>

export const PatchedDummyPolicyRequestSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ minLength: 1 })),
    execution_logging: Type.Optional(
      Type.Boolean({
        description:
          'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
      }),
    ),
    result: Type.Optional(Type.Boolean()),
    wait_min: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    wait_max: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
  },
  { ref: 'PatchedDummyPolicyRequest', description: 'Dummy Policy Serializer' },
)

export type PatchedDummyPolicyRequest = Static<typeof PatchedDummyPolicyRequestSchema>

export const PatchedDummyStageRequestSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ minLength: 1 })),
    throw_error: Type.Optional(Type.Boolean()),
  },
  { ref: 'PatchedDummyStageRequest', description: 'DummyStage Serializer' },
)

export type PatchedDummyStageRequest = Static<typeof PatchedDummyStageRequestSchema>

export const PatchedDuoDeviceRequestSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 64,
        description: 'The human-readable name of this device.',
      }),
    ),
  },
  { ref: 'PatchedDuoDeviceRequest', description: 'Serializer for Duo authenticator devices' },
)

export type PatchedDuoDeviceRequest = Static<typeof PatchedDuoDeviceRequestSchema>

export const PatchedEmailDeviceRequestSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 64,
        description: 'The human-readable name of this device.',
      }),
    ),
  },
  { ref: 'PatchedEmailDeviceRequest', description: 'Serializer for email authenticator devices' },
)

export type PatchedEmailDeviceRequest = Static<typeof PatchedEmailDeviceRequestSchema>

export const PatchedEmailStageRequestSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ minLength: 1 })),
    use_global_settings: Type.Optional(
      Type.Boolean({
        description:
          'When enabled, global Email connection settings will be used and connection settings below will be ignored.',
      }),
    ),
    host: Type.Optional(Type.String({ minLength: 1 })),
    port: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    username: Type.Optional(Type.String()),
    password: Type.Optional(Type.String({ writeOnly: true })),
    use_tls: Type.Optional(Type.Boolean()),
    use_ssl: Type.Optional(Type.Boolean()),
    timeout: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    from_address: Type.Optional(Type.String({ format: 'email', minLength: 1, maxLength: 254 })),
    token_expiry: Type.Optional(
      Type.String({
        minLength: 1,
        description: 'Time the token sent is valid (Format: hours=3,minutes=17,seconds=300).',
      }),
    ),
    subject: Type.Optional(Type.String({ minLength: 1 })),
    template: Type.Optional(Type.String({ minLength: 1 })),
    activate_user_on_success: Type.Optional(
      Type.Boolean({ description: 'Activate users upon completion of stage.' }),
    ),
    recovery_max_attempts: Type.Optional(Type.Integer({ minimum: 0, maximum: 2147483647 })),
    recovery_cache_timeout: Type.Optional(
      Type.String({
        minLength: 1,
        description:
          'The time window used to count recent account recovery attempts. If the number of attempts exceed recovery_max_attempts within this period, further attempts will be rate-limited. (Format: hours=1;minutes=2;seconds=3).',
      }),
    ),
  },
  { ref: 'PatchedEmailStageRequest', description: 'EmailStage Serializer' },
)

export type PatchedEmailStageRequest = Static<typeof PatchedEmailStageRequestSchema>

export const PatchedEndpointDeviceRequestSchema = Type.Object(
  {
    device_uuid: Type.Optional(Type.String({ format: 'uuid' })),
    name: Type.Optional(Type.String({ minLength: 1 })),
    access_group: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
    access_group_obj: Type.Optional(DeviceAccessGroupRequestSchema),
    expiring: Type.Optional(Type.Boolean()),
    expires: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    attributes: Type.Optional(Type.Record(Type.String(), Type.Any())),
    rac: Type.Optional(Type.Union([RACConnectionOverrideRequestSchema, Type.Null()])),
  },
  { ref: 'PatchedEndpointDeviceRequest' },
)

export type PatchedEndpointDeviceRequest = Static<typeof PatchedEndpointDeviceRequestSchema>

export const PatchedEndpointStageRequestSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ minLength: 1 })),
    connector: Type.Optional(Type.String({ format: 'uuid' })),
    mode: Type.Optional(StageModeEnumSchema),
  },
  { ref: 'PatchedEndpointStageRequest', description: 'EndpointStage Serializer' },
)

export type PatchedEndpointStageRequest = Static<typeof PatchedEndpointStageRequestSchema>

export const PatchedEnrollmentTokenRequestSchema = Type.Object(
  {
    device_group: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
    connector: Type.Optional(Type.String({ format: 'uuid' })),
    name: Type.Optional(Type.String({ minLength: 1 })),
    expiring: Type.Optional(Type.Boolean()),
    expires: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
  },
  { ref: 'PatchedEnrollmentTokenRequest' },
)

export type PatchedEnrollmentTokenRequest = Static<typeof PatchedEnrollmentTokenRequestSchema>

export const PatchedEventMatcherPolicyRequestSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ minLength: 1 })),
    execution_logging: Type.Optional(
      Type.Boolean({
        description:
          'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
      }),
    ),
    action: Type.Optional(Type.Union([EventActionsSchema, Type.Null()])),
    client_ip: Type.Optional(
      Type.Union([
        Type.String({
          minLength: 1,
          description:
            "Matches Event's Client IP (strict matching, for network matching use an Expression Policy)",
        }),
        Type.Null(),
      ]),
    ),
    app: Type.Optional(Type.Union([AppEnumSchema, Type.Null()])),
    model: Type.Optional(Type.Union([ModelEnumSchema, Type.Null()])),
    query: Type.Optional(Type.Union([Type.String({ minLength: 1 }), Type.Null()])),
  },
  { ref: 'PatchedEventMatcherPolicyRequest', description: 'Event Matcher Policy Serializer' },
)

export type PatchedEventMatcherPolicyRequest = Static<typeof PatchedEventMatcherPolicyRequestSchema>

export const PatchedEventRequestSchema = Type.Object(
  {
    user: Type.Optional(Type.Record(Type.String(), Type.Any())),
    action: Type.Optional(EventActionsSchema),
    app: Type.Optional(Type.String({ minLength: 1 })),
    context: Type.Optional(Type.Record(Type.String(), Type.Any())),
    client_ip: Type.Optional(Type.Union([Type.String({ minLength: 1 }), Type.Null()])),
    expires: Type.Optional(Type.String({ format: 'date-time' })),
    brand: Type.Optional(Type.Record(Type.String(), Type.Any())),
  },
  { ref: 'PatchedEventRequest', description: 'Event Serializer' },
)

export type PatchedEventRequest = Static<typeof PatchedEventRequestSchema>

export const PatchedExpressionPolicyRequestSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ minLength: 1 })),
    execution_logging: Type.Optional(
      Type.Boolean({
        description:
          'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
      }),
    ),
    expression: Type.Optional(Type.String({ minLength: 1 })),
  },
  { ref: 'PatchedExpressionPolicyRequest', description: 'Group Membership Policy Serializer' },
)

export type PatchedExpressionPolicyRequest = Static<typeof PatchedExpressionPolicyRequestSchema>

export const PatchedFleetConnectorRequestSchema = Type.Object(
  {
    connector_uuid: Type.Optional(Type.String({ format: 'uuid' })),
    name: Type.Optional(Type.String({ minLength: 1 })),
    enabled: Type.Optional(Type.Boolean()),
    url: Type.Optional(Type.String({ format: 'uri', minLength: 1, maxLength: 200 })),
    token: Type.Optional(Type.String({ minLength: 1, writeOnly: true })),
    headers_mapping: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description:
            'Configure additional headers to be sent. Mapping should return a dictionary of key-value pairs',
        }),
        Type.Null(),
      ]),
    ),
    map_users: Type.Optional(Type.Boolean()),
    map_teams_access_group: Type.Optional(Type.Boolean()),
  },
  { ref: 'PatchedFleetConnectorRequest', description: 'FleetConnector Serializer' },
)

export type PatchedFleetConnectorRequest = Static<typeof PatchedFleetConnectorRequestSchema>

export const PatchedFlowRequestSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ minLength: 1 })),
    slug: Type.Optional(
      Type.String({
        pattern: '^[-a-zA-Z0-9_]+$',
        minLength: 1,
        description: 'Visible in the URL.',
      }),
    ),
    title: Type.Optional(
      Type.String({ minLength: 1, description: 'Shown as the Title in Flow pages.' }),
    ),
    designation: Type.Optional(FlowDesignationEnumSchema),
    background: Type.Optional(Type.String({ description: 'Background shown during execution' })),
    policy_engine_mode: Type.Optional(PolicyEngineModeSchema),
    compatibility_mode: Type.Optional(
      Type.Boolean({
        description:
          'Enable compatibility mode, increases compatibility with password managers on mobile devices.',
      }),
    ),
    layout: Type.Optional(FlowLayoutEnumSchema),
    denied_action: Type.Optional(DeniedActionEnumSchema),
    authentication: Type.Optional(AuthenticationEnumSchema),
  },
  { ref: 'PatchedFlowRequest', description: 'Flow Serializer' },
)

export type PatchedFlowRequest = Static<typeof PatchedFlowRequestSchema>

export const PatchedFlowStageBindingRequestSchema = Type.Object(
  {
    target: Type.Optional(Type.String({ format: 'uuid' })),
    stage: Type.Optional(Type.String({ format: 'uuid' })),
    evaluate_on_plan: Type.Optional(
      Type.Boolean({ description: 'Evaluate policies during the Flow planning process.' }),
    ),
    re_evaluate_policies: Type.Optional(
      Type.Boolean({ description: 'Evaluate policies when the Stage is presented to the user.' }),
    ),
    order: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    policy_engine_mode: Type.Optional(PolicyEngineModeSchema),
    invalid_response_action: Type.Optional(InvalidResponseActionEnumSchema),
  },
  { ref: 'PatchedFlowStageBindingRequest', description: 'FlowStageBinding Serializer' },
)

export type PatchedFlowStageBindingRequest = Static<typeof PatchedFlowStageBindingRequestSchema>

export const PatchedGeoIPPolicyRequestSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ minLength: 1 })),
    execution_logging: Type.Optional(
      Type.Boolean({
        description:
          'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
      }),
    ),
    asns: Type.Optional(Type.Array(Type.Integer({ minimum: -2147483648, maximum: 2147483647 }))),
    countries: Type.Optional(Type.Array(CountryCodeEnumSchema, { maxItems: 249 })),
    check_history_distance: Type.Optional(Type.Boolean()),
    history_max_distance_km: Type.Optional(
      Type.Integer({ minimum: 0, maximum: 9223372036854776000 }),
    ),
    distance_tolerance_km: Type.Optional(Type.Integer({ minimum: 0, maximum: 2147483647 })),
    history_login_count: Type.Optional(Type.Integer({ minimum: 0, maximum: 2147483647 })),
    check_impossible_travel: Type.Optional(Type.Boolean()),
    impossible_tolerance_km: Type.Optional(Type.Integer({ minimum: 0, maximum: 2147483647 })),
  },
  { ref: 'PatchedGeoIPPolicyRequest', description: 'GeoIP Policy Serializer' },
)

export type PatchedGeoIPPolicyRequest = Static<typeof PatchedGeoIPPolicyRequestSchema>

export const PatchedGoogleChromeConnectorRequestSchema = Type.Object(
  {
    connector_uuid: Type.Optional(Type.String({ format: 'uuid' })),
    name: Type.Optional(Type.String({ minLength: 1 })),
    enabled: Type.Optional(Type.Boolean()),
    credentials: Type.Optional(Type.Record(Type.String(), Type.Any())),
  },
  { ref: 'PatchedGoogleChromeConnectorRequest', description: 'GoogleChromeConnector Serializer' },
)

export type PatchedGoogleChromeConnectorRequest = Static<
  typeof PatchedGoogleChromeConnectorRequestSchema
>

export const PatchedGoogleEndpointDeviceRequestSchema = Type.Object(
  {
    pk: Type.Optional(Type.String({ format: 'uuid' })),
    name: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 64,
        description: 'The human-readable name of this device.',
      }),
    ),
  },
  {
    ref: 'PatchedGoogleEndpointDeviceRequest',
    description: 'Serializer for Endpoint authenticator devices',
  },
)

export type PatchedGoogleEndpointDeviceRequest = Static<
  typeof PatchedGoogleEndpointDeviceRequestSchema
>

export const PatchedGoogleWorkspaceProviderMappingRequestSchema = Type.Object(
  {
    managed: Type.Optional(
      Type.Union([
        Type.String({
          minLength: 1,
          description:
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
        }),
        Type.Null(),
      ]),
    ),
    name: Type.Optional(Type.String({ minLength: 1 })),
    expression: Type.Optional(Type.String({ minLength: 1 })),
  },
  {
    ref: 'PatchedGoogleWorkspaceProviderMappingRequest',
    description: 'GoogleWorkspaceProviderMapping Serializer',
  },
)

export type PatchedGoogleWorkspaceProviderMappingRequest = Static<
  typeof PatchedGoogleWorkspaceProviderMappingRequestSchema
>

export const PatchedGoogleWorkspaceProviderRequestSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ minLength: 1 })),
    property_mappings: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
    property_mappings_group: Type.Optional(
      Type.Array(Type.String({ format: 'uuid' }), {
        description: 'Property mappings used for group creation/updating.',
      }),
    ),
    delegated_subject: Type.Optional(
      Type.String({ format: 'email', minLength: 1, maxLength: 254 }),
    ),
    credentials: Type.Optional(Type.Record(Type.String(), Type.Any())),
    scopes: Type.Optional(Type.String({ minLength: 1 })),
    exclude_users_service_account: Type.Optional(Type.Boolean()),
    group_filters: Type.Optional(
      Type.Array(Type.String({ format: 'uuid' }), {
        description: 'Group filters used to define sync-scope for groups.',
      }),
    ),
    user_delete_action: Type.Optional(OutgoingSyncDeleteActionSchema),
    group_delete_action: Type.Optional(OutgoingSyncDeleteActionSchema),
    default_group_email_domain: Type.Optional(Type.String({ minLength: 1 })),
    sync_page_size: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 2147483647,
        description: 'Controls the number of objects synced in a single task',
      }),
    ),
    sync_page_timeout: Type.Optional(
      Type.String({ minLength: 1, description: 'Timeout for synchronization of a single page' }),
    ),
    dry_run: Type.Optional(
      Type.Boolean({
        description:
          'When enabled, provider will not modify or create objects in the remote system.',
      }),
    ),
    discovery_enabled: Type.Optional(
      Type.Boolean({
        description:
          'When enabled, authentik will attempt to discover existing resources in the remote system.',
      }),
    ),
  },
  {
    ref: 'PatchedGoogleWorkspaceProviderRequest',
    description: 'GoogleWorkspaceProvider Serializer',
  },
)

export type PatchedGoogleWorkspaceProviderRequest = Static<
  typeof PatchedGoogleWorkspaceProviderRequestSchema
>

export const PatchedGrantRequestFulfillRequestSchema = Type.Object(
  {
    data: Type.Optional(Type.Record(Type.String(), Type.Any())),
    status: Type.Optional(RequestStatusSchema),
  },
  {
    ref: 'PatchedGrantRequestFulfillRequest',
    description: "Base serializer class which doesn't implement create/update methods",
  },
)

export type PatchedGrantRequestFulfillRequest = Static<
  typeof PatchedGrantRequestFulfillRequestSchema
>

export const PatchedGroupKerberosSourceConnectionRequestSchema = Type.Object(
  {
    source: Type.Optional(Type.String({ format: 'uuid' })),
    identifier: Type.Optional(Type.String({ minLength: 1 })),
  },
  { ref: 'PatchedGroupKerberosSourceConnectionRequest', description: 'Group Source Connection' },
)

export type PatchedGroupKerberosSourceConnectionRequest = Static<
  typeof PatchedGroupKerberosSourceConnectionRequestSchema
>

export const PatchedGroupLDAPSourceConnectionRequestSchema = Type.Object(
  {
    source: Type.Optional(Type.String({ format: 'uuid' })),
    identifier: Type.Optional(Type.String({ minLength: 1 })),
  },
  { ref: 'PatchedGroupLDAPSourceConnectionRequest', description: 'Group Source Connection' },
)

export type PatchedGroupLDAPSourceConnectionRequest = Static<
  typeof PatchedGroupLDAPSourceConnectionRequestSchema
>

export const PatchedGroupOAuthSourceConnectionRequestSchema = Type.Object(
  {
    source: Type.Optional(Type.String({ format: 'uuid' })),
    identifier: Type.Optional(Type.String({ minLength: 1 })),
  },
  { ref: 'PatchedGroupOAuthSourceConnectionRequest', description: 'Group Source Connection' },
)

export type PatchedGroupOAuthSourceConnectionRequest = Static<
  typeof PatchedGroupOAuthSourceConnectionRequestSchema
>

export const PatchedGroupPlexSourceConnectionRequestSchema = Type.Object(
  {
    source: Type.Optional(Type.String({ format: 'uuid' })),
    identifier: Type.Optional(Type.String({ minLength: 1 })),
  },
  { ref: 'PatchedGroupPlexSourceConnectionRequest', description: 'Group Source Connection' },
)

export type PatchedGroupPlexSourceConnectionRequest = Static<
  typeof PatchedGroupPlexSourceConnectionRequestSchema
>

export const PatchedGroupRequestSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ minLength: 1 })),
    is_superuser: Type.Optional(
      Type.Boolean({ description: 'Users added to this group will be superusers.' }),
    ),
    parents: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
    users: Type.Optional(Type.Array(Type.Integer())),
    attributes: Type.Optional(Type.Record(Type.String(), Type.Any())),
    roles: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
  },
  { ref: 'PatchedGroupRequest', description: 'Group Serializer' },
)

export type PatchedGroupRequest = Static<typeof PatchedGroupRequestSchema>

export const PatchedGroupSAMLSourceConnectionRequestSchema = Type.Object(
  {
    source: Type.Optional(Type.String({ format: 'uuid' })),
    identifier: Type.Optional(Type.String({ minLength: 1 })),
  },
  { ref: 'PatchedGroupSAMLSourceConnectionRequest', description: 'Group Source Connection' },
)

export type PatchedGroupSAMLSourceConnectionRequest = Static<
  typeof PatchedGroupSAMLSourceConnectionRequestSchema
>

export const PatchedGroupSourceConnectionRequestSchema = Type.Object(
  {
    source: Type.Optional(Type.String({ format: 'uuid' })),
    identifier: Type.Optional(Type.String({ minLength: 1 })),
  },
  { ref: 'PatchedGroupSourceConnectionRequest', description: 'Group Source Connection' },
)

export type PatchedGroupSourceConnectionRequest = Static<
  typeof PatchedGroupSourceConnectionRequestSchema
>

export const PatchedGroupTelegramSourceConnectionRequestSchema = Type.Object(
  {
    source: Type.Optional(Type.String({ format: 'uuid' })),
    identifier: Type.Optional(Type.String({ minLength: 1 })),
  },
  { ref: 'PatchedGroupTelegramSourceConnectionRequest', description: 'Group Source Connection' },
)

export type PatchedGroupTelegramSourceConnectionRequest = Static<
  typeof PatchedGroupTelegramSourceConnectionRequestSchema
>

export const PatchedIdentificationStageRequestSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ minLength: 1 })),
    user_fields: Type.Optional(
      Type.Array(UserFieldsEnumSchema, {
        description:
          'Fields of the user object to match against. (Hold shift to select multiple options)',
      }),
    ),
    password_stage: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description:
            'When set, shows a password field, instead of showing the password field as separate step.',
        }),
        Type.Null(),
      ]),
    ),
    captcha_stage: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description:
            'When set, adds functionality exactly like a Captcha stage, but baked into the Identification stage.',
        }),
        Type.Null(),
      ]),
    ),
    case_insensitive_matching: Type.Optional(
      Type.Boolean({
        description: 'When enabled, user fields are matched regardless of their casing.',
      }),
    ),
    show_matched_user: Type.Optional(
      Type.Boolean({
        description:
          "When a valid username/email has been entered, and this option is enabled, the user's username and avatar will be shown. Otherwise, the text that the user entered will be shown",
      }),
    ),
    enrollment_flow: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'Optional enrollment flow, which is linked at the bottom of the page.',
        }),
        Type.Null(),
      ]),
    ),
    recovery_flow: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'Optional recovery flow, which is linked at the bottom of the page.',
        }),
        Type.Null(),
      ]),
    ),
    passwordless_flow: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'Optional passwordless flow, which is linked at the bottom of the page.',
        }),
        Type.Null(),
      ]),
    ),
    sources: Type.Optional(
      Type.Array(Type.String({ format: 'uuid' }), {
        description: 'Specify which sources should be shown.',
      }),
    ),
    show_source_labels: Type.Optional(Type.Boolean()),
    pretend_user_exists: Type.Optional(
      Type.Boolean({
        description:
          'When enabled, the stage will succeed and continue even when incorrect user info is entered.',
      }),
    ),
    enable_remember_me: Type.Optional(
      Type.Boolean({
        description:
          "Show the user the 'Remember me on this device' toggle, allowing repeat users to skip straight to entering their password.",
      }),
    ),
    webauthn_stage: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description:
            'When set, and conditional WebAuthn is available, allow the user to use their passkey as a first factor.',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'PatchedIdentificationStageRequest', description: 'IdentificationStage Serializer' },
)

export type PatchedIdentificationStageRequest = Static<
  typeof PatchedIdentificationStageRequestSchema
>

export const PatchedInitialPermissionsRequestSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ minLength: 1, maxLength: 150 })),
    role: Type.Optional(Type.String({ format: 'uuid' })),
    permissions: Type.Optional(Type.Array(Type.Integer())),
  },
  { ref: 'PatchedInitialPermissionsRequest', description: 'InitialPermissions serializer' },
)

export type PatchedInitialPermissionsRequest = Static<typeof PatchedInitialPermissionsRequestSchema>

export const PatchedInvitationRequestSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1 })),
    expires: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    fixed_data: Type.Optional(Type.Record(Type.String(), Type.Any())),
    single_use: Type.Optional(
      Type.Boolean({ description: 'When enabled, the invitation will be deleted after usage.' }),
    ),
    flow: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'When set, only the configured flow can use this invitation.',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'PatchedInvitationRequest', description: 'Invitation Serializer' },
)

export type PatchedInvitationRequest = Static<typeof PatchedInvitationRequestSchema>

export const PatchedInvitationStageRequestSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ minLength: 1 })),
    continue_flow_without_invitation: Type.Optional(
      Type.Boolean({
        description:
          'If this flag is set, this Stage will jump to the next Stage when no Invitation is given. By default this Stage will cancel the Flow when no invitation is given.',
      }),
    ),
  },
  { ref: 'PatchedInvitationStageRequest', description: 'InvitationStage Serializer' },
)

export type PatchedInvitationStageRequest = Static<typeof PatchedInvitationStageRequestSchema>

export const PatchedKerberosSourcePropertyMappingRequestSchema = Type.Object(
  {
    managed: Type.Optional(
      Type.Union([
        Type.String({
          minLength: 1,
          description:
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
        }),
        Type.Null(),
      ]),
    ),
    name: Type.Optional(Type.String({ minLength: 1 })),
    expression: Type.Optional(Type.String({ minLength: 1 })),
  },
  {
    ref: 'PatchedKerberosSourcePropertyMappingRequest',
    description: 'Kerberos PropertyMapping Serializer',
  },
)

export type PatchedKerberosSourcePropertyMappingRequest = Static<
  typeof PatchedKerberosSourcePropertyMappingRequestSchema
>

export const PatchedKerberosSourceRequestSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ minLength: 1, description: "Source's display Name." })),
    slug: Type.Optional(
      Type.String({
        pattern: '^[-a-zA-Z0-9_]+$',
        minLength: 1,
        description: 'Internal source name, used in URLs.',
      }),
    ),
    enabled: Type.Optional(Type.Boolean()),
    promoted: Type.Optional(
      Type.Boolean({
        description:
          'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
      }),
    ),
    authentication_flow: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'Flow to use when authenticating existing users.',
        }),
        Type.Null(),
      ]),
    ),
    enrollment_flow: Type.Optional(
      Type.Union([
        Type.String({ format: 'uuid', description: 'Flow to use when enrolling new users.' }),
        Type.Null(),
      ]),
    ),
    user_property_mappings: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
    group_property_mappings: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
    policy_engine_mode: Type.Optional(PolicyEngineModeSchema),
    user_matching_mode: Type.Optional(UserMatchingModeEnumSchema),
    user_path_template: Type.Optional(Type.String({ minLength: 1 })),
    icon: Type.Optional(Type.String()),
    group_matching_mode: Type.Optional(GroupMatchingModeEnumSchema),
    realm: Type.Optional(Type.String({ minLength: 1, description: 'Kerberos realm' })),
    krb5_conf: Type.Optional(
      Type.String({ description: 'Custom krb5.conf to use. Uses the system one by default' }),
    ),
    kadmin_type: Type.Optional(KadminTypeEnumSchema),
    sync_users: Type.Optional(
      Type.Boolean({ description: 'Sync users from Kerberos into authentik' }),
    ),
    sync_users_password: Type.Optional(
      Type.Boolean({ description: 'When a user changes their password, sync it back to Kerberos' }),
    ),
    sync_principal: Type.Optional(
      Type.String({ description: 'Principal to authenticate to kadmin for sync.' }),
    ),
    sync_password: Type.Optional(
      Type.String({ description: 'Password to authenticate to kadmin for sync', writeOnly: true }),
    ),
    sync_keytab: Type.Optional(
      Type.String({
        description:
          'Keytab to authenticate to kadmin for sync. Must be base64-encoded or in the form TYPE:residual',
        writeOnly: true,
      }),
    ),
    sync_ccache: Type.Optional(
      Type.String({
        description:
          'Credentials cache to authenticate to kadmin for sync. Must be in the form TYPE:residual',
        writeOnly: true,
      }),
    ),
    spnego_server_name: Type.Optional(
      Type.String({
        description:
          'Force the use of a specific server name for SPNEGO. Must be in the form HTTP@hostname',
      }),
    ),
    spnego_keytab: Type.Optional(
      Type.String({
        description: 'SPNEGO keytab base64-encoded or path to keytab in the form FILE:path',
        writeOnly: true,
      }),
    ),
    spnego_ccache: Type.Optional(
      Type.String({
        description: 'Credential cache to use for SPNEGO in form type:residual',
        writeOnly: true,
      }),
    ),
    password_login_update_internal_password: Type.Optional(
      Type.Boolean({
        description:
          'If enabled, the authentik-stored password will be updated upon login with the Kerberos password backend',
      }),
    ),
    sync_outgoing_trigger_mode: Type.Optional(SyncOutgoingTriggerModeEnumSchema),
  },
  { ref: 'PatchedKerberosSourceRequest', description: 'Kerberos Source Serializer' },
)

export type PatchedKerberosSourceRequest = Static<typeof PatchedKerberosSourceRequestSchema>

export const PatchedKubernetesServiceConnectionRequestSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ minLength: 1 })),
    local: Type.Optional(
      Type.Boolean({
        description:
          'If enabled, use the local connection. Required Docker socket/Kubernetes Integration',
      }),
    ),
    kubeconfig: Type.Optional(
      Type.Record(Type.String(), Type.Any(), {
        description:
          'Paste your kubeconfig here. authentik will automatically use the currently selected context.',
      }),
    ),
    verify_ssl: Type.Optional(
      Type.Boolean({ description: 'Verify SSL Certificates of the Kubernetes API endpoint' }),
    ),
  },
  {
    ref: 'PatchedKubernetesServiceConnectionRequest',
    description: 'KubernetesServiceConnection Serializer',
  },
)

export type PatchedKubernetesServiceConnectionRequest = Static<
  typeof PatchedKubernetesServiceConnectionRequestSchema
>

export const PatchedLDAPProviderRequestSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ minLength: 1 })),
    authentication_flow: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description:
            'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
        }),
        Type.Null(),
      ]),
    ),
    authorization_flow: Type.Optional(
      Type.String({ format: 'uuid', description: 'Flow used when authorizing this provider.' }),
    ),
    invalidation_flow: Type.Optional(
      Type.String({ format: 'uuid', description: 'Flow used ending the session from a provider.' }),
    ),
    property_mappings: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
    base_dn: Type.Optional(
      Type.String({ minLength: 1, description: 'DN under which objects are accessible.' }),
    ),
    certificate: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
    tls_server_name: Type.Optional(Type.String()),
    uid_start_number: Type.Optional(
      Type.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "The start for uidNumbers, this number is added to the user.pk to make sure that the numbers aren't too low for POSIX users. Default is 2000 to ensure that we don't collide with local users uidNumber",
      }),
    ),
    gid_start_number: Type.Optional(
      Type.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "The start for gidNumbers, this number is added to a number generated from the group.pk to make sure that the numbers aren't too low for POSIX groups. Default is 4000 to ensure that we don't collide with local groups or users primary groups gidNumber",
      }),
    ),
    search_mode: Type.Optional(LDAPAPIAccessModeSchema),
    bind_mode: Type.Optional(LDAPAPIAccessModeSchema),
    mfa_support: Type.Optional(
      Type.Boolean({
        description:
          'When enabled, code-based multi-factor authentication can be used by appending a semicolon and the TOTP code to the password. This should only be enabled if all users that will bind to this provider have a TOTP device configured, as otherwise a password may incorrectly be rejected if it contains a semicolon.',
      }),
    ),
  },
  { ref: 'PatchedLDAPProviderRequest', description: 'LDAPProvider Serializer' },
)

export type PatchedLDAPProviderRequest = Static<typeof PatchedLDAPProviderRequestSchema>

export const PatchedLDAPSourcePropertyMappingRequestSchema = Type.Object(
  {
    managed: Type.Optional(
      Type.Union([
        Type.String({
          minLength: 1,
          description:
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
        }),
        Type.Null(),
      ]),
    ),
    name: Type.Optional(Type.String({ minLength: 1 })),
    expression: Type.Optional(Type.String({ minLength: 1 })),
  },
  {
    ref: 'PatchedLDAPSourcePropertyMappingRequest',
    description: 'LDAP PropertyMapping Serializer',
  },
)

export type PatchedLDAPSourcePropertyMappingRequest = Static<
  typeof PatchedLDAPSourcePropertyMappingRequestSchema
>

export const PatchedLDAPSourceRequestSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ minLength: 1, description: "Source's display Name." })),
    slug: Type.Optional(
      Type.String({
        pattern: '^[-a-zA-Z0-9_]+$',
        minLength: 1,
        description: 'Internal source name, used in URLs.',
      }),
    ),
    enabled: Type.Optional(Type.Boolean()),
    promoted: Type.Optional(
      Type.Boolean({
        description:
          'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
      }),
    ),
    authentication_flow: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'Flow to use when authenticating existing users.',
        }),
        Type.Null(),
      ]),
    ),
    enrollment_flow: Type.Optional(
      Type.Union([
        Type.String({ format: 'uuid', description: 'Flow to use when enrolling new users.' }),
        Type.Null(),
      ]),
    ),
    user_property_mappings: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
    group_property_mappings: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
    policy_engine_mode: Type.Optional(PolicyEngineModeSchema),
    user_matching_mode: Type.Optional(UserMatchingModeEnumSchema),
    user_path_template: Type.Optional(Type.String({ minLength: 1 })),
    icon: Type.Optional(Type.String()),
    server_uri: Type.Optional(Type.String({ format: 'uri', minLength: 1 })),
    peer_certificate: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description:
            "Optionally verify the LDAP Server's Certificate against the CA Chain in this keypair.",
        }),
        Type.Null(),
      ]),
    ),
    client_certificate: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: "Client certificate to authenticate against the LDAP Server's Certificate.",
        }),
        Type.Null(),
      ]),
    ),
    bind_cn: Type.Optional(Type.String()),
    bind_password: Type.Optional(Type.String({ writeOnly: true })),
    service_bind_method: Type.Optional(ServiceBindMethodEnumSchema),
    start_tls: Type.Optional(Type.Boolean()),
    sni: Type.Optional(Type.Boolean()),
    base_dn: Type.Optional(Type.String({ minLength: 1 })),
    additional_user_dn: Type.Optional(
      Type.String({ description: 'Prepended to Base DN for User-queries.' }),
    ),
    additional_group_dn: Type.Optional(
      Type.String({ description: 'Prepended to Base DN for Group-queries.' }),
    ),
    user_object_filter: Type.Optional(
      Type.String({
        minLength: 1,
        description: 'Consider Objects matching this filter to be Users.',
      }),
    ),
    group_object_filter: Type.Optional(
      Type.String({
        minLength: 1,
        description: 'Consider Objects matching this filter to be Groups.',
      }),
    ),
    group_membership_field: Type.Optional(
      Type.String({ minLength: 1, description: 'Field which contains members of a group.' }),
    ),
    user_membership_attribute: Type.Optional(
      Type.String({
        minLength: 1,
        description: 'Attribute which matches the value of `group_membership_field`.',
      }),
    ),
    object_uniqueness_field: Type.Optional(
      Type.String({ minLength: 1, description: 'Field which contains a unique Identifier.' }),
    ),
    password_login_update_internal_password: Type.Optional(
      Type.Boolean({
        description: 'Update internal authentik password when login succeeds with LDAP',
      }),
    ),
    sync_users: Type.Optional(Type.Boolean()),
    sync_users_password: Type.Optional(
      Type.Boolean({
        description:
          'When a user changes their password, sync it back to LDAP. This can only be enabled on a single LDAP source.',
      }),
    ),
    sync_groups: Type.Optional(Type.Boolean()),
    sync_parent_group: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
    lookup_groups_from_user: Type.Optional(
      Type.Boolean({
        description:
          'Lookup group membership based on a user attribute instead of a group attribute. This allows nested group resolution on systems like FreeIPA and Active Directory',
      }),
    ),
    delete_not_found_objects: Type.Optional(
      Type.Boolean({
        description:
          'Delete authentik users and groups which were previously supplied by this source, but are now missing from it.',
      }),
    ),
    sync_outgoing_trigger_mode: Type.Optional(SyncOutgoingTriggerModeEnumSchema),
    sync_group_hierarchy: Type.Optional(
      Type.Boolean({ description: 'Sync group parentage/hierarchy from LDAP directories.' }),
    ),
  },
  { ref: 'PatchedLDAPSourceRequest', description: 'LDAP Source Serializer' },
)

export type PatchedLDAPSourceRequest = Static<typeof PatchedLDAPSourceRequestSchema>

export const PatchedLicenseRequestSchema = Type.Object(
  { key: Type.Optional(Type.String({ minLength: 1 })) },
  { ref: 'PatchedLicenseRequest', description: 'License Serializer' },
)

export type PatchedLicenseRequest = Static<typeof PatchedLicenseRequestSchema>

export const PatchedLifecycleRuleRequestSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ minLength: 1 })),
    content_type: Type.Optional(ContentTypeEnumSchema),
    object_id: Type.Optional(Type.Union([Type.String({ minLength: 1 }), Type.Null()])),
    interval: Type.Optional(Type.String({ minLength: 1 })),
    grace_period: Type.Optional(Type.String({ minLength: 1 })),
    reviewer_groups: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
    min_reviewers: Type.Optional(Type.Integer({ minimum: 0, maximum: 32767 })),
    min_reviewers_is_per_group: Type.Optional(Type.Boolean()),
    reviewers: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
    notification_transports: Type.Optional(
      Type.Array(Type.String({ format: 'uuid' }), {
        description:
          'Select which transports should be used to notify the reviewers. If none are selected, the notification will only be shown in the authentik UI.',
      }),
    ),
  },
  {
    ref: 'PatchedLifecycleRuleRequest',
    description:
      'Mixin to validate that a valid enterprise license\nexists before allowing to save the object',
  },
)

export type PatchedLifecycleRuleRequest = Static<typeof PatchedLifecycleRuleRequestSchema>

export const PatchedMicrosoftEntraProviderMappingRequestSchema = Type.Object(
  {
    managed: Type.Optional(
      Type.Union([
        Type.String({
          minLength: 1,
          description:
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
        }),
        Type.Null(),
      ]),
    ),
    name: Type.Optional(Type.String({ minLength: 1 })),
    expression: Type.Optional(Type.String({ minLength: 1 })),
  },
  {
    ref: 'PatchedMicrosoftEntraProviderMappingRequest',
    description: 'MicrosoftEntraProviderMapping Serializer',
  },
)

export type PatchedMicrosoftEntraProviderMappingRequest = Static<
  typeof PatchedMicrosoftEntraProviderMappingRequestSchema
>

export const PatchedMicrosoftEntraProviderRequestSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ minLength: 1 })),
    property_mappings: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
    property_mappings_group: Type.Optional(
      Type.Array(Type.String({ format: 'uuid' }), {
        description: 'Property mappings used for group creation/updating.',
      }),
    ),
    client_id: Type.Optional(Type.String({ minLength: 1 })),
    client_secret: Type.Optional(Type.String({ minLength: 1, writeOnly: true })),
    tenant_id: Type.Optional(Type.String({ minLength: 1 })),
    exclude_users_service_account: Type.Optional(Type.Boolean()),
    group_filters: Type.Optional(
      Type.Array(Type.String({ format: 'uuid' }), {
        description: 'Group filters used to define sync-scope for groups.',
      }),
    ),
    user_delete_action: Type.Optional(OutgoingSyncDeleteActionSchema),
    group_delete_action: Type.Optional(OutgoingSyncDeleteActionSchema),
    sync_page_size: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 2147483647,
        description: 'Controls the number of objects synced in a single task',
      }),
    ),
    discovery_enabled: Type.Optional(
      Type.Boolean({
        description:
          'When enabled, authentik will attempt to discover existing resources in the remote system.',
      }),
    ),
    sync_page_timeout: Type.Optional(
      Type.String({ minLength: 1, description: 'Timeout for synchronization of a single page' }),
    ),
    dry_run: Type.Optional(
      Type.Boolean({
        description:
          'When enabled, provider will not modify or create objects in the remote system.',
      }),
    ),
  },
  { ref: 'PatchedMicrosoftEntraProviderRequest', description: 'MicrosoftEntraProvider Serializer' },
)

export type PatchedMicrosoftEntraProviderRequest = Static<
  typeof PatchedMicrosoftEntraProviderRequestSchema
>

export const PatchedMicrosoftIntuneConnectorRequestSchema = Type.Object(
  {
    connector_uuid: Type.Optional(Type.String({ format: 'uuid' })),
    name: Type.Optional(Type.String({ minLength: 1 })),
    enabled: Type.Optional(Type.Boolean()),
    client_id: Type.Optional(Type.String({ minLength: 1 })),
    client_secret: Type.Optional(Type.String({ minLength: 1, writeOnly: true })),
    tenant_id: Type.Optional(Type.String({ minLength: 1 })),
    certificate_authorities: Type.Optional(
      Type.Array(Type.String({ format: 'uuid' }), {
        description:
          'Certificate authorities which issue device certificates via Intune (Cloud PKI, SCEP or PKCS profiles), used by the endpoint stage to validate certificates. This option has a higher priority than the `client_certificate` option on `Brand`.',
      }),
    ),
  },
  {
    ref: 'PatchedMicrosoftIntuneConnectorRequest',
    description: 'MicrosoftIntuneConnector Serializer',
  },
)

export type PatchedMicrosoftIntuneConnectorRequest = Static<
  typeof PatchedMicrosoftIntuneConnectorRequestSchema
>

export const PatchedMutualTLSStageRequestSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ minLength: 1 })),
    mode: Type.Optional(StageModeEnumSchema),
    certificate_authorities: Type.Optional(
      Type.Array(Type.String({ format: 'uuid' }), {
        description:
          'Configure certificate authorities to validate the certificate against. This option has a higher priority than the `client_certificate` option on `Brand`.',
      }),
    ),
    cert_attribute: Type.Optional(CertAttributeEnumSchema),
    user_attribute: Type.Optional(UserAttributeEnumSchema),
  },
  { ref: 'PatchedMutualTLSStageRequest', description: 'MutualTLSStage Serializer' },
)

export type PatchedMutualTLSStageRequest = Static<typeof PatchedMutualTLSStageRequestSchema>

export const PatchedNotificationRequestSchema = Type.Object(
  {
    hyperlink: Type.Optional(Type.Union([Type.String({ maxLength: 4096 }), Type.Null()])),
    hyperlink_label: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    event: Type.Optional(EventRequestSchema),
    seen: Type.Optional(Type.Boolean()),
  },
  { ref: 'PatchedNotificationRequest', description: 'Notification Serializer' },
)

export type PatchedNotificationRequest = Static<typeof PatchedNotificationRequestSchema>

export const PatchedNotificationRuleRequestSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ minLength: 1 })),
    transports: Type.Optional(
      Type.Array(Type.String({ format: 'uuid' }), {
        description:
          'Select which transports should be used to notify the user. If none are selected, the notification will only be shown in the authentik UI.',
      }),
    ),
    severity: Type.Optional(SeverityEnumSchema),
    destination_group: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description:
            "Define which group of users this notification should be sent and shown to. If left empty, Notification won't ben sent.",
        }),
        Type.Null(),
      ]),
    ),
    destination_event_user: Type.Optional(
      Type.Boolean({
        description:
          'When enabled, notification will be sent to user the user that triggered the event.When destination_group is configured, notification is sent to both.',
      }),
    ),
  },
  { ref: 'PatchedNotificationRuleRequest', description: 'NotificationRule Serializer' },
)

export type PatchedNotificationRuleRequest = Static<typeof PatchedNotificationRuleRequestSchema>

export const PatchedNotificationTransportRequestSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ minLength: 1 })),
    mode: Type.Optional(TransportModeEnumSchema),
    webhook_url: Type.Optional(Type.String({ format: 'uri' })),
    webhook_ca: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description:
            'When set, the selected certificate is used to validate the certificate of the webhook server.',
        }),
        Type.Null(),
      ]),
    ),
    webhook_mapping_body: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description:
            'Customize the body of the request. Mapping should return data that is JSON-serializable.',
        }),
        Type.Null(),
      ]),
    ),
    webhook_mapping_headers: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description:
            'Configure additional headers to be sent. Mapping should return a dictionary of key-value pairs',
        }),
        Type.Null(),
      ]),
    ),
    email_subject_prefix: Type.Optional(Type.String()),
    email_template: Type.Optional(Type.String({ minLength: 1 })),
    send_once: Type.Optional(
      Type.Boolean({
        description:
          'Only send notification once, for example when sending a webhook into a chat channel.',
      }),
    ),
  },
  { ref: 'PatchedNotificationTransportRequest', description: 'NotificationTransport Serializer' },
)

export type PatchedNotificationTransportRequest = Static<
  typeof PatchedNotificationTransportRequestSchema
>

export const PatchedNotificationWebhookMappingRequestSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ minLength: 1 })),
    expression: Type.Optional(Type.String({ minLength: 1 })),
  },
  {
    ref: 'PatchedNotificationWebhookMappingRequest',
    description: 'NotificationWebhookMapping Serializer',
  },
)

export type PatchedNotificationWebhookMappingRequest = Static<
  typeof PatchedNotificationWebhookMappingRequestSchema
>

export const PatchedOAuth2DynamicClientRegistrationRequestSchema = Type.Object(
  {
    provider: Type.Optional(Type.Integer()),
    default_application_group: Type.Optional(
      Type.String({ description: 'Group to assign to automatically created applications.' }),
    ),
    override_authorization_flow: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'Authorization flow applied to dynamically registered clients.',
        }),
        Type.Null(),
      ]),
    ),
    override_invalidation_flow: Type.Optional(
      Type.Union([Type.String({ format: 'uuid' }), Type.Null()]),
    ),
    override_property_mappings: Type.Optional(
      Type.Array(Type.String({ format: 'uuid' }), {
        description: 'Scope mappings applied to dynamically registered clients.',
      }),
    ),
    access_token_validity: Type.Optional(
      Type.String({
        minLength: 1,
        description:
          'Maximum access token validity for registered clients (Format: hours=1;minutes=2;seconds=3).',
      }),
    ),
    refresh_token_validity: Type.Optional(
      Type.String({
        minLength: 1,
        description:
          'Maximum refresh token validity for registered clients (Format: hours=1;minutes=2;seconds=3).',
      }),
    ),
    allowed_grant_types: Type.Optional(
      Type.Array(GrantTypeEnumSchema, { description: 'If empty, all grant types are allowed.' }),
    ),
    policy_engine_mode: Type.Optional(PolicyEngineModeSchema),
  },
  {
    ref: 'PatchedOAuth2DynamicClientRegistrationRequest',
    description: 'Serializer for OAuth2DynamicClientRegistration',
  },
)

export type PatchedOAuth2DynamicClientRegistrationRequest = Static<
  typeof PatchedOAuth2DynamicClientRegistrationRequestSchema
>

export const PatchedOAuth2ProviderRequestSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ minLength: 1 })),
    authentication_flow: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description:
            'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
        }),
        Type.Null(),
      ]),
    ),
    authorization_flow: Type.Optional(
      Type.String({ format: 'uuid', description: 'Flow used when authorizing this provider.' }),
    ),
    invalidation_flow: Type.Optional(
      Type.String({ format: 'uuid', description: 'Flow used ending the session from a provider.' }),
    ),
    property_mappings: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
    client_type: Type.Optional(ClientTypeEnumSchema),
    grant_types: Type.Optional(Type.Array(GrantTypeEnumSchema)),
    client_id: Type.Optional(Type.String({ minLength: 1, maxLength: 255 })),
    client_secret: Type.Optional(Type.String({ maxLength: 255 })),
    access_code_validity: Type.Optional(
      Type.String({
        minLength: 1,
        description:
          'Access codes not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
      }),
    ),
    access_token_validity: Type.Optional(
      Type.String({
        minLength: 1,
        description:
          'Tokens not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
      }),
    ),
    refresh_token_validity: Type.Optional(
      Type.String({
        minLength: 1,
        description:
          'Tokens not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
      }),
    ),
    refresh_token_threshold: Type.Optional(
      Type.String({
        minLength: 1,
        description:
          'When refreshing a token, if the refresh token is valid for less than this duration, it will be renewed. When set to seconds=0, token will always be renewed. (Format: hours=1;minutes=2;seconds=3).',
      }),
    ),
    include_claims_in_id_token: Type.Optional(
      Type.Boolean({
        description:
          "Include User claims from scopes in the id_token, for applications that don't access the userinfo endpoint.",
      }),
    ),
    signing_key: Type.Optional(
      Type.Union([
        Type.String({ format: 'uuid', description: 'Key used to sign the tokens.' }),
        Type.Null(),
      ]),
    ),
    encryption_key: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description:
            'Key used to encrypt the tokens. When set, tokens will be encrypted and returned as JWEs.',
        }),
        Type.Null(),
      ]),
    ),
    redirect_uris: Type.Optional(Type.Array(RedirectURIRequestSchema)),
    logout_uri: Type.Optional(Type.String({ format: 'uri' })),
    logout_method: Type.Optional(OAuth2ProviderLogoutMethodEnumSchema),
    sub_mode: Type.Optional(SubModeEnumSchema),
    issuer_mode: Type.Optional(IssuerModeEnumSchema),
    jwt_federation_sources: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
    jwt_federation_providers: Type.Optional(Type.Array(Type.Integer())),
  },
  { ref: 'PatchedOAuth2ProviderRequest', description: 'OAuth2Provider Serializer' },
)

export type PatchedOAuth2ProviderRequest = Static<typeof PatchedOAuth2ProviderRequestSchema>

export const PatchedOAuthSourcePropertyMappingRequestSchema = Type.Object(
  {
    managed: Type.Optional(
      Type.Union([
        Type.String({
          minLength: 1,
          description:
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
        }),
        Type.Null(),
      ]),
    ),
    name: Type.Optional(Type.String({ minLength: 1 })),
    expression: Type.Optional(Type.String({ minLength: 1 })),
  },
  {
    ref: 'PatchedOAuthSourcePropertyMappingRequest',
    description: 'OAuthSourcePropertyMapping Serializer',
  },
)

export type PatchedOAuthSourcePropertyMappingRequest = Static<
  typeof PatchedOAuthSourcePropertyMappingRequestSchema
>

export const PatchedOAuthSourceRequestSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ minLength: 1, description: "Source's display Name." })),
    slug: Type.Optional(
      Type.String({
        pattern: '^[-a-zA-Z0-9_]+$',
        minLength: 1,
        description: 'Internal source name, used in URLs.',
      }),
    ),
    enabled: Type.Optional(Type.Boolean()),
    promoted: Type.Optional(
      Type.Boolean({
        description:
          'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
      }),
    ),
    authentication_flow: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'Flow to use when authenticating existing users.',
        }),
        Type.Null(),
      ]),
    ),
    enrollment_flow: Type.Optional(
      Type.Union([
        Type.String({ format: 'uuid', description: 'Flow to use when enrolling new users.' }),
        Type.Null(),
      ]),
    ),
    user_property_mappings: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
    group_property_mappings: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
    policy_engine_mode: Type.Optional(PolicyEngineModeSchema),
    user_matching_mode: Type.Optional(UserMatchingModeEnumSchema),
    user_path_template: Type.Optional(Type.String({ minLength: 1 })),
    icon: Type.Optional(Type.String()),
    group_matching_mode: Type.Optional(GroupMatchingModeEnumSchema),
    provider_type: Type.Optional(ProviderTypeEnumSchema),
    request_token_url: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'URL used to request the initial token. This URL is only required for OAuth 1.',
        }),
        Type.Null(),
      ]),
    ),
    authorization_url: Type.Optional(
      Type.Union([
        Type.String({ description: 'URL the user is redirect to to conest the flow.' }),
        Type.Null(),
      ]),
    ),
    access_token_url: Type.Optional(
      Type.Union([
        Type.String({ description: 'URL used by authentik to retrieve tokens.' }),
        Type.Null(),
      ]),
    ),
    profile_url: Type.Optional(
      Type.Union([
        Type.String({ description: 'URL used by authentik to get user information.' }),
        Type.Null(),
      ]),
    ),
    pkce: Type.Optional(PKCEMethodEnumSchema),
    consumer_key: Type.Optional(Type.String({ minLength: 1 })),
    consumer_secret: Type.Optional(Type.String({ writeOnly: true })),
    additional_scopes: Type.Optional(Type.String()),
    oidc_well_known_url: Type.Optional(Type.String()),
    oidc_jwks_url: Type.Optional(Type.String()),
    oidc_jwks: Type.Optional(Type.Record(Type.String(), Type.Any())),
    authorization_code_auth_method: Type.Optional(AuthorizationCodeAuthMethodEnumSchema),
  },
  { ref: 'PatchedOAuthSourceRequest', description: 'OAuth Source Serializer' },
)

export type PatchedOAuthSourceRequest = Static<typeof PatchedOAuthSourceRequestSchema>

export const PatchedObjectAttributeRequestSchema = Type.Object(
  {
    object_type: Type.Optional(Type.String({ minLength: 1 })),
    enabled: Type.Optional(Type.Boolean({ default: true })),
    key: Type.Optional(Type.String({ minLength: 1 })),
    label: Type.Optional(Type.String({ minLength: 1 })),
    regex: Type.Optional(Type.String()),
    type: Type.Optional(ObjectAttributeTypeEnumSchema),
    group: Type.Optional(Type.String()),
    managed: Type.Optional(
      Type.Union([
        Type.String({
          minLength: 1,
          description:
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
        }),
        Type.Null(),
      ]),
    ),
    is_unique: Type.Optional(Type.Boolean()),
    is_required: Type.Optional(Type.Boolean()),
  },
  { ref: 'PatchedObjectAttributeRequest' },
)

export type PatchedObjectAttributeRequest = Static<typeof PatchedObjectAttributeRequestSchema>

export const PatchedOutpostRequestSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ minLength: 1 })),
    type: Type.Optional(OutpostTypeEnumSchema),
    providers: Type.Optional(Type.Array(Type.Integer())),
    service_connection: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description:
            'Select Service-Connection authentik should use to manage this outpost. Leave empty if authentik should not handle the deployment.',
        }),
        Type.Null(),
      ]),
    ),
    config: Type.Optional(Type.Record(Type.String(), Type.Any())),
    managed: Type.Optional(
      Type.Union([
        Type.String({
          minLength: 1,
          description:
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'PatchedOutpostRequest', description: 'Outpost Serializer' },
)

export type PatchedOutpostRequest = Static<typeof PatchedOutpostRequestSchema>

export const PatchedPasswordExpiryPolicyRequestSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ minLength: 1 })),
    execution_logging: Type.Optional(
      Type.Boolean({
        description:
          'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
      }),
    ),
    days: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    deny_only: Type.Optional(Type.Boolean()),
  },
  { ref: 'PatchedPasswordExpiryPolicyRequest', description: 'Password Expiry Policy Serializer' },
)

export type PatchedPasswordExpiryPolicyRequest = Static<
  typeof PatchedPasswordExpiryPolicyRequestSchema
>

export const PatchedPasswordPolicyRequestSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ minLength: 1 })),
    execution_logging: Type.Optional(
      Type.Boolean({
        description:
          'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
      }),
    ),
    password_field: Type.Optional(
      Type.String({
        minLength: 1,
        description: 'Field key to check, field keys defined in Prompt stages are available.',
      }),
    ),
    amount_digits: Type.Optional(Type.Integer({ minimum: 0, maximum: 2147483647 })),
    amount_uppercase: Type.Optional(Type.Integer({ minimum: 0, maximum: 2147483647 })),
    amount_lowercase: Type.Optional(Type.Integer({ minimum: 0, maximum: 2147483647 })),
    amount_symbols: Type.Optional(Type.Integer({ minimum: 0, maximum: 2147483647 })),
    length_min: Type.Optional(Type.Integer({ minimum: 0, maximum: 2147483647 })),
    symbol_charset: Type.Optional(Type.String({ minLength: 1 })),
    error_message: Type.Optional(Type.String()),
    check_static_rules: Type.Optional(Type.Boolean()),
    check_have_i_been_pwned: Type.Optional(Type.Boolean()),
    check_zxcvbn: Type.Optional(Type.Boolean()),
    hibp_allowed_count: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 2147483647,
        description: 'How many times the password hash is allowed to be on haveibeenpwned',
      }),
    ),
    zxcvbn_score_threshold: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 2147483647,
        description: 'If the zxcvbn score is equal or less than this value, the policy will fail.',
      }),
    ),
  },
  { ref: 'PatchedPasswordPolicyRequest', description: 'Password Policy Serializer' },
)

export type PatchedPasswordPolicyRequest = Static<typeof PatchedPasswordPolicyRequestSchema>

export const PatchedPasswordStageRequestSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ minLength: 1 })),
    backends: Type.Optional(
      Type.Array(BackendsEnumSchema, {
        description: 'Selection of backends to test the password against.',
      }),
    ),
    configure_flow: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description:
            'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
        }),
        Type.Null(),
      ]),
    ),
    failed_attempts_before_cancel: Type.Optional(
      Type.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "How many attempts a user has before the flow is canceled. This only cancels the flow, it does not lock the user's password.",
      }),
    ),
    failed_attempts_before_lockout: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 2147483647,
        description:
          "How many consecutive failed attempts lock the user's password until an administrator unlocks it. Set to 0 to never lock.",
      }),
    ),
    last_attempt_warning_message: Type.Optional(
      Type.String({
        description:
          'Warning shown when the user has one password attempt remaining. Leave blank to show no warning.',
      }),
    ),
    lockout_message: Type.Optional(
      Type.String({
        description:
          "Message shown when the user's password has been locked. Leave blank to show a generic authentication error.",
      }),
    ),
    allow_show_password: Type.Optional(
      Type.Boolean({
        description:
          "When enabled, provides a 'show password' button with the password input field.",
      }),
    ),
  },
  { ref: 'PatchedPasswordStageRequest', description: 'PasswordStage Serializer' },
)

export type PatchedPasswordStageRequest = Static<typeof PatchedPasswordStageRequestSchema>

export const PatchedPermissionAssignRequestSchema = Type.Object(
  {
    permissions: Type.Optional(Type.Array(Type.String({ minLength: 1 }))),
    model: Type.Optional(ModelEnumSchema),
    object_pk: Type.Optional(Type.String({ minLength: 1 })),
  },
  { ref: 'PatchedPermissionAssignRequest', description: 'Request to assign a new permission' },
)

export type PatchedPermissionAssignRequest = Static<typeof PatchedPermissionAssignRequestSchema>

export const PatchedPermissionCheckRequestSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ minLength: 1 })),
    expression: Type.Optional(Type.String({ minLength: 1 })),
    endpoints: Type.Optional(Type.Array(Type.String({ minLength: 1 }))),
  },
  { ref: 'PatchedPermissionCheckRequest' },
)

export type PatchedPermissionCheckRequest = Static<typeof PatchedPermissionCheckRequestSchema>

export const PatchedPlexSourcePropertyMappingRequestSchema = Type.Object(
  {
    managed: Type.Optional(
      Type.Union([
        Type.String({
          minLength: 1,
          description:
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
        }),
        Type.Null(),
      ]),
    ),
    name: Type.Optional(Type.String({ minLength: 1 })),
    expression: Type.Optional(Type.String({ minLength: 1 })),
  },
  {
    ref: 'PatchedPlexSourcePropertyMappingRequest',
    description: 'PlexSourcePropertyMapping Serializer',
  },
)

export type PatchedPlexSourcePropertyMappingRequest = Static<
  typeof PatchedPlexSourcePropertyMappingRequestSchema
>

export const PatchedPlexSourceRequestSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ minLength: 1, description: "Source's display Name." })),
    slug: Type.Optional(
      Type.String({
        pattern: '^[-a-zA-Z0-9_]+$',
        minLength: 1,
        description: 'Internal source name, used in URLs.',
      }),
    ),
    enabled: Type.Optional(Type.Boolean()),
    promoted: Type.Optional(
      Type.Boolean({
        description:
          'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
      }),
    ),
    authentication_flow: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'Flow to use when authenticating existing users.',
        }),
        Type.Null(),
      ]),
    ),
    enrollment_flow: Type.Optional(
      Type.Union([
        Type.String({ format: 'uuid', description: 'Flow to use when enrolling new users.' }),
        Type.Null(),
      ]),
    ),
    user_property_mappings: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
    group_property_mappings: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
    policy_engine_mode: Type.Optional(PolicyEngineModeSchema),
    user_matching_mode: Type.Optional(UserMatchingModeEnumSchema),
    user_path_template: Type.Optional(Type.String({ minLength: 1 })),
    icon: Type.Optional(Type.String()),
    group_matching_mode: Type.Optional(GroupMatchingModeEnumSchema),
    client_id: Type.Optional(
      Type.String({ minLength: 1, description: 'Client identifier used to talk to Plex.' }),
    ),
    allowed_servers: Type.Optional(
      Type.Array(Type.String({ minLength: 1 }), {
        description:
          'Which servers a user has to be a member of to be granted access. Empty list allows every server.',
      }),
    ),
    allow_friends: Type.Optional(
      Type.Boolean({
        description: "Allow friends to authenticate, even if you don't share a server.",
      }),
    ),
    plex_token: Type.Optional(
      Type.String({ minLength: 1, description: 'Plex token used to check friends' }),
    ),
  },
  { ref: 'PatchedPlexSourceRequest', description: 'Plex Source Serializer' },
)

export type PatchedPlexSourceRequest = Static<typeof PatchedPlexSourceRequestSchema>

export const PatchedPolicyBindingRequestSchema = Type.Object(
  {
    policy: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
    group: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
    user: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    target: Type.Optional(Type.String({ format: 'uuid' })),
    negate: Type.Optional(
      Type.Boolean({ description: 'Negates the outcome of the policy. Messages are unaffected.' }),
    ),
    enabled: Type.Optional(Type.Boolean()),
    dry_run: Type.Optional(
      Type.Boolean({ description: 'Execute the policy but ignore its result.' }),
    ),
    order: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    timeout: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 2147483647,
        description: 'Timeout after which Policy execution is terminated.',
      }),
    ),
    failure_result: Type.Optional(
      Type.Boolean({ description: 'Result if the Policy execution fails.' }),
    ),
  },
  { ref: 'PatchedPolicyBindingRequest', description: 'PolicyBinding Serializer' },
)

export type PatchedPolicyBindingRequest = Static<typeof PatchedPolicyBindingRequestSchema>

export const PatchedPromptRequestSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ minLength: 1 })),
    field_key: Type.Optional(
      Type.String({
        minLength: 1,
        description: 'Name of the form field, also used to store the value',
      }),
    ),
    label: Type.Optional(Type.String({ minLength: 1 })),
    type: Type.Optional(PromptTypeEnumSchema),
    required: Type.Optional(Type.Boolean()),
    placeholder: Type.Optional(
      Type.String({
        description:
          'Optionally provide a short hint that describes the expected input value. When creating a fixed choice field, enable interpreting as expression and return a list to return multiple choices.',
      }),
    ),
    initial_value: Type.Optional(
      Type.String({
        description:
          'Optionally pre-fill the input with an initial value. When creating a fixed choice field, enable interpreting as expression and return a list to return multiple default choices.',
      }),
    ),
    order: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    sub_text: Type.Optional(Type.String()),
    placeholder_expression: Type.Optional(Type.Boolean()),
    initial_value_expression: Type.Optional(Type.Boolean()),
  },
  { ref: 'PatchedPromptRequest', description: 'Prompt Serializer' },
)

export type PatchedPromptRequest = Static<typeof PatchedPromptRequestSchema>

export const PatchedPromptStageRequestSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ minLength: 1 })),
    fields: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
    validation_policies: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
  },
  { ref: 'PatchedPromptStageRequest', description: 'PromptStage Serializer' },
)

export type PatchedPromptStageRequest = Static<typeof PatchedPromptStageRequestSchema>

export const PatchedProxyProviderRequestSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ minLength: 1 })),
    authentication_flow: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description:
            'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
        }),
        Type.Null(),
      ]),
    ),
    authorization_flow: Type.Optional(
      Type.String({ format: 'uuid', description: 'Flow used when authorizing this provider.' }),
    ),
    invalidation_flow: Type.Optional(
      Type.String({ format: 'uuid', description: 'Flow used ending the session from a provider.' }),
    ),
    property_mappings: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
    internal_host: Type.Optional(Type.String({ format: 'uri' })),
    external_host: Type.Optional(Type.String({ format: 'uri', minLength: 1 })),
    internal_host_ssl_validation: Type.Optional(
      Type.Boolean({ description: 'Validate SSL Certificates of upstream servers' }),
    ),
    certificate: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
    skip_path_regex: Type.Optional(
      Type.String({
        description:
          'Regular expressions for which authentication is not required. Each new line is interpreted as a new Regular Expression.',
      }),
    ),
    basic_auth_enabled: Type.Optional(
      Type.Boolean({
        description:
          'Set a custom HTTP-Basic Authentication header based on values from authentik.',
      }),
    ),
    basic_auth_password_attribute: Type.Optional(
      Type.String({
        description: 'User/Group Attribute used for the password part of the HTTP-Basic Header.',
      }),
    ),
    basic_auth_user_attribute: Type.Optional(
      Type.String({
        description:
          "User/Group Attribute used for the user part of the HTTP-Basic Header. If not set, the user's Email address is used.",
      }),
    ),
    mode: Type.Optional(ProxyModeSchema),
    intercept_header_auth: Type.Optional(
      Type.Boolean({
        description:
          'When enabled, this provider will intercept the authorization header and authenticate requests based on its value.',
      }),
    ),
    cookie_domain: Type.Optional(Type.String()),
    jwt_federation_sources: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
    jwt_federation_providers: Type.Optional(Type.Array(Type.Integer())),
    access_token_validity: Type.Optional(
      Type.String({
        minLength: 1,
        description:
          'Tokens not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
      }),
    ),
    refresh_token_validity: Type.Optional(
      Type.String({
        minLength: 1,
        description:
          'Tokens not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
      }),
    ),
  },
  { ref: 'PatchedProxyProviderRequest', description: 'ProxyProvider Serializer' },
)

export type PatchedProxyProviderRequest = Static<typeof PatchedProxyProviderRequestSchema>

export const PatchedRACPropertyMappingRequestSchema = Type.Object(
  {
    managed: Type.Optional(
      Type.Union([
        Type.String({
          minLength: 1,
          description:
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
        }),
        Type.Null(),
      ]),
    ),
    name: Type.Optional(Type.String({ minLength: 1 })),
    expression: Type.Optional(Type.String()),
    static_settings: Type.Optional(Type.Record(Type.String(), Type.Any())),
  },
  { ref: 'PatchedRACPropertyMappingRequest', description: 'RACPropertyMapping Serializer' },
)

export type PatchedRACPropertyMappingRequest = Static<typeof PatchedRACPropertyMappingRequestSchema>

export const PatchedRACProviderRequestSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ minLength: 1 })),
    authentication_flow: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description:
            'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
        }),
        Type.Null(),
      ]),
    ),
    authorization_flow: Type.Optional(
      Type.String({ format: 'uuid', description: 'Flow used when authorizing this provider.' }),
    ),
    property_mappings: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
    settings: Type.Optional(Type.Record(Type.String(), Type.Any())),
    access_group: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description:
            'Only devices in this access group can be accessed through this provider. When left empty, every device the user has access to can be accessed.',
        }),
        Type.Null(),
      ]),
    ),
    maximum_connections: Type.Optional(
      Type.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Maximum concurrent connections to a single device. Can be set to -1 to disable the limit.',
      }),
    ),
    auth_mode: Type.Optional(RACProviderAuthModeEnumSchema),
    connection_expiry: Type.Optional(
      Type.String({
        minLength: 1,
        description:
          'Determines how long a session lasts. Default of 0 means that the sessions lasts until the browser is closed. (Format: hours=-1;minutes=-2;seconds=-3)',
      }),
    ),
    delete_token_on_disconnect: Type.Optional(
      Type.Boolean({
        description: 'When set to true, connection tokens will be deleted upon disconnect.',
      }),
    ),
  },
  { ref: 'PatchedRACProviderRequest', description: 'RACProvider Serializer' },
)

export type PatchedRACProviderRequest = Static<typeof PatchedRACProviderRequestSchema>

export const PatchedRadiusProviderPropertyMappingRequestSchema = Type.Object(
  {
    managed: Type.Optional(
      Type.Union([
        Type.String({
          minLength: 1,
          description:
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
        }),
        Type.Null(),
      ]),
    ),
    name: Type.Optional(Type.String({ minLength: 1 })),
    expression: Type.Optional(Type.String({ minLength: 1 })),
  },
  {
    ref: 'PatchedRadiusProviderPropertyMappingRequest',
    description: 'RadiusProviderPropertyMapping Serializer',
  },
)

export type PatchedRadiusProviderPropertyMappingRequest = Static<
  typeof PatchedRadiusProviderPropertyMappingRequestSchema
>

export const PatchedRadiusProviderRequestSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ minLength: 1 })),
    authentication_flow: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description:
            'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
        }),
        Type.Null(),
      ]),
    ),
    authorization_flow: Type.Optional(
      Type.String({ format: 'uuid', description: 'Flow used when authorizing this provider.' }),
    ),
    invalidation_flow: Type.Optional(
      Type.String({ format: 'uuid', description: 'Flow used ending the session from a provider.' }),
    ),
    property_mappings: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
    client_networks: Type.Optional(
      Type.String({
        minLength: 1,
        description:
          'List of CIDRs (comma-separated) that clients can connect from. A more specific CIDR will match before a looser one. Clients connecting from a non-specified CIDR will be dropped.',
      }),
    ),
    shared_secret: Type.Optional(
      Type.String({
        minLength: 1,
        description: 'Shared secret between clients and server to hash packets.',
      }),
    ),
    mfa_support: Type.Optional(
      Type.Boolean({
        description:
          'When enabled, code-based multi-factor authentication can be used by appending a semicolon and the TOTP code to the password. This should only be enabled if all users that will bind to this provider have a TOTP device configured, as otherwise a password may incorrectly be rejected if it contains a semicolon.',
      }),
    ),
    certificate: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
  },
  { ref: 'PatchedRadiusProviderRequest', description: 'RadiusProvider Serializer' },
)

export type PatchedRadiusProviderRequest = Static<typeof PatchedRadiusProviderRequestSchema>

export const PatchedRedirectStageRequestSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ minLength: 1 })),
    keep_context: Type.Optional(Type.Boolean()),
    mode: Type.Optional(RedirectStageModeEnumSchema),
    target_static: Type.Optional(Type.String()),
    target_flow: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
  },
  { ref: 'PatchedRedirectStageRequest', description: 'RedirectStage Serializer' },
)

export type PatchedRedirectStageRequest = Static<typeof PatchedRedirectStageRequestSchema>

export const PatchedReputationPolicyRequestSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ minLength: 1 })),
    execution_logging: Type.Optional(
      Type.Boolean({
        description:
          'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
      }),
    ),
    check_ip: Type.Optional(Type.Boolean()),
    check_username: Type.Optional(Type.Boolean()),
    threshold: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
  },
  { ref: 'PatchedReputationPolicyRequest', description: 'Reputation Policy Serializer' },
)

export type PatchedReputationPolicyRequest = Static<typeof PatchedReputationPolicyRequestSchema>

export const PatchedRequestRuleBindingRequestSchema = Type.Object(
  {
    uuid: Type.Optional(Type.String({ format: 'uuid' })),
    policy_engine_mode: Type.Optional(PolicyEngineModeSchema),
    rule: Type.Optional(Type.String({ format: 'uuid' })),
    target: Type.Optional(Type.String({ format: 'uuid' })),
    expiry_pending: Type.Optional(
      Type.String({
        minLength: 1,
        description:
          'How long a request against this binding stays pending before it automatically lapses if not approved or denied.',
      }),
    ),
    expiry_granted_max: Type.Optional(
      Type.String({
        minLength: 1,
        description: 'The maximum duration a grant approved against this binding can last.',
      }),
    ),
  },
  {
    ref: 'PatchedRequestRuleBindingRequest',
    description:
      'Mixin to validate that a valid enterprise license\nexists before allowing to save the object',
  },
)

export type PatchedRequestRuleBindingRequest = Static<typeof PatchedRequestRuleBindingRequestSchema>

export const PatchedRequestRuleChildBindingRequestSchema = Type.Object(
  {
    uuid: Type.Optional(Type.String({ format: 'uuid' })),
    binding: Type.Optional(Type.String({ format: 'uuid' })),
    target: Type.Optional(Type.String({ format: 'uuid' })),
  },
  { ref: 'PatchedRequestRuleChildBindingRequest' },
)

export type PatchedRequestRuleChildBindingRequest = Static<
  typeof PatchedRequestRuleChildBindingRequestSchema
>

export const PatchedRequestRuleRequestSchema = Type.Object(
  {
    uuid: Type.Optional(Type.String({ format: 'uuid' })),
    policy_engine_mode: Type.Optional(PolicyEngineModeSchema),
    name: Type.Optional(Type.String({ minLength: 1 })),
    notification_transports: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
    notification_mode: Type.Optional(NotificationModeEnumSchema),
    min_reviewers: Type.Optional(Type.Integer({ minimum: 0, maximum: 32767 })),
    min_reviewers_is_per_group: Type.Optional(Type.Boolean()),
    request_flow: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
  },
  {
    ref: 'PatchedRequestRuleRequest',
    description:
      'Mixin to validate that a valid enterprise license\nexists before allowing to save the object',
  },
)

export type PatchedRequestRuleRequest = Static<typeof PatchedRequestRuleRequestSchema>

export const PatchedRoleRequestSchema = Type.Object(
  { name: Type.Optional(Type.String({ minLength: 1 })) },
  { ref: 'PatchedRoleRequest', description: 'Role serializer' },
)

export type PatchedRoleRequest = Static<typeof PatchedRoleRequestSchema>

export const PatchedSAMLPropertyMappingRequestSchema = Type.Object(
  {
    managed: Type.Optional(
      Type.Union([
        Type.String({
          minLength: 1,
          description:
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
        }),
        Type.Null(),
      ]),
    ),
    name: Type.Optional(Type.String({ minLength: 1 })),
    expression: Type.Optional(Type.String({ minLength: 1 })),
    saml_name: Type.Optional(Type.String({ minLength: 1 })),
    friendly_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'PatchedSAMLPropertyMappingRequest', description: 'SAMLPropertyMapping Serializer' },
)

export type PatchedSAMLPropertyMappingRequest = Static<
  typeof PatchedSAMLPropertyMappingRequestSchema
>

export const PatchedSAMLProviderRequestSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ minLength: 1 })),
    authentication_flow: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description:
            'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
        }),
        Type.Null(),
      ]),
    ),
    authorization_flow: Type.Optional(
      Type.String({ format: 'uuid', description: 'Flow used when authorizing this provider.' }),
    ),
    invalidation_flow: Type.Optional(
      Type.String({ format: 'uuid', description: 'Flow used ending the session from a provider.' }),
    ),
    property_mappings: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
    acs_url: Type.Optional(Type.String({ format: 'uri', minLength: 1 })),
    sls_url: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'Single Logout Service URL where the logout response should be sent.',
      }),
    ),
    audience: Type.Optional(
      Type.String({
        description:
          'Value of the audience restriction field of the assertion. When left empty, no audience restriction will be added.',
      }),
    ),
    issuer_override: Type.Optional(
      Type.String({
        description:
          'Also known as EntityID. Providing a value overrides the default issuer generated by authentik.',
      }),
    ),
    assertion_valid_not_before: Type.Optional(
      Type.String({
        minLength: 1,
        description:
          'Assertion valid not before current time + this value (Format: hours=-1;minutes=-2;seconds=-3).',
      }),
    ),
    assertion_valid_not_on_or_after: Type.Optional(
      Type.String({
        minLength: 1,
        description:
          'Assertion not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
      }),
    ),
    session_valid_not_on_or_after: Type.Optional(
      Type.String({
        minLength: 1,
        description:
          'Session not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
      }),
    ),
    name_id_mapping: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description:
            'Configure how the NameID value will be created. When left empty, the NameIDPolicy of the incoming request will be considered',
        }),
        Type.Null(),
      ]),
    ),
    authn_context_class_ref_mapping: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description:
            'Configure how the AuthnContextClassRef value will be created. When left empty, the AuthnContextClassRef will be set based on which authentication methods the user used to authenticate.',
        }),
        Type.Null(),
      ]),
    ),
    digest_algorithm: Type.Optional(DigestAlgorithmEnumSchema),
    signature_algorithm: Type.Optional(SignatureAlgorithmEnumSchema),
    signing_kp: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'Keypair used to sign outgoing Responses going to the Service Provider.',
        }),
        Type.Null(),
      ]),
    ),
    verification_kp: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description:
            "When selected, incoming assertion's Signatures will be validated against this certificate. To allow unsigned Requests, leave on default.",
        }),
        Type.Null(),
      ]),
    ),
    encryption_kp: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description:
            'When selected, incoming assertions are encrypted by the IdP using the public key of the encryption keypair. The assertion is decrypted by the SP using the the private key.',
        }),
        Type.Null(),
      ]),
    ),
    encryption_algorithm: Type.Optional(EncryptionAlgorithmEnumSchema),
    sign_assertion: Type.Optional(Type.Boolean()),
    sign_response: Type.Optional(Type.Boolean()),
    sign_logout_request: Type.Optional(Type.Boolean()),
    sign_logout_response: Type.Optional(Type.Boolean()),
    ignore_force_authn: Type.Optional(
      Type.Boolean({
        description:
          'When enabled, the ForceAuthn attribute set by the Service Provider on an AuthnRequest is ignored and an existing session is used. When disabled, ForceAuthn requires the user to re-authenticate.',
      }),
    ),
    sp_binding: Type.Optional(SAMLBindingsEnumSchema),
    sls_binding: Type.Optional(SAMLBindingsEnumSchema),
    logout_method: Type.Optional(SAMLLogoutMethodsSchema),
    default_relay_state: Type.Optional(
      Type.String({ description: 'Default relay_state value for IDP-initiated logins' }),
    ),
    default_name_id_policy: Type.Optional(SAMLNameIDPolicyEnumSchema),
    jwt_federation_providers: Type.Optional(
      Type.Array(Type.Integer(), {
        description:
          'OAuth2 providers which can exchange their JWTs for a SAML Response of this provider via token exchange.',
      }),
    ),
  },
  { ref: 'PatchedSAMLProviderRequest', description: 'SAMLProvider Serializer' },
)

export type PatchedSAMLProviderRequest = Static<typeof PatchedSAMLProviderRequestSchema>

export const PatchedSAMLSourcePropertyMappingRequestSchema = Type.Object(
  {
    managed: Type.Optional(
      Type.Union([
        Type.String({
          minLength: 1,
          description:
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
        }),
        Type.Null(),
      ]),
    ),
    name: Type.Optional(Type.String({ minLength: 1 })),
    expression: Type.Optional(Type.String({ minLength: 1 })),
  },
  {
    ref: 'PatchedSAMLSourcePropertyMappingRequest',
    description: 'SAMLSourcePropertyMapping Serializer',
  },
)

export type PatchedSAMLSourcePropertyMappingRequest = Static<
  typeof PatchedSAMLSourcePropertyMappingRequestSchema
>

export const PatchedSAMLSourceRequestSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ minLength: 1, description: "Source's display Name." })),
    slug: Type.Optional(
      Type.String({
        pattern: '^[-a-zA-Z0-9_]+$',
        minLength: 1,
        description: 'Internal source name, used in URLs.',
      }),
    ),
    enabled: Type.Optional(Type.Boolean()),
    promoted: Type.Optional(
      Type.Boolean({
        description:
          'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
      }),
    ),
    authentication_flow: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'Flow to use when authenticating existing users.',
        }),
        Type.Null(),
      ]),
    ),
    enrollment_flow: Type.Optional(
      Type.Union([
        Type.String({ format: 'uuid', description: 'Flow to use when enrolling new users.' }),
        Type.Null(),
      ]),
    ),
    user_property_mappings: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
    group_property_mappings: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
    policy_engine_mode: Type.Optional(PolicyEngineModeSchema),
    user_matching_mode: Type.Optional(UserMatchingModeEnumSchema),
    user_path_template: Type.Optional(Type.String({ minLength: 1 })),
    icon: Type.Optional(Type.String()),
    group_matching_mode: Type.Optional(GroupMatchingModeEnumSchema),
    pre_authentication_flow: Type.Optional(
      Type.String({ format: 'uuid', description: 'Flow used before authentication.' }),
    ),
    issuer_override: Type.Optional(
      Type.String({ description: 'Also known as Entity ID. Defaults to the Metadata URL.' }),
    ),
    sso_url: Type.Optional(
      Type.String({
        format: 'uri',
        minLength: 1,
        description: 'URL that the initial Login request is sent to.',
      }),
    ),
    slo_url: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uri',
          description: 'Optional URL if your IDP supports Single-Logout.',
        }),
        Type.Null(),
      ]),
    ),
    allow_idp_initiated: Type.Optional(
      Type.Boolean({
        description:
          'Allows authentication flows initiated by the IdP. This can be a security risk, as no validation of the request ID is done.',
      }),
    ),
    force_authn: Type.Optional(
      Type.Boolean({
        description:
          'When enabled, the IdP will re-authenticate the user even if a session exists.',
      }),
    ),
    name_id_policy: Type.Optional(SAMLNameIDPolicyEnumSchema),
    binding_type: Type.Optional(BindingTypeEnumSchema),
    verification_kp: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description:
            "When selected, incoming assertion's Signatures will be validated against this certificate. To allow unsigned Requests, leave on default.",
        }),
        Type.Null(),
      ]),
    ),
    signing_kp: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'Keypair used to sign outgoing Responses going to the Identity Provider.',
        }),
        Type.Null(),
      ]),
    ),
    digest_algorithm: Type.Optional(DigestAlgorithmEnumSchema),
    signature_algorithm: Type.Optional(SignatureAlgorithmEnumSchema),
    temporary_user_delete_after: Type.Optional(
      Type.String({
        minLength: 1,
        description:
          "Time offset when temporary users should be deleted. This only applies if your IDP uses the NameID Format 'transient', and the user doesn't log out manually. (Format: hours=1;minutes=2;seconds=3).",
      }),
    ),
    encryption_kp: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description:
            'When selected, incoming assertions are encrypted by the IdP using the public key of the encryption keypair. The assertion is decrypted by the SP using the the private key.',
        }),
        Type.Null(),
      ]),
    ),
    signed_assertion: Type.Optional(Type.Boolean()),
    signed_response: Type.Optional(Type.Boolean()),
  },
  { ref: 'PatchedSAMLSourceRequest', description: 'SAMLSource Serializer' },
)

export type PatchedSAMLSourceRequest = Static<typeof PatchedSAMLSourceRequestSchema>

export const PatchedSCIMMappingRequestSchema = Type.Object(
  {
    managed: Type.Optional(
      Type.Union([
        Type.String({
          minLength: 1,
          description:
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
        }),
        Type.Null(),
      ]),
    ),
    name: Type.Optional(Type.String({ minLength: 1 })),
    expression: Type.Optional(Type.String({ minLength: 1 })),
  },
  { ref: 'PatchedSCIMMappingRequest', description: 'SCIMMapping Serializer' },
)

export type PatchedSCIMMappingRequest = Static<typeof PatchedSCIMMappingRequestSchema>

export const PatchedSCIMProviderRequestSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ minLength: 1 })),
    property_mappings: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
    property_mappings_group: Type.Optional(
      Type.Array(Type.String({ format: 'uuid' }), {
        description: 'Property mappings used for group creation/updating.',
      }),
    ),
    url: Type.Optional(
      Type.String({ minLength: 1, description: 'Base URL to SCIM requests, usually ends in /v2' }),
    ),
    verify_certificates: Type.Optional(Type.Boolean()),
    token: Type.Optional(Type.String({ description: 'Authentication token', writeOnly: true })),
    auth_mode: Type.Optional(SCIMAuthenticationModeEnumSchema),
    auth_basic_user: Type.Optional(
      Type.String({ description: 'Username used for Basic authentication' }),
    ),
    auth_basic_password: Type.Optional(
      Type.String({ description: 'Password used for Basic authentication', writeOnly: true }),
    ),
    auth_oauth: Type.Optional(
      Type.Union([
        Type.String({ format: 'uuid', description: 'OAuth Source used for authentication' }),
        Type.Null(),
      ]),
    ),
    auth_oauth_params: Type.Optional(
      Type.Record(Type.String(), Type.Any(), {
        description: 'Additional OAuth parameters, such as grant_type',
      }),
    ),
    compatibility_mode: Type.Optional(CompatibilityModeEnumSchema),
    service_provider_config_cache_timeout: Type.Optional(
      Type.String({
        minLength: 1,
        description:
          'Cache duration for ServiceProviderConfig responses. Set minutes=0 to disable.',
      }),
    ),
    exclude_users_service_account: Type.Optional(Type.Boolean()),
    sync_page_size: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 2147483647,
        description: 'Controls the number of objects synced in a single task',
      }),
    ),
    sync_page_timeout: Type.Optional(
      Type.String({ minLength: 1, description: 'Timeout for synchronization of a single page' }),
    ),
    discovery_enabled: Type.Optional(
      Type.Boolean({
        description:
          'When enabled, authentik will attempt to discover existing resources in the remote system.',
      }),
    ),
    group_filters: Type.Optional(
      Type.Array(Type.String({ format: 'uuid' }), {
        description: 'Group filters used to define sync-scope for groups.',
      }),
    ),
    dry_run: Type.Optional(
      Type.Boolean({
        description:
          'When enabled, provider will not modify or create objects in the remote system.',
      }),
    ),
  },
  { ref: 'PatchedSCIMProviderRequest', description: 'SCIMProvider Serializer' },
)

export type PatchedSCIMProviderRequest = Static<typeof PatchedSCIMProviderRequestSchema>

export const PatchedSCIMSourceGroupRequestSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ minLength: 1 })),
    external_id: Type.Optional(Type.String({ minLength: 1 })),
    group: Type.Optional(Type.String({ format: 'uuid' })),
    source: Type.Optional(Type.String({ format: 'uuid' })),
    attributes: Type.Optional(Type.Record(Type.String(), Type.Any())),
  },
  { ref: 'PatchedSCIMSourceGroupRequest', description: 'SCIMSourceGroup Serializer' },
)

export type PatchedSCIMSourceGroupRequest = Static<typeof PatchedSCIMSourceGroupRequestSchema>

export const PatchedSCIMSourcePropertyMappingRequestSchema = Type.Object(
  {
    managed: Type.Optional(
      Type.Union([
        Type.String({
          minLength: 1,
          description:
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
        }),
        Type.Null(),
      ]),
    ),
    name: Type.Optional(Type.String({ minLength: 1 })),
    expression: Type.Optional(Type.String({ minLength: 1 })),
  },
  {
    ref: 'PatchedSCIMSourcePropertyMappingRequest',
    description: 'SCIMSourcePropertyMapping Serializer',
  },
)

export type PatchedSCIMSourcePropertyMappingRequest = Static<
  typeof PatchedSCIMSourcePropertyMappingRequestSchema
>

export const PatchedSCIMSourceRequestSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ minLength: 1, description: "Source's display Name." })),
    slug: Type.Optional(
      Type.String({
        pattern: '^[-a-zA-Z0-9_]+$',
        minLength: 1,
        description: 'Internal source name, used in URLs.',
      }),
    ),
    enabled: Type.Optional(Type.Boolean()),
    user_property_mappings: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
    group_property_mappings: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
    user_path_template: Type.Optional(Type.String({ minLength: 1 })),
  },
  { ref: 'PatchedSCIMSourceRequest', description: 'SCIMSource Serializer' },
)

export type PatchedSCIMSourceRequest = Static<typeof PatchedSCIMSourceRequestSchema>

export const PatchedSCIMSourceUserRequestSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ minLength: 1 })),
    external_id: Type.Optional(Type.String({ minLength: 1 })),
    user: Type.Optional(Type.Integer()),
    source: Type.Optional(Type.String({ format: 'uuid' })),
    attributes: Type.Optional(Type.Record(Type.String(), Type.Any())),
  },
  { ref: 'PatchedSCIMSourceUserRequest', description: 'SCIMSourceUser Serializer' },
)

export type PatchedSCIMSourceUserRequest = Static<typeof PatchedSCIMSourceUserRequestSchema>

export const PatchedSMSDeviceRequestSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 64,
        description: 'The human-readable name of this device.',
      }),
    ),
  },
  { ref: 'PatchedSMSDeviceRequest', description: 'Serializer for sms authenticator devices' },
)

export type PatchedSMSDeviceRequest = Static<typeof PatchedSMSDeviceRequestSchema>

export const PatchedSSFProviderRequestSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ minLength: 1 })),
    signing_key: Type.Optional(
      Type.String({ format: 'uuid', description: 'Key used to sign the SSF Events.' }),
    ),
    oidc_auth_providers: Type.Optional(Type.Array(Type.Integer())),
    event_retention: Type.Optional(Type.String({ minLength: 1 })),
    push_verify_certificates: Type.Optional(Type.Boolean()),
  },
  { ref: 'PatchedSSFProviderRequest', description: 'SSFProvider Serializer' },
)

export type PatchedSSFProviderRequest = Static<typeof PatchedSSFProviderRequestSchema>

export const PatchedScheduleRequestSchema = Type.Object(
  {
    rel_obj_id: Type.Optional(Type.Union([Type.String({ minLength: 1 }), Type.Null()])),
    crontab: Type.Optional(Type.String({ minLength: 1, description: 'When to schedule tasks' })),
    paused: Type.Optional(Type.Boolean({ description: 'Pause this schedule' })),
  },
  { ref: 'PatchedScheduleRequest' },
)

export type PatchedScheduleRequest = Static<typeof PatchedScheduleRequestSchema>

export const PatchedScopeMappingRequestSchema = Type.Object(
  {
    managed: Type.Optional(
      Type.Union([
        Type.String({
          minLength: 1,
          description:
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
        }),
        Type.Null(),
      ]),
    ),
    name: Type.Optional(Type.String({ minLength: 1 })),
    expression: Type.Optional(Type.String({ minLength: 1 })),
    scope_name: Type.Optional(
      Type.String({ minLength: 1, description: 'Scope name requested by the client' }),
    ),
    description: Type.Optional(
      Type.String({
        description:
          "Description shown to the user when consenting. If left empty, the user won't be informed.",
      }),
    ),
  },
  { ref: 'PatchedScopeMappingRequest', description: 'ScopeMapping Serializer' },
)

export type PatchedScopeMappingRequest = Static<typeof PatchedScopeMappingRequestSchema>

export const PatchedSettingsRequestSchema = Type.Object(
  {
    avatars: Type.Optional(
      Type.String({
        minLength: 1,
        description: 'Configure how authentik should show avatars for users.',
      }),
    ),
    base_url: Type.Optional(
      Type.String({
        format: 'uri',
        minLength: 1,
        description:
          'Configure the base URL under which this authentik instance is reachable, e.g. https://authentik.company',
      }),
    ),
    default_user_change_name: Type.Optional(
      Type.Boolean({ description: 'Enable the ability for users to change their name.' }),
    ),
    default_user_change_email: Type.Optional(
      Type.Boolean({ description: 'Enable the ability for users to change their email address.' }),
    ),
    default_user_change_username: Type.Optional(
      Type.Boolean({ description: 'Enable the ability for users to change their username.' }),
    ),
    event_retention: Type.Optional(
      Type.String({
        minLength: 1,
        description:
          'Events will be deleted after this duration.(Format: weeks=3;days=2;hours=3,seconds=2).',
      }),
    ),
    reputation_lower_limit: Type.Optional(
      Type.Integer({
        minimum: -2147483648,
        maximum: 0,
        description: 'Reputation cannot decrease lower than this value. Zero or negative.',
      }),
    ),
    reputation_upper_limit: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 2147483647,
        description: 'Reputation cannot increase higher than this value. Zero or positive.',
      }),
    ),
    footer_links: Type.Optional(Type.Any()),
    gdpr_compliance: Type.Optional(
      Type.Boolean({
        description:
          "When enabled, all the events caused by a user will be deleted upon the user's deletion.",
      }),
    ),
    impersonation: Type.Optional(
      Type.Boolean({ description: 'Globally enable/disable impersonation.' }),
    ),
    impersonation_require_reason: Type.Optional(
      Type.Boolean({
        description: 'Require administrators to provide a reason for impersonating a user.',
      }),
    ),
    default_token_duration: Type.Optional(
      Type.String({ minLength: 1, description: 'Default token duration' }),
    ),
    default_token_length: Type.Optional(
      Type.Integer({ minimum: 1, maximum: 2147483647, description: 'Default token length' }),
    ),
    pagination_default_page_size: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 2147483647,
        description: 'Default page size for API responses, if no size was requested.',
      }),
    ),
    pagination_max_page_size: Type.Optional(
      Type.Integer({ minimum: 0, maximum: 2147483647, description: 'Maximum page size' }),
    ),
    flags: Type.Optional(
      Type.Object({
        core_default_app_access: Type.Boolean({
          description: 'Applications with no policies bound can be accessed by any user.',
        }),
        enterprise_audit_include_expanded_diff: Type.Boolean({
          description:
            'Include additional information in audit logs, may incur a performance penalty.',
        }),
        flows_continuous_login: Type.Boolean({
          description:
            'Upon successful authentication, re-start authentication in other open tabs.',
        }),
        rbac_custom_permissions: Type.Boolean({
          description:
            'Let permission checks decide API access. While enabled, every API request costs an additional database query.',
        }),
      }),
    ),
  },
  { ref: 'PatchedSettingsRequest', description: 'Settings Serializer' },
)

export type PatchedSettingsRequest = Static<typeof PatchedSettingsRequestSchema>

export const PatchedSourceStageRequestSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ minLength: 1 })),
    source: Type.Optional(Type.String({ format: 'uuid' })),
    resume_timeout: Type.Optional(
      Type.String({
        minLength: 1,
        description:
          'Amount of time a user can take to return from the source to continue the flow (Format: hours=-1;minutes=-2;seconds=-3)',
      }),
    ),
    resume_on_match_failures: Type.Optional(
      Type.Array(ResumeOnMatchFailuresEnumSchema, {
        description: 'Source matching failure reasons for which the flow should resume.',
      }),
    ),
  },
  { ref: 'PatchedSourceStageRequest', description: 'SourceStage Serializer' },
)

export type PatchedSourceStageRequest = Static<typeof PatchedSourceStageRequestSchema>

export const PatchedStaticDeviceRequestSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 64,
        description: 'The human-readable name of this device.',
      }),
    ),
  },
  { ref: 'PatchedStaticDeviceRequest', description: 'Serializer for static authenticator devices' },
)

export type PatchedStaticDeviceRequest = Static<typeof PatchedStaticDeviceRequestSchema>

export const PatchedTOTPDeviceRequestSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 64,
        description: 'The human-readable name of this device.',
      }),
    ),
  },
  { ref: 'PatchedTOTPDeviceRequest', description: 'Serializer for totp authenticator devices' },
)

export type PatchedTOTPDeviceRequest = Static<typeof PatchedTOTPDeviceRequestSchema>

export const PatchedTelegramSourcePropertyMappingRequestSchema = Type.Object(
  {
    managed: Type.Optional(
      Type.Union([
        Type.String({
          minLength: 1,
          description:
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
        }),
        Type.Null(),
      ]),
    ),
    name: Type.Optional(Type.String({ minLength: 1 })),
    expression: Type.Optional(Type.String({ minLength: 1 })),
  },
  {
    ref: 'PatchedTelegramSourcePropertyMappingRequest',
    description: 'TelegramSourcePropertyMapping Serializer',
  },
)

export type PatchedTelegramSourcePropertyMappingRequest = Static<
  typeof PatchedTelegramSourcePropertyMappingRequestSchema
>

export const PatchedTelegramSourceRequestSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ minLength: 1, description: "Source's display Name." })),
    slug: Type.Optional(
      Type.String({
        pattern: '^[-a-zA-Z0-9_]+$',
        minLength: 1,
        description: 'Internal source name, used in URLs.',
      }),
    ),
    enabled: Type.Optional(Type.Boolean()),
    promoted: Type.Optional(
      Type.Boolean({
        description:
          'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
      }),
    ),
    authentication_flow: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'Flow to use when authenticating existing users.',
        }),
        Type.Null(),
      ]),
    ),
    enrollment_flow: Type.Optional(
      Type.Union([
        Type.String({ format: 'uuid', description: 'Flow to use when enrolling new users.' }),
        Type.Null(),
      ]),
    ),
    user_property_mappings: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
    group_property_mappings: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
    policy_engine_mode: Type.Optional(PolicyEngineModeSchema),
    user_matching_mode: Type.Optional(UserMatchingModeEnumSchema),
    user_path_template: Type.Optional(Type.String({ minLength: 1 })),
    icon: Type.Optional(Type.String()),
    bot_username: Type.Optional(
      Type.String({ minLength: 1, description: 'Telegram bot username' }),
    ),
    bot_token: Type.Optional(
      Type.String({ minLength: 1, description: 'Telegram bot token', writeOnly: true }),
    ),
    request_message_access: Type.Optional(
      Type.Boolean({ description: 'Request access to send messages from your bot.' }),
    ),
    pre_authentication_flow: Type.Optional(
      Type.String({ format: 'uuid', description: 'Flow used before authentication.' }),
    ),
  },
  { ref: 'PatchedTelegramSourceRequest', description: 'Source Serializer' },
)

export type PatchedTelegramSourceRequest = Static<typeof PatchedTelegramSourceRequestSchema>

export const PatchedTokenRequestSchema = Type.Object(
  {
    managed: Type.Optional(
      Type.Union([
        Type.String({
          minLength: 1,
          description:
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
        }),
        Type.Null(),
      ]),
    ),
    identifier: Type.Optional(
      Type.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 255 }),
    ),
    intent: Type.Optional(IntentEnumSchema),
    user: Type.Optional(Type.Integer()),
    description: Type.Optional(Type.String()),
    expires: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    expiring: Type.Optional(Type.Boolean()),
  },
  { ref: 'PatchedTokenRequest', description: 'Token Serializer' },
)

export type PatchedTokenRequest = Static<typeof PatchedTokenRequestSchema>

export const PatchedUniquePasswordPolicyRequestSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ minLength: 1 })),
    execution_logging: Type.Optional(
      Type.Boolean({
        description:
          'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
      }),
    ),
    password_field: Type.Optional(
      Type.String({
        minLength: 1,
        description: 'Field key to check, field keys defined in Prompt stages are available.',
      }),
    ),
    num_historical_passwords: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 2147483647,
        description: 'Number of passwords to check against.',
      }),
    ),
  },
  {
    ref: 'PatchedUniquePasswordPolicyRequest',
    description: 'Password Uniqueness Policy Serializer',
  },
)

export type PatchedUniquePasswordPolicyRequest = Static<
  typeof PatchedUniquePasswordPolicyRequestSchema
>

export const PatchedUserDeleteStageRequestSchema = Type.Object(
  { name: Type.Optional(Type.String({ minLength: 1 })) },
  { ref: 'PatchedUserDeleteStageRequest', description: 'UserDeleteStage Serializer' },
)

export type PatchedUserDeleteStageRequest = Static<typeof PatchedUserDeleteStageRequestSchema>

export const PatchedUserExpirationRuleRequestSchema = Type.Object(
  {
    pk: Type.Optional(Type.String({ format: 'uuid' })),
    name: Type.Optional(Type.String({ minLength: 1 })),
    enabled: Type.Optional(Type.Boolean()),
    activity_basis: Type.Optional(ActivityBasisEnumSchema),
    group: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description:
            'Only expire members of this group (including descendant groups). Leave empty to apply to every user.',
        }),
        Type.Null(),
      ]),
    ),
    user_types: Type.Optional(
      Type.Array(UserTypeEnumSchema, {
        description: 'Only expire users of these types. Service accounts are excluded by default.',
      }),
    ),
    inactivity_duration: Type.Optional(
      Type.String({
        minLength: 1,
        description: 'How long a user may be inactive before they are expired.',
      }),
    ),
    action: Type.Optional(OffboardingActionEnumSchema),
    revoke_sessions: Type.Optional(Type.Boolean()),
    revoke_tokens: Type.Optional(Type.Boolean()),
    warn_before: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Schedule the offboarding and notify the user this long before they expire. Leave empty to expire users without warning.',
        }),
        Type.Null(),
      ]),
    ),
    notification_transports: Type.Optional(
      Type.Array(Type.String({ format: 'uuid' }), {
        description:
          'Select which transports should be used to warn the user. If none are selected, the notification will only be shown in the authentik UI.',
      }),
    ),
    exclude_superusers: Type.Optional(
      Type.Boolean({ description: 'Never expire members of a superuser group.' }),
    ),
    policy_engine_mode: Type.Optional(PolicyEngineModeSchema),
  },
  {
    ref: 'PatchedUserExpirationRuleRequest',
    description:
      'Mixin to validate that a valid enterprise license\nexists before allowing to save the object',
  },
)

export type PatchedUserExpirationRuleRequest = Static<typeof PatchedUserExpirationRuleRequestSchema>

export const PatchedUserKerberosSourceConnectionRequestSchema = Type.Object(
  {
    source: Type.Optional(Type.String({ format: 'uuid' })),
    identifier: Type.Optional(Type.String({ minLength: 1 })),
  },
  { ref: 'PatchedUserKerberosSourceConnectionRequest', description: 'User source connection' },
)

export type PatchedUserKerberosSourceConnectionRequest = Static<
  typeof PatchedUserKerberosSourceConnectionRequestSchema
>

export const PatchedUserLDAPSourceConnectionRequestSchema = Type.Object(
  {
    source: Type.Optional(Type.String({ format: 'uuid' })),
    identifier: Type.Optional(Type.String({ minLength: 1 })),
  },
  { ref: 'PatchedUserLDAPSourceConnectionRequest', description: 'User source connection' },
)

export type PatchedUserLDAPSourceConnectionRequest = Static<
  typeof PatchedUserLDAPSourceConnectionRequestSchema
>

export const PatchedUserLoginStageRequestSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ minLength: 1 })),
    session_duration: Type.Optional(
      Type.String({
        minLength: 1,
        description:
          'Determines how long a session lasts. Default of 0 means that the sessions lasts until the browser is closed. (Format: hours=-1;minutes=-2;seconds=-3)',
      }),
    ),
    terminate_other_sessions: Type.Optional(
      Type.Boolean({ description: 'Terminate all other sessions of the user logging in.' }),
    ),
    remember_me_offset: Type.Optional(
      Type.String({
        minLength: 1,
        description:
          'Offset the session will be extended by when the user picks the remember me option. Default of 0 means that the remember me option will not be shown. (Format: hours=-1;minutes=-2;seconds=-3)',
      }),
    ),
    network_binding: Type.Optional(NetworkBindingEnumSchema),
    geoip_binding: Type.Optional(GeoipBindingEnumSchema),
    remember_device: Type.Optional(
      Type.String({
        minLength: 1,
        description:
          'When set to a non-zero value, authentik will save a cookie with a longer expiry,to remember the device the user is logging in from. (Format: hours=-1;minutes=-2;seconds=-3)',
      }),
    ),
  },
  { ref: 'PatchedUserLoginStageRequest', description: 'UserLoginStage Serializer' },
)

export type PatchedUserLoginStageRequest = Static<typeof PatchedUserLoginStageRequestSchema>

export const PatchedUserLogoutStageRequestSchema = Type.Object(
  { name: Type.Optional(Type.String({ minLength: 1 })) },
  { ref: 'PatchedUserLogoutStageRequest', description: 'UserLogoutStage Serializer' },
)

export type PatchedUserLogoutStageRequest = Static<typeof PatchedUserLogoutStageRequestSchema>

export const PatchedUserOAuthSourceConnectionRequestSchema = Type.Object(
  {
    source: Type.Optional(Type.String({ format: 'uuid' })),
    identifier: Type.Optional(Type.String({ minLength: 1 })),
    access_token: Type.Optional(Type.Union([Type.String({ writeOnly: true }), Type.Null()])),
    expires: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { ref: 'PatchedUserOAuthSourceConnectionRequest', description: 'User source connection' },
)

export type PatchedUserOAuthSourceConnectionRequest = Static<
  typeof PatchedUserOAuthSourceConnectionRequestSchema
>

export const PatchedUserPlexSourceConnectionRequestSchema = Type.Object(
  {
    source: Type.Optional(Type.String({ format: 'uuid' })),
    identifier: Type.Optional(Type.String({ minLength: 1 })),
    plex_token: Type.Optional(Type.String({ minLength: 1, writeOnly: true })),
  },
  { ref: 'PatchedUserPlexSourceConnectionRequest', description: 'User source connection' },
)

export type PatchedUserPlexSourceConnectionRequest = Static<
  typeof PatchedUserPlexSourceConnectionRequestSchema
>

export const PatchedUserRequestSchema = Type.Object(
  {
    username: Type.Optional(Type.String({ minLength: 1, maxLength: 150 })),
    name: Type.Optional(Type.String({ description: "User's display name." })),
    is_active: Type.Optional(
      Type.Boolean({
        description:
          'Designates whether this user should be treated as active. Unselect this instead of deleting accounts.',
      }),
    ),
    last_login: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    groups: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
    roles: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
    email: Type.Optional(Type.String({ format: 'email', maxLength: 254 })),
    attributes: Type.Optional(Type.Record(Type.String(), Type.Any())),
    path: Type.Optional(Type.String({ minLength: 1 })),
    type: Type.Optional(UserTypeEnumSchema),
  },
  { ref: 'PatchedUserRequest', description: 'User Serializer' },
)

export type PatchedUserRequest = Static<typeof PatchedUserRequestSchema>

export const PatchedUserSAMLSourceConnectionRequestSchema = Type.Object(
  {
    source: Type.Optional(Type.String({ format: 'uuid' })),
    identifier: Type.Optional(Type.String({ minLength: 1 })),
  },
  { ref: 'PatchedUserSAMLSourceConnectionRequest', description: 'User source connection' },
)

export type PatchedUserSAMLSourceConnectionRequest = Static<
  typeof PatchedUserSAMLSourceConnectionRequestSchema
>

export const PatchedUserSourceConnectionRequestSchema = Type.Object(
  {
    source: Type.Optional(Type.String({ format: 'uuid' })),
    identifier: Type.Optional(Type.String({ minLength: 1 })),
  },
  { ref: 'PatchedUserSourceConnectionRequest', description: 'User source connection' },
)

export type PatchedUserSourceConnectionRequest = Static<
  typeof PatchedUserSourceConnectionRequestSchema
>

export const PatchedUserTelegramSourceConnectionRequestSchema = Type.Object(
  {
    source: Type.Optional(Type.String({ format: 'uuid' })),
    identifier: Type.Optional(Type.String({ minLength: 1 })),
  },
  { ref: 'PatchedUserTelegramSourceConnectionRequest', description: 'User source connection' },
)

export type PatchedUserTelegramSourceConnectionRequest = Static<
  typeof PatchedUserTelegramSourceConnectionRequestSchema
>

export const PatchedUserWriteStageRequestSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ minLength: 1 })),
    user_creation_mode: Type.Optional(UserCreationModeEnumSchema),
    create_users_as_inactive: Type.Optional(
      Type.Boolean({ description: 'When set, newly created users are inactive and cannot login.' }),
    ),
    create_users_group: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'Optionally add newly created users to this group.',
        }),
        Type.Null(),
      ]),
    ),
    user_type: Type.Optional(UserTypeEnumSchema),
    user_path_template: Type.Optional(Type.String()),
  },
  { ref: 'PatchedUserWriteStageRequest', description: 'UserWriteStage Serializer' },
)

export type PatchedUserWriteStageRequest = Static<typeof PatchedUserWriteStageRequestSchema>

export const PatchedWSFederationProviderRequestSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ minLength: 1 })),
    authentication_flow: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description:
            'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
        }),
        Type.Null(),
      ]),
    ),
    authorization_flow: Type.Optional(
      Type.String({ format: 'uuid', description: 'Flow used when authorizing this provider.' }),
    ),
    invalidation_flow: Type.Optional(
      Type.String({ format: 'uuid', description: 'Flow used ending the session from a provider.' }),
    ),
    property_mappings: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
    reply_url: Type.Optional(Type.String({ format: 'uri', minLength: 1 })),
    wtrealm: Type.Optional(Type.String({ minLength: 1 })),
    assertion_valid_not_before: Type.Optional(
      Type.String({
        minLength: 1,
        description:
          'Assertion valid not before current time + this value (Format: hours=-1;minutes=-2;seconds=-3).',
      }),
    ),
    assertion_valid_not_on_or_after: Type.Optional(
      Type.String({
        minLength: 1,
        description:
          'Assertion not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
      }),
    ),
    session_valid_not_on_or_after: Type.Optional(
      Type.String({
        minLength: 1,
        description:
          'Session not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
      }),
    ),
    name_id_mapping: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description:
            'Configure how the NameID value will be created. When left empty, the NameIDPolicy of the incoming request will be considered',
        }),
        Type.Null(),
      ]),
    ),
    authn_context_class_ref_mapping: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description:
            'Configure how the AuthnContextClassRef value will be created. When left empty, the AuthnContextClassRef will be set based on which authentication methods the user used to authenticate.',
        }),
        Type.Null(),
      ]),
    ),
    saml_version: Type.Optional(WSFedSAMLVersionEnumSchema),
    digest_algorithm: Type.Optional(DigestAlgorithmEnumSchema),
    signature_algorithm: Type.Optional(SignatureAlgorithmEnumSchema),
    signing_kp: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'Keypair used to sign outgoing Responses going to the Service Provider.',
        }),
        Type.Null(),
      ]),
    ),
    encryption_kp: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description:
            'When selected, incoming assertions are encrypted by the IdP using the public key of the encryption keypair. The assertion is decrypted by the SP using the the private key.',
        }),
        Type.Null(),
      ]),
    ),
    encryption_algorithm: Type.Optional(EncryptionAlgorithmEnumSchema),
    sign_assertion: Type.Optional(Type.Boolean()),
    sign_logout_request: Type.Optional(Type.Boolean()),
    default_name_id_policy: Type.Optional(SAMLNameIDPolicyEnumSchema),
  },
  { ref: 'PatchedWSFederationProviderRequest', description: 'WSFederationProvider Serializer' },
)

export type PatchedWSFederationProviderRequest = Static<
  typeof PatchedWSFederationProviderRequestSchema
>

export const PatchedWebAuthnDeviceRequestSchema = Type.Object(
  { name: Type.Optional(Type.String({ minLength: 1, maxLength: 200 })) },
  {
    ref: 'PatchedWebAuthnDeviceRequest',
    description: 'Serializer for WebAuthn authenticator devices',
  },
)

export type PatchedWebAuthnDeviceRequest = Static<typeof PatchedWebAuthnDeviceRequestSchema>

export const PermissionAssignRequestSchema = Type.Object(
  {
    permissions: Type.Array(Type.String({ minLength: 1 })),
    model: Type.Optional(ModelEnumSchema),
    object_pk: Type.Optional(Type.String({ minLength: 1 })),
  },
  { ref: 'PermissionAssignRequest', description: 'Request to assign a new permission' },
)

export type PermissionAssignRequest = Static<typeof PermissionAssignRequestSchema>

export const PermissionAssignResultSchema = Type.Object(
  { id: Type.String() },
  {
    ref: 'PermissionAssignResult',
    description: 'Result from assigning permissions to a user/role',
  },
)

export type PermissionAssignResult = Static<typeof PermissionAssignResultSchema>

export const PermissionCheckRequestSchema = Type.Object(
  {
    name: Type.String({ minLength: 1 }),
    expression: Type.String({ minLength: 1 }),
    endpoints: Type.Array(Type.String({ minLength: 1 })),
  },
  { ref: 'PermissionCheckRequest' },
)

export type PermissionCheckRequest = Static<typeof PermissionCheckRequestSchema>

export const PlexSourcePropertyMappingRequestSchema = Type.Object(
  {
    managed: Type.Optional(
      Type.Union([
        Type.String({
          minLength: 1,
          description:
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
        }),
        Type.Null(),
      ]),
    ),
    name: Type.String({ minLength: 1 }),
    expression: Type.String({ minLength: 1 }),
  },
  { ref: 'PlexSourcePropertyMappingRequest', description: 'PlexSourcePropertyMapping Serializer' },
)

export type PlexSourcePropertyMappingRequest = Static<typeof PlexSourcePropertyMappingRequestSchema>

export const PlexSourceRequestSchema = Type.Object(
  {
    name: Type.String({ minLength: 1, description: "Source's display Name." }),
    slug: Type.String({
      pattern: '^[-a-zA-Z0-9_]+$',
      minLength: 1,
      description: 'Internal source name, used in URLs.',
    }),
    enabled: Type.Optional(Type.Boolean()),
    promoted: Type.Optional(
      Type.Boolean({
        description:
          'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
      }),
    ),
    authentication_flow: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'Flow to use when authenticating existing users.',
        }),
        Type.Null(),
      ]),
    ),
    enrollment_flow: Type.Optional(
      Type.Union([
        Type.String({ format: 'uuid', description: 'Flow to use when enrolling new users.' }),
        Type.Null(),
      ]),
    ),
    user_property_mappings: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
    group_property_mappings: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
    policy_engine_mode: Type.Optional(PolicyEngineModeSchema),
    user_matching_mode: Type.Optional(UserMatchingModeEnumSchema),
    user_path_template: Type.Optional(Type.String({ minLength: 1 })),
    icon: Type.Optional(Type.String()),
    group_matching_mode: Type.Optional(GroupMatchingModeEnumSchema),
    client_id: Type.Optional(
      Type.String({ minLength: 1, description: 'Client identifier used to talk to Plex.' }),
    ),
    allowed_servers: Type.Optional(
      Type.Array(Type.String({ minLength: 1 }), {
        description:
          'Which servers a user has to be a member of to be granted access. Empty list allows every server.',
      }),
    ),
    allow_friends: Type.Optional(
      Type.Boolean({
        description: "Allow friends to authenticate, even if you don't share a server.",
      }),
    ),
    plex_token: Type.String({ minLength: 1, description: 'Plex token used to check friends' }),
  },
  { ref: 'PlexSourceRequest', description: 'Plex Source Serializer' },
)

export type PlexSourceRequest = Static<typeof PlexSourceRequestSchema>

export const PlexTokenRedeemRequestSchema = Type.Object(
  { plex_token: Type.String({ minLength: 1 }) },
  { ref: 'PlexTokenRedeemRequest', description: 'Serializer to redeem a plex token' },
)

export type PlexTokenRedeemRequest = Static<typeof PlexTokenRedeemRequestSchema>

export const PolicyBindingRequestSchema = Type.Object(
  {
    policy: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
    group: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
    user: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    target: Type.String({ format: 'uuid' }),
    negate: Type.Optional(
      Type.Boolean({ description: 'Negates the outcome of the policy. Messages are unaffected.' }),
    ),
    enabled: Type.Optional(Type.Boolean()),
    dry_run: Type.Optional(
      Type.Boolean({ description: 'Execute the policy but ignore its result.' }),
    ),
    order: Type.Integer({ minimum: -2147483648, maximum: 2147483647 }),
    timeout: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 2147483647,
        description: 'Timeout after which Policy execution is terminated.',
      }),
    ),
    failure_result: Type.Optional(
      Type.Boolean({ description: 'Result if the Policy execution fails.' }),
    ),
  },
  { ref: 'PolicyBindingRequest', description: 'PolicyBinding Serializer' },
)

export type PolicyBindingRequest = Static<typeof PolicyBindingRequestSchema>

export const PolicyTestRequestSchema = Type.Object(
  { user: Type.Integer(), context: Type.Optional(Type.Record(Type.String(), Type.Any())) },
  { ref: 'PolicyTestRequest', description: 'Test policy execution for a user with context' },
)

export type PolicyTestRequest = Static<typeof PolicyTestRequestSchema>

export const PromptRequestSchema = Type.Object(
  {
    name: Type.String({ minLength: 1 }),
    field_key: Type.String({
      minLength: 1,
      description: 'Name of the form field, also used to store the value',
    }),
    label: Type.String({ minLength: 1 }),
    type: PromptTypeEnumSchema,
    required: Type.Optional(Type.Boolean()),
    placeholder: Type.Optional(
      Type.String({
        description:
          'Optionally provide a short hint that describes the expected input value. When creating a fixed choice field, enable interpreting as expression and return a list to return multiple choices.',
      }),
    ),
    initial_value: Type.Optional(
      Type.String({
        description:
          'Optionally pre-fill the input with an initial value. When creating a fixed choice field, enable interpreting as expression and return a list to return multiple default choices.',
      }),
    ),
    order: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    sub_text: Type.Optional(Type.String()),
    placeholder_expression: Type.Optional(Type.Boolean()),
    initial_value_expression: Type.Optional(Type.Boolean()),
  },
  { ref: 'PromptRequest', description: 'Prompt Serializer' },
)

export type PromptRequest = Static<typeof PromptRequestSchema>

export const PromptStageRequestSchema = Type.Object(
  {
    name: Type.String({ minLength: 1 }),
    fields: Type.Array(Type.String({ format: 'uuid' })),
    validation_policies: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
  },
  { ref: 'PromptStageRequest', description: 'PromptStage Serializer' },
)

export type PromptStageRequest = Static<typeof PromptStageRequestSchema>

export const PropertyMappingPreviewSchema = Type.Object(
  { preview: Type.Record(Type.String(), Type.Any(), { readOnly: true }) },
  {
    ref: 'PropertyMappingPreview',
    description:
      'Preview how the current user is mapped via the property mappings selected in a provider',
  },
)

export type PropertyMappingPreview = Static<typeof PropertyMappingPreviewSchema>

export const PropertyMappingTestRequestSchema = Type.Object(
  {
    user: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    context: Type.Optional(Type.Record(Type.String(), Type.Any())),
    group: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
  },
  {
    ref: 'PropertyMappingTestRequest',
    description: 'Test property mapping execution for a user/group with context',
  },
)

export type PropertyMappingTestRequest = Static<typeof PropertyMappingTestRequestSchema>

export const PropertyMappingTestResultSchema = Type.Object(
  { result: Type.String({ readOnly: true }), successful: Type.Boolean({ readOnly: true }) },
  { ref: 'PropertyMappingTestResult', description: 'Result of a Property-mapping test' },
)

export type PropertyMappingTestResult = Static<typeof PropertyMappingTestResultSchema>

export const ProviderModelEnumSchema = Type.Union(
  [
    Type.Literal('authentik_providers_google_workspace.googleworkspaceprovider'),
    Type.Literal('authentik_providers_ldap.ldapprovider'),
    Type.Literal('authentik_providers_microsoft_entra.microsoftentraprovider'),
    Type.Literal('authentik_providers_oauth2.oauth2provider'),
    Type.Literal('authentik_providers_proxy.proxyprovider'),
    Type.Literal('authentik_providers_rac.racprovider'),
    Type.Literal('authentik_providers_radius.radiusprovider'),
    Type.Literal('authentik_providers_saml.samlprovider'),
    Type.Literal('authentik_providers_scim.scimprovider'),
    Type.Literal('authentik_providers_ssf.ssfprovider'),
    Type.Literal('authentik_providers_ws_federation.wsfederationprovider'),
  ],
  { ref: 'ProviderModelEnum' },
)

export type ProviderModelEnum = Static<typeof ProviderModelEnumSchema>

export const ProxyProviderRequestSchema = Type.Object(
  {
    name: Type.String({ minLength: 1 }),
    authentication_flow: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description:
            'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
        }),
        Type.Null(),
      ]),
    ),
    authorization_flow: Type.String({
      format: 'uuid',
      description: 'Flow used when authorizing this provider.',
    }),
    invalidation_flow: Type.String({
      format: 'uuid',
      description: 'Flow used ending the session from a provider.',
    }),
    property_mappings: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
    internal_host: Type.Optional(Type.String({ format: 'uri' })),
    external_host: Type.String({ format: 'uri', minLength: 1 }),
    internal_host_ssl_validation: Type.Optional(
      Type.Boolean({ description: 'Validate SSL Certificates of upstream servers' }),
    ),
    certificate: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
    skip_path_regex: Type.Optional(
      Type.String({
        description:
          'Regular expressions for which authentication is not required. Each new line is interpreted as a new Regular Expression.',
      }),
    ),
    basic_auth_enabled: Type.Optional(
      Type.Boolean({
        description:
          'Set a custom HTTP-Basic Authentication header based on values from authentik.',
      }),
    ),
    basic_auth_password_attribute: Type.Optional(
      Type.String({
        description: 'User/Group Attribute used for the password part of the HTTP-Basic Header.',
      }),
    ),
    basic_auth_user_attribute: Type.Optional(
      Type.String({
        description:
          "User/Group Attribute used for the user part of the HTTP-Basic Header. If not set, the user's Email address is used.",
      }),
    ),
    mode: Type.Optional(ProxyModeSchema),
    intercept_header_auth: Type.Optional(
      Type.Boolean({
        description:
          'When enabled, this provider will intercept the authorization header and authenticate requests based on its value.',
      }),
    ),
    cookie_domain: Type.Optional(Type.String()),
    jwt_federation_sources: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
    jwt_federation_providers: Type.Optional(Type.Array(Type.Integer())),
    access_token_validity: Type.Optional(
      Type.String({
        minLength: 1,
        description:
          'Tokens not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
      }),
    ),
    refresh_token_validity: Type.Optional(
      Type.String({
        minLength: 1,
        description:
          'Tokens not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
      }),
    ),
  },
  { ref: 'ProxyProviderRequest', description: 'ProxyProvider Serializer' },
)

export type ProxyProviderRequest = Static<typeof ProxyProviderRequestSchema>

export const RACPropertyMappingRequestSchema = Type.Object(
  {
    managed: Type.Optional(
      Type.Union([
        Type.String({
          minLength: 1,
          description:
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
        }),
        Type.Null(),
      ]),
    ),
    name: Type.String({ minLength: 1 }),
    expression: Type.Optional(Type.String()),
    static_settings: Type.Record(Type.String(), Type.Any()),
  },
  { ref: 'RACPropertyMappingRequest', description: 'RACPropertyMapping Serializer' },
)

export type RACPropertyMappingRequest = Static<typeof RACPropertyMappingRequestSchema>

export const RACProviderRequestSchema = Type.Object(
  {
    name: Type.String({ minLength: 1 }),
    authentication_flow: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description:
            'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
        }),
        Type.Null(),
      ]),
    ),
    authorization_flow: Type.String({
      format: 'uuid',
      description: 'Flow used when authorizing this provider.',
    }),
    property_mappings: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
    settings: Type.Optional(Type.Record(Type.String(), Type.Any())),
    access_group: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description:
            'Only devices in this access group can be accessed through this provider. When left empty, every device the user has access to can be accessed.',
        }),
        Type.Null(),
      ]),
    ),
    maximum_connections: Type.Optional(
      Type.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Maximum concurrent connections to a single device. Can be set to -1 to disable the limit.',
      }),
    ),
    auth_mode: Type.Optional(RACProviderAuthModeEnumSchema),
    connection_expiry: Type.Optional(
      Type.String({
        minLength: 1,
        description:
          'Determines how long a session lasts. Default of 0 means that the sessions lasts until the browser is closed. (Format: hours=-1;minutes=-2;seconds=-3)',
      }),
    ),
    delete_token_on_disconnect: Type.Optional(
      Type.Boolean({
        description: 'When set to true, connection tokens will be deleted upon disconnect.',
      }),
    ),
  },
  { ref: 'RACProviderRequest', description: 'RACProvider Serializer' },
)

export type RACProviderRequest = Static<typeof RACProviderRequestSchema>

export const RadiusCheckAccessSchema = Type.Object(
  { attributes: Type.Optional(Type.String()), access: PolicyTestResultSchema },
  {
    ref: 'RadiusCheckAccess',
    description: "Base serializer class which doesn't implement create/update methods",
  },
)

export type RadiusCheckAccess = Static<typeof RadiusCheckAccessSchema>

export const RadiusProviderPropertyMappingRequestSchema = Type.Object(
  {
    managed: Type.Optional(
      Type.Union([
        Type.String({
          minLength: 1,
          description:
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
        }),
        Type.Null(),
      ]),
    ),
    name: Type.String({ minLength: 1 }),
    expression: Type.String({ minLength: 1 }),
  },
  {
    ref: 'RadiusProviderPropertyMappingRequest',
    description: 'RadiusProviderPropertyMapping Serializer',
  },
)

export type RadiusProviderPropertyMappingRequest = Static<
  typeof RadiusProviderPropertyMappingRequestSchema
>

export const RadiusProviderRequestSchema = Type.Object(
  {
    name: Type.String({ minLength: 1 }),
    authentication_flow: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description:
            'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
        }),
        Type.Null(),
      ]),
    ),
    authorization_flow: Type.String({
      format: 'uuid',
      description: 'Flow used when authorizing this provider.',
    }),
    invalidation_flow: Type.String({
      format: 'uuid',
      description: 'Flow used ending the session from a provider.',
    }),
    property_mappings: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
    client_networks: Type.Optional(
      Type.String({
        minLength: 1,
        description:
          'List of CIDRs (comma-separated) that clients can connect from. A more specific CIDR will match before a looser one. Clients connecting from a non-specified CIDR will be dropped.',
      }),
    ),
    shared_secret: Type.Optional(
      Type.String({
        minLength: 1,
        description: 'Shared secret between clients and server to hash packets.',
      }),
    ),
    mfa_support: Type.Optional(
      Type.Boolean({
        description:
          'When enabled, code-based multi-factor authentication can be used by appending a semicolon and the TOTP code to the password. This should only be enabled if all users that will bind to this provider have a TOTP device configured, as otherwise a password may incorrectly be rejected if it contains a semicolon.',
      }),
    ),
    certificate: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
  },
  { ref: 'RadiusProviderRequest', description: 'RadiusProvider Serializer' },
)

export type RadiusProviderRequest = Static<typeof RadiusProviderRequestSchema>

export const RedirectStageRequestSchema = Type.Object(
  {
    name: Type.String({ minLength: 1 }),
    keep_context: Type.Optional(Type.Boolean()),
    mode: RedirectStageModeEnumSchema,
    target_static: Type.Optional(Type.String()),
    target_flow: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
  },
  { ref: 'RedirectStageRequest', description: 'RedirectStage Serializer' },
)

export type RedirectStageRequest = Static<typeof RedirectStageRequestSchema>

export const ReputationPolicyRequestSchema = Type.Object(
  {
    name: Type.String({ minLength: 1 }),
    execution_logging: Type.Optional(
      Type.Boolean({
        description:
          'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
      }),
    ),
    check_ip: Type.Optional(Type.Boolean()),
    check_username: Type.Optional(Type.Boolean()),
    threshold: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
  },
  { ref: 'ReputationPolicyRequest', description: 'Reputation Policy Serializer' },
)

export type ReputationPolicyRequest = Static<typeof ReputationPolicyRequestSchema>

export const RequestRuleBindingRequestSchema = Type.Object(
  {
    uuid: Type.Optional(Type.String({ format: 'uuid' })),
    policy_engine_mode: Type.Optional(PolicyEngineModeSchema),
    rule: Type.String({ format: 'uuid' }),
    target: Type.String({ format: 'uuid' }),
    expiry_pending: Type.Optional(
      Type.String({
        minLength: 1,
        description:
          'How long a request against this binding stays pending before it automatically lapses if not approved or denied.',
      }),
    ),
    expiry_granted_max: Type.Optional(
      Type.String({
        minLength: 1,
        description: 'The maximum duration a grant approved against this binding can last.',
      }),
    ),
  },
  {
    ref: 'RequestRuleBindingRequest',
    description:
      'Mixin to validate that a valid enterprise license\nexists before allowing to save the object',
  },
)

export type RequestRuleBindingRequest = Static<typeof RequestRuleBindingRequestSchema>

export const RequestRuleChildBindingRequestSchema = Type.Object(
  {
    uuid: Type.Optional(Type.String({ format: 'uuid' })),
    binding: Type.String({ format: 'uuid' }),
    target: Type.String({ format: 'uuid' }),
  },
  { ref: 'RequestRuleChildBindingRequest' },
)

export type RequestRuleChildBindingRequest = Static<typeof RequestRuleChildBindingRequestSchema>

export const RequestRuleRequestSchema = Type.Object(
  {
    uuid: Type.Optional(Type.String({ format: 'uuid' })),
    policy_engine_mode: Type.Optional(PolicyEngineModeSchema),
    name: Type.String({ minLength: 1 }),
    notification_transports: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
    notification_mode: Type.Optional(NotificationModeEnumSchema),
    min_reviewers: Type.Optional(Type.Integer({ minimum: 0, maximum: 32767 })),
    min_reviewers_is_per_group: Type.Optional(Type.Boolean()),
    request_flow: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
  },
  {
    ref: 'RequestRuleRequest',
    description:
      'Mixin to validate that a valid enterprise license\nexists before allowing to save the object',
  },
)

export type RequestRuleRequest = Static<typeof RequestRuleRequestSchema>

export const ReviewRequestSchema = Type.Object(
  {
    iteration: Type.String({ format: 'uuid' }),
    note: Type.Optional(Type.Union([Type.String({ minLength: 1 }), Type.Null()])),
  },
  {
    ref: 'ReviewRequest',
    description:
      'Mixin to validate that a valid enterprise license\nexists before allowing to save the object',
  },
)

export type ReviewRequest = Static<typeof ReviewRequestSchema>

export const RoleRequestSchema = Type.Object(
  { name: Type.String({ minLength: 1 }) },
  { ref: 'RoleRequest', description: 'Role serializer' },
)

export type RoleRequest = Static<typeof RoleRequestSchema>

export const SAMLMetadataSchema = Type.Object(
  {
    metadata: Type.String(),
    download_url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'SAMLMetadata', description: 'SAML Provider Metadata serializer' },
)

export type SAMLMetadata = Static<typeof SAMLMetadataSchema>

export const SAMLPropertyMappingRequestSchema = Type.Object(
  {
    managed: Type.Optional(
      Type.Union([
        Type.String({
          minLength: 1,
          description:
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
        }),
        Type.Null(),
      ]),
    ),
    name: Type.String({ minLength: 1 }),
    expression: Type.String({ minLength: 1 }),
    saml_name: Type.String({ minLength: 1 }),
    friendly_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'SAMLPropertyMappingRequest', description: 'SAMLPropertyMapping Serializer' },
)

export type SAMLPropertyMappingRequest = Static<typeof SAMLPropertyMappingRequestSchema>

export const SAMLProviderImportRequestSchema = Type.Object(
  {
    name: Type.String({ minLength: 1 }),
    authorization_flow: Type.String({ format: 'uuid' }),
    invalidation_flow: Type.String({ format: 'uuid' }),
    file: Type.String(),
  },
  { ref: 'SAMLProviderImportRequest', description: 'Import saml provider from XML Metadata' },
)

export type SAMLProviderImportRequest = Static<typeof SAMLProviderImportRequestSchema>

export const SAMLProviderRequestSchema = Type.Object(
  {
    name: Type.String({ minLength: 1 }),
    authentication_flow: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description:
            'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
        }),
        Type.Null(),
      ]),
    ),
    authorization_flow: Type.String({
      format: 'uuid',
      description: 'Flow used when authorizing this provider.',
    }),
    invalidation_flow: Type.String({
      format: 'uuid',
      description: 'Flow used ending the session from a provider.',
    }),
    property_mappings: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
    acs_url: Type.String({ format: 'uri', minLength: 1 }),
    sls_url: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'Single Logout Service URL where the logout response should be sent.',
      }),
    ),
    audience: Type.Optional(
      Type.String({
        description:
          'Value of the audience restriction field of the assertion. When left empty, no audience restriction will be added.',
      }),
    ),
    issuer_override: Type.Optional(
      Type.String({
        description:
          'Also known as EntityID. Providing a value overrides the default issuer generated by authentik.',
      }),
    ),
    assertion_valid_not_before: Type.Optional(
      Type.String({
        minLength: 1,
        description:
          'Assertion valid not before current time + this value (Format: hours=-1;minutes=-2;seconds=-3).',
      }),
    ),
    assertion_valid_not_on_or_after: Type.Optional(
      Type.String({
        minLength: 1,
        description:
          'Assertion not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
      }),
    ),
    session_valid_not_on_or_after: Type.Optional(
      Type.String({
        minLength: 1,
        description:
          'Session not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
      }),
    ),
    name_id_mapping: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description:
            'Configure how the NameID value will be created. When left empty, the NameIDPolicy of the incoming request will be considered',
        }),
        Type.Null(),
      ]),
    ),
    authn_context_class_ref_mapping: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description:
            'Configure how the AuthnContextClassRef value will be created. When left empty, the AuthnContextClassRef will be set based on which authentication methods the user used to authenticate.',
        }),
        Type.Null(),
      ]),
    ),
    digest_algorithm: Type.Optional(DigestAlgorithmEnumSchema),
    signature_algorithm: Type.Optional(SignatureAlgorithmEnumSchema),
    signing_kp: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'Keypair used to sign outgoing Responses going to the Service Provider.',
        }),
        Type.Null(),
      ]),
    ),
    verification_kp: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description:
            "When selected, incoming assertion's Signatures will be validated against this certificate. To allow unsigned Requests, leave on default.",
        }),
        Type.Null(),
      ]),
    ),
    encryption_kp: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description:
            'When selected, incoming assertions are encrypted by the IdP using the public key of the encryption keypair. The assertion is decrypted by the SP using the the private key.',
        }),
        Type.Null(),
      ]),
    ),
    encryption_algorithm: Type.Optional(EncryptionAlgorithmEnumSchema),
    sign_assertion: Type.Optional(Type.Boolean()),
    sign_response: Type.Optional(Type.Boolean()),
    sign_logout_request: Type.Optional(Type.Boolean()),
    sign_logout_response: Type.Optional(Type.Boolean()),
    ignore_force_authn: Type.Optional(
      Type.Boolean({
        description:
          'When enabled, the ForceAuthn attribute set by the Service Provider on an AuthnRequest is ignored and an existing session is used. When disabled, ForceAuthn requires the user to re-authenticate.',
      }),
    ),
    sp_binding: Type.Optional(SAMLBindingsEnumSchema),
    sls_binding: Type.Optional(SAMLBindingsEnumSchema),
    logout_method: Type.Optional(SAMLLogoutMethodsSchema),
    default_relay_state: Type.Optional(
      Type.String({ description: 'Default relay_state value for IDP-initiated logins' }),
    ),
    default_name_id_policy: Type.Optional(SAMLNameIDPolicyEnumSchema),
    jwt_federation_providers: Type.Optional(
      Type.Array(Type.Integer(), {
        description:
          'OAuth2 providers which can exchange their JWTs for a SAML Response of this provider via token exchange.',
      }),
    ),
  },
  { ref: 'SAMLProviderRequest', description: 'SAMLProvider Serializer' },
)

export type SAMLProviderRequest = Static<typeof SAMLProviderRequestSchema>

export const SAMLSourcePropertyMappingRequestSchema = Type.Object(
  {
    managed: Type.Optional(
      Type.Union([
        Type.String({
          minLength: 1,
          description:
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
        }),
        Type.Null(),
      ]),
    ),
    name: Type.String({ minLength: 1 }),
    expression: Type.String({ minLength: 1 }),
  },
  { ref: 'SAMLSourcePropertyMappingRequest', description: 'SAMLSourcePropertyMapping Serializer' },
)

export type SAMLSourcePropertyMappingRequest = Static<typeof SAMLSourcePropertyMappingRequestSchema>

export const SAMLSourceRequestSchema = Type.Object(
  {
    name: Type.String({ minLength: 1, description: "Source's display Name." }),
    slug: Type.String({
      pattern: '^[-a-zA-Z0-9_]+$',
      minLength: 1,
      description: 'Internal source name, used in URLs.',
    }),
    enabled: Type.Optional(Type.Boolean()),
    promoted: Type.Optional(
      Type.Boolean({
        description:
          'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
      }),
    ),
    authentication_flow: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'Flow to use when authenticating existing users.',
        }),
        Type.Null(),
      ]),
    ),
    enrollment_flow: Type.Optional(
      Type.Union([
        Type.String({ format: 'uuid', description: 'Flow to use when enrolling new users.' }),
        Type.Null(),
      ]),
    ),
    user_property_mappings: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
    group_property_mappings: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
    policy_engine_mode: Type.Optional(PolicyEngineModeSchema),
    user_matching_mode: Type.Optional(UserMatchingModeEnumSchema),
    user_path_template: Type.Optional(Type.String({ minLength: 1 })),
    icon: Type.Optional(Type.String()),
    group_matching_mode: Type.Optional(GroupMatchingModeEnumSchema),
    pre_authentication_flow: Type.String({
      format: 'uuid',
      description: 'Flow used before authentication.',
    }),
    issuer_override: Type.Optional(
      Type.String({ description: 'Also known as Entity ID. Defaults to the Metadata URL.' }),
    ),
    sso_url: Type.String({
      format: 'uri',
      minLength: 1,
      description: 'URL that the initial Login request is sent to.',
    }),
    slo_url: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uri',
          description: 'Optional URL if your IDP supports Single-Logout.',
        }),
        Type.Null(),
      ]),
    ),
    allow_idp_initiated: Type.Optional(
      Type.Boolean({
        description:
          'Allows authentication flows initiated by the IdP. This can be a security risk, as no validation of the request ID is done.',
      }),
    ),
    force_authn: Type.Optional(
      Type.Boolean({
        description:
          'When enabled, the IdP will re-authenticate the user even if a session exists.',
      }),
    ),
    name_id_policy: Type.Optional(SAMLNameIDPolicyEnumSchema),
    binding_type: Type.Optional(BindingTypeEnumSchema),
    verification_kp: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description:
            "When selected, incoming assertion's Signatures will be validated against this certificate. To allow unsigned Requests, leave on default.",
        }),
        Type.Null(),
      ]),
    ),
    signing_kp: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'Keypair used to sign outgoing Responses going to the Identity Provider.',
        }),
        Type.Null(),
      ]),
    ),
    digest_algorithm: Type.Optional(DigestAlgorithmEnumSchema),
    signature_algorithm: Type.Optional(SignatureAlgorithmEnumSchema),
    temporary_user_delete_after: Type.Optional(
      Type.String({
        minLength: 1,
        description:
          "Time offset when temporary users should be deleted. This only applies if your IDP uses the NameID Format 'transient', and the user doesn't log out manually. (Format: hours=1;minutes=2;seconds=3).",
      }),
    ),
    encryption_kp: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description:
            'When selected, incoming assertions are encrypted by the IdP using the public key of the encryption keypair. The assertion is decrypted by the SP using the the private key.',
        }),
        Type.Null(),
      ]),
    ),
    signed_assertion: Type.Optional(Type.Boolean()),
    signed_response: Type.Optional(Type.Boolean()),
  },
  { ref: 'SAMLSourceRequest', description: 'SAMLSource Serializer' },
)

export type SAMLSourceRequest = Static<typeof SAMLSourceRequestSchema>

export const SCIMMappingRequestSchema = Type.Object(
  {
    managed: Type.Optional(
      Type.Union([
        Type.String({
          minLength: 1,
          description:
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
        }),
        Type.Null(),
      ]),
    ),
    name: Type.String({ minLength: 1 }),
    expression: Type.String({ minLength: 1 }),
  },
  { ref: 'SCIMMappingRequest', description: 'SCIMMapping Serializer' },
)

export type SCIMMappingRequest = Static<typeof SCIMMappingRequestSchema>

export const SCIMProviderGroupRequestSchema = Type.Object(
  {
    scim_id: Type.String({ minLength: 1 }),
    group: Type.String({ format: 'uuid' }),
    provider: Type.Integer(),
  },
  { ref: 'SCIMProviderGroupRequest', description: 'SCIMProviderGroup Serializer' },
)

export type SCIMProviderGroupRequest = Static<typeof SCIMProviderGroupRequestSchema>

export const SCIMProviderRequestSchema = Type.Object(
  {
    name: Type.String({ minLength: 1 }),
    property_mappings: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
    property_mappings_group: Type.Optional(
      Type.Array(Type.String({ format: 'uuid' }), {
        description: 'Property mappings used for group creation/updating.',
      }),
    ),
    url: Type.String({
      minLength: 1,
      description: 'Base URL to SCIM requests, usually ends in /v2',
    }),
    verify_certificates: Type.Optional(Type.Boolean()),
    token: Type.Optional(Type.String({ description: 'Authentication token', writeOnly: true })),
    auth_mode: Type.Optional(SCIMAuthenticationModeEnumSchema),
    auth_basic_user: Type.Optional(
      Type.String({ description: 'Username used for Basic authentication' }),
    ),
    auth_basic_password: Type.Optional(
      Type.String({ description: 'Password used for Basic authentication', writeOnly: true }),
    ),
    auth_oauth: Type.Optional(
      Type.Union([
        Type.String({ format: 'uuid', description: 'OAuth Source used for authentication' }),
        Type.Null(),
      ]),
    ),
    auth_oauth_params: Type.Optional(
      Type.Record(Type.String(), Type.Any(), {
        description: 'Additional OAuth parameters, such as grant_type',
      }),
    ),
    compatibility_mode: Type.Optional(CompatibilityModeEnumSchema),
    service_provider_config_cache_timeout: Type.Optional(
      Type.String({
        minLength: 1,
        description:
          'Cache duration for ServiceProviderConfig responses. Set minutes=0 to disable.',
      }),
    ),
    exclude_users_service_account: Type.Optional(Type.Boolean()),
    sync_page_size: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 2147483647,
        description: 'Controls the number of objects synced in a single task',
      }),
    ),
    sync_page_timeout: Type.Optional(
      Type.String({ minLength: 1, description: 'Timeout for synchronization of a single page' }),
    ),
    discovery_enabled: Type.Optional(
      Type.Boolean({
        description:
          'When enabled, authentik will attempt to discover existing resources in the remote system.',
      }),
    ),
    group_filters: Type.Optional(
      Type.Array(Type.String({ format: 'uuid' }), {
        description: 'Group filters used to define sync-scope for groups.',
      }),
    ),
    dry_run: Type.Optional(
      Type.Boolean({
        description:
          'When enabled, provider will not modify or create objects in the remote system.',
      }),
    ),
  },
  { ref: 'SCIMProviderRequest', description: 'SCIMProvider Serializer' },
)

export type SCIMProviderRequest = Static<typeof SCIMProviderRequestSchema>

export const SCIMProviderUserRequestSchema = Type.Object(
  { scim_id: Type.String({ minLength: 1 }), user: Type.Integer(), provider: Type.Integer() },
  { ref: 'SCIMProviderUserRequest', description: 'SCIMProviderUser Serializer' },
)

export type SCIMProviderUserRequest = Static<typeof SCIMProviderUserRequestSchema>

export const SCIMSourceGroupRequestSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ minLength: 1 })),
    external_id: Type.String({ minLength: 1 }),
    group: Type.String({ format: 'uuid' }),
    source: Type.String({ format: 'uuid' }),
    attributes: Type.Optional(Type.Record(Type.String(), Type.Any())),
  },
  { ref: 'SCIMSourceGroupRequest', description: 'SCIMSourceGroup Serializer' },
)

export type SCIMSourceGroupRequest = Static<typeof SCIMSourceGroupRequestSchema>

export const SCIMSourcePropertyMappingRequestSchema = Type.Object(
  {
    managed: Type.Optional(
      Type.Union([
        Type.String({
          minLength: 1,
          description:
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
        }),
        Type.Null(),
      ]),
    ),
    name: Type.String({ minLength: 1 }),
    expression: Type.String({ minLength: 1 }),
  },
  { ref: 'SCIMSourcePropertyMappingRequest', description: 'SCIMSourcePropertyMapping Serializer' },
)

export type SCIMSourcePropertyMappingRequest = Static<typeof SCIMSourcePropertyMappingRequestSchema>

export const SCIMSourceRequestSchema = Type.Object(
  {
    name: Type.String({ minLength: 1, description: "Source's display Name." }),
    slug: Type.String({
      pattern: '^[-a-zA-Z0-9_]+$',
      minLength: 1,
      description: 'Internal source name, used in URLs.',
    }),
    enabled: Type.Optional(Type.Boolean()),
    user_property_mappings: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
    group_property_mappings: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
    user_path_template: Type.Optional(Type.String({ minLength: 1 })),
  },
  { ref: 'SCIMSourceRequest', description: 'SCIMSource Serializer' },
)

export type SCIMSourceRequest = Static<typeof SCIMSourceRequestSchema>

export const SCIMSourceUserRequestSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ minLength: 1 })),
    external_id: Type.String({ minLength: 1 }),
    user: Type.Integer(),
    source: Type.String({ format: 'uuid' }),
    attributes: Type.Optional(Type.Record(Type.String(), Type.Any())),
  },
  { ref: 'SCIMSourceUserRequest', description: 'SCIMSourceUser Serializer' },
)

export type SCIMSourceUserRequest = Static<typeof SCIMSourceUserRequestSchema>

export const SMSDeviceRequestSchema = Type.Object(
  {
    name: Type.String({
      minLength: 1,
      maxLength: 64,
      description: 'The human-readable name of this device.',
    }),
  },
  { ref: 'SMSDeviceRequest', description: 'Serializer for sms authenticator devices' },
)

export type SMSDeviceRequest = Static<typeof SMSDeviceRequestSchema>

export const SSFProviderRequestSchema = Type.Object(
  {
    name: Type.String({ minLength: 1 }),
    signing_key: Type.String({ format: 'uuid', description: 'Key used to sign the SSF Events.' }),
    oidc_auth_providers: Type.Optional(Type.Array(Type.Integer())),
    event_retention: Type.Optional(Type.String({ minLength: 1 })),
    push_verify_certificates: Type.Optional(Type.Boolean()),
  },
  { ref: 'SSFProviderRequest', description: 'SSFProvider Serializer' },
)

export type SSFProviderRequest = Static<typeof SSFProviderRequestSchema>

export const ScheduleRequestSchema = Type.Object(
  {
    rel_obj_id: Type.Optional(Type.Union([Type.String({ minLength: 1 }), Type.Null()])),
    crontab: Type.String({ minLength: 1, description: 'When to schedule tasks' }),
    paused: Type.Optional(Type.Boolean({ description: 'Pause this schedule' })),
  },
  { ref: 'ScheduleRequest' },
)

export type ScheduleRequest = Static<typeof ScheduleRequestSchema>

export const ScopeMappingRequestSchema = Type.Object(
  {
    managed: Type.Optional(
      Type.Union([
        Type.String({
          minLength: 1,
          description:
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
        }),
        Type.Null(),
      ]),
    ),
    name: Type.String({ minLength: 1 }),
    expression: Type.String({ minLength: 1 }),
    scope_name: Type.String({ minLength: 1, description: 'Scope name requested by the client' }),
    description: Type.Optional(
      Type.String({
        description:
          "Description shown to the user when consenting. If left empty, the user won't be informed.",
      }),
    ),
  },
  { ref: 'ScopeMappingRequest', description: 'ScopeMapping Serializer' },
)

export type ScopeMappingRequest = Static<typeof ScopeMappingRequestSchema>

export const ServerLogRequestSchema = Type.Object(
  { message: Type.String({ minLength: 1 }) },
  {
    ref: 'ServerLogRequest',
    description: "Base serializer class which doesn't implement create/update methods",
  },
)

export type ServerLogRequest = Static<typeof ServerLogRequestSchema>

export const ServiceConnectionStateSchema = Type.Object(
  { healthy: Type.Boolean({ readOnly: true }), version: Type.String({ readOnly: true }) },
  { ref: 'ServiceConnectionState', description: 'Serializer for Service connection state' },
)

export type ServiceConnectionState = Static<typeof ServiceConnectionStateSchema>

export const UserSelfGroupsSchema = Type.Object(
  { name: Type.String({ readOnly: true }), pk: Type.String({ readOnly: true }) },
  { ref: 'UserSelfGroups' },
)

export type UserSelfGroups = Static<typeof UserSelfGroupsSchema>

export const UserSelfRolesSchema = Type.Object(
  { name: Type.String({ readOnly: true }), pk: Type.String({ readOnly: true }) },
  { ref: 'UserSelfRoles' },
)

export type UserSelfRoles = Static<typeof UserSelfRolesSchema>

export const UserSelfSchema = Type.Object(
  {
    pk: Type.Integer({ readOnly: true }),
    username: Type.String({
      pattern: '^[\\w.@+-]+$',
      maxLength: 150,
      description: 'Required. 150 characters or fewer. Letters, digits and @/./+/-/_ only.',
    }),
    name: Type.String({ description: "User's display name." }),
    is_active: Type.Boolean({
      description:
        'Designates whether this user should be treated as active. Unselect this instead of deleting accounts.',
      readOnly: true,
    }),
    is_superuser: Type.Boolean({ readOnly: true }),
    is_current: Type.Boolean({
      description: 'Return whether this user owns the current browser session.',
      readOnly: true,
    }),
    groups: Type.Array(UserSelfGroupsSchema, { readOnly: true }),
    roles: Type.Array(UserSelfRolesSchema, { readOnly: true }),
    email: Type.Optional(Type.String({ format: 'email', maxLength: 254 })),
    avatar: Type.String({
      description: "User's avatar, either a http/https URL or a data URI",
      readOnly: true,
    }),
    uid: Type.String({ readOnly: true }),
    settings: Type.Record(Type.String(), Type.Any(), {
      description: 'Get user settings with brand and group settings applied',
      readOnly: true,
    }),
    type: Type.Optional(UserTypeEnumSchema),
    system_permissions: Type.Array(Type.String(), {
      description: 'Get all system permissions assigned to the user',
      readOnly: true,
    }),
  },
  {
    ref: 'UserSelf',
    description: 'User Serializer for information a user can retrieve about themselves',
  },
)

export type UserSelf = Static<typeof UserSelfSchema>

export const SessionUserSchema = Type.Object(
  {
    user: UserSelfSchema,
    original: Type.Optional(UserSelfSchema),
    users: Type.Array(UserSelfSchema),
  },
  {
    ref: 'SessionUser',
    description:
      'Response for the /user/me endpoint, returns the currently active user (as `user` property)\nand, if this user is being impersonated, the original user in the `original` property.',
  },
)

export type SessionUser = Static<typeof SessionUserSchema>

export const SettingsSchema = Type.Object(
  {
    avatars: Type.Optional(
      Type.String({ description: 'Configure how authentik should show avatars for users.' }),
    ),
    base_url: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Configure the base URL under which this authentik instance is reachable, e.g. https://authentik.company',
      }),
    ),
    default_user_change_name: Type.Optional(
      Type.Boolean({ description: 'Enable the ability for users to change their name.' }),
    ),
    default_user_change_email: Type.Optional(
      Type.Boolean({ description: 'Enable the ability for users to change their email address.' }),
    ),
    default_user_change_username: Type.Optional(
      Type.Boolean({ description: 'Enable the ability for users to change their username.' }),
    ),
    event_retention: Type.Optional(
      Type.String({
        description:
          'Events will be deleted after this duration.(Format: weeks=3;days=2;hours=3,seconds=2).',
      }),
    ),
    reputation_lower_limit: Type.Optional(
      Type.Integer({
        minimum: -2147483648,
        maximum: 0,
        description: 'Reputation cannot decrease lower than this value. Zero or negative.',
      }),
    ),
    reputation_upper_limit: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 2147483647,
        description: 'Reputation cannot increase higher than this value. Zero or positive.',
      }),
    ),
    footer_links: Type.Optional(Type.Any()),
    gdpr_compliance: Type.Optional(
      Type.Boolean({
        description:
          "When enabled, all the events caused by a user will be deleted upon the user's deletion.",
      }),
    ),
    impersonation: Type.Optional(
      Type.Boolean({ description: 'Globally enable/disable impersonation.' }),
    ),
    impersonation_require_reason: Type.Optional(
      Type.Boolean({
        description: 'Require administrators to provide a reason for impersonating a user.',
      }),
    ),
    default_token_duration: Type.Optional(Type.String({ description: 'Default token duration' })),
    default_token_length: Type.Optional(
      Type.Integer({ minimum: 1, maximum: 2147483647, description: 'Default token length' }),
    ),
    pagination_default_page_size: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 2147483647,
        description: 'Default page size for API responses, if no size was requested.',
      }),
    ),
    pagination_max_page_size: Type.Optional(
      Type.Integer({ minimum: 0, maximum: 2147483647, description: 'Maximum page size' }),
    ),
    flags: Type.Object({
      core_default_app_access: Type.Boolean({
        description: 'Applications with no policies bound can be accessed by any user.',
      }),
      enterprise_audit_include_expanded_diff: Type.Boolean({
        description:
          'Include additional information in audit logs, may incur a performance penalty.',
      }),
      flows_continuous_login: Type.Boolean({
        description: 'Upon successful authentication, re-start authentication in other open tabs.',
      }),
      rbac_custom_permissions: Type.Boolean({
        description:
          'Let permission checks decide API access. While enabled, every API request costs an additional database query.',
      }),
    }),
  },
  { ref: 'Settings', description: 'Settings Serializer' },
)

export type Settings = Static<typeof SettingsSchema>

export const SettingsRequestSchema = Type.Object(
  {
    avatars: Type.Optional(
      Type.String({
        minLength: 1,
        description: 'Configure how authentik should show avatars for users.',
      }),
    ),
    base_url: Type.Optional(
      Type.String({
        format: 'uri',
        minLength: 1,
        description:
          'Configure the base URL under which this authentik instance is reachable, e.g. https://authentik.company',
      }),
    ),
    default_user_change_name: Type.Optional(
      Type.Boolean({ description: 'Enable the ability for users to change their name.' }),
    ),
    default_user_change_email: Type.Optional(
      Type.Boolean({ description: 'Enable the ability for users to change their email address.' }),
    ),
    default_user_change_username: Type.Optional(
      Type.Boolean({ description: 'Enable the ability for users to change their username.' }),
    ),
    event_retention: Type.Optional(
      Type.String({
        minLength: 1,
        description:
          'Events will be deleted after this duration.(Format: weeks=3;days=2;hours=3,seconds=2).',
      }),
    ),
    reputation_lower_limit: Type.Optional(
      Type.Integer({
        minimum: -2147483648,
        maximum: 0,
        description: 'Reputation cannot decrease lower than this value. Zero or negative.',
      }),
    ),
    reputation_upper_limit: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 2147483647,
        description: 'Reputation cannot increase higher than this value. Zero or positive.',
      }),
    ),
    footer_links: Type.Optional(Type.Any()),
    gdpr_compliance: Type.Optional(
      Type.Boolean({
        description:
          "When enabled, all the events caused by a user will be deleted upon the user's deletion.",
      }),
    ),
    impersonation: Type.Optional(
      Type.Boolean({ description: 'Globally enable/disable impersonation.' }),
    ),
    impersonation_require_reason: Type.Optional(
      Type.Boolean({
        description: 'Require administrators to provide a reason for impersonating a user.',
      }),
    ),
    default_token_duration: Type.Optional(
      Type.String({ minLength: 1, description: 'Default token duration' }),
    ),
    default_token_length: Type.Optional(
      Type.Integer({ minimum: 1, maximum: 2147483647, description: 'Default token length' }),
    ),
    pagination_default_page_size: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 2147483647,
        description: 'Default page size for API responses, if no size was requested.',
      }),
    ),
    pagination_max_page_size: Type.Optional(
      Type.Integer({ minimum: 0, maximum: 2147483647, description: 'Maximum page size' }),
    ),
    flags: Type.Object({
      core_default_app_access: Type.Boolean({
        description: 'Applications with no policies bound can be accessed by any user.',
      }),
      enterprise_audit_include_expanded_diff: Type.Boolean({
        description:
          'Include additional information in audit logs, may incur a performance penalty.',
      }),
      flows_continuous_login: Type.Boolean({
        description: 'Upon successful authentication, re-start authentication in other open tabs.',
      }),
      rbac_custom_permissions: Type.Boolean({
        description:
          'Let permission checks decide API access. While enabled, every API request costs an additional database query.',
      }),
    }),
  },
  { ref: 'SettingsRequest', description: 'Settings Serializer' },
)

export type SettingsRequest = Static<typeof SettingsRequestSchema>

export const SourceStageRequestSchema = Type.Object(
  {
    name: Type.String({ minLength: 1 }),
    source: Type.String({ format: 'uuid' }),
    resume_timeout: Type.Optional(
      Type.String({
        minLength: 1,
        description:
          'Amount of time a user can take to return from the source to continue the flow (Format: hours=-1;minutes=-2;seconds=-3)',
      }),
    ),
    resume_on_match_failures: Type.Optional(
      Type.Array(ResumeOnMatchFailuresEnumSchema, {
        description: 'Source matching failure reasons for which the flow should resume.',
      }),
    ),
  },
  { ref: 'SourceStageRequest', description: 'SourceStage Serializer' },
)

export type SourceStageRequest = Static<typeof SourceStageRequestSchema>

export const StaticDeviceRequestSchema = Type.Object(
  {
    name: Type.String({
      minLength: 1,
      maxLength: 64,
      description: 'The human-readable name of this device.',
    }),
  },
  { ref: 'StaticDeviceRequest', description: 'Serializer for static authenticator devices' },
)

export type StaticDeviceRequest = Static<typeof StaticDeviceRequestSchema>

export const SyncObjectModelEnumSchema = Type.Union(
  [Type.Literal('authentik.core.models.User'), Type.Literal('authentik.core.models.Group')],
  { ref: 'SyncObjectModelEnum' },
)

export type SyncObjectModelEnum = Static<typeof SyncObjectModelEnumSchema>

export const SyncObjectRequestSchema = Type.Object(
  {
    sync_object_model: SyncObjectModelEnumSchema,
    sync_object_id: Type.String({ minLength: 1 }),
    override_dry_run: Type.Optional(Type.Boolean({ default: false })),
  },
  { ref: 'SyncObjectRequest', description: 'Sync object serializer' },
)

export type SyncObjectRequest = Static<typeof SyncObjectRequestSchema>

export const SyncObjectResultSchema = Type.Object(
  { messages: Type.Array(LogEventSchema, { readOnly: true }) },
  { ref: 'SyncObjectResult', description: 'Result of a single object sync' },
)

export type SyncObjectResult = Static<typeof SyncObjectResultSchema>

export const SyncStatusSchema = Type.Object(
  {
    is_running: Type.Boolean(),
    last_successful_sync: Type.Optional(Type.String({ format: 'date-time' })),
    last_sync_status: Type.Optional(TaskAggregatedStatusEnumSchema),
  },
  { ref: 'SyncStatus', description: 'Provider/source sync status' },
)

export type SyncStatus = Static<typeof SyncStatusSchema>

export const SystemInfoSchema = Type.Object(
  {
    http_headers: Type.Record(Type.String(), Type.String(), {
      description: 'Get HTTP Request headers',
      readOnly: true,
    }),
    http_host: Type.String({ description: 'Get HTTP host', readOnly: true }),
    http_is_secure: Type.Boolean({ description: 'Get HTTP Secure flag', readOnly: true }),
    runtime: Type.Object(
      {
        python_version: Type.String(),
        environment: Type.String(),
        architecture: Type.String(),
        platform: Type.String(),
        uname: Type.String(),
        openssl_version: Type.String(),
        openssl_fips_enabled: Type.Union([Type.Boolean(), Type.Null()]),
        authentik_version: Type.String(),
      },
      { description: 'Get versions', readOnly: true },
    ),
    brand: Type.String({ description: 'Currently active brand', readOnly: true }),
    server_time: Type.String({
      format: 'date-time',
      description: 'Current server time',
      readOnly: true,
    }),
    embedded_outpost_disabled: Type.Boolean({
      description: 'Whether the embedded outpost is disabled',
      readOnly: true,
    }),
    embedded_outpost_host: Type.String({
      description: 'Get the FQDN configured on the embedded outpost',
      readOnly: true,
    }),
    base_url: Type.String({
      description: 'Configured external base URL. Can be empty',
      readOnly: true,
    }),
    postgresql: Type.Union([
      Type.Object(
        {
          version: Type.String(),
          jit: Type.String(),
          jit_source: Type.String(),
          ssl: Type.Boolean(),
          ssl_version: Type.Union([Type.String(), Type.Null()]),
          ssl_cipher: Type.Union([Type.String(), Type.Null()]),
        },
        {
          description: "PostgreSQL information for this request's database connection",
          readOnly: true,
        },
      ),
      Type.Null(),
    ]),
  },
  { ref: 'SystemInfo', description: 'Get system information.' },
)

export type SystemInfo = Static<typeof SystemInfoSchema>

export const TOTPDeviceRequestSchema = Type.Object(
  {
    name: Type.String({
      minLength: 1,
      maxLength: 64,
      description: 'The human-readable name of this device.',
    }),
  },
  { ref: 'TOTPDeviceRequest', description: 'Serializer for totp authenticator devices' },
)

export type TOTPDeviceRequest = Static<typeof TOTPDeviceRequestSchema>

export const TelegramAuthRequestSchema = Type.Object(
  {
    id: Type.Integer(),
    first_name: Type.Optional(Type.String({ minLength: 1, maxLength: 255 })),
    last_name: Type.Optional(Type.String({ minLength: 1, maxLength: 255 })),
    username: Type.Optional(Type.String({ minLength: 1, maxLength: 255 })),
    photo_url: Type.Optional(Type.String({ format: 'uri', minLength: 1 })),
    auth_date: Type.Integer(),
    hash: Type.String({ minLength: 1, maxLength: 64 }),
  },
  { ref: 'TelegramAuthRequest' },
)

export type TelegramAuthRequest = Static<typeof TelegramAuthRequestSchema>

export const TelegramSourcePropertyMappingRequestSchema = Type.Object(
  {
    managed: Type.Optional(
      Type.Union([
        Type.String({
          minLength: 1,
          description:
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
        }),
        Type.Null(),
      ]),
    ),
    name: Type.String({ minLength: 1 }),
    expression: Type.String({ minLength: 1 }),
  },
  {
    ref: 'TelegramSourcePropertyMappingRequest',
    description: 'TelegramSourcePropertyMapping Serializer',
  },
)

export type TelegramSourcePropertyMappingRequest = Static<
  typeof TelegramSourcePropertyMappingRequestSchema
>

export const TelegramSourceRequestSchema = Type.Object(
  {
    name: Type.String({ minLength: 1, description: "Source's display Name." }),
    slug: Type.String({
      pattern: '^[-a-zA-Z0-9_]+$',
      minLength: 1,
      description: 'Internal source name, used in URLs.',
    }),
    enabled: Type.Optional(Type.Boolean()),
    promoted: Type.Optional(
      Type.Boolean({
        description:
          'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
      }),
    ),
    authentication_flow: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'Flow to use when authenticating existing users.',
        }),
        Type.Null(),
      ]),
    ),
    enrollment_flow: Type.Optional(
      Type.Union([
        Type.String({ format: 'uuid', description: 'Flow to use when enrolling new users.' }),
        Type.Null(),
      ]),
    ),
    user_property_mappings: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
    group_property_mappings: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
    policy_engine_mode: Type.Optional(PolicyEngineModeSchema),
    user_matching_mode: Type.Optional(UserMatchingModeEnumSchema),
    user_path_template: Type.Optional(Type.String({ minLength: 1 })),
    icon: Type.Optional(Type.String()),
    bot_username: Type.String({ minLength: 1, description: 'Telegram bot username' }),
    bot_token: Type.String({ minLength: 1, description: 'Telegram bot token', writeOnly: true }),
    request_message_access: Type.Optional(
      Type.Boolean({ description: 'Request access to send messages from your bot.' }),
    ),
    pre_authentication_flow: Type.String({
      format: 'uuid',
      description: 'Flow used before authentication.',
    }),
  },
  { ref: 'TelegramSourceRequest', description: 'Source Serializer' },
)

export type TelegramSourceRequest = Static<typeof TelegramSourceRequestSchema>

export const TokenRequestSchema = Type.Object(
  {
    managed: Type.Optional(
      Type.Union([
        Type.String({
          minLength: 1,
          description:
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
        }),
        Type.Null(),
      ]),
    ),
    identifier: Type.String({ pattern: '^[-a-zA-Z0-9_]+$', minLength: 1, maxLength: 255 }),
    intent: Type.Optional(IntentEnumSchema),
    user: Type.Optional(Type.Integer()),
    description: Type.Optional(Type.String()),
    expires: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    expiring: Type.Optional(Type.Boolean()),
  },
  { ref: 'TokenRequest', description: 'Token Serializer' },
)

export type TokenRequest = Static<typeof TokenRequestSchema>

export const TokenSetKeyRequestSchema = Type.Object(
  { key: Type.String({ minLength: 1 }) },
  { ref: 'TokenSetKeyRequest', description: "Set token's key" },
)

export type TokenSetKeyRequest = Static<typeof TokenSetKeyRequestSchema>

export const TokenViewSchema = Type.Object(
  { key: Type.String({ readOnly: true }) },
  { ref: 'TokenView', description: "Show token's current key" },
)

export type TokenView = Static<typeof TokenViewSchema>

export const WSFederationProviderRequestSchema = Type.Object(
  {
    name: Type.String({ minLength: 1 }),
    authentication_flow: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description:
            'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
        }),
        Type.Null(),
      ]),
    ),
    authorization_flow: Type.String({
      format: 'uuid',
      description: 'Flow used when authorizing this provider.',
    }),
    invalidation_flow: Type.String({
      format: 'uuid',
      description: 'Flow used ending the session from a provider.',
    }),
    property_mappings: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
    reply_url: Type.String({ format: 'uri', minLength: 1 }),
    wtrealm: Type.String({ minLength: 1 }),
    assertion_valid_not_before: Type.Optional(
      Type.String({
        minLength: 1,
        description:
          'Assertion valid not before current time + this value (Format: hours=-1;minutes=-2;seconds=-3).',
      }),
    ),
    assertion_valid_not_on_or_after: Type.Optional(
      Type.String({
        minLength: 1,
        description:
          'Assertion not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
      }),
    ),
    session_valid_not_on_or_after: Type.Optional(
      Type.String({
        minLength: 1,
        description:
          'Session not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
      }),
    ),
    name_id_mapping: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description:
            'Configure how the NameID value will be created. When left empty, the NameIDPolicy of the incoming request will be considered',
        }),
        Type.Null(),
      ]),
    ),
    authn_context_class_ref_mapping: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description:
            'Configure how the AuthnContextClassRef value will be created. When left empty, the AuthnContextClassRef will be set based on which authentication methods the user used to authenticate.',
        }),
        Type.Null(),
      ]),
    ),
    saml_version: Type.Optional(WSFedSAMLVersionEnumSchema),
    digest_algorithm: Type.Optional(DigestAlgorithmEnumSchema),
    signature_algorithm: Type.Optional(SignatureAlgorithmEnumSchema),
    signing_kp: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'Keypair used to sign outgoing Responses going to the Service Provider.',
        }),
        Type.Null(),
      ]),
    ),
    encryption_kp: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description:
            'When selected, incoming assertions are encrypted by the IdP using the public key of the encryption keypair. The assertion is decrypted by the SP using the the private key.',
        }),
        Type.Null(),
      ]),
    ),
    encryption_algorithm: Type.Optional(EncryptionAlgorithmEnumSchema),
    sign_assertion: Type.Optional(Type.Boolean()),
    sign_logout_request: Type.Optional(Type.Boolean()),
    default_name_id_policy: Type.Optional(SAMLNameIDPolicyEnumSchema),
  },
  { ref: 'WSFederationProviderRequest', description: 'WSFederationProvider Serializer' },
)

export type WSFederationProviderRequest = Static<typeof WSFederationProviderRequestSchema>

export const ModelRequestSchema = Type.Union(
  [
    Type.Intersect([
      GoogleWorkspaceProviderRequestSchema,
      Type.Object({
        provider_model: Type.Literal(
          'authentik_providers_google_workspace.googleworkspaceprovider',
        ),
      }),
    ]),
    Type.Intersect([
      LDAPProviderRequestSchema,
      Type.Object({ provider_model: Type.Literal('authentik_providers_ldap.ldapprovider') }),
    ]),
    Type.Intersect([
      MicrosoftEntraProviderRequestSchema,
      Type.Object({
        provider_model: Type.Literal('authentik_providers_microsoft_entra.microsoftentraprovider'),
      }),
    ]),
    Type.Intersect([
      OAuth2ProviderRequestSchema,
      Type.Object({ provider_model: Type.Literal('authentik_providers_oauth2.oauth2provider') }),
    ]),
    Type.Intersect([
      ProxyProviderRequestSchema,
      Type.Object({ provider_model: Type.Literal('authentik_providers_proxy.proxyprovider') }),
    ]),
    Type.Intersect([
      RACProviderRequestSchema,
      Type.Object({ provider_model: Type.Literal('authentik_providers_rac.racprovider') }),
    ]),
    Type.Intersect([
      RadiusProviderRequestSchema,
      Type.Object({ provider_model: Type.Literal('authentik_providers_radius.radiusprovider') }),
    ]),
    Type.Intersect([
      SAMLProviderRequestSchema,
      Type.Object({ provider_model: Type.Literal('authentik_providers_saml.samlprovider') }),
    ]),
    Type.Intersect([
      SCIMProviderRequestSchema,
      Type.Object({ provider_model: Type.Literal('authentik_providers_scim.scimprovider') }),
    ]),
    Type.Intersect([
      SSFProviderRequestSchema,
      Type.Object({ provider_model: Type.Literal('authentik_providers_ssf.ssfprovider') }),
    ]),
    Type.Intersect([
      WSFederationProviderRequestSchema,
      Type.Object({
        provider_model: Type.Literal('authentik_providers_ws_federation.wsfederationprovider'),
      }),
    ]),
  ],
  { ref: 'modelRequest' },
)

export type ModelRequest = Static<typeof ModelRequestSchema>

export const TransactionPolicyBindingRequestSchema = Type.Object(
  {
    policy: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
    group: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
    user: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    negate: Type.Optional(
      Type.Boolean({ description: 'Negates the outcome of the policy. Messages are unaffected.' }),
    ),
    enabled: Type.Optional(Type.Boolean()),
    dry_run: Type.Optional(
      Type.Boolean({ description: 'Execute the policy but ignore its result.' }),
    ),
    order: Type.Integer({ minimum: -2147483648, maximum: 2147483647 }),
    timeout: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 2147483647,
        description: 'Timeout after which Policy execution is terminated.',
      }),
    ),
    failure_result: Type.Optional(
      Type.Boolean({ description: 'Result if the Policy execution fails.' }),
    ),
  },
  {
    ref: 'TransactionPolicyBindingRequest',
    description:
      'PolicyBindingSerializer which does not require target as target is set implicitly',
  },
)

export type TransactionPolicyBindingRequest = Static<typeof TransactionPolicyBindingRequestSchema>

export const TransactionApplicationRequestSchema = Type.Object(
  {
    app: ApplicationRequestSchema,
    provider_model: ProviderModelEnumSchema,
    provider: ModelRequestSchema,
    policy_bindings: Type.Optional(Type.Array(TransactionPolicyBindingRequestSchema)),
  },
  {
    ref: 'TransactionApplicationRequest',
    description: 'Serializer for creating a provider and an application in one transaction',
  },
)

export type TransactionApplicationRequest = Static<typeof TransactionApplicationRequestSchema>

export const TransactionApplicationResponseSchema = Type.Object(
  { applied: Type.Boolean(), logs: Type.Array(Type.String()) },
  { ref: 'TransactionApplicationResponse', description: 'Transactional creation response' },
)

export type TransactionApplicationResponse = Static<typeof TransactionApplicationResponseSchema>

export const TypeCreateSchema = Type.Object(
  {
    name: Type.String(),
    description: Type.String(),
    component: Type.String(),
    model_name: Type.String(),
    icon_url: Type.Optional(Type.String()),
    icon_themed_urls: Type.Optional(Type.Union([ThemedUrlsSchema, Type.Null()])),
    requires_enterprise: Type.Optional(Type.Boolean({ default: false })),
    deprecated: Type.Optional(Type.Boolean({ default: false })),
  },
  { ref: 'TypeCreate', description: 'Types of an object that can be created' },
)

export type TypeCreate = Static<typeof TypeCreateSchema>

export const UniquePasswordPolicyRequestSchema = Type.Object(
  {
    name: Type.String({ minLength: 1 }),
    execution_logging: Type.Optional(
      Type.Boolean({
        description:
          'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
      }),
    ),
    password_field: Type.Optional(
      Type.String({
        minLength: 1,
        description: 'Field key to check, field keys defined in Prompt stages are available.',
      }),
    ),
    num_historical_passwords: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 2147483647,
        description: 'Number of passwords to check against.',
      }),
    ),
  },
  { ref: 'UniquePasswordPolicyRequest', description: 'Password Uniqueness Policy Serializer' },
)

export type UniquePasswordPolicyRequest = Static<typeof UniquePasswordPolicyRequestSchema>

export const UpdateVersionReasonSchema = Type.Union(
  [
    Type.Literal('bugfix'),
    Type.Literal('feature'),
    Type.Literal('security'),
    Type.Literal('other'),
  ],
  { ref: 'UpdateVersionReason', description: 'Reason why an authentik update was released' },
)

export type UpdateVersionReason = Static<typeof UpdateVersionReasonSchema>

export const UpdateVersionInfoSchema = Type.Object(
  {
    version: Type.String(),
    changelog: Type.String(),
    changelog_url: Type.String({ format: 'uri', minLength: 1, maxLength: 2083 }),
    reason: UpdateVersionReasonSchema,
    valid: Type.Optional(Type.Boolean({ default: true })),
  },
  { ref: 'UpdateVersionInfo' },
)

export type UpdateVersionInfo = Static<typeof UpdateVersionInfoSchema>

export const UsageEnumSchema = Type.Literal('media', { ref: 'UsageEnum' })

export type UsageEnum = Static<typeof UsageEnumSchema>

export const UsedByActionEnumSchema = Type.Union(
  [
    Type.Literal('cascade'),
    Type.Literal('cascade_many'),
    Type.Literal('set_null'),
    Type.Literal('set_default'),
    Type.Literal('left_dangling'),
  ],
  { ref: 'UsedByActionEnum' },
)

export type UsedByActionEnum = Static<typeof UsedByActionEnumSchema>

export const UsedBySchema = Type.Object(
  {
    app: Type.String(),
    model_name: Type.String(),
    pk: Type.String(),
    name: Type.String(),
    action: UsedByActionEnumSchema,
  },
  { ref: 'UsedBy', description: 'A list of all objects referencing the queried object' },
)

export type UsedBy = Static<typeof UsedBySchema>

export const UserAccountLockdownRequestSchema = Type.Object(
  {
    user: Type.Optional(
      Type.Union([
        Type.Integer({
          description: 'User to lock. If omitted, locks the current user (self-service).',
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'UserAccountLockdownRequest',
    description: 'Choose the target account before starting the lockdown flow.',
  },
)

export type UserAccountLockdownRequest = Static<typeof UserAccountLockdownRequestSchema>

export const UserAccountRequestSchema = Type.Object(
  { pk: Type.Integer() },
  { ref: 'UserAccountRequest', description: 'Account adding/removing operations' },
)

export type UserAccountRequest = Static<typeof UserAccountRequestSchema>

export const UserAccountSerializerForRoleRequestSchema = Type.Object(
  { pk: Type.Integer() },
  { ref: 'UserAccountSerializerForRoleRequest', description: 'Account adding/removing operations' },
)

export type UserAccountSerializerForRoleRequest = Static<
  typeof UserAccountSerializerForRoleRequestSchema
>

export const UserDeleteStageRequestSchema = Type.Object(
  { name: Type.String({ minLength: 1 }) },
  { ref: 'UserDeleteStageRequest', description: 'UserDeleteStage Serializer' },
)

export type UserDeleteStageRequest = Static<typeof UserDeleteStageRequestSchema>

export const UserExpirationRuleUserSchema = Type.Object(
  {
    pk: Type.Integer({ readOnly: true }),
    username: Type.String({ readOnly: true }),
    name: Type.String({ readOnly: true }),
  },
  {
    ref: 'UserExpirationRuleUser',
    description: "Base serializer class which doesn't implement create/update methods",
  },
)

export type UserExpirationRuleUser = Static<typeof UserExpirationRuleUserSchema>

export const UserExpirationRulePendingPreviewSchema = Type.Object(
  {
    id: Type.String({ format: 'uuid', readOnly: true }),
    user: UserExpirationRuleUserSchema,
    previous_action: OffboardingActionEnumSchema,
    action: Type.Union([OffboardingActionEnumSchema, Type.Null()]),
    previous_scheduled_at: Type.String({ format: 'date-time', readOnly: true }),
    scheduled_at: Type.Union([Type.String({ format: 'date-time', readOnly: true }), Type.Null()]),
    previous_revoke_sessions: Type.Boolean({ readOnly: true }),
    revoke_sessions: Type.Union([Type.Boolean({ readOnly: true }), Type.Null()]),
    previous_revoke_tokens: Type.Boolean({ readOnly: true }),
    revoke_tokens: Type.Union([Type.Boolean({ readOnly: true }), Type.Null()]),
  },
  {
    ref: 'UserExpirationRulePendingPreview',
    description: "Base serializer class which doesn't implement create/update methods",
  },
)

export type UserExpirationRulePendingPreview = Static<typeof UserExpirationRulePendingPreviewSchema>

export const UserExpirationRulePendingPreviewGroupSchema = Type.Object(
  {
    count: Type.Integer({ readOnly: true }),
    offboardings: Type.Array(UserExpirationRulePendingPreviewSchema, { readOnly: true }),
  },
  {
    ref: 'UserExpirationRulePendingPreviewGroup',
    description: "Base serializer class which doesn't implement create/update methods",
  },
)

export type UserExpirationRulePendingPreviewGroup = Static<
  typeof UserExpirationRulePendingPreviewGroupSchema
>

export const UserExpirationRulePreviewSchema = Type.Object(
  {
    count: Type.Integer({ readOnly: true }),
    users: Type.Array(UserExpirationRuleUserSchema, { readOnly: true }),
    updated: UserExpirationRulePendingPreviewGroupSchema,
    taken_over: UserExpirationRulePendingPreviewGroupSchema,
    removed: UserExpirationRulePendingPreviewGroupSchema,
  },
  {
    ref: 'UserExpirationRulePreview',
    description: "Base serializer class which doesn't implement create/update methods",
  },
)

export type UserExpirationRulePreview = Static<typeof UserExpirationRulePreviewSchema>

export const UserExpirationRuleRequestSchema = Type.Object(
  {
    pk: Type.Optional(Type.String({ format: 'uuid' })),
    name: Type.String({ minLength: 1 }),
    enabled: Type.Optional(Type.Boolean()),
    activity_basis: Type.Optional(ActivityBasisEnumSchema),
    group: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description:
            'Only expire members of this group (including descendant groups). Leave empty to apply to every user.',
        }),
        Type.Null(),
      ]),
    ),
    user_types: Type.Optional(
      Type.Array(UserTypeEnumSchema, {
        description: 'Only expire users of these types. Service accounts are excluded by default.',
      }),
    ),
    inactivity_duration: Type.Optional(
      Type.String({
        minLength: 1,
        description: 'How long a user may be inactive before they are expired.',
      }),
    ),
    action: Type.Optional(OffboardingActionEnumSchema),
    revoke_sessions: Type.Optional(Type.Boolean()),
    revoke_tokens: Type.Optional(Type.Boolean()),
    warn_before: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Schedule the offboarding and notify the user this long before they expire. Leave empty to expire users without warning.',
        }),
        Type.Null(),
      ]),
    ),
    notification_transports: Type.Optional(
      Type.Array(Type.String({ format: 'uuid' }), {
        description:
          'Select which transports should be used to warn the user. If none are selected, the notification will only be shown in the authentik UI.',
      }),
    ),
    exclude_superusers: Type.Optional(
      Type.Boolean({ description: 'Never expire members of a superuser group.' }),
    ),
    policy_engine_mode: Type.Optional(PolicyEngineModeSchema),
  },
  {
    ref: 'UserExpirationRuleRequest',
    description:
      'Mixin to validate that a valid enterprise license\nexists before allowing to save the object',
  },
)

export type UserExpirationRuleRequest = Static<typeof UserExpirationRuleRequestSchema>

export const UserKerberosSourceConnectionRequestSchema = Type.Object(
  { source: Type.String({ format: 'uuid' }), identifier: Type.String({ minLength: 1 }) },
  { ref: 'UserKerberosSourceConnectionRequest', description: 'User source connection' },
)

export type UserKerberosSourceConnectionRequest = Static<
  typeof UserKerberosSourceConnectionRequestSchema
>

export const UserLDAPSourceConnectionRequestSchema = Type.Object(
  { source: Type.String({ format: 'uuid' }), identifier: Type.String({ minLength: 1 }) },
  { ref: 'UserLDAPSourceConnectionRequest', description: 'User source connection' },
)

export type UserLDAPSourceConnectionRequest = Static<typeof UserLDAPSourceConnectionRequestSchema>

export const UserLoginStageRequestSchema = Type.Object(
  {
    name: Type.String({ minLength: 1 }),
    session_duration: Type.Optional(
      Type.String({
        minLength: 1,
        description:
          'Determines how long a session lasts. Default of 0 means that the sessions lasts until the browser is closed. (Format: hours=-1;minutes=-2;seconds=-3)',
      }),
    ),
    terminate_other_sessions: Type.Optional(
      Type.Boolean({ description: 'Terminate all other sessions of the user logging in.' }),
    ),
    remember_me_offset: Type.Optional(
      Type.String({
        minLength: 1,
        description:
          'Offset the session will be extended by when the user picks the remember me option. Default of 0 means that the remember me option will not be shown. (Format: hours=-1;minutes=-2;seconds=-3)',
      }),
    ),
    network_binding: Type.Optional(NetworkBindingEnumSchema),
    geoip_binding: Type.Optional(GeoipBindingEnumSchema),
    remember_device: Type.Optional(
      Type.String({
        minLength: 1,
        description:
          'When set to a non-zero value, authentik will save a cookie with a longer expiry,to remember the device the user is logging in from. (Format: hours=-1;minutes=-2;seconds=-3)',
      }),
    ),
  },
  { ref: 'UserLoginStageRequest', description: 'UserLoginStage Serializer' },
)

export type UserLoginStageRequest = Static<typeof UserLoginStageRequestSchema>

export const UserLogoutStageRequestSchema = Type.Object(
  { name: Type.String({ minLength: 1 }) },
  { ref: 'UserLogoutStageRequest', description: 'UserLogoutStage Serializer' },
)

export type UserLogoutStageRequest = Static<typeof UserLogoutStageRequestSchema>

export const UserOAuthSourceConnectionRequestSchema = Type.Object(
  {
    source: Type.String({ format: 'uuid' }),
    identifier: Type.String({ minLength: 1 }),
    access_token: Type.Optional(Type.Union([Type.String({ writeOnly: true }), Type.Null()])),
    expires: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { ref: 'UserOAuthSourceConnectionRequest', description: 'User source connection' },
)

export type UserOAuthSourceConnectionRequest = Static<typeof UserOAuthSourceConnectionRequestSchema>

export const UserOffboardingRequestSchema = Type.Object(
  {
    user: Type.Integer(),
    scheduled_at: Type.String({
      format: 'date-time',
      description: 'Absolute time at which the offboarding action is executed.',
    }),
    action: Type.Optional(OffboardingActionEnumSchema),
    revoke_sessions: Type.Optional(
      Type.Boolean({ description: "Revoke all of the user's sessions when offboarding." }),
    ),
    revoke_tokens: Type.Optional(
      Type.Boolean({ description: "Revoke all of the user's tokens when offboarding." }),
    ),
  },
  {
    ref: 'UserOffboardingRequest',
    description:
      'Mixin to validate that a valid enterprise license\nexists before allowing to save the object',
  },
)

export type UserOffboardingRequest = Static<typeof UserOffboardingRequestSchema>

export const UserPasswordHashSetRequestSchema = Type.Object(
  {
    password: Type.String({ minLength: 1 }),
    override: Type.Optional(
      Type.Boolean({
        description:
          "Import a valid password hash even when its parameters do not match authentik's current password hashing settings.",
        default: false,
      }),
    ),
  },
  {
    ref: 'UserPasswordHashSetRequest',
    description: "Payload to set a users' password hash directly",
  },
)

export type UserPasswordHashSetRequest = Static<typeof UserPasswordHashSetRequestSchema>

export const UserPasswordSetRequestSchema = Type.Object(
  { password: Type.String({ minLength: 1 }) },
  { ref: 'UserPasswordSetRequest', description: "Payload to set a users' password directly" },
)

export type UserPasswordSetRequest = Static<typeof UserPasswordSetRequestSchema>

export const UserPathSchema = Type.Object(
  { paths: Type.Array(Type.String(), { readOnly: true }) },
  { ref: 'UserPath' },
)

export type UserPath = Static<typeof UserPathSchema>

export const UserPlexSourceConnectionRequestSchema = Type.Object(
  {
    source: Type.String({ format: 'uuid' }),
    identifier: Type.String({ minLength: 1 }),
    plex_token: Type.String({ minLength: 1, writeOnly: true }),
  },
  { ref: 'UserPlexSourceConnectionRequest', description: 'User source connection' },
)

export type UserPlexSourceConnectionRequest = Static<typeof UserPlexSourceConnectionRequestSchema>

export const UserRecoveryEmailRequestSchema = Type.Object(
  {
    token_duration: Type.Optional(Type.String({ minLength: 1 })),
    email_stage: Type.String({ format: 'uuid' }),
  },
  { ref: 'UserRecoveryEmailRequest', description: 'Payload to create and email a recovery link' },
)

export type UserRecoveryEmailRequest = Static<typeof UserRecoveryEmailRequestSchema>

export const UserRecoveryLinkRequestSchema = Type.Object(
  { token_duration: Type.Optional(Type.String({ minLength: 1 })) },
  { ref: 'UserRecoveryLinkRequest', description: 'Payload to create a recovery link' },
)

export type UserRecoveryLinkRequest = Static<typeof UserRecoveryLinkRequestSchema>

export const UserRequestSchema = Type.Object(
  {
    username: Type.String({ minLength: 1, maxLength: 150 }),
    name: Type.String({ description: "User's display name." }),
    is_active: Type.Optional(
      Type.Boolean({
        description:
          'Designates whether this user should be treated as active. Unselect this instead of deleting accounts.',
      }),
    ),
    last_login: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    groups: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
    roles: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
    email: Type.Optional(Type.String({ format: 'email', maxLength: 254 })),
    attributes: Type.Optional(Type.Record(Type.String(), Type.Any())),
    path: Type.Optional(Type.String({ minLength: 1 })),
    type: Type.Optional(UserTypeEnumSchema),
  },
  { ref: 'UserRequest', description: 'User Serializer' },
)

export type UserRequest = Static<typeof UserRequestSchema>

export const UserSAMLSourceConnectionRequestSchema = Type.Object(
  { source: Type.String({ format: 'uuid' }), identifier: Type.String({ minLength: 1 }) },
  { ref: 'UserSAMLSourceConnectionRequest', description: 'User source connection' },
)

export type UserSAMLSourceConnectionRequest = Static<typeof UserSAMLSourceConnectionRequestSchema>

export const UserServiceAccountRequestSchema = Type.Object(
  {
    name: Type.String({ minLength: 1 }),
    create_group: Type.Optional(Type.Boolean({ default: false })),
    expiring: Type.Optional(Type.Boolean({ default: true })),
    expires: Type.Optional(
      Type.String({ format: 'date-time', description: 'If not provided, valid for 360 days' }),
    ),
  },
  { ref: 'UserServiceAccountRequest', description: 'Payload to create a service account' },
)

export type UserServiceAccountRequest = Static<typeof UserServiceAccountRequestSchema>

export const UserServiceAccountResponseSchema = Type.Object(
  {
    username: Type.String(),
    token: Type.String(),
    user_uid: Type.String(),
    user_pk: Type.Integer(),
    group_pk: Type.Optional(Type.String()),
  },
  { ref: 'UserServiceAccountResponse' },
)

export type UserServiceAccountResponse = Static<typeof UserServiceAccountResponseSchema>

export const UserSettingSchema = Type.Object(
  {
    object_uid: Type.String(),
    component: Type.String(),
    title: Type.String(),
    configure_url: Type.Optional(Type.String()),
    icon_url: Type.Optional(Type.String()),
    icon_themed_urls: Type.Optional(Type.Union([ThemedUrlsSchema, Type.Null()])),
  },
  { ref: 'UserSetting', description: 'Serializer for User settings for stages and sources' },
)

export type UserSetting = Static<typeof UserSettingSchema>

export const UserSourceConnectionRequestSchema = Type.Object(
  { source: Type.String({ format: 'uuid' }), identifier: Type.String({ minLength: 1 }) },
  { ref: 'UserSourceConnectionRequest', description: 'User source connection' },
)

export type UserSourceConnectionRequest = Static<typeof UserSourceConnectionRequestSchema>

export const UserSwitchActionEnumSchema = Type.Union(
  [Type.Literal('add'), Type.Literal('switch')],
  { ref: 'UserSwitchActionEnum' },
)

export type UserSwitchActionEnum = Static<typeof UserSwitchActionEnumSchema>

export const UserSwitchRequestSchema = Type.Object(
  {
    action: Type.Optional(Type.Intersect([UserSwitchActionEnumSchema], { default: 'switch' })),
    user_pk: Type.Optional(Type.Integer()),
  },
  {
    ref: 'UserSwitchRequest',
    description: 'Request to add or switch users in the current browser.',
  },
)

export type UserSwitchRequest = Static<typeof UserSwitchRequestSchema>

export const UserSwitchResponseSchema = Type.Object(
  { redirect: Type.String({ readOnly: true }) },
  { ref: 'UserSwitchResponse', description: 'Redirect returned after planning a user switch.' },
)

export type UserSwitchResponse = Static<typeof UserSwitchResponseSchema>

export const UserTelegramSourceConnectionRequestSchema = Type.Object(
  { source: Type.String({ format: 'uuid' }), identifier: Type.String({ minLength: 1 }) },
  { ref: 'UserTelegramSourceConnectionRequest', description: 'User source connection' },
)

export type UserTelegramSourceConnectionRequest = Static<
  typeof UserTelegramSourceConnectionRequestSchema
>

export const UserWriteStageRequestSchema = Type.Object(
  {
    name: Type.String({ minLength: 1 }),
    user_creation_mode: Type.Optional(UserCreationModeEnumSchema),
    create_users_as_inactive: Type.Optional(
      Type.Boolean({ description: 'When set, newly created users are inactive and cannot login.' }),
    ),
    create_users_group: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'Optionally add newly created users to this group.',
        }),
        Type.Null(),
      ]),
    ),
    user_type: Type.Optional(UserTypeEnumSchema),
    user_path_template: Type.Optional(Type.String()),
  },
  { ref: 'UserWriteStageRequest', description: 'UserWriteStage Serializer' },
)

export type UserWriteStageRequest = Static<typeof UserWriteStageRequestSchema>

export const ValidationErrorSchema = Type.Object(
  {
    non_field_errors: Type.Optional(Type.Array(Type.String())),
    code: Type.Optional(Type.String()),
  },
  { ref: 'ValidationError', additionalProperties: Type.Any(), description: 'Validation Error' },
)

export type ValidationError = Static<typeof ValidationErrorSchema>

export const VersionSchema = Type.Object(
  {
    version_current: Type.String({ description: 'Get current version', readOnly: true }),
    version_latest: UpdateVersionInfoSchema,
    build_hash: Type.String({
      description: 'Get build hash, if version is not latest or released',
      readOnly: true,
    }),
    outdated: Type.Boolean({
      description: "Check if we're running the latest version",
      readOnly: true,
    }),
    outpost_outdated: Type.Boolean({
      description: 'Check if any outpost is outdated/has a version mismatch',
      readOnly: true,
    }),
  },
  { ref: 'Version', description: 'Get running and latest version.' },
)

export type Version = Static<typeof VersionSchema>

export const VersionHistorySchema = Type.Object(
  {
    id: Type.Integer({ readOnly: true }),
    timestamp: Type.String({ format: 'date-time' }),
    version: Type.String(),
    build: Type.String(),
  },
  { ref: 'VersionHistory', description: 'VersionHistory Serializer' },
)

export type VersionHistory = Static<typeof VersionHistorySchema>

export const WebAuthnDeviceRequestSchema = Type.Object(
  { name: Type.String({ minLength: 1, maxLength: 200 }) },
  { ref: 'WebAuthnDeviceRequest', description: 'Serializer for WebAuthn authenticator devices' },
)

export type WebAuthnDeviceRequest = Static<typeof WebAuthnDeviceRequestSchema>

export const WorkerSchema = Type.Object(
  { worker_id: Type.String(), version: Type.String(), version_matching: Type.Boolean() },
  { ref: 'Worker' },
)

export type Worker = Static<typeof WorkerSchema>

export const QueryNameParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const QueryPaginationOrderingParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const QueryPaginationPageParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const QueryPaginationPageSizeParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const QuerySearchParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const AuthentikSecurityScheme = { type: 'http', scheme: 'bearer' }
export const AuthentikDeviceAuthSecurityScheme = { type: 'http', scheme: 'bearer+agent' }
export const AuthentikDeviceEnrollSecurityScheme = { type: 'http', scheme: 'bearer' }
export const AuthentikDeviceFederationSecurityScheme = { type: 'http', scheme: 'bearer' }

export const GenericErrorResponseResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(GenericErrorSchema)) } },
  description: '',
}
export const ValidationErrorResponseResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ValidationErrorSchema)) } },
  description: '',
}
