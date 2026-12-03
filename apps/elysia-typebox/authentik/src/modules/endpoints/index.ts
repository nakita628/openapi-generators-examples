import { Elysia, t } from 'elysia'
import {
  AgentAuthenticationResponseSchema,
  AgentConfigSchema,
  AgentConnectorSchema,
  AgentConnectorRequestSchema,
  AgentPSSODeviceRegistrationRequestSchema,
  AgentPSSODeviceRegistrationResponseSchema,
  AgentPSSODeviceStateSchema,
  AgentPSSODeviceStateUserSchema,
  AgentPSSOUserRegistrationRequestSchema,
  AgentTokenResponseSchema,
  AppleIndependentSecureEnclaveSchema,
  AppleIndependentSecureEnclaveRequestSchema,
  AutocompleteSchema,
  CapabilitiesEnumSchema,
  ConfigSchema,
  ConnectorSchema,
  DeviceAccessGroupSchema,
  DeviceAccessGroupRequestSchema,
  DeviceConnectionSchema,
  DeviceFactSnapshotSchema,
  DeviceFactsSchema,
  DeviceFactsOSFamilySchema,
  DeviceFactsRequestSchema,
  DeviceGroupSchema,
  DeviceGroupRequestSchema,
  DeviceSummarySchema,
  DeviceUserSchema,
  DeviceUserBindingSchema,
  DeviceUserBindingRequestSchema,
  DeviceUserRequestSchema,
  DiskSchema,
  DiskRequestSchema,
  EndpointDeviceSchema,
  EndpointDeviceDetailsSchema,
  EndpointDeviceRequestSchema,
  EnrollRequestSchema,
  EnrollmentTokenSchema,
  EnrollmentTokenRequestSchema,
  ErrorReportingConfigSchema,
  FleetConnectorSchema,
  FleetConnectorRequestSchema,
  GenericErrorSchema,
  GoogleChromeConnectorSchema,
  GoogleChromeConnectorRequestSchema,
  HardwareSchema,
  HardwareRequestSchema,
  LicenseStatusEnumSchema,
  MDMConfigRequestSchema,
  MDMConfigResponseSchema,
  MicrosoftIntuneConnectorSchema,
  MicrosoftIntuneConnectorRequestSchema,
  NetworkSchema,
  NetworkInterfaceSchema,
  NetworkInterfaceRequestSchema,
  NetworkRequestSchema,
  OperatingSystemSchema,
  OperatingSystemRequestSchema,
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
  PaginationSchema,
  PartialGroupSchema,
  PartialUserSchema,
  PatchedAgentConnectorRequestSchema,
  PatchedAppleIndependentSecureEnclaveRequestSchema,
  PatchedDeviceAccessGroupRequestSchema,
  PatchedDeviceUserBindingRequestSchema,
  PatchedEndpointDeviceRequestSchema,
  PatchedEnrollmentTokenRequestSchema,
  PatchedFleetConnectorRequestSchema,
  PatchedGoogleChromeConnectorRequestSchema,
  PatchedMicrosoftIntuneConnectorRequestSchema,
  PolicySchema,
  ProcessSchema,
  ProcessRequestSchema,
  ProtocolEnumSchema,
  RACConnectionOverrideSchema,
  RACConnectionOverrideRequestSchema,
  SoftwareSchema,
  SoftwareRequestSchema,
  ThemedUrlsSchema,
  TokenViewSchema,
  TypeCreateSchema,
  UsedBySchema,
  UsedByActionEnumSchema,
  UserSelfSchema,
  UserSelfGroupsSchema,
  UserSelfRolesSchema,
  UserTypeEnumSchema,
  ValidationErrorSchema,
  VendorEnumSchema,
} from '../../components/schemas'
import { EndpointsModel } from './model'

export const endpoints = new Elysia()
  .model({
    AgentAuthenticationResponse: AgentAuthenticationResponseSchema,
    AgentConfig: AgentConfigSchema,
    AgentConnector: AgentConnectorSchema,
    AgentConnectorRequest: AgentConnectorRequestSchema,
    AgentPSSODeviceRegistrationRequest: AgentPSSODeviceRegistrationRequestSchema,
    AgentPSSODeviceRegistrationResponse: AgentPSSODeviceRegistrationResponseSchema,
    AgentPSSODeviceState: AgentPSSODeviceStateSchema,
    AgentPSSODeviceStateUser: AgentPSSODeviceStateUserSchema,
    AgentPSSOUserRegistrationRequest: AgentPSSOUserRegistrationRequestSchema,
    AgentTokenResponse: AgentTokenResponseSchema,
    AppleIndependentSecureEnclave: AppleIndependentSecureEnclaveSchema,
    AppleIndependentSecureEnclaveRequest: AppleIndependentSecureEnclaveRequestSchema,
    Autocomplete: AutocompleteSchema,
    CapabilitiesEnum: CapabilitiesEnumSchema,
    Config: ConfigSchema,
    Connector: ConnectorSchema,
    DeviceAccessGroup: DeviceAccessGroupSchema,
    DeviceAccessGroupRequest: DeviceAccessGroupRequestSchema,
    DeviceConnection: DeviceConnectionSchema,
    DeviceFactSnapshot: DeviceFactSnapshotSchema,
    DeviceFacts: DeviceFactsSchema,
    DeviceFactsOSFamily: DeviceFactsOSFamilySchema,
    DeviceFactsRequest: DeviceFactsRequestSchema,
    DeviceGroup: DeviceGroupSchema,
    DeviceGroupRequest: DeviceGroupRequestSchema,
    DeviceSummary: DeviceSummarySchema,
    DeviceUser: DeviceUserSchema,
    DeviceUserBinding: DeviceUserBindingSchema,
    DeviceUserBindingRequest: DeviceUserBindingRequestSchema,
    DeviceUserRequest: DeviceUserRequestSchema,
    Disk: DiskSchema,
    DiskRequest: DiskRequestSchema,
    EndpointDevice: EndpointDeviceSchema,
    EndpointDeviceDetails: EndpointDeviceDetailsSchema,
    EndpointDeviceRequest: EndpointDeviceRequestSchema,
    EnrollRequest: EnrollRequestSchema,
    EnrollmentToken: EnrollmentTokenSchema,
    EnrollmentTokenRequest: EnrollmentTokenRequestSchema,
    ErrorReportingConfig: ErrorReportingConfigSchema,
    FleetConnector: FleetConnectorSchema,
    FleetConnectorRequest: FleetConnectorRequestSchema,
    GenericError: GenericErrorSchema,
    GoogleChromeConnector: GoogleChromeConnectorSchema,
    GoogleChromeConnectorRequest: GoogleChromeConnectorRequestSchema,
    Hardware: HardwareSchema,
    HardwareRequest: HardwareRequestSchema,
    LicenseStatusEnum: LicenseStatusEnumSchema,
    MDMConfigRequest: MDMConfigRequestSchema,
    MDMConfigResponse: MDMConfigResponseSchema,
    MicrosoftIntuneConnector: MicrosoftIntuneConnectorSchema,
    MicrosoftIntuneConnectorRequest: MicrosoftIntuneConnectorRequestSchema,
    Network: NetworkSchema,
    NetworkInterface: NetworkInterfaceSchema,
    NetworkInterfaceRequest: NetworkInterfaceRequestSchema,
    NetworkRequest: NetworkRequestSchema,
    OperatingSystem: OperatingSystemSchema,
    OperatingSystemRequest: OperatingSystemRequestSchema,
    PaginatedAgentConnectorList: PaginatedAgentConnectorListSchema,
    PaginatedAppleIndependentSecureEnclaveList: PaginatedAppleIndependentSecureEnclaveListSchema,
    PaginatedConnectorList: PaginatedConnectorListSchema,
    PaginatedDeviceAccessGroupList: PaginatedDeviceAccessGroupListSchema,
    PaginatedDeviceUserBindingList: PaginatedDeviceUserBindingListSchema,
    PaginatedEndpointDeviceList: PaginatedEndpointDeviceListSchema,
    PaginatedEnrollmentTokenList: PaginatedEnrollmentTokenListSchema,
    PaginatedFleetConnectorList: PaginatedFleetConnectorListSchema,
    PaginatedGoogleChromeConnectorList: PaginatedGoogleChromeConnectorListSchema,
    PaginatedMicrosoftIntuneConnectorList: PaginatedMicrosoftIntuneConnectorListSchema,
    Pagination: PaginationSchema,
    PartialGroup: PartialGroupSchema,
    PartialUser: PartialUserSchema,
    PatchedAgentConnectorRequest: PatchedAgentConnectorRequestSchema,
    PatchedAppleIndependentSecureEnclaveRequest: PatchedAppleIndependentSecureEnclaveRequestSchema,
    PatchedDeviceAccessGroupRequest: PatchedDeviceAccessGroupRequestSchema,
    PatchedDeviceUserBindingRequest: PatchedDeviceUserBindingRequestSchema,
    PatchedEndpointDeviceRequest: PatchedEndpointDeviceRequestSchema,
    PatchedEnrollmentTokenRequest: PatchedEnrollmentTokenRequestSchema,
    PatchedFleetConnectorRequest: PatchedFleetConnectorRequestSchema,
    PatchedGoogleChromeConnectorRequest: PatchedGoogleChromeConnectorRequestSchema,
    PatchedMicrosoftIntuneConnectorRequest: PatchedMicrosoftIntuneConnectorRequestSchema,
    Policy: PolicySchema,
    Process: ProcessSchema,
    ProcessRequest: ProcessRequestSchema,
    ProtocolEnum: ProtocolEnumSchema,
    RACConnectionOverride: RACConnectionOverrideSchema,
    RACConnectionOverrideRequest: RACConnectionOverrideRequestSchema,
    Software: SoftwareSchema,
    SoftwareRequest: SoftwareRequestSchema,
    ThemedUrls: ThemedUrlsSchema,
    TokenView: TokenViewSchema,
    TypeCreate: TypeCreateSchema,
    UsedBy: UsedBySchema,
    UsedByActionEnum: UsedByActionEnumSchema,
    UserSelf: UserSelfSchema,
    UserSelfGroups: UserSelfGroupsSchema,
    UserSelfRoles: UserSelfRolesSchema,
    UserTypeEnum: UserTypeEnumSchema,
    ValidationError: ValidationErrorSchema,
    VendorEnum: VendorEnumSchema,
  })
  .get('/endpoints/agents/connectors', ({ query }) => { throw new Error('Not implemented') }, {
    query: EndpointsModel.endpoints_agents_connectors_listQuery,
    response: { 200: 'PaginatedAgentConnectorList', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['endpoints'],
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
      operationId: 'endpoints_agents_connectors_list',
      security: [{ authentik: [] }],
    },
  })
  .post('/endpoints/agents/connectors', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AgentConnectorRequest',
    response: { 201: 'AgentConnector', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['endpoints'],
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
      operationId: 'endpoints_agents_connectors_create',
      security: [{ authentik: [] }],
    },
  })
  .get('/endpoints/agents/connectors/:connector_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: EndpointsModel.endpoints_agents_connectors_retrieveParams,
    response: { 200: 'AgentConnector', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['endpoints'],
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
      operationId: 'endpoints_agents_connectors_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .put('/endpoints/agents/connectors/:connector_uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: EndpointsModel.endpoints_agents_connectors_updateParams,
    body: 'AgentConnectorRequest',
    response: { 200: 'AgentConnector', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['endpoints'],
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
      operationId: 'endpoints_agents_connectors_update',
      security: [{ authentik: [] }],
    },
  })
  .delete('/endpoints/agents/connectors/:connector_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: EndpointsModel.endpoints_agents_connectors_destroyParams,
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['endpoints'],
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
      operationId: 'endpoints_agents_connectors_destroy',
      security: [{ authentik: [] }],
    },
  })
  .patch('/endpoints/agents/connectors/:connector_uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: EndpointsModel.endpoints_agents_connectors_partial_updateParams,
    body: 'PatchedAgentConnectorRequest',
    response: { 200: 'AgentConnector', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['endpoints'],
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
      operationId: 'endpoints_agents_connectors_partial_update',
      security: [{ authentik: [] }],
    },
  })
  .post('/endpoints/agents/connectors/:connector_uuid/mdm_config', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: EndpointsModel.endpoints_agents_connectors_mdm_config_createParams,
    body: 'MDMConfigRequest',
    response: { 200: 'MDMConfigResponse', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['endpoints'],
      description: 'Generate configuration for MDM systems to deploy authentik Agent',
      operationId: 'endpoints_agents_connectors_mdm_config_create',
      security: [{ authentik: [] }],
    },
  })
  .get('/endpoints/agents/connectors/:connector_uuid/used_by', ({ params }) => { throw new Error('Not implemented') }, {
    params: EndpointsModel.endpoints_agents_connectors_used_by_listParams,
    response: {
      200: EndpointsModel.endpoints_agents_connectors_used_by_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['endpoints'],
      description: 'Get a list of all objects that use this object',
      operationId: 'endpoints_agents_connectors_used_by_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/endpoints/agents/connectors/agent_config', () => { throw new Error('Not implemented') }, {
    response: { 200: 'AgentConfig', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['endpoints'],
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
      operationId: 'endpoints_agents_connectors_agent_config_retrieve',
      security: [{ authentik_device_auth: [] }],
    },
  })
  .post('/endpoints/agents/connectors/auth_fed', ({ query }) => { throw new Error('Not implemented') }, {
    query: EndpointsModel.endpoints_agents_connectors_auth_fed_createQuery,
    response: {
      200: 'AgentTokenResponse',
      400: 'ValidationError',
      403: 'GenericError',
      404: t.Void(),
    },
    detail: {
      tags: ['endpoints'],
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
      operationId: 'endpoints_agents_connectors_auth_fed_create',
      security: [{ authentik_device_federation: [] }],
    },
  })
  .post('/endpoints/agents/connectors/auth_ia', ({ query }) => { throw new Error('Not implemented') }, {
    query: EndpointsModel.endpoints_agents_connectors_auth_ia_createQuery,
    response: { 200: 'AgentAuthenticationResponse', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['endpoints'],
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
      operationId: 'endpoints_agents_connectors_auth_ia_create',
      security: [{ authentik_device_auth: [] }],
    },
  })
  .post('/endpoints/agents/connectors/check_in', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DeviceFactsRequest',
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['endpoints'],
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
      operationId: 'endpoints_agents_connectors_check_in_create',
      security: [{ authentik_device_auth: [] }],
    },
  })
  .post('/endpoints/agents/connectors/enroll', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'EnrollRequest',
    response: { 200: 'AgentTokenResponse', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['endpoints'],
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
      operationId: 'endpoints_agents_connectors_enroll_create',
      security: [{ authentik_device_enroll: [] }],
    },
  })
  .get('/endpoints/agents/enrollment_tokens', ({ query }) => { throw new Error('Not implemented') }, {
    query: EndpointsModel.endpoints_agents_enrollment_tokens_listQuery,
    response: { 200: 'PaginatedEnrollmentTokenList', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['endpoints'],
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
      operationId: 'endpoints_agents_enrollment_tokens_list',
      security: [{ authentik: [] }],
    },
  })
  .post('/endpoints/agents/enrollment_tokens', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'EnrollmentTokenRequest',
    response: { 201: 'EnrollmentToken', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['endpoints'],
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
      operationId: 'endpoints_agents_enrollment_tokens_create',
      security: [{ authentik: [] }],
    },
  })
  .get('/endpoints/agents/enrollment_tokens/:token_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: EndpointsModel.endpoints_agents_enrollment_tokens_retrieveParams,
    response: { 200: 'EnrollmentToken', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['endpoints'],
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
      operationId: 'endpoints_agents_enrollment_tokens_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .put('/endpoints/agents/enrollment_tokens/:token_uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: EndpointsModel.endpoints_agents_enrollment_tokens_updateParams,
    body: 'EnrollmentTokenRequest',
    response: { 200: 'EnrollmentToken', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['endpoints'],
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
      operationId: 'endpoints_agents_enrollment_tokens_update',
      security: [{ authentik: [] }],
    },
  })
  .delete('/endpoints/agents/enrollment_tokens/:token_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: EndpointsModel.endpoints_agents_enrollment_tokens_destroyParams,
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['endpoints'],
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
      operationId: 'endpoints_agents_enrollment_tokens_destroy',
      security: [{ authentik: [] }],
    },
  })
  .patch('/endpoints/agents/enrollment_tokens/:token_uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: EndpointsModel.endpoints_agents_enrollment_tokens_partial_updateParams,
    body: 'PatchedEnrollmentTokenRequest',
    response: { 200: 'EnrollmentToken', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['endpoints'],
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
      operationId: 'endpoints_agents_enrollment_tokens_partial_update',
      security: [{ authentik: [] }],
    },
  })
  .get('/endpoints/agents/enrollment_tokens/:token_uuid/used_by', ({ params }) => { throw new Error('Not implemented') }, {
    params: EndpointsModel.endpoints_agents_enrollment_tokens_used_by_listParams,
    response: {
      200: EndpointsModel.endpoints_agents_enrollment_tokens_used_by_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['endpoints'],
      description: 'Get a list of all objects that use this object',
      operationId: 'endpoints_agents_enrollment_tokens_used_by_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/endpoints/agents/enrollment_tokens/:token_uuid/view_key', ({ params }) => { throw new Error('Not implemented') }, {
    params: EndpointsModel.endpoints_agents_enrollment_tokens_view_key_retrieveParams,
    response: { 200: 'TokenView', 400: 'ValidationError', 403: 'GenericError', 404: t.Void() },
    detail: {
      tags: ['endpoints'],
      description: 'Return token key and log access',
      operationId: 'endpoints_agents_enrollment_tokens_view_key_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .get('/endpoints/agents/psso/ise', ({ query }) => { throw new Error('Not implemented') }, {
    query: EndpointsModel.endpoints_agents_psso_ise_listQuery,
    response: {
      200: 'PaginatedAppleIndependentSecureEnclaveList',
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['endpoints'],
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
      operationId: 'endpoints_agents_psso_ise_list',
      security: [{ authentik: [] }],
    },
  })
  .post('/endpoints/agents/psso/ise', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AppleIndependentSecureEnclaveRequest',
    response: { 201: 'AppleIndependentSecureEnclave', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['endpoints'],
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
      operationId: 'endpoints_agents_psso_ise_create',
      security: [{ authentik: [] }],
    },
  })
  .get('/endpoints/agents/psso/ise/:uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: EndpointsModel.endpoints_agents_psso_ise_retrieveParams,
    response: { 200: 'AppleIndependentSecureEnclave', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['endpoints'],
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
      operationId: 'endpoints_agents_psso_ise_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .put('/endpoints/agents/psso/ise/:uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: EndpointsModel.endpoints_agents_psso_ise_updateParams,
    body: 'AppleIndependentSecureEnclaveRequest',
    response: { 200: 'AppleIndependentSecureEnclave', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['endpoints'],
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
      operationId: 'endpoints_agents_psso_ise_update',
      security: [{ authentik: [] }],
    },
  })
  .delete('/endpoints/agents/psso/ise/:uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: EndpointsModel.endpoints_agents_psso_ise_destroyParams,
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['endpoints'],
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
      operationId: 'endpoints_agents_psso_ise_destroy',
      security: [{ authentik: [] }],
    },
  })
  .patch('/endpoints/agents/psso/ise/:uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: EndpointsModel.endpoints_agents_psso_ise_partial_updateParams,
    body: 'PatchedAppleIndependentSecureEnclaveRequest',
    response: { 200: 'AppleIndependentSecureEnclave', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['endpoints'],
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
      operationId: 'endpoints_agents_psso_ise_partial_update',
      security: [{ authentik: [] }],
    },
  })
  .get('/endpoints/agents/psso/ise/:uuid/used_by', ({ params }) => { throw new Error('Not implemented') }, {
    params: EndpointsModel.endpoints_agents_psso_ise_used_by_listParams,
    response: {
      200: EndpointsModel.endpoints_agents_psso_ise_used_by_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['endpoints'],
      description: 'Get a list of all objects that use this object',
      operationId: 'endpoints_agents_psso_ise_used_by_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/endpoints/agents/psso/register/device', () => { throw new Error('Not implemented') }, {
    response: { 200: 'AgentPSSODeviceState', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['endpoints'],
      operationId: 'endpoints_agents_psso_register_device_retrieve',
      security: [{ authentik_device_auth: [] }],
    },
  })
  .post('/endpoints/agents/psso/register/device', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AgentPSSODeviceRegistrationRequest',
    response: {
      200: 'AgentPSSODeviceRegistrationResponse',
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['endpoints'],
      operationId: 'endpoints_agents_psso_register_device_create',
      security: [{ authentik_device_auth: [] }],
    },
  })
  .delete('/endpoints/agents/psso/register/device', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['endpoints'],
      description:
        "Clear this device's Platform SSO registration, used when the configuration\nprofile is removed from the device. The device stays enrolled otherwise.",
      operationId: 'endpoints_agents_psso_register_device_destroy',
      security: [{ authentik_device_auth: [] }],
    },
  })
  .post('/endpoints/agents/psso/register/user', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AgentPSSOUserRegistrationRequest',
    response: { 200: 'UserSelf', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['endpoints'],
      operationId: 'endpoints_agents_psso_register_user_create',
      security: [{ authentik_device_auth: [] }],
    },
  })
  .get('/endpoints/connectors', ({ query }) => { throw new Error('Not implemented') }, {
    query: EndpointsModel.endpoints_connectors_listQuery,
    response: { 200: 'PaginatedConnectorList', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['endpoints'],
      description: 'Connector Viewset',
      operationId: 'endpoints_connectors_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/endpoints/connectors/:connector_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: EndpointsModel.endpoints_connectors_retrieveParams,
    response: { 200: 'Connector', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['endpoints'],
      description: 'Connector Viewset',
      operationId: 'endpoints_connectors_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .delete('/endpoints/connectors/:connector_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: EndpointsModel.endpoints_connectors_destroyParams,
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['endpoints'],
      description: 'Connector Viewset',
      operationId: 'endpoints_connectors_destroy',
      security: [{ authentik: [] }],
    },
  })
  .get('/endpoints/connectors/:connector_uuid/used_by', ({ params }) => { throw new Error('Not implemented') }, {
    params: EndpointsModel.endpoints_connectors_used_by_listParams,
    response: {
      200: EndpointsModel.endpoints_connectors_used_by_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['endpoints'],
      description: 'Get a list of all objects that use this object',
      operationId: 'endpoints_connectors_used_by_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/endpoints/connectors/types', () => { throw new Error('Not implemented') }, {
    response: {
      200: EndpointsModel.endpoints_connectors_types_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['endpoints'],
      description: 'Get all creatable types',
      operationId: 'endpoints_connectors_types_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/endpoints/device_access_groups', ({ query }) => { throw new Error('Not implemented') }, {
    query: EndpointsModel.endpoints_device_access_groups_listQuery,
    response: {
      200: 'PaginatedDeviceAccessGroupList',
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['endpoints'],
      description: 'DeviceAccessGroup Viewset',
      operationId: 'endpoints_device_access_groups_list',
      security: [{ authentik: [] }],
    },
  })
  .post('/endpoints/device_access_groups', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DeviceAccessGroupRequest',
    response: { 201: 'DeviceAccessGroup', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['endpoints'],
      description: 'DeviceAccessGroup Viewset',
      operationId: 'endpoints_device_access_groups_create',
      security: [{ authentik: [] }],
    },
  })
  .get('/endpoints/device_access_groups/:pbm_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: EndpointsModel.endpoints_device_access_groups_retrieveParams,
    response: { 200: 'DeviceAccessGroup', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['endpoints'],
      description: 'DeviceAccessGroup Viewset',
      operationId: 'endpoints_device_access_groups_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .put('/endpoints/device_access_groups/:pbm_uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: EndpointsModel.endpoints_device_access_groups_updateParams,
    body: 'DeviceAccessGroupRequest',
    response: { 200: 'DeviceAccessGroup', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['endpoints'],
      description: 'DeviceAccessGroup Viewset',
      operationId: 'endpoints_device_access_groups_update',
      security: [{ authentik: [] }],
    },
  })
  .delete('/endpoints/device_access_groups/:pbm_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: EndpointsModel.endpoints_device_access_groups_destroyParams,
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['endpoints'],
      description: 'DeviceAccessGroup Viewset',
      operationId: 'endpoints_device_access_groups_destroy',
      security: [{ authentik: [] }],
    },
  })
  .patch('/endpoints/device_access_groups/:pbm_uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: EndpointsModel.endpoints_device_access_groups_partial_updateParams,
    body: 'PatchedDeviceAccessGroupRequest',
    response: { 200: 'DeviceAccessGroup', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['endpoints'],
      description: 'DeviceAccessGroup Viewset',
      operationId: 'endpoints_device_access_groups_partial_update',
      security: [{ authentik: [] }],
    },
  })
  .get('/endpoints/device_access_groups/:pbm_uuid/used_by', ({ params }) => { throw new Error('Not implemented') }, {
    params: EndpointsModel.endpoints_device_access_groups_used_by_listParams,
    response: {
      200: EndpointsModel.endpoints_device_access_groups_used_by_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['endpoints'],
      description: 'Get a list of all objects that use this object',
      operationId: 'endpoints_device_access_groups_used_by_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/endpoints/device_bindings', ({ query }) => { throw new Error('Not implemented') }, {
    query: EndpointsModel.endpoints_device_bindings_listQuery,
    response: {
      200: 'PaginatedDeviceUserBindingList',
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['endpoints'],
      description: 'PolicyBinding Viewset',
      operationId: 'endpoints_device_bindings_list',
      security: [{ authentik: [] }],
    },
  })
  .post('/endpoints/device_bindings', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DeviceUserBindingRequest',
    response: { 201: 'DeviceUserBinding', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['endpoints'],
      description: 'PolicyBinding Viewset',
      operationId: 'endpoints_device_bindings_create',
      security: [{ authentik: [] }],
    },
  })
  .get('/endpoints/device_bindings/:policy_binding_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: EndpointsModel.endpoints_device_bindings_retrieveParams,
    response: { 200: 'DeviceUserBinding', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['endpoints'],
      description: 'PolicyBinding Viewset',
      operationId: 'endpoints_device_bindings_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .put('/endpoints/device_bindings/:policy_binding_uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: EndpointsModel.endpoints_device_bindings_updateParams,
    body: 'DeviceUserBindingRequest',
    response: { 200: 'DeviceUserBinding', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['endpoints'],
      description: 'PolicyBinding Viewset',
      operationId: 'endpoints_device_bindings_update',
      security: [{ authentik: [] }],
    },
  })
  .delete('/endpoints/device_bindings/:policy_binding_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: EndpointsModel.endpoints_device_bindings_destroyParams,
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['endpoints'],
      description: 'PolicyBinding Viewset',
      operationId: 'endpoints_device_bindings_destroy',
      security: [{ authentik: [] }],
    },
  })
  .patch('/endpoints/device_bindings/:policy_binding_uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: EndpointsModel.endpoints_device_bindings_partial_updateParams,
    body: 'PatchedDeviceUserBindingRequest',
    response: { 200: 'DeviceUserBinding', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['endpoints'],
      description: 'PolicyBinding Viewset',
      operationId: 'endpoints_device_bindings_partial_update',
      security: [{ authentik: [] }],
    },
  })
  .get('/endpoints/device_bindings/:policy_binding_uuid/used_by', ({ params }) => { throw new Error('Not implemented') }, {
    params: EndpointsModel.endpoints_device_bindings_used_by_listParams,
    response: {
      200: EndpointsModel.endpoints_device_bindings_used_by_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['endpoints'],
      description: 'Get a list of all objects that use this object',
      operationId: 'endpoints_device_bindings_used_by_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/endpoints/devices', ({ query }) => { throw new Error('Not implemented') }, {
    query: EndpointsModel.endpoints_devices_listQuery,
    response: { 200: 'PaginatedEndpointDeviceList', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['endpoints'],
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
      operationId: 'endpoints_devices_list',
      security: [{ authentik: [] }],
    },
  })
  .post('/endpoints/devices', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'EndpointDeviceRequest',
    response: { 201: 'EndpointDevice', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['endpoints'],
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
      operationId: 'endpoints_devices_create',
      security: [{ authentik: [] }],
    },
  })
  .get('/endpoints/devices/:device_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: EndpointsModel.endpoints_devices_retrieveParams,
    response: { 200: 'EndpointDeviceDetails', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['endpoints'],
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
      operationId: 'endpoints_devices_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .put('/endpoints/devices/:device_uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: EndpointsModel.endpoints_devices_updateParams,
    body: 'EndpointDeviceRequest',
    response: { 200: 'EndpointDevice', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['endpoints'],
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
      operationId: 'endpoints_devices_update',
      security: [{ authentik: [] }],
    },
  })
  .delete('/endpoints/devices/:device_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: EndpointsModel.endpoints_devices_destroyParams,
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['endpoints'],
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
      operationId: 'endpoints_devices_destroy',
      security: [{ authentik: [] }],
    },
  })
  .patch('/endpoints/devices/:device_uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: EndpointsModel.endpoints_devices_partial_updateParams,
    body: 'PatchedEndpointDeviceRequest',
    response: { 200: 'EndpointDevice', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['endpoints'],
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
      operationId: 'endpoints_devices_partial_update',
      security: [{ authentik: [] }],
    },
  })
  .get('/endpoints/devices/:device_uuid/used_by', ({ params }) => { throw new Error('Not implemented') }, {
    params: EndpointsModel.endpoints_devices_used_by_listParams,
    response: {
      200: EndpointsModel.endpoints_devices_used_by_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['endpoints'],
      description: 'Get a list of all objects that use this object',
      operationId: 'endpoints_devices_used_by_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/endpoints/devices/summary', () => { throw new Error('Not implemented') }, {
    response: { 200: 'DeviceSummary', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['endpoints'],
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
      operationId: 'endpoints_devices_summary_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .get('/endpoints/fleet/connectors', ({ query }) => { throw new Error('Not implemented') }, {
    query: EndpointsModel.endpoints_fleet_connectors_listQuery,
    response: { 200: 'PaginatedFleetConnectorList', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['endpoints'],
      description: 'FleetConnector Viewset',
      operationId: 'endpoints_fleet_connectors_list',
      security: [{ authentik: [] }],
    },
  })
  .post('/endpoints/fleet/connectors', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'FleetConnectorRequest',
    response: { 201: 'FleetConnector', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['endpoints'],
      description: 'FleetConnector Viewset',
      operationId: 'endpoints_fleet_connectors_create',
      security: [{ authentik: [] }],
    },
  })
  .get('/endpoints/fleet/connectors/:connector_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: EndpointsModel.endpoints_fleet_connectors_retrieveParams,
    response: { 200: 'FleetConnector', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['endpoints'],
      description: 'FleetConnector Viewset',
      operationId: 'endpoints_fleet_connectors_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .put('/endpoints/fleet/connectors/:connector_uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: EndpointsModel.endpoints_fleet_connectors_updateParams,
    body: 'FleetConnectorRequest',
    response: { 200: 'FleetConnector', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['endpoints'],
      description: 'FleetConnector Viewset',
      operationId: 'endpoints_fleet_connectors_update',
      security: [{ authentik: [] }],
    },
  })
  .delete('/endpoints/fleet/connectors/:connector_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: EndpointsModel.endpoints_fleet_connectors_destroyParams,
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['endpoints'],
      description: 'FleetConnector Viewset',
      operationId: 'endpoints_fleet_connectors_destroy',
      security: [{ authentik: [] }],
    },
  })
  .patch('/endpoints/fleet/connectors/:connector_uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: EndpointsModel.endpoints_fleet_connectors_partial_updateParams,
    body: 'PatchedFleetConnectorRequest',
    response: { 200: 'FleetConnector', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['endpoints'],
      description: 'FleetConnector Viewset',
      operationId: 'endpoints_fleet_connectors_partial_update',
      security: [{ authentik: [] }],
    },
  })
  .get('/endpoints/fleet/connectors/:connector_uuid/used_by', ({ params }) => { throw new Error('Not implemented') }, {
    params: EndpointsModel.endpoints_fleet_connectors_used_by_listParams,
    response: {
      200: EndpointsModel.endpoints_fleet_connectors_used_by_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['endpoints'],
      description: 'Get a list of all objects that use this object',
      operationId: 'endpoints_fleet_connectors_used_by_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/endpoints/google_chrome/connectors', ({ query }) => { throw new Error('Not implemented') }, {
    query: EndpointsModel.endpoints_google_chrome_connectors_listQuery,
    response: {
      200: 'PaginatedGoogleChromeConnectorList',
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['endpoints'],
      description: 'GoogleChromeConnector Viewset',
      operationId: 'endpoints_google_chrome_connectors_list',
      security: [{ authentik: [] }],
    },
  })
  .post('/endpoints/google_chrome/connectors', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'GoogleChromeConnectorRequest',
    response: { 201: 'GoogleChromeConnector', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['endpoints'],
      description: 'GoogleChromeConnector Viewset',
      operationId: 'endpoints_google_chrome_connectors_create',
      security: [{ authentik: [] }],
    },
  })
  .get('/endpoints/google_chrome/connectors/:connector_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: EndpointsModel.endpoints_google_chrome_connectors_retrieveParams,
    response: { 200: 'GoogleChromeConnector', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['endpoints'],
      description: 'GoogleChromeConnector Viewset',
      operationId: 'endpoints_google_chrome_connectors_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .put('/endpoints/google_chrome/connectors/:connector_uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: EndpointsModel.endpoints_google_chrome_connectors_updateParams,
    body: 'GoogleChromeConnectorRequest',
    response: { 200: 'GoogleChromeConnector', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['endpoints'],
      description: 'GoogleChromeConnector Viewset',
      operationId: 'endpoints_google_chrome_connectors_update',
      security: [{ authentik: [] }],
    },
  })
  .delete('/endpoints/google_chrome/connectors/:connector_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: EndpointsModel.endpoints_google_chrome_connectors_destroyParams,
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['endpoints'],
      description: 'GoogleChromeConnector Viewset',
      operationId: 'endpoints_google_chrome_connectors_destroy',
      security: [{ authentik: [] }],
    },
  })
  .patch('/endpoints/google_chrome/connectors/:connector_uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: EndpointsModel.endpoints_google_chrome_connectors_partial_updateParams,
    body: 'PatchedGoogleChromeConnectorRequest',
    response: { 200: 'GoogleChromeConnector', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['endpoints'],
      description: 'GoogleChromeConnector Viewset',
      operationId: 'endpoints_google_chrome_connectors_partial_update',
      security: [{ authentik: [] }],
    },
  })
  .get('/endpoints/google_chrome/connectors/:connector_uuid/used_by', ({ params }) => { throw new Error('Not implemented') }, {
    params: EndpointsModel.endpoints_google_chrome_connectors_used_by_listParams,
    response: {
      200: EndpointsModel.endpoints_google_chrome_connectors_used_by_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['endpoints'],
      description: 'Get a list of all objects that use this object',
      operationId: 'endpoints_google_chrome_connectors_used_by_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/endpoints/microsoft_intune/connectors', ({ query }) => { throw new Error('Not implemented') }, {
    query: EndpointsModel.endpoints_microsoft_intune_connectors_listQuery,
    response: {
      200: 'PaginatedMicrosoftIntuneConnectorList',
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['endpoints'],
      description: 'MicrosoftIntuneConnector Viewset',
      operationId: 'endpoints_microsoft_intune_connectors_list',
      security: [{ authentik: [] }],
    },
  })
  .post('/endpoints/microsoft_intune/connectors', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'MicrosoftIntuneConnectorRequest',
    response: { 201: 'MicrosoftIntuneConnector', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['endpoints'],
      description: 'MicrosoftIntuneConnector Viewset',
      operationId: 'endpoints_microsoft_intune_connectors_create',
      security: [{ authentik: [] }],
    },
  })
  .get('/endpoints/microsoft_intune/connectors/:connector_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: EndpointsModel.endpoints_microsoft_intune_connectors_retrieveParams,
    response: { 200: 'MicrosoftIntuneConnector', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['endpoints'],
      description: 'MicrosoftIntuneConnector Viewset',
      operationId: 'endpoints_microsoft_intune_connectors_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .put('/endpoints/microsoft_intune/connectors/:connector_uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: EndpointsModel.endpoints_microsoft_intune_connectors_updateParams,
    body: 'MicrosoftIntuneConnectorRequest',
    response: { 200: 'MicrosoftIntuneConnector', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['endpoints'],
      description: 'MicrosoftIntuneConnector Viewset',
      operationId: 'endpoints_microsoft_intune_connectors_update',
      security: [{ authentik: [] }],
    },
  })
  .delete('/endpoints/microsoft_intune/connectors/:connector_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: EndpointsModel.endpoints_microsoft_intune_connectors_destroyParams,
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['endpoints'],
      description: 'MicrosoftIntuneConnector Viewset',
      operationId: 'endpoints_microsoft_intune_connectors_destroy',
      security: [{ authentik: [] }],
    },
  })
  .patch('/endpoints/microsoft_intune/connectors/:connector_uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: EndpointsModel.endpoints_microsoft_intune_connectors_partial_updateParams,
    body: 'PatchedMicrosoftIntuneConnectorRequest',
    response: { 200: 'MicrosoftIntuneConnector', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['endpoints'],
      description: 'MicrosoftIntuneConnector Viewset',
      operationId: 'endpoints_microsoft_intune_connectors_partial_update',
      security: [{ authentik: [] }],
    },
  })
  .get('/endpoints/microsoft_intune/connectors/:connector_uuid/used_by', ({ params }) => { throw new Error('Not implemented') }, {
    params: EndpointsModel.endpoints_microsoft_intune_connectors_used_by_listParams,
    response: {
      200: EndpointsModel.endpoints_microsoft_intune_connectors_used_by_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['endpoints'],
      description: 'Get a list of all objects that use this object',
      operationId: 'endpoints_microsoft_intune_connectors_used_by_list',
      security: [{ authentik: [] }],
    },
  })
