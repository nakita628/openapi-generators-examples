import { Elysia } from 'elysia'
import {
  AdvancedSecurityOverridesSchema,
  AlwaysOnVpnPackageSchema,
  ApiLevelConditionSchema,
  ApplicationEventSchema,
  ApplicationPolicySchema,
  ApplicationReportSchema,
  ApplicationReportingSettingsSchema,
  BlockActionSchema,
  ChoosePrivateKeyRuleSchema,
  CommonCriteriaModeInfoSchema,
  ComplianceRuleSchema,
  ContactInfoSchema,
  ContentProviderEndpointSchema,
  CrossProfilePoliciesSchema,
  DateSchema,
  DeviceSchema,
  DeviceSettingsSchema,
  DisplaySchema,
  EmptySchema,
  EnrollmentTokenSchema,
  EnterpriseSchema,
  ExtensionConfigSchema,
  ExternalDataSchema,
  FreezePeriodSchema,
  HardwareInfoSchema,
  HardwareStatusSchema,
  KeyedAppStateSchema,
  KioskCustomizationSchema,
  LaunchAppActionSchema,
  ListDevicesResponseSchema,
  ListEnrollmentTokensResponseSchema,
  ListEnterprisesResponseSchema,
  ListPoliciesResponseSchema,
  ListWebAppsResponseSchema,
  ManagedConfigurationTemplateSchema,
  MemoryEventSchema,
  MemoryInfoSchema,
  NetworkInfoSchema,
  NonComplianceDetailSchema,
  NonComplianceDetailConditionSchema,
  OncCertificateProviderSchema,
  OncWifiContextSchema,
  PackageNameListSchema,
  PasswordPoliciesContextSchema,
  PasswordRequirementsSchema,
  PermissionGrantSchema,
  PersistentPreferredActivitySchema,
  PersonalApplicationPolicySchema,
  PersonalUsagePoliciesSchema,
  PolicySchema,
  PolicyEnforcementRuleSchema,
  PostureDetailSchema,
  PowerManagementEventSchema,
  ProxyInfoSchema,
  SecurityPostureSchema,
  SetupActionSchema,
  SigninDetailSchema,
  SignupUrlSchema,
  SoftwareInfoSchema,
  SpecificNonComplianceContextSchema,
  StatusReportingSettingsSchema,
  SystemUpdateSchema,
  SystemUpdateInfoSchema,
  TelephonyInfoSchema,
  TermsAndConditionsSchema,
  UsageLogSchema,
  UserSchema,
  UserFacingMessageSchema,
  WebAppSchema,
  WebAppIconSchema,
  WebTokenSchema,
  WipeActionSchema,
} from '../../components/schemas'
import { V1Model } from './model'

export const v1 = new Elysia()
  .model({
    AdvancedSecurityOverrides: AdvancedSecurityOverridesSchema,
    AlwaysOnVpnPackage: AlwaysOnVpnPackageSchema,
    ApiLevelCondition: ApiLevelConditionSchema,
    ApplicationEvent: ApplicationEventSchema,
    ApplicationPolicy: ApplicationPolicySchema,
    ApplicationReport: ApplicationReportSchema,
    ApplicationReportingSettings: ApplicationReportingSettingsSchema,
    BlockAction: BlockActionSchema,
    ChoosePrivateKeyRule: ChoosePrivateKeyRuleSchema,
    CommonCriteriaModeInfo: CommonCriteriaModeInfoSchema,
    ComplianceRule: ComplianceRuleSchema,
    ContactInfo: ContactInfoSchema,
    ContentProviderEndpoint: ContentProviderEndpointSchema,
    CrossProfilePolicies: CrossProfilePoliciesSchema,
    Date: DateSchema,
    Device: DeviceSchema,
    DeviceSettings: DeviceSettingsSchema,
    Display: DisplaySchema,
    Empty: EmptySchema,
    EnrollmentToken: EnrollmentTokenSchema,
    Enterprise: EnterpriseSchema,
    ExtensionConfig: ExtensionConfigSchema,
    ExternalData: ExternalDataSchema,
    FreezePeriod: FreezePeriodSchema,
    HardwareInfo: HardwareInfoSchema,
    HardwareStatus: HardwareStatusSchema,
    KeyedAppState: KeyedAppStateSchema,
    KioskCustomization: KioskCustomizationSchema,
    LaunchAppAction: LaunchAppActionSchema,
    ListDevicesResponse: ListDevicesResponseSchema,
    ListEnrollmentTokensResponse: ListEnrollmentTokensResponseSchema,
    ListEnterprisesResponse: ListEnterprisesResponseSchema,
    ListPoliciesResponse: ListPoliciesResponseSchema,
    ListWebAppsResponse: ListWebAppsResponseSchema,
    ManagedConfigurationTemplate: ManagedConfigurationTemplateSchema,
    MemoryEvent: MemoryEventSchema,
    MemoryInfo: MemoryInfoSchema,
    NetworkInfo: NetworkInfoSchema,
    NonComplianceDetail: NonComplianceDetailSchema,
    NonComplianceDetailCondition: NonComplianceDetailConditionSchema,
    OncCertificateProvider: OncCertificateProviderSchema,
    OncWifiContext: OncWifiContextSchema,
    PackageNameList: PackageNameListSchema,
    PasswordPoliciesContext: PasswordPoliciesContextSchema,
    PasswordRequirements: PasswordRequirementsSchema,
    PermissionGrant: PermissionGrantSchema,
    PersistentPreferredActivity: PersistentPreferredActivitySchema,
    PersonalApplicationPolicy: PersonalApplicationPolicySchema,
    PersonalUsagePolicies: PersonalUsagePoliciesSchema,
    Policy: PolicySchema,
    PolicyEnforcementRule: PolicyEnforcementRuleSchema,
    PostureDetail: PostureDetailSchema,
    PowerManagementEvent: PowerManagementEventSchema,
    ProxyInfo: ProxyInfoSchema,
    SecurityPosture: SecurityPostureSchema,
    SetupAction: SetupActionSchema,
    SigninDetail: SigninDetailSchema,
    SignupUrl: SignupUrlSchema,
    SoftwareInfo: SoftwareInfoSchema,
    SpecificNonComplianceContext: SpecificNonComplianceContextSchema,
    StatusReportingSettings: StatusReportingSettingsSchema,
    SystemUpdate: SystemUpdateSchema,
    SystemUpdateInfo: SystemUpdateInfoSchema,
    TelephonyInfo: TelephonyInfoSchema,
    TermsAndConditions: TermsAndConditionsSchema,
    UsageLog: UsageLogSchema,
    User: UserSchema,
    UserFacingMessage: UserFacingMessageSchema,
    WebApp: WebAppSchema,
    WebAppIcon: WebAppIconSchema,
    WebToken: WebTokenSchema,
    WipeAction: WipeActionSchema,
  })
  .get('/v1/enterprises', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.androidmanagementEnterprisesListQuery,
    response: { 200: 'ListEnterprisesResponse' },
    detail: {
      tags: ['enterprises'],
      description: 'Lists EMM-managed enterprises. Only BASIC fields are returned.',
      operationId: 'androidmanagement.enterprises.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/androidmanagement'],
          Oauth2c: ['https://www.googleapis.com/auth/androidmanagement'],
        },
      ],
    },
  })
  .post('/v1/enterprises', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.androidmanagementEnterprisesCreateQuery,
    body: 'Enterprise',
    response: { 200: 'Enterprise' },
    detail: {
      tags: ['enterprises'],
      description:
        'Creates an enterprise. This is the last step in the enterprise signup flow. See also: SigninDetail',
      operationId: 'androidmanagement.enterprises.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/androidmanagement'],
          Oauth2c: ['https://www.googleapis.com/auth/androidmanagement'],
        },
      ],
    },
  })
  .post('/v1/signupUrls', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.androidmanagementSignupUrlsCreateQuery,
    response: { 200: 'SignupUrl' },
    detail: {
      tags: ['signupUrls'],
      description: 'Creates an enterprise signup URL.',
      operationId: 'androidmanagement.signupUrls.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/androidmanagement'],
          Oauth2c: ['https://www.googleapis.com/auth/androidmanagement'],
        },
      ],
    },
  })
  .get('/v1/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.androidmanagementEnterprisesWebAppsGetParams,
    query: V1Model.androidmanagementEnterprisesWebAppsGetQuery,
    response: { 200: 'WebApp' },
    detail: {
      tags: ['enterprises'],
      description: 'Gets a web app.',
      operationId: 'androidmanagement.enterprises.webApps.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/androidmanagement'],
          Oauth2c: ['https://www.googleapis.com/auth/androidmanagement'],
        },
      ],
    },
  })
  .delete('/v1/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.androidmanagementEnterprisesWebAppsDeleteParams,
    query: V1Model.androidmanagementEnterprisesWebAppsDeleteQuery,
    response: { 200: 'Empty' },
    detail: {
      tags: ['enterprises'],
      description: 'Deletes a web app.',
      operationId: 'androidmanagement.enterprises.webApps.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/androidmanagement'],
          Oauth2c: ['https://www.googleapis.com/auth/androidmanagement'],
        },
      ],
    },
  })
  .patch('/v1/:parent', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.androidmanagementEnterprisesWebAppsPatchParams,
    query: V1Model.androidmanagementEnterprisesWebAppsPatchQuery,
    body: 'WebApp',
    response: { 200: 'WebApp' },
    detail: {
      tags: ['enterprises'],
      description: 'Updates a web app.',
      operationId: 'androidmanagement.enterprises.webApps.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/androidmanagement'],
          Oauth2c: ['https://www.googleapis.com/auth/androidmanagement'],
        },
      ],
    },
  })
  .get('/v1/:parent/devices', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.androidmanagementEnterprisesDevicesListParams,
    query: V1Model.androidmanagementEnterprisesDevicesListQuery,
    response: { 200: 'ListDevicesResponse' },
    detail: {
      tags: ['enterprises'],
      description:
        'Lists devices for a given enterprise. Deleted devices are not returned in the response.',
      operationId: 'androidmanagement.enterprises.devices.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/androidmanagement'],
          Oauth2c: ['https://www.googleapis.com/auth/androidmanagement'],
        },
      ],
    },
  })
  .get('/v1/:parent/enrollmentTokens', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.androidmanagementEnterprisesEnrollmentTokensListParams,
    query: V1Model.androidmanagementEnterprisesEnrollmentTokensListQuery,
    response: { 200: 'ListEnrollmentTokensResponse' },
    detail: {
      tags: ['enterprises'],
      description:
        "Lists active, unexpired enrollment tokens for a given enterprise. The list items contain only a partial view of EnrollmentToken: all the fields but name and expiration_timestamp are empty. This method is meant to help manage active enrollment tokens lifecycle. For security reasons, it's recommended to delete active enrollment tokens as soon as they're not intended to be used anymore.",
      operationId: 'androidmanagement.enterprises.enrollmentTokens.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/androidmanagement'],
          Oauth2c: ['https://www.googleapis.com/auth/androidmanagement'],
        },
      ],
    },
  })
  .post('/v1/:parent/enrollmentTokens', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.androidmanagementEnterprisesEnrollmentTokensCreateParams,
    query: V1Model.androidmanagementEnterprisesEnrollmentTokensCreateQuery,
    body: 'EnrollmentToken',
    response: { 200: 'EnrollmentToken' },
    detail: {
      tags: ['enterprises'],
      description:
        "Creates an enrollment token for a given enterprise. It's up to the caller's responsibility to manage the lifecycle of newly created tokens and deleting them when they're not intended to be used anymore. Once an enrollment token has been created, it's not possible to retrieve the token's content anymore using AM API. It is recommended for EMMs to securely store the token if it's intended to be reused.",
      operationId: 'androidmanagement.enterprises.enrollmentTokens.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/androidmanagement'],
          Oauth2c: ['https://www.googleapis.com/auth/androidmanagement'],
        },
      ],
    },
  })
  .get('/v1/:parent/policies', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.androidmanagementEnterprisesPoliciesListParams,
    query: V1Model.androidmanagementEnterprisesPoliciesListQuery,
    response: { 200: 'ListPoliciesResponse' },
    detail: {
      tags: ['enterprises'],
      description: 'Lists policies for a given enterprise.',
      operationId: 'androidmanagement.enterprises.policies.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/androidmanagement'],
          Oauth2c: ['https://www.googleapis.com/auth/androidmanagement'],
        },
      ],
    },
  })
  .get('/v1/:parent/webApps', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.androidmanagementEnterprisesWebAppsListParams,
    query: V1Model.androidmanagementEnterprisesWebAppsListQuery,
    response: { 200: 'ListWebAppsResponse' },
    detail: {
      tags: ['enterprises'],
      description: 'Lists web apps for a given enterprise.',
      operationId: 'androidmanagement.enterprises.webApps.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/androidmanagement'],
          Oauth2c: ['https://www.googleapis.com/auth/androidmanagement'],
        },
      ],
    },
  })
  .post('/v1/:parent/webApps', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.androidmanagementEnterprisesWebAppsCreateParams,
    query: V1Model.androidmanagementEnterprisesWebAppsCreateQuery,
    body: 'WebApp',
    response: { 200: 'WebApp' },
    detail: {
      tags: ['enterprises'],
      description: 'Creates a web app.',
      operationId: 'androidmanagement.enterprises.webApps.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/androidmanagement'],
          Oauth2c: ['https://www.googleapis.com/auth/androidmanagement'],
        },
      ],
    },
  })
  .post('/v1/:parent/webTokens', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.androidmanagementEnterprisesWebTokensCreateParams,
    query: V1Model.androidmanagementEnterprisesWebTokensCreateQuery,
    body: 'WebToken',
    response: { 200: 'WebToken' },
    detail: {
      tags: ['enterprises'],
      description:
        'Creates a web token to access an embeddable managed Google Play web UI for a given enterprise.',
      operationId: 'androidmanagement.enterprises.webTokens.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/androidmanagement'],
          Oauth2c: ['https://www.googleapis.com/auth/androidmanagement'],
        },
      ],
    },
  })
