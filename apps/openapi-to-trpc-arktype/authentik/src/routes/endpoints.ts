import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AgentAuthenticationResponseSchema,
  AgentConfigSchema,
  AgentConnectorRequestSchema,
  AgentConnectorSchema,
  AgentPSSODeviceRegistrationRequestSchema,
  AgentPSSODeviceRegistrationResponseSchema,
  AgentPSSODeviceStateSchema,
  AgentPSSOUserRegistrationRequestSchema,
  AgentTokenResponseSchema,
  AppleIndependentSecureEnclaveRequestSchema,
  AppleIndependentSecureEnclaveSchema,
  ConnectorSchema,
  DeviceAccessGroupRequestSchema,
  DeviceAccessGroupSchema,
  DeviceFactsOSFamilySchema,
  DeviceFactsRequestSchema,
  DeviceSummarySchema,
  DeviceUserBindingRequestSchema,
  DeviceUserBindingSchema,
  EndpointDeviceDetailsSchema,
  EndpointDeviceRequestSchema,
  EndpointDeviceSchema,
  EnrollRequestSchema,
  EnrollmentTokenRequestSchema,
  EnrollmentTokenSchema,
  FleetConnectorRequestSchema,
  FleetConnectorSchema,
  GoogleChromeConnectorRequestSchema,
  GoogleChromeConnectorSchema,
  MDMConfigResponseSchema,
  MicrosoftIntuneConnectorRequestSchema,
  MicrosoftIntuneConnectorSchema,
  PaginatedAgentConnectorListSchema,
  PaginatedAppleIndependentSecureEnclaveListSchema,
  PaginatedConnectorListSchema,
  PaginatedDeviceAccessGroupListSchema,
  PaginatedDeviceUserBindingListSchema,
  PaginatedEndpointDeviceListSchema,
  PaginatedEnrollmentTokenListSchema,
  PaginatedFleetConnectorListSchema,
  PaginatedGoogleChromeConnectorListSchema,
  PaginatedMicrosoftIntuneConnectorListSchema,
  RACConnectionOverrideRequestSchema,
  TokenViewSchema,
  TypeCreateSchema,
  UsedBySchema,
  UserSelfSchema,
} from '../components'

const t = initTRPC.create()

export const endpointsRouter = t.router({
  getEndpointsAgentsConnectors: t.procedure
    .input(
      type({
        'enabled?': 'boolean',
        'name?': 'string',
        'ordering?': 'string',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'search?': 'string',
      }),
    )
    .output(PaginatedAgentConnectorListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEndpointsAgentsConnectors: t.procedure
    .input(AgentConnectorRequestSchema)
    .output(AgentConnectorSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEndpointsAgentsConnectorsConnectorUuid: t.procedure
    .input(type({ connector_uuid: 'string.uuid' }))
    .output(AgentConnectorSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEndpointsAgentsConnectorsConnectorUuid: t.procedure
    .input(
      type({
        connector_uuid: 'string.uuid',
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
      }),
    )
    .output(AgentConnectorSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEndpointsAgentsConnectorsConnectorUuid: t.procedure
    .input(type({ connector_uuid: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEndpointsAgentsConnectorsConnectorUuid: t.procedure
    .input(
      type({
        connector_uuid: 'string.uuid',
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
      }),
    )
    .output(AgentConnectorSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEndpointsAgentsConnectorsConnectorUuidMdmConfig: t.procedure
    .input(
      type({
        connector_uuid: 'string.uuid',
        platform: DeviceFactsOSFamilySchema,
        enrollment_token: 'string.uuid',
      }),
    )
    .output(MDMConfigResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEndpointsAgentsConnectorsConnectorUuidUsedBy: t.procedure
    .input(type({ connector_uuid: 'string.uuid' }))
    .output(type(UsedBySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEndpointsAgentsConnectorsAgentConfig: t.procedure.output(AgentConfigSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postEndpointsAgentsConnectorsAuthFed: t.procedure
    .input(type({ device: 'string' }))
    .output(AgentTokenResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEndpointsAgentsConnectorsAuthIa: t.procedure
    .input(type({ 'login_hint?': 'string' }))
    .output(AgentAuthenticationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEndpointsAgentsConnectorsCheckIn: t.procedure.input(DeviceFactsRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postEndpointsAgentsConnectorsEnroll: t.procedure
    .input(EnrollRequestSchema)
    .output(AgentTokenResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEndpointsAgentsEnrollmentTokens: t.procedure
    .input(
      type({
        'connector?': 'string.uuid',
        'ordering?': 'string',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'search?': 'string',
        'token_uuid?': 'string.uuid',
      }),
    )
    .output(PaginatedEnrollmentTokenListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEndpointsAgentsEnrollmentTokens: t.procedure
    .input(EnrollmentTokenRequestSchema)
    .output(EnrollmentTokenSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEndpointsAgentsEnrollmentTokensTokenUuid: t.procedure
    .input(type({ token_uuid: 'string.uuid' }))
    .output(EnrollmentTokenSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEndpointsAgentsEnrollmentTokensTokenUuid: t.procedure
    .input(
      type({
        token_uuid: 'string.uuid',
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
      }),
    )
    .output(EnrollmentTokenSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEndpointsAgentsEnrollmentTokensTokenUuid: t.procedure
    .input(type({ token_uuid: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEndpointsAgentsEnrollmentTokensTokenUuid: t.procedure
    .input(
      type({
        token_uuid: 'string.uuid',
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
      }),
    )
    .output(EnrollmentTokenSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEndpointsAgentsEnrollmentTokensTokenUuidUsedBy: t.procedure
    .input(type({ token_uuid: 'string.uuid' }))
    .output(type(UsedBySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEndpointsAgentsEnrollmentTokensTokenUuidViewKey: t.procedure
    .input(type({ token_uuid: 'string.uuid' }))
    .output(TokenViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEndpointsAgentsPssoIse: t.procedure
    .input(
      type({
        'apple_enclave_key_id?': 'string',
        'ordering?': 'string',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'search?': 'string',
        'user?': 'number.integer',
      }),
    )
    .output(PaginatedAppleIndependentSecureEnclaveListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEndpointsAgentsPssoIse: t.procedure
    .input(AppleIndependentSecureEnclaveRequestSchema)
    .output(AppleIndependentSecureEnclaveSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEndpointsAgentsPssoIseUuid: t.procedure
    .input(type({ uuid: 'string.uuid' }))
    .output(AppleIndependentSecureEnclaveSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEndpointsAgentsPssoIseUuid: t.procedure
    .input(
      type({
        uuid: 'string.uuid',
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
      }),
    )
    .output(AppleIndependentSecureEnclaveSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEndpointsAgentsPssoIseUuid: t.procedure
    .input(type({ uuid: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEndpointsAgentsPssoIseUuid: t.procedure
    .input(
      type({
        uuid: 'string.uuid',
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
      }),
    )
    .output(AppleIndependentSecureEnclaveSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEndpointsAgentsPssoIseUuidUsedBy: t.procedure
    .input(type({ uuid: 'string.uuid' }))
    .output(type(UsedBySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEndpointsAgentsPssoRegisterDevice: t.procedure.output(AgentPSSODeviceStateSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postEndpointsAgentsPssoRegisterDevice: t.procedure
    .input(AgentPSSODeviceRegistrationRequestSchema)
    .output(AgentPSSODeviceRegistrationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEndpointsAgentsPssoRegisterDevice: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postEndpointsAgentsPssoRegisterUser: t.procedure
    .input(AgentPSSOUserRegistrationRequestSchema)
    .output(UserSelfSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEndpointsConnectors: t.procedure
    .input(
      type({
        'ordering?': 'string',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'search?': 'string',
      }),
    )
    .output(PaginatedConnectorListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEndpointsConnectorsConnectorUuid: t.procedure
    .input(type({ connector_uuid: 'string.uuid' }))
    .output(ConnectorSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEndpointsConnectorsConnectorUuid: t.procedure
    .input(type({ connector_uuid: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEndpointsConnectorsConnectorUuidUsedBy: t.procedure
    .input(type({ connector_uuid: 'string.uuid' }))
    .output(type(UsedBySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEndpointsConnectorsTypes: t.procedure.output(type(TypeCreateSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getEndpointsDeviceAccessGroups: t.procedure
    .input(
      type({
        'name?': 'string',
        'ordering?': 'string',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'pbm_uuid?': 'string.uuid',
        'search?': 'string',
      }),
    )
    .output(PaginatedDeviceAccessGroupListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEndpointsDeviceAccessGroups: t.procedure
    .input(DeviceAccessGroupRequestSchema)
    .output(DeviceAccessGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEndpointsDeviceAccessGroupsPbmUuid: t.procedure
    .input(type({ pbm_uuid: 'string.uuid' }))
    .output(DeviceAccessGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEndpointsDeviceAccessGroupsPbmUuid: t.procedure
    .input(
      type({
        pbm_uuid: 'string.uuid',
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'attributes?': type({ '[string]': 'unknown' }),
      }),
    )
    .output(DeviceAccessGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEndpointsDeviceAccessGroupsPbmUuid: t.procedure
    .input(type({ pbm_uuid: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEndpointsDeviceAccessGroupsPbmUuid: t.procedure
    .input(
      type({
        pbm_uuid: 'string.uuid',
        'name?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'attributes?': type({ '[string]': 'unknown' }),
      }),
    )
    .output(DeviceAccessGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEndpointsDeviceAccessGroupsPbmUuidUsedBy: t.procedure
    .input(type({ pbm_uuid: 'string.uuid' }))
    .output(type(UsedBySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEndpointsDeviceBindings: t.procedure
    .input(
      type({
        'enabled?': 'boolean',
        'order?': 'number.integer',
        'ordering?': 'string',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'policy?': 'string.uuid',
        'policy__isnull?': 'boolean',
        'search?': 'string',
        'target?': 'string.uuid',
        'target_in?': 'string.uuid[]',
        'timeout?': 'number.integer',
      }),
    )
    .output(PaginatedDeviceUserBindingListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEndpointsDeviceBindings: t.procedure
    .input(DeviceUserBindingRequestSchema)
    .output(DeviceUserBindingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEndpointsDeviceBindingsPolicyBindingUuid: t.procedure
    .input(type({ policy_binding_uuid: 'string.uuid' }))
    .output(DeviceUserBindingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEndpointsDeviceBindingsPolicyBindingUuid: t.procedure
    .input(
      type({
        policy_binding_uuid: 'string.uuid',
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
      }),
    )
    .output(DeviceUserBindingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEndpointsDeviceBindingsPolicyBindingUuid: t.procedure
    .input(type({ policy_binding_uuid: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEndpointsDeviceBindingsPolicyBindingUuid: t.procedure
    .input(
      type({
        policy_binding_uuid: 'string.uuid',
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
      }),
    )
    .output(DeviceUserBindingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEndpointsDeviceBindingsPolicyBindingUuidUsedBy: t.procedure
    .input(type({ policy_binding_uuid: 'string.uuid' }))
    .output(type(UsedBySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEndpointsDevices: t.procedure
    .input(
      type({
        'identifier?': 'string',
        'name?': 'string',
        'ordering?': 'string',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'search?': 'string',
      }),
    )
    .output(PaginatedEndpointDeviceListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEndpointsDevices: t.procedure
    .input(EndpointDeviceRequestSchema)
    .output(EndpointDeviceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEndpointsDevicesDeviceUuid: t.procedure
    .input(type({ device_uuid: 'string.uuid' }))
    .output(EndpointDeviceDetailsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEndpointsDevicesDeviceUuid: t.procedure
    .input(
      type({
        device_uuid: 'string.uuid',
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
      }),
    )
    .output(EndpointDeviceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEndpointsDevicesDeviceUuid: t.procedure
    .input(type({ device_uuid: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEndpointsDevicesDeviceUuid: t.procedure
    .input(
      type({
        device_uuid: 'string.uuid',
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
      }),
    )
    .output(EndpointDeviceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEndpointsDevicesDeviceUuidUsedBy: t.procedure
    .input(type({ device_uuid: 'string.uuid' }))
    .output(type(UsedBySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEndpointsDevicesSummary: t.procedure.output(DeviceSummarySchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getEndpointsFleetConnectors: t.procedure
    .input(
      type({
        'name?': 'string',
        'ordering?': 'string',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'search?': 'string',
      }),
    )
    .output(PaginatedFleetConnectorListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEndpointsFleetConnectors: t.procedure
    .input(FleetConnectorRequestSchema)
    .output(FleetConnectorSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEndpointsFleetConnectorsConnectorUuid: t.procedure
    .input(type({ connector_uuid: 'string.uuid' }))
    .output(FleetConnectorSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEndpointsFleetConnectorsConnectorUuid: t.procedure
    .input(
      type({
        connector_uuid: 'string.uuid',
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
      }),
    )
    .output(FleetConnectorSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEndpointsFleetConnectorsConnectorUuid: t.procedure
    .input(type({ connector_uuid: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEndpointsFleetConnectorsConnectorUuid: t.procedure
    .input(
      type({
        connector_uuid: 'string.uuid',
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
      }),
    )
    .output(FleetConnectorSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEndpointsFleetConnectorsConnectorUuidUsedBy: t.procedure
    .input(type({ connector_uuid: 'string.uuid' }))
    .output(type(UsedBySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEndpointsGoogleChromeConnectors: t.procedure
    .input(
      type({
        'name?': 'string',
        'ordering?': 'string',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'search?': 'string',
      }),
    )
    .output(PaginatedGoogleChromeConnectorListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEndpointsGoogleChromeConnectors: t.procedure
    .input(GoogleChromeConnectorRequestSchema)
    .output(GoogleChromeConnectorSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEndpointsGoogleChromeConnectorsConnectorUuid: t.procedure
    .input(type({ connector_uuid: 'string.uuid' }))
    .output(GoogleChromeConnectorSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEndpointsGoogleChromeConnectorsConnectorUuid: t.procedure
    .input(
      type({
        connector_uuid: 'string.uuid',
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'enabled?': 'boolean',
        credentials: type({ '[string]': 'unknown' }),
      }),
    )
    .output(GoogleChromeConnectorSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEndpointsGoogleChromeConnectorsConnectorUuid: t.procedure
    .input(type({ connector_uuid: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEndpointsGoogleChromeConnectorsConnectorUuid: t.procedure
    .input(
      type({
        connector_uuid: 'string.uuid',
        'name?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'enabled?': 'boolean',
        'credentials?': type({ '[string]': 'unknown' }),
      }),
    )
    .output(GoogleChromeConnectorSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEndpointsGoogleChromeConnectorsConnectorUuidUsedBy: t.procedure
    .input(type({ connector_uuid: 'string.uuid' }))
    .output(type(UsedBySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEndpointsMicrosoftIntuneConnectors: t.procedure
    .input(
      type({
        'name?': 'string',
        'ordering?': 'string',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'search?': 'string',
      }),
    )
    .output(PaginatedMicrosoftIntuneConnectorListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEndpointsMicrosoftIntuneConnectors: t.procedure
    .input(MicrosoftIntuneConnectorRequestSchema)
    .output(MicrosoftIntuneConnectorSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEndpointsMicrosoftIntuneConnectorsConnectorUuid: t.procedure
    .input(type({ connector_uuid: 'string.uuid' }))
    .output(MicrosoftIntuneConnectorSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEndpointsMicrosoftIntuneConnectorsConnectorUuid: t.procedure
    .input(
      type({
        connector_uuid: 'string.uuid',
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
      }),
    )
    .output(MicrosoftIntuneConnectorSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEndpointsMicrosoftIntuneConnectorsConnectorUuid: t.procedure
    .input(type({ connector_uuid: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEndpointsMicrosoftIntuneConnectorsConnectorUuid: t.procedure
    .input(
      type({
        connector_uuid: 'string.uuid',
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
      }),
    )
    .output(MicrosoftIntuneConnectorSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEndpointsMicrosoftIntuneConnectorsConnectorUuidUsedBy: t.procedure
    .input(type({ connector_uuid: 'string.uuid' }))
    .output(type(UsedBySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
